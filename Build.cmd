:: Copyright (c) 2026 Mr-Aurevo-X. All rights reserved.
:: SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
:: Author: Mr-Aurevo-X

@echo off
REM (c) 2026 Mr-Aurevo-X - UnitConvert - Tauri v2 + NSIS installer
REM Output: src-tauri\target\release\bundle\nsis\UnitConvert_<version>_x64-setup.exe
cd /d "%~dp0"
if exist "%~dp0ui\vendor\pc-command-kit\" if exist "..\..\02_Shared_Infrastructure\UI-proprietaire\scripts\sync-ui-kit.ps1" (
  powershell -NoProfile -ExecutionPolicy Bypass -File "..\..\02_Shared_Infrastructure\UI-proprietaire\scripts\sync-ui-kit.ps1" -Target "%~dp0ui\vendor\pc-command-kit" -KitRoot "..\..\02_Shared_Infrastructure\UI-proprietaire"
)
if not exist "node_modules\@tauri-apps\cli\" (
  call npm install || exit /b 1
)
call npm test || exit /b 1
call npx tauri build --bundles nsis || (echo Build failed. & exit /b 1)
set /p APPVER=<VERSION
set "SETUP=src-tauri\target\release\bundle\nsis\UnitConvert_%APPVER%_x64-setup.exe"
if exist "%SETUP%" (
  for %%F in ("%SETUP%") do echo OK: %%~fF
  exit /b 0
)
echo Build failed: %SETUP% not produced.
exit /b 1
