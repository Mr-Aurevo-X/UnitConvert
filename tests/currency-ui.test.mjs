// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Mr-Aurevo-X
// Currency swap and rate refresh, run against doubles of the page.
// Run: npm test

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = readFileSync(join(root, "ui", "app.js"), "utf8").replace(/\r\n/g, "\n");

// Source of `[async ]function <name>(...) { ... }` (two-space indented, as in app.js).
function fn(name) {
  const m = new RegExp(`^  (?:async )?function ${name}\\(`, "m").exec(src);
  assert.ok(m, `function ${name} not found`);
  const end = src.indexOf("\n  }\n", m.index);
  return src.slice(m.index, end + 4);
}

// The page with both converters, on doubles of the fields.
function page({ suiteLang = "en", rates = { EUR: 1, USD: 1.08, JPY: 163.2 } } = {}) {
  const field = () => ({ value: "", textContent: "" });
  const el = Object.fromEntries(
    ["amount", "result", "convFormulaCurrency", "fromValue", "toValue", "convFormula"].map((k) => [k, field()]),
  );
  const state = { currencyFrom: "EUR", currencyTo: "USD", rates, category: "length", fromUnit: "m", toUnit: "ft" };
  const api = { convert: async (c, v, f, to) => ({ ok: true, result: f === "m" ? v / 0.3048 : v * 0.3048 }) };
  const names = ["formatMoney", "formatNum", "localDecimal", "shownNumber", "typedOrExact", "convertCurrency", "swapCurrency", "convertUnits", "swapUnits"];
  const made = new Function(
    "suiteLang", "el", "state", "t", "setStatus", "apiReady", "currentCat", "renderCommon", "renderUnitSelects", "renderCurrencySelects",
    `${names.map(fn).join("\n")}\nreturn { ${names.join(", ")} };`,
  )(suiteLang, el, state, (k) => k, () => {}, async () => api, () => ({}), () => {}, () => {}, () => {});
  return { el, state, ...made };
}

test("swapping currencies keeps the exact result, whatever the display language", () => {
  for (const suiteLang of ["en", "fr"]) {
    const p = page({ suiteLang });
    p.el.amount.value = "1234.5";
    p.convertCurrency();
    p.swapCurrency();
    assert.equal(p.state.currencyFrom, "USD");
    assert.equal(p.el.amount.value, suiteLang === "fr" ? "1333,26" : "1333.26");
    assert.equal(p.state.currencyResult.toFixed(6), "1234.500000");
  }
});

test("a swap shows a short number and many swaps do not drift", () => {
  const p = page();
  p.state.currencyFrom = "JPY";
  p.el.amount.value = "100";
  p.convertCurrency();
  p.swapCurrency();
  assert.equal(p.el.amount.value, "0.661765");
  assert.equal(Math.round(p.state.currencyResult * 1e6) / 1e6, 100);
  for (let i = 0; i < 101; i++) p.swapCurrency();
  assert.equal(p.el.amount.value, "100");
});

test("a number typed by hand counts as typed, even when it looks like the one of the swap", () => {
  const listeners = src.slice(src.indexOf('el.fromValue.addEventListener("input"'));
  assert.match(listeners, /el\.fromValue\.addEventListener\("input", \(\) => \{ state\.swappedUnits = null; convertUnits\(\); \}\)/);
  assert.match(listeners, /el\.amount\.addEventListener\("input", \(\) => \{ state\.swappedCurrency = null; convertCurrency\(\); \}\)/);
  const p = page();
  assert.equal(p.typedOrExact("0.66", { text: "0.66", value: 0.6601 }), 0.6601);
  assert.equal(p.typedOrExact("0.66", null), 0.66);
  assert.equal(p.typedOrExact("0.67", { text: "0.66", value: 0.6601 }), 0.67);
});

test("a result that is not a number is never put in the amount field", () => {
  const p = page();
  p.el.amount.value = "1e999";
  p.convertCurrency();
  p.swapCurrency();
  assert.equal(p.el.amount.value, "1e999");
});

test("swapping units there and back gives the number typed", async () => {
  const p = page();
  p.el.fromValue.value = "1";
  await p.convertUnits();
  p.swapUnits();
  await p.convertUnits();
  assert.equal(p.el.toValue.value, "1");
  p.swapUnits();
  await p.convertUnits();
  assert.equal(p.el.fromValue.value, "1");
});

test("units follow the decimal separator of the display language, also after a swap", async () => {
  for (const [suiteLang, shown] of [["fr", "3,28083989501"], ["en", "3.28083989501"]]) {
    const p = page({ suiteLang });
    p.el.fromValue.value = "1";
    await p.convertUnits();
    assert.equal(p.el.toValue.value, shown);
    p.swapUnits();
    await p.convertUnits();
    assert.equal(p.el.fromValue.value, shown);
    assert.equal(p.el.toValue.value, "1");
  }
});

test("a failed rate refresh says so instead of going back to ready", async () => {
  const statuses = [];
  const state = { currencyDate: "2025-06-02" };
  const el = { btnRefresh: { disabled: false } };
  const t = (k) => ({ ready: "READY", refreshing: "REFRESHING", refreshFailed: "FAILED {date}" })[k];
  const api = { refresh_rates: async () => ({ ok: true, refreshed: false, error: "network" }) };
  const refresh = new Function(
    "apiReady", "el", "setStatus", "t", "applyCurrencyState", "renderCurrencySelects", "convertCurrency", "state",
    `${fn("refreshFailedText")}\n${fn("refreshRates")}; return refreshRates;`,
  )(async () => api, el, (s) => statuses.push(s), t, () => {}, () => {}, () => {}, state);
  await refresh();
  assert.equal(statuses.at(-1), "FAILED 2025-06-02");
  assert.equal(el.btnRefresh.disabled, false);
});
