/**
 * Copyright (c) 2026 Mr-Aurevo-X. All rights reserved.
 * SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
 * Author: Mr-Aurevo-X · https://github.com/Mr-Aurevo-X
 */
/**
 * Tauri bridge: rebuilds `window.pywebview.api` (the API the former Python host exposed)
 * on top of Tauri commands, so app.js / suite-boot.js / hub-chrome.js / support-crypto.js
 * and the shared pc-command-kit keep working unchanged.
 * - units: pure JS (units.js)
 * - currency, settings, update check, links, window chrome: Rust commands (src-tauri)
 * - clipboard: navigator.clipboard
 * Outside Tauri (plain browser) this file does nothing.
 * Load order: units.js, tauri-bridge.js, then the other scripts.
 */
(function (global) {
  "use strict";

  const tauri = global.__TAURI__;
  if (!tauri || !tauri.core || typeof tauri.core.invoke !== "function") return;
  const invoke = tauri.core.invoke;
  const units = global.MrAurevoXUnits;

  async function copyToClipboard(text) {
    const value = typeof text === "string" ? text : String(text == null ? "" : text);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
        return { ok: true };
      }
    } catch (_) { /* fall through */ }
    try {
      const tmp = document.createElement("textarea");
      tmp.value = value;
      tmp.setAttribute("readonly", "");
      tmp.style.position = "fixed";
      tmp.style.left = "-9999px";
      document.body.appendChild(tmp);
      tmp.select();
      const ok = document.execCommand("copy");
      tmp.remove();
      return ok ? { ok: true } : { ok: false, error: "copy failed" };
    } catch (e) {
      return { ok: false, error: String((e && e.message) || e) };
    }
  }

  let lastCurrency = null;
  const keepCurrency = (s) => {
    if (s && s.ok) lastCurrency = s;
    return s;
  };

  const api = {
    // --- units (pure JS) ---
    get_registry: async () => units.getRegistry(),
    convert: async (category = "length", value = 0, fromUnit = "", toUnit = "") =>
      units.convert(category, value, fromUnit, toUnit),

    // --- currency (Rust: Frankfurter + cache) ---
    get_currency_state: () => invoke("get_currency_state").then(keepCurrency),
    get_state: () => invoke("get_currency_state").then(keepCurrency),
    refresh_rates: () => invoke("refresh_rates").then(keepCurrency),
    refresh: () => invoke("refresh_rates").then(keepCurrency),
    convert_currency: async (amount = 0, fromCode = "EUR", toCode = "USD") => {
      const amt = Number(amount);
      if (amount === null || amount === "" || Number.isNaN(amt)) return { ok: false, error: "invalid_amount" };
      const s = lastCurrency || keepCurrency(await invoke("get_currency_state"));
      const rates = (s && s.rates) || {};
      const f = String(fromCode).toUpperCase();
      const to = String(toCode).toUpperCase();
      if (rates[f] == null || rates[to] == null) return { ok: false, error: "unknown_currency" };
      const result = (amt / rates[f]) * rates[to];
      const rate = (1.0 / rates[f]) * rates[to];
      return { ok: true, result, rate, fromCode: f, toCode: to, amount: amt, date: s.date, source: s.source || "snapshot" };
    },

    // --- suite settings ---
    get_suite_settings: () => invoke("get_suite_settings"),
    get_suite_accent: () => invoke("get_suite_settings").then((s) => ({ ok: true, accent: s.accent })),
    get_suite_language: () => invoke("get_suite_settings").then((s) => ({ ok: true, language: s.language })),
    get_suite_theme: () => invoke("get_suite_settings").then((s) => ({ ok: true, theme: s.theme })),
    set_suite_language: (lang = "fr") => invoke("set_suite_language", { lang: String(lang || "") }),

    // --- version / update check (read-only) ---
    get_version: () => invoke("get_version"),
    get_update_prefs: () => invoke("get_update_prefs"),
    set_update_check_pref: (enabled = true) => invoke("set_update_check_pref", { enabled: !!enabled }),
    set_check_updates: (enabled = true) => invoke("set_update_check_pref", { enabled: !!enabled }),
    check_for_update: () => invoke("check_for_update"),
    dismiss_update: (version = "") => invoke("dismiss_update", { version: String(version || "") }),
    open_release_page: (url = "") => invoke("open_release_page", { url: String(url || "") }),
    // In-app exe replacement is gone: updates ship as a new *-setup.exe (NSIS).
    apply_update: async () => ({ ok: false, applied: false, error: "installer_only" }),
    set_auto_update: async () => ({ ok: true, autoUpdate: false }),

    // --- about / support ---
    get_about_local_paths: () => invoke("get_about_local_paths"),
    open_support_url: (kind = "") => invoke("open_support_url", { kind: String(kind || "") }),
    list_crypto_donations: () => invoke("list_crypto_donations"),
    copy_crypto_address: async (assetId = "") => {
      const key = String(assetId || "").trim().toLowerCase();
      if (!key) return { ok: false, error: "missing asset id" };
      const res = await invoke("list_crypto_donations");
      const row = ((res && res.assets) || []).find((a) => a.id === key);
      if (!row) return { ok: false, error: `unknown asset: ${assetId}` };
      const out = await copyToClipboard(row.address);
      return { ...out, asset: key };
    },
    copy_text: (text = "") => copyToClipboard(text),

    // --- frameless window chrome (hub-chrome.js) ---
    window_minimize: () => invoke("window_minimize"),
    window_toggle_maximize: () => invoke("window_toggle_maximize"),
    window_close: () => invoke("window_close"),
    window_start_drag: () => invoke("window_start_drag"),
    window_start_resize: (edge = "right") => invoke("window_start_resize", { edge: String(edge || "right") }),
    // ok:false -> hub-chrome.js falls back to native resize (window_start_resize).
    get_window_bounds: async () => ({ ok: false, error: "native_resize" }),
    set_window_bounds: async () => ({ ok: false, error: "native_resize" }),
  };

  global.pywebview = { api, platform: "tauri" };
  const fire = () => {
    try {
      global.dispatchEvent(new Event("pywebviewready"));
    } catch (_) { /* ignore */ }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fire, { once: true });
  else fire();
})(typeof window !== "undefined" ? window : globalThis);
