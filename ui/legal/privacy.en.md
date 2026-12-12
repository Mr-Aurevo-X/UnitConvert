Privacy — UnitConvert

Publisher: Mr-Aurevo-X · Product: UnitConvert

UnitConvert converts units and currencies on your computer. No account, no analytics, no telemetry, no crash reporting. Mr-Aurevo-X runs no server and receives nothing from the app.

1. Network
Unit conversions never use the network. The app itself (its Rust side, never the page) makes only these requests:
- Exchange rates: the first time you open the Currencies tab after start-up, then each time you click "Refresh": GET https://api.frankfurter.dev/v1/latest. Frankfurter (free open-source exchange-rate API, https://frankfurter.dev) receives your IP address and the header "User-Agent: UnitConvert/<version> (+https://github.com/Mr-Aurevo-X/UnitConvert)". No amount, no currency choice, no identifier.
- Version check, only if "Check for new versions on GitHub" is on in About (on by default): about one second after start-up, GET https://api.github.com/repos/Mr-Aurevo-X/UnitConvert/releases/latest. GitHub (Microsoft) receives your IP address and the same User-Agent header. No identifier.
Untick the option in About to turn the check off. If you never open the Currencies tab, no rate is requested.
The amounts and values you type are never sent.
Links you click open in your browser and are governed by those sites' policies: "Open on GitHub" (github.com), "Discord" (discord.com). "Crypto tips" opens nothing: the address you choose is copied to the clipboard.

Rate source: European Central Bank (ECB), euro reference rates, through Frankfurter. Published once per working day, indicative, not financial advice. Offline, the app uses the last rates it saved, or rates bundled with the app (dated in the app).

2. What is stored on this PC
- Language and update-check choice (file shared with the other Mr-Aurevo-X apps; UnitConvert also reads the accent colour and theme from it): %LOCALAPPDATA%\Mr-Aurevo-X\user-settings.json
- Version skipped in the update banner: %LOCALAPPDATA%\Mr-Aurevo-X\unitconvert-settings.json
- Last rates received (offline cache): %LOCALAPPDATA%\Mr-Aurevo-X\deviseconvert-rates.json
- WebView2 engine cache: %LOCALAPPDATA%\be.mraurevo.unitconvert\
- Result you copy: the Windows clipboard
UnitConvert keeps no history of conversions. The "Local paths" section of About lists these locations.

3. Erase everything
1) Uninstall UnitConvert (Windows Settings › Apps) or delete the portable UnitConvert.exe.
2) Delete %LOCALAPPDATA%\be.mraurevo.unitconvert\, %LOCALAPPDATA%\Mr-Aurevo-X\unitconvert-settings.json and %LOCALAPPDATA%\Mr-Aurevo-X\deviseconvert-rates.json.
3) Delete %LOCALAPPDATA%\Mr-Aurevo-X\user-settings.json only if no other Mr-Aurevo-X app still uses it.

4. Contact
https://github.com/Mr-Aurevo-X/UnitConvert/issues (public); security problems: SECURITY.md (private).
