# UnitConvert

A unit and currency converter for Windows: units convert on your PC, currencies use the European Central Bank's daily reference rates.

[![Latest release](https://img.shields.io/github/v/release/MrAurevo/UnitConvert?style=flat-square&label=&color=e53935)](https://github.com/MrAurevo/UnitConvert/releases/latest)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or--later-blue?style=flat-square)](LICENSE)
![Platform: Windows 10/11](https://img.shields.io/badge/platform-Windows%2010%20%7C%2011-informational?style=flat-square)

![UnitConvert](docs/screenshots/ui.png)

## Features

- **Units**: length, mass, temperature, area, volume, data (bit, B, KB, MB, GB, TB, KiB, MiB, GiB), speed and time. The factors are built in: converting units never uses the network.
- **Currencies**: about thirty currencies (EUR, USD, GBP, CHF, JPY, CNY…) with the ECB euro reference rates, fetched through the free [Frankfurter](https://frankfurter.dev) API. The last rates are cached for offline use, and a bundled snapshot works before the first download.
- Live conversion, swap, copy the result or "X = Y", and a table of common conversions for units.
- French and English interface, chosen in the app.
- No account, no API key, no telemetry.

## Download

Get the latest version from [Releases](https://github.com/MrAurevo/UnitConvert/releases/latest):

- **`UnitConvert_<version>_x64-setup.exe`**: the installer. It installs for the current user, without administrator rights, and adds a Start menu shortcut. Uninstall it from Windows Settings › Apps. To update, run the newer installer: your preferences are kept.

Release 2.2.0 also carries `UnitConvert_2.2.0_x64-setup.zip`, which holds only the same installer. It is there so that versions 2.0.2 and earlier can see the new version (see [RELEASES.md](RELEASES.md)); it will be gone from the next release.

Check the download against the SHA-256 published with the release:

```powershell
Get-FileHash .\UnitConvert_2.2.0_x64-setup.exe -Algorithm SHA256
```

```bash
sha256sum UnitConvert_2.2.0_x64-setup.exe
```

UnitConvert needs the Microsoft Edge WebView2 runtime, which Windows 10 and 11 normally include; the installer fetches it if it is missing.

> [!NOTE]
> **SmartScreen or antivirus warning?** The app is not code-signed, so Windows SmartScreen may warn about an unknown publisher, and an antivirus may flag it by mistake (false positive). Check that the file comes from the [releases](https://github.com/MrAurevo/UnitConvert/releases) and that its SHA-256 matches the one published there, then choose "More info" › "Run anyway". If it does not match, do not run it. Never turn off your antivirus for it: when in doubt, build it from source.

Requirements: Windows 10 or 11, 64-bit.

## Privacy

- No telemetry, no account, no analytics. The amounts and units you type never leave your PC.
- UnitConvert makes two kinds of network requests, both from the app itself and never from the page:
  - **exchange rates**: the first time you open the **Currencies** tab, and each time you click **Refresh**, it reads `https://api.frankfurter.dev/v1/latest`;
  - **version check** (optional): about one second after start-up it reads the latest release from `api.github.com`. Turn it off in **About**.
- When a newer version exists, a banner offers to open its release page. The app never downloads or installs anything by itself.
- Everything stays on this PC: your language and update-check choice in `%LOCALAPPDATA%\Mr-Aurevo-X\user-settings.json` (shared with other Mr-Aurevo-X apps), a skipped version in `%LOCALAPPDATA%\Mr-Aurevo-X\unitconvert-settings.json`, the rates cache in `%LOCALAPPDATA%\Mr-Aurevo-X\deviseconvert-rates.json`, the WebView2 cache in `%LOCALAPPDATA%\be.mraurevo.unitconvert\`. **About** lists these paths.

Details: [PRIVACY.md](PRIVACY.md).

### Exchange rate source

Source: European Central Bank (ECB), euro foreign exchange reference rates, obtained through the Frankfurter API. The ECB publishes these rates for information only; they are not a quote and the app is not financial advice. UnitConvert is not affiliated with or endorsed by the ECB or Frankfurter.

## Build from source

UnitConvert is a [Tauri 2](https://tauri.app) app: a Rust backend in `src-tauri/` and an HTML/JS interface in `ui/`. You need Node.js, stable Rust (MSVC toolchain) and the WebView2 runtime.

```powershell
npm ci
npm test
cd src-tauri
cargo test
cd ..
npm run desktop
```

Installer (NSIS):

```powershell
.\Build.cmd
```

`Build.cmd` runs the tests, then `npx tauri build --bundles nsis`. The installer lands in `src-tauri\target\release\bundle\nsis\`, and the app itself is `src-tauri\target\release\unitconvert.exe`. `Lancer.cmd` starts the local release build if present, otherwise dev mode.

`npm test` checks that `ui/units.js` gives exactly the same results as the former Python version (`tests/fixtures/python-units.json`) and that French and English have the same translation keys. `ui/tauri-bridge.js` exposes the Rust commands to the interface; see [docs/MIGRATION-TAURI.md](docs/MIGRATION-TAURI.md). `ui/vendor/pc-command-kit/` is a copy of the Mr-Aurevo-X UI kit; `ui/legal/` holds the legal texts shown in **About**. More: [RELEASES.md](RELEASES.md), [ISOLATION.md](ISOLATION.md).

### Legacy Python version

Versions up to 2.0.2 were built with Python, pywebview and PyInstaller. That code is no longer in the repository; it stays in the Git history and in the releases up to v2.0.2. `tests/fixtures/python-units.json` keeps the results it produced, as the reference for the unit tests.

## Support the project

If UnitConvert is useful to you, you can support the author: https://mraurevo.com/#support. Donations are voluntary, not a license fee, and buy no support, update or right; see [TERMS.md](TERMS.md).

## Security

Please report vulnerabilities privately: see [SECURITY.md](SECURITY.md).

## Contributing

Issues are welcome (bugs, ideas); pull requests are not accepted. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Disclaimer

> [!IMPORTANT]
> **Provided as is, without warranty of any kind.** You use it at your own risk. To the extent permitted by law, the author is not liable for any damage or loss of data.
>
> **The only official downloads are the [releases of this repository](https://github.com/MrAurevo/UnitConvert/releases).** The author is not responsible for copies, modified versions or downloads offered anywhere else.

## License

UnitConvert is free software under the GNU General Public License, version 3 or later: GPL-3.0-or-later, see [LICENSE](LICENSE) (unofficial French summary: [LICENSE.fr.md](LICENSE.fr.md)). Third-party components are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md); name and logo in [TRADEMARK.md](TRADEMARK.md).

Versions 2.1.1 and earlier were released under the PolyForm Noncommercial License 1.0.0 and stay under that licence.

---

https://mraurevo.com
