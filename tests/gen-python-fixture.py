# Copyright (c) 2026 Mr-Aurevo-X. All rights reserved.
# SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
"""Dump the legacy Python host's unit conversions to tests/fixtures/python-units.json.

Run from the repo root:  python -I tests/gen-python-fixture.py
The JSON is the reference for tests/units.test.js (JS port must match bit for bit).
"""
import json
import sys
import types
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HOST = ROOT / "_legacy-python" / "host"
sys.modules["webview"] = types.ModuleType("webview")  # host.py imports pywebview at load
sys.path.insert(0, str(HOST))
import host  # noqa: E402

VALUES = [0, 1, -1, 2.5, 100, 1234.5678, 1e-7, 1e12, -40, 98.6, 0.1, 3.14159, 1e15, 12345678901234]
cases = []
for cat in host.CATEGORY_ORDER:
    units = list(host.REGISTRY[cat]["units"].keys())
    for f in units:
        for t in units:
            for v in VALUES:
                r = host.convert_value(cat, float(v), f, t)
                cases.append([cat, v, f, t, r])
registry = host.Api.get_registry(None)
out = {"registry": registry, "cases": cases}
(ROOT / "tests" / "fixtures" / "python-units.json").write_text(json.dumps(out, ensure_ascii=False) + "\n", encoding="utf-8")
print(f"{len(cases)} cases")
