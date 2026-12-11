:: Copyright (c) 2026 Mr-Aurevo-X. All rights reserved.
:: SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
:: Author: Mr-Aurevo-X

@echo off
REM (c) 2026 Mr-Aurevo-X - UnitConvert - Tauri v2
REM Dev launcher: release exe if already built, otherwise `tauri dev` (hot reload of ui\).
cd /d "%~dp0"
if exist "%~dp0src-tauri\target\release\unitconvert.exe" (
  start "" /D "%~dp0" "%~dp0src-tauri\target\release\unitconvert.exe"
  exit /b 0
)
if not exist "node_modules\@tauri-apps\cli\" (
  call npm install || exit /b 1
)
call npx tauri dev
