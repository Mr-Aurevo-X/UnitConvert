# Privacy — UnitConvert

Publisher: Mr-Aurevo-X · Product: UnitConvert

UnitConvert converts units and currencies on your computer. It has no account, no analytics,
no telemetry and no crash reporting. Mr-Aurevo-X runs no server and receives nothing from the
app.

## 1. Network

Unit conversions never use the network. The app itself (its Rust side, never the page) makes
only these requests:

| When | Request | Who receives it | What is sent |
|---|---|---|---|
| The first time you open the **Currencies** tab after start-up, and each time you click **Refresh** | `GET https://api.frankfurter.dev/v1/latest` | Frankfurter, a free open-source exchange-rate API (<https://frankfurter.dev>) | Your IP address and the header `User-Agent: UnitConvert/<version> (+https://github.com/Mr-Aurevo-X/UnitConvert)`. No amount, no currency choice, no identifier. |
| About one second after start-up, **only if** "Check for new versions on GitHub" is on in **About** (on by default) | `GET https://api.github.com/repos/Mr-Aurevo-X/UnitConvert/releases/latest` | GitHub (Microsoft) | Your IP address and the same `User-Agent` header. No identifier. |

Turn the version check off in **About**. If you never open the Currencies tab, UnitConvert
makes no rate request.

The amounts and values you type are never sent anywhere.

Links you click open in your default browser and are then governed by those sites' own
policies:

- **Open on GitHub** (update banner): the release page on `github.com`;
- **Discord**: `discord.com`;
- **Crypto tips**: nothing is opened; the address you choose is copied to the clipboard.

### Exchange rate source

The rates are the euro foreign exchange reference rates of the **European Central Bank (ECB)**,
fetched through Frankfurter. Source: European Central Bank, via <https://frankfurter.dev>. They
are published once per working day, are **indicative only** and are **not financial advice**.
When the app cannot reach Frankfurter, it uses the last rates it saved, or rates bundled with
the app (dated in the app).

## 2. What is stored on this PC

| What | Where |
|---|---|
| Language, update-check choice (shared with other Mr-Aurevo-X apps; UnitConvert also reads the accent colour and theme from it) | `%LOCALAPPDATA%\Mr-Aurevo-X\user-settings.json` |
| A version you chose to skip in the update banner | `%LOCALAPPDATA%\Mr-Aurevo-X\unitconvert-settings.json` |
| Last exchange rates received (offline cache) | `%LOCALAPPDATA%\Mr-Aurevo-X\deviseconvert-rates.json` |
| Cache of the WebView2 browser engine | `%LOCALAPPDATA%\be.mraurevo.unitconvert\` |
| Result you copy | The Windows clipboard |

UnitConvert keeps no history of your conversions. **About** lists the paths above.

## 3. How to erase everything

1. Uninstall UnitConvert from Windows Settings › Apps (or delete the portable `UnitConvert.exe`).
2. Delete `%LOCALAPPDATA%\be.mraurevo.unitconvert\`,
   `%LOCALAPPDATA%\Mr-Aurevo-X\unitconvert-settings.json` and
   `%LOCALAPPDATA%\Mr-Aurevo-X\deviseconvert-rates.json`.
3. Delete `%LOCALAPPDATA%\Mr-Aurevo-X\user-settings.json` only if no other Mr-Aurevo-X app
   still uses it.

## 4. Contact

<https://github.com/Mr-Aurevo-X/UnitConvert/issues> (public) or, for security problems,
[SECURITY.md](SECURITY.md) (private).
