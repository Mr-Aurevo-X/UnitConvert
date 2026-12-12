# UnitConvert : migration Python (pywebview + PyInstaller) vers Tauri v2 + NSIS

But : remplacer le host Python (`host/`) par un host Rust/Tauri v2, réutiliser `ui/` tel quel,
distribuer un installeur NSIS (`*-setup.exe`) comme GamingView, PluriView, BlackBox, FrameScope.

## Principe

L'UI appelle `window.pywebview.api.<méthode>()` partout (`app.js`, `suite-boot.js`,
`hub-chrome.js`, `support-crypto.js`, kit partagé `vendor/pc-command-kit`).
Pour ne toucher ni au kit partagé ni à la logique d'`app.js`, un petit pont
`ui/tauri-bridge.js` (chargé en premier dans `index.html`) recrée `window.pywebview.api`
au-dessus de `window.__TAURI__.core.invoke` et émet `pywebviewready`.
Hors Tauri (fichier ouvert dans un navigateur), le pont ne fait rien.

Pas de bundler : `frontendDist = "../ui"`, aucun `npm run build`.

## Fonction par fonction

| API exposée par le host Python | Rôle | Nouveau côté |
|---|---|---|
| `get_registry` | catégories + unités (8 catégories) | **JS pur** (`ui/units.js`, copie exacte du registre Python) |
| `convert(category, value, fromUnit, toUnit)` | conversion linéaire `v * f[from] / f[to]`, température affine C/F/K | **JS pur** (`ui/units.js`, mêmes formules, même ordre d'opérations, doubles IEEE : résultats identiques bit à bit) |
| `get_currency_state` / `get_state` | taux courants (live / cache / snapshot) | **Rust** (état en mémoire, lu au démarrage depuis le cache) |
| `refresh_rates` / `refresh` | appel Frankfurter, met à jour le cache ; en cas d'échec garde les données et renvoie `refreshed:false` | **Rust** (`reqwest`, rustls, timeout 12 s, même URL `https://api.frankfurter.app/latest`, même User-Agent) |
| `convert_currency` | conversion via taux EUR | **JS pur** (calcul sur l'état renvoyé ; `app.js` calcule déjà lui-même) |
| cache `deviseconvert-rates.json` | `%LOCALAPPDATA%\Mr-Aurevo-X\deviseconvert-rates.json`, même format (`base`, `date`, `rates`, `fetchedAt`) | **Rust** (même chemin, même format, compatible avec le cache de l'ancienne version) |
| snapshot de secours (2025-06-02) | taux embarqués si ni réseau ni cache | **Rust** (mêmes valeurs) |
| `get_suite_settings`, `get_suite_accent`, `get_suite_language`, `get_suite_theme` | env `MRAUREVOX_ACCENT` / `MRAUREVOX_LANG`, puis `user-settings.json` partagé | **Rust** |
| `set_suite_language` | fusion dans `user-settings.json` | **Rust** |
| `get_update_prefs`, `set_update_check_pref` | `checkGithubUpdates` dans `user-settings.json` (+ migration legacy `checkUpdates`) | **Rust** |
| `get_version` | version locale | **Rust** (version du binaire = `VERSION`) |
| `check_for_update` | GitHub Releases API (lecture seule) | **Rust** (`reqwest`) ; asset attendu : `*-setup.exe` (ou `.exe` / `.zip`) |
| `dismiss_update` | `skipVersion` dans `unitconvert-settings.json` | **Rust** |
| `open_release_page` | ouvre la page release (allowlist github.com/Mr-Aurevo-X/…/releases) | **Rust** (`tauri-plugin-opener`, côté Rust uniquement) |
| `open_support_url` | ouvre Discord (allowlist) | **Rust** (idem) |
| `list_crypto_donations`, `copy_crypto_address` | adresses de dons (`crypto_donations.json`) | **Rust** (JSON embarqué au build) + copie presse-papiers côté JS |
| `copy_text` | presse-papiers | **JS** (`navigator.clipboard`, repli `execCommand`) |
| `get_about_local_paths` | chemins à nettoyer (exe, prefs, cache taux) | **Rust** (+ dossier WebView2 de Tauri) |
| `apply_update`, `set_auto_update` | mise à jour in-app (remplacement de l'exe) | **Retiré** : l'UI n'a plus de bouton « mettre à jour maintenant », seulement « Ouvrir sur GitHub ». Avec NSIS on réinstalle par le setup. Ces méthodes ont été retirées du pont en 2.2.0 |
| fenêtre sans cadre : `window_minimize`, `window_toggle_maximize`, `window_close`, `window_start_drag`, `window_start_resize`, `get_window_bounds`, `set_window_bounds` | barre de titre maison + redimensionnement par les bords | **Rust** (`decorations:false`, `start_dragging`, `start_resize_dragging` natif). `get_window_bounds` renvoie `ok:false` pour que `hub-chrome.js` passe au redimensionnement natif (pas de calcul pixels CSS/physiques) |

## Sécurité / CSP

Tout le réseau passe par Rust : le webview n'a accès à aucun domaine externe.
CSP : `default-src 'self'; script-src 'self'; connect-src 'self' ipc: http://ipc.localhost; img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self'; object-src 'none'; base-uri 'none'; frame-src 'none'`.
Domaines contactés par le binaire : `api.frankfurter.dev` (appelé directement depuis la 2.2.0 ; `api.frankfurter.app` redirige vers lui) et `api.github.com` (si la vérif. de version est active).

## Hors périmètre

Linux / Android. Mise à jour automatique in-app (plugin updater Tauri) : non ajoutée.
L'ancien code Python a été retiré du dépôt ; il reste dans l'historique Git et dans les versions jusqu'à v2.0.2.
