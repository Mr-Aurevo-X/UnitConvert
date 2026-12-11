// Copyright (c) 2026 Mr-Aurevo-X. All rights reserved.
// SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
// JS port (ui/units.js) must give the exact same doubles as the legacy Python host.
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");

const units = require(path.join(__dirname, "..", "ui", "units.js"));
const fixture = JSON.parse(fs.readFileSync(path.join(__dirname, "fixtures", "python-units.json"), "utf8"));

test("registry identical to Python get_registry", () => {
  assert.deepEqual(units.getRegistry(), fixture.registry);
});

test("every conversion identical bit for bit", () => {
  let n = 0;
  for (const [cat, v, from, to, expected] of fixture.cases) {
    const res = units.convert(cat, v, from, to);
    assert.ok(res.ok, `${cat} ${from}->${to}`);
    assert.ok(Object.is(res.result, expected), `${cat} ${v} ${from}->${to}: ${res.result} !== ${expected}`);
    n++;
  }
  assert.ok(n > 10000);
});

test("errors match Python messages", () => {
  assert.deepEqual(units.convert("nope", 1, "m", "km"), { ok: false, error: "unknown category: nope" });
  assert.deepEqual(units.convert("length", 1, "m", "kg"), { ok: false, error: "unknown unit" });
  assert.equal(units.convert("length", "abc", "m", "km").error, "invalid_number");
});
