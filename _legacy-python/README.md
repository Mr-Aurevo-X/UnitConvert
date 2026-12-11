# UnitConvert — ancien host Python (archivé)

Version 2.0.2 et antérieures : pywebview + PyInstaller (`UnitConvert.exe` autonome, ~33 MB).
Remplacé par le host Tauri v2 (`../src-tauri`) + installeur NSIS. Gardé pour référence et retour arrière.

- `host/` : host pywebview (`host.py`, `updater.py`, `hub_update.py`, `window_chrome.py`, `crypto_donations.json`)
- `UnitConvert.spec`, `requirements.txt` : build PyInstaller
- `Lancer.bat`, `UnitConvert.bat` : lanceurs (exe puis `pythonw`)

Le host résout l'UI via `<dossier parent de host>/ui` : il ne tourne plus tel quel depuis ce dossier.
Retour arrière : `git mv _legacy-python/host host` (et les autres fichiers) à la racine, puis l'ancien `Build.cmd`
(récupérable avec `git show HEAD~:Build.cmd` avant le commit de migration, ou dans l'historique).

`tests/gen-python-fixture.py` importe ce host (avec `webview` simulé) pour produire la référence des conversions.
