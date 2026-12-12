/**
 * SPDX-License-Identifier: GPL-3.0-or-later
 * Copyright (C) 2026 Mr-Aurevo-X
 * Author: Mr-Aurevo-X · https://github.com/Mr-Aurevo-X
 */
/**
 * Unit registry + conversion, 100% local (ported 1:1 from the former Python host).
 * Linear categories: value_in_base = value * factor. Base unit factor == 1.
 * Temperature is affine (C/F/K), handled separately.
 * Same operations in the same order as Python -> identical IEEE-754 results.
 */
(function (global) {
  "use strict";

  const REGISTRY = {
    length: {
      base: "m",
      units: {
        "nm": 1e-9, "µm": 1e-6, "mm": 1e-3, "cm": 1e-2, "dm": 0.1,
        "m": 1.0, "km": 1000.0,
        "in": 0.0254, "ft": 0.3048, "yd": 0.9144,
        "mi": 1609.344, "nmi": 1852.0,
      },
    },
    mass: {
      base: "kg",
      units: {
        "µg": 1e-9, "mg": 1e-6, "g": 1e-3, "kg": 1.0, "t": 1000.0,
        "oz": 0.028349523125, "lb": 0.45359237, "st": 6.35029318,
      },
    },
    temperature: {
      base: "C",
      units: { "C": null, "F": null, "K": null },
    },
    area: {
      base: "m²",
      units: {
        "mm²": 1e-6, "cm²": 1e-4, "m²": 1.0, "a": 100.0, "ha": 1e4,
        "km²": 1e6, "in²": 0.00064516, "ft²": 0.09290304,
        "yd²": 0.83612736, "ac": 4046.8564224, "mi²": 2589988.110336,
      },
    },
    volume: {
      base: "L",
      units: {
        "mL": 1e-3, "cL": 1e-2, "dL": 0.1, "L": 1.0, "m³": 1000.0,
        "tsp": 0.00492892159375, "tbsp": 0.01478676478125,
        "fl-oz": 0.0295735295625, "cup": 0.2365882365,
        "pt": 0.473176473, "qt": 0.946352946, "gal": 3.785411784,
      },
    },
    data: {
      base: "B",
      units: {
        "bit": 0.125, "B": 1.0,
        "KB": 1e3, "MB": 1e6, "GB": 1e9, "TB": 1e12, "PB": 1e15,
        "KiB": 1024.0, "MiB": 1048576.0, "GiB": 1073741824.0,
        "TiB": 1099511627776.0,
      },
    },
    speed: {
      base: "m/s",
      units: {
        "m/s": 1.0, "km/h": 0.2777777777777778, "mph": 0.44704,
        "kn": 0.5144444444444445, "ft/s": 0.3048,
      },
    },
    time: {
      base: "s",
      units: {
        "ns": 1e-9, "µs": 1e-6, "ms": 1e-3, "s": 1.0, "min": 60.0,
        "h": 3600.0, "d": 86400.0, "wk": 604800.0,
        "mo": 2629800.0, "yr": 31557600.0,
      },
    },
  };

  const CATEGORY_ORDER = ["length", "mass", "temperature", "area", "volume", "data", "speed", "time"];

  const has = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

  // Temperatures are offsets, not ratios, so they never go through a factor table:
  // every reading takes a short walk through Celsius and back, which keeps
  // -40 °C equal to -40 °F to the last bit.
  function tempToCelsius(value, unit) {
    if (unit === "C") return value;
    if (unit === "F") return (value - 32.0) * 5.0 / 9.0;
    if (unit === "K") return value - 273.15;
    throw new Error(`bad temperature unit: ${unit}`);
  }

  function tempFromCelsius(celsius, unit) {
    if (unit === "C") return celsius;
    if (unit === "F") return celsius * 9.0 / 5.0 + 32.0;
    if (unit === "K") return celsius + 273.15;
    throw new Error(`bad temperature unit: ${unit}`);
  }

  function convertValue(category, value, fromUnit, toUnit) {
    if (!has(REGISTRY, category)) throw new Error(`unknown category: ${category}`);
    const units = REGISTRY[category].units;
    if (!has(units, fromUnit) || !has(units, toUnit)) throw new Error("unknown unit");
    if (category === "temperature") return tempFromCelsius(tempToCelsius(value, fromUnit), toUnit);
    return value * units[fromUnit] / units[toUnit];
  }

  /** Same payload as the former `Api.get_registry`. */
  function getRegistry() {
    return {
      ok: true,
      categories: CATEGORY_ORDER.map((id) => ({
        id,
        base: REGISTRY[id].base,
        units: Object.keys(REGISTRY[id].units),
      })),
    };
  }

  /** Same payload as the former `Api.convert`. */
  function convert(category, value, fromUnit, toUnit) {
    const v = Number(value);
    if (value === null || value === undefined || value === "" || Number.isNaN(v)) {
      return { ok: false, error: "invalid_number" };
    }
    try {
      const result = convertValue(String(category), v, String(fromUnit), String(toUnit));
      return { ok: true, result, category, fromUnit, toUnit, value: v };
    } catch (e) {
      return { ok: false, error: String((e && e.message) || e) };
    }
  }

  const api = { REGISTRY, CATEGORY_ORDER, convertValue, getRegistry, convert };
  global.MrAurevoXUnits = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
