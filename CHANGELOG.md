# Changelog

## 2.2.6

- About shows the project's new address: github.com/MrAurevo/UnitConvert.

Windows builds are not code-signed; SmartScreen may warn. Each asset is listed with its SHA-256 in `SHA256SUMS.txt`.

## 2.2.5

- The title bar shows the app name and version.
- The author's name is now shown as Mr-Aurevo.
- Updates: release pages are also accepted from the project's new GitHub home, MrAurevo. Install this version so that the
  "Open on GitHub" button of an update notice keeps working after the move; earlier versions refuse the new address.

Windows builds are not code-signed; SmartScreen may warn. Each asset is listed with its SHA-256 in `SHA256SUMS.txt`.

## 2.2.4

- New app icon.
- Results use the decimal separator of the display language.

Windows builds are not code-signed; SmartScreen may warn. Each asset is listed with its SHA-256 in `SHA256SUMS.txt`.

## 2.2.3

- **Currencies: swapping the two currencies now carries the right amount.** In English, when the result was 1,000 or
  more, the swap kept the old amount instead of the result; a very small result became 0.00. Swapping back and forth no
  longer changes the amount, for currencies and for units.
- Currencies: when the rates cannot be refreshed, the app now says so and gives the date of the rates it keeps using,
  instead of just showing "Ready".

Windows builds are not code-signed; SmartScreen may warn. Each asset is listed with its SHA-256 in `SHA256SUMS.txt`.

## 2.2.2

Security patch release.

- Security: values shown in the interface are escaped before display, as protection against HTML injection.
- Crypto tips: the dialog now works the same way in every app; the Discord and tips buttons no longer open twice per click; XRP and XLM are shown with no destination tag or memo.

Windows builds are not code-signed; SmartScreen may warn. Each asset is listed with its SHA-256 in `SHA256SUMS.txt`.

## 2.2.1

- About and the shared interface files carry the GPL notice; the window resize edges no longer get in the way of the window buttons, and dialogs are centred.
- English: "Copy URL".
- Legal: the in-app terms now say they are governed by Belgian law, like `TERMS.md`.

Windows builds are not code-signed; SmartScreen may warn. Each asset is listed with its SHA-256 in `SHA256SUMS.txt`.

## 2.2.0

- License changed to GPL-3.0-or-later. Versions 2.1.1 and earlier stay under the PolyForm Noncommercial License 1.0.0.
- New legal files: `SECURITY.md` (private vulnerability reporting), `THIRD_PARTY_NOTICES.md`, `LICENSE.fr.md` (unofficial French summary), rewritten `TERMS.md`, `PRIVACY.md`, `TRADEMARK.md` and `NOTICE`. The installer shows the GPL and ships `LICENSE`, `NOTICE`, `THIRD_PARTY_NOTICES.md` and `TRADEMARK.md`.
- Exchange rates: the European Central Bank is credited as the source in the app, `PRIVACY.md`, `NOTICE` and the README. Rates are fetched from `api.frankfurter.dev` directly (the old `api.frankfurter.app` address only redirected there).
- Both network requests now send `User-Agent: UnitConvert/<version> (+https://github.com/Mr-Aurevo-X/UnitConvert)`; a `GITHUB_TOKEN` found in the environment is never sent any more.
- About: source code link, GPL notice and "provided as is, without warranty".
- Crypto tips window: donation terms shown (voluntary, not a license fee, no refund, check address and network); XRP marked "no destination tag", XLM "no memo".
- French and English everywhere: window buttons, swap buttons, tooltips, accessibility labels, the crypto tips button, error messages and currency names now follow the language switch; a test checks that both languages have the same keys.
- Window: the resize edges no longer cover the window buttons, a maximised window cannot be resized from its edges, dialogs are centred.
- Fix: the Discord and crypto tips buttons opened their target twice per click.
- Issues are welcome; pull requests are not accepted (issue templates added, the auto-close workflow removed).
- The build script no longer syncs the UI kit from a folder outside the repository.
- The binaries no longer contain the builder's user folder (source paths are remapped at build time).
- The former Python version (`_legacy-python/`) is removed from the repository; it stays in the Git history and in the releases up to v2.0.2.

## 2.1.1 and earlier

See the [GitHub Releases](https://github.com/Mr-Aurevo-X/UnitConvert/releases).
