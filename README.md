# UnitConvert

[![License: PolyForm Noncommercial 1.0.0](https://img.shields.io/badge/license-PolyForm%20Noncommercial%201.0.0-blue)](LICENSE)

**[Download the installer (latest release)](https://github.com/Mr-Aurevo-X/UnitConvert/releases/latest)** · **[All releases](https://github.com/Mr-Aurevo-X/UnitConvert/releases)**

Unit and currency converter for Windows. Unit conversions run 100% locally; currency rates come from the Frankfurter API (ECB reference rates) with an offline cache. UnitConvert replaces the former DeviseConvert app.

![UnitConvert](docs/screenshots/ui.png)

## Download

- **Installer:** `UnitConvert_<version>_x64-setup.exe` on the [latest release](https://github.com/Mr-Aurevo-X/UnitConvert/releases/latest). Downloads are under **Releases**, not under "Tags".
- Per-user install (no admin rights), Start menu and desktop shortcuts, uninstall from Windows Settings › Apps.
- The app uses Microsoft Edge WebView2, already present on Windows 10 and 11. The installer fetches it if it is missing.

Windows may flag the app as potentially unsafe: the binaries are not Authenticode-signed (no paid publisher certificate). That is a SmartScreen reputation warning, not an antivirus verdict.

## Features (v2.1)

- **Units:** length, mass, temperature, area, volume, data (bit, B, KB, MB, GB, TB, plus KiB, MiB, GiB), speed, time.
- **Currencies:** EUR, USD, GBP, CHF, JPY, CNY and more, with ECB reference rates from Frankfurter. Rates are cached locally for offline use.
- **Units** and **Currencies** tabs, live conversion, swap, copy, and a table of common conversions for units.
- Unit factors are built in: no network is used to convert units.
- French and English interface, Void Glow theme, frameless window.

## Privacy and network

- No account, no cloud, no telemetry.
- Optional network calls, made by the app binary and never by the page: Frankfurter currency rates, and a check of GitHub Releases for a newer version. The update check can be turned off in **About**.
- Updates are not guaranteed. The update banner only opens the release page; the app never replaces itself.

## Build from source (Tauri v2)

Requirements: Rust (stable), Node.js, WebView2.

| File | Use |
|:--|:--|
| `Build.cmd` | Syncs the UI kit, runs `npm install` if needed and the unit parity tests, then `tauri build --bundles nsis`. The installer lands in `src-tauri\target\release\bundle\nsis\`. |
| `Lancer.cmd` | Runs `src-tauri\target\release\unitconvert.exe` if it exists, otherwise `tauri dev`. |
| `npm test` | Checks that `ui/units.js` gives exactly the same results as the former Python host (`tests/fixtures/python-units.json`). |

```powershell
npm install
npm run desktop     # dev (tauri dev)
.\Build.cmd         # NSIS installer
```

To publish an update: bump `VERSION`, `package.json`, `src-tauri/Cargo.toml` and `src-tauri/tauri.conf.json` to the same number, run `Build.cmd`, then create a GitHub Release with the `*-setup.exe` asset.

Architecture: Tauri serves the UI in `ui/` as is. `ui/tauri-bridge.js` rebuilds the former `pywebview.api` on top of the Rust commands in `src-tauri/src`. See [`docs/MIGRATION-TAURI.md`](docs/MIGRATION-TAURI.md) for the function-by-function mapping. The former Python host is kept for reference in `_legacy-python/`.

The window chrome comes from the shared PC Command UI kit in `ui/vendor/pc-command-kit`. Do not edit it by hand: it is synced from the kit's source.

## Stack

Tauri v2 (Rust + WebView2) · NSIS installer · HTML/JS · PC Command UI kit

## Support

Optional tips, the app stays free:

[![Crypto](https://img.shields.io/badge/Crypto-tips-f7931a?style=for-the-badge&logo=bitcoin&logoColor=050807&labelColor=050807)](https://github.com/Mr-Aurevo-X#user-content-support) · [Discord](https://discord.com/users/406891052516114442)

## License

UnitConvert is licensed under the [PolyForm Noncommercial License 1.0.0](LICENSE). See also [NOTICE](NOTICE) and [TRADEMARK.md](TRADEMARK.md).

Copyright (c) 2026 Mr-Aurevo-X.
