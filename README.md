# UnitConvert

**[Download the installer (latest release)](https://github.com/Mr-Aurevo-X/UnitConvert/releases/latest)** · **[All releases](https://github.com/Mr-Aurevo-X/UnitConvert/releases)**

> Windows installer `UnitConvert_<version>_x64-setup.exe` (NSIS). Open [Releases](https://github.com/Mr-Aurevo-X/UnitConvert/releases) if the right-sidebar "Releases" link is scrolled away — downloads are **not** under "Tags".

**© 2026 Mr-Aurevo-X — UnitConvert — 100% local — free — updates not guaranteed**

Convertisseur d'unités et de devises — unités 100 % locales, devises via Frankfurter (ex-DeviseConvert).  
Multi-category unit + currency converter — units 100% local, currencies via Frankfurter (ex-DeviseConvert).

## Capture d'écran / Screenshot

![UnitConvert](docs/screenshots/ui.png)

## Download / Téléchargement

- **Installeur / Installer:** `UnitConvert_<version>_x64-setup.exe` sur la [dernière release](https://github.com/Mr-Aurevo-X/UnitConvert/releases/latest)
- **Release notes / all versions:** [github.com/Mr-Aurevo-X/UnitConvert/releases](https://github.com/Mr-Aurevo-X/UnitConvert/releases)

Lancer le `*-setup.exe` : installation par utilisateur (pas besoin d'admin), raccourci menu Démarrer, désinstallation via Paramètres Windows › Applications.  
Run the `*-setup.exe`: per-user install (no admin), Start menu shortcut, uninstall from Windows Settings › Apps.

Depuis le passage à Tauri, l'app utilise WebView2, déjà présent sur Windows 10/11 ; l'installeur le télécharge si besoin.  
Since the move to Tauri the app uses WebView2, already present on Windows 10/11; the installer fetches it if missing.

Windows peut afficher « potentiellement dangereux » : les binaires ne sont pas signés Authenticode (pas de certificat éditeur payant). C’est un avertissement de réputation SmartScreen, pas un verdict antivirus.  
Windows may flag the app as potentially unsafe: binaries are not Authenticode-signed (no paid publisher certificate). That is a SmartScreen reputation warning, not an antivirus verdict.

## Fonctions / Features (v1.2)

- **Unités** : longueur, masse, température, surface, volume, données (bit/B/KB/MB/GB/TB + KiB/MiB/GiB), vitesse, temps
- **Devises** (ex-DeviseConvert) : EUR, USD, GBP, CHF, JPY, CNY… — taux BCE via Frankfurter, cache hors ligne (`deviseconvert-rates.json`)
- Onglets **Unités | Devises** ; conversion live, inversion, copie ; table « conversions courantes » (unités)
- **Unités 100 % locales** — facteurs embarqués, aucun réseau pour convertir
- **Devises** — réseau optionnel pour actualiser les taux ; cache local pour usage hors ligne

## Legal / Légal

| FR | EN |
|:--|:--|
| **100 % gratuit** | **100% free** |
| **Unités 100 % locales** — aucun cloud, aucune télémétrie | **Units 100% local** — no cloud, no telemetry |
| **Devises** — taux indicatifs BCE via Frankfurter (HTTPS), cache local | **Currencies** — indicative ECB rates via Frankfurter (HTTPS), local cache |
| **Mise à jour non garantie** — pas d’obligation / pas de SLA ; l’app *peut* vérifier GitHub Releases | **Updates not guaranteed** — no obligation / no SLA; the app *can* check GitHub Releases |
| **Copyright © 2026 Mr-Aurevo-X** — tous droits réservés | **Copyright © 2026 Mr-Aurevo-X** — all rights reserved |

Licence : **proprietary / all rights reserved** (voir `LICENSE`).  
Redistribution, reverse engineering ou suppression des mentions de copyright **interdits** sans accord écrit.

## Lancer / Build (Tauri v2)

Prérequis dev : Rust (stable), Node.js, WebView2.

| Fichier | Usage |
|:--|:--|
| `Build.cmd` | Sync du kit UI, `npm install` si besoin, tests de parité unités, puis `tauri build --bundles nsis` → `src-tauri\target\release\bundle\nsis\UnitConvert_<version>_x64-setup.exe` |
| `Lancer.cmd` | Lance `src-tauri\target\release\unitconvert.exe` s'il existe, sinon `tauri dev` |
| `npm test` | Vérifie que `ui/units.js` donne exactement les mêmes résultats que l'ancien host Python (`tests/fixtures/python-units.json`) |

```powershell
npm install
npm run desktop     # dev (tauri dev)
.\Build.cmd        # installeur NSIS
```

Pour publier une màj : bumper `VERSION`, `package.json`, `src-tauri/Cargo.toml` et `src-tauri/tauri.conf.json` (même numéro), `Build.cmd`, puis créer une **GitHub Release** avec l’asset `*-setup.exe`. Le bandeau de mise à jour ouvre la page de release (pas de remplacement in-app).

Architecture : l'UI (`ui/`) est servie telle quelle par Tauri ; `ui/tauri-bridge.js` recrée l'ancienne API `pywebview.api` au-dessus des commandes Rust (`src-tauri/src`). Détail fonction par fonction : [`docs/MIGRATION-TAURI.md`](docs/MIGRATION-TAURI.md). L'ancien host Python est conservé pour référence dans `_legacy-python/`.

## Version & mises à jour (optionnel)

- Fichier version : `VERSION` à la racine (embarqué dans le binaire au build).
- Au démarrage, vérif. **non bloquante** de `https://api.github.com/repos/Mr-Aurevo-X/UnitConvert/releases/latest`.
- Appels réseau optionnels (faits par le binaire, jamais par la page) : taux devises Frankfurter (BCE) + vérif. GitHub Releases (désactivable dans **À propos**). Unités 100 % locales.

## UI kit

Chrome propriétaire : SoT `Dev Central Tree\02_Shared_Infrastructure\UI-proprietaire\` → `ui\vendor\pc-command-kit`  
Sync : `.\scripts\Sync-All-UiKit.ps1` depuis la racine Dev Central Tree (**ne pas** éditer le vendor à la main).

## Stack

Tauri v2 (Rust + WebView2) · installeur NSIS · HTML/JS · PC Command kit

## Soutien / Support

Coups de pouce volontaires · optional tips (app remains free) :

[![Crypto](https://img.shields.io/badge/Crypto-dons_·_tips-f7931a?style=for-the-badge&logo=bitcoin&logoColor=050807&labelColor=050807)](https://github.com/Mr-Aurevo-X#user-content-support)

---

Rêvée par **Mr-Aurevo-X**. Cursor a réalisé le rêve.

[Discord](https://discord.com/users/406891052516114442) · [Crypto tips](https://github.com/Mr-Aurevo-X#user-content-support)
