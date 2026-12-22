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

test("swapping currencies reinjects the raw result, whatever the display language", () => {
  const state = { currencyFrom: "EUR", currencyTo: "USD", currencyResult: 1234.5678912 };
  const el = { result: { value: "1,234.5679" }, amount: { value: "1000" } };
  const swap = new Function("state", "el", "renderCurrencySelects", "convertCurrency", `${fn("swapCurrency")}; return swapCurrency;`)(
    state, el, () => {}, () => {},
  );
  swap();
  assert.equal(state.currencyFrom, "USD");
  assert.equal(state.currencyTo, "EUR");
  assert.equal(Number(el.amount.value), 1234.5678912);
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
