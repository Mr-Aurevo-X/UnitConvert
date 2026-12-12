:: SPDX-License-Identifier: GPL-3.0-or-later
:: Copyright (C) 2026 Mr-Aurevo-X
:: Author: Mr-Aurevo-X

@echo off
REM UnitConvert: Tauri v2 build + NSIS installer.
REM Output: src-tauri\target\release\bundle\nsis\UnitConvert_<version>_x64-setup.exe
cd /d "%~dp0"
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
