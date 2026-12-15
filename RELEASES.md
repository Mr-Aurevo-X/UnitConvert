# Release channels

UnitConvert ships through the GitHub Releases of this repository:

**https://github.com/Mr-Aurevo-X/UnitConvert/releases**

Each release carries:

| Asset | What it is |
|:--|:--|
| `UnitConvert_<version>_x64-setup.exe` | **Recommended.** NSIS installer: per-user install (no admin), Start-menu shortcut, uninstaller. |
| `UnitConvert_2.2.0_x64-setup.zip` | **2.2.0 only.** A zip that holds only the installer above. Versions 2.0.2 and earlier look for `UnitConvert.exe` or, failing that, any `.zip` in the release; without one they would never announce 2.2.0. Their old in-app update (1.0.0 to 1.3.5) finds no `UnitConvert.exe` in this zip and stops with an error, without touching the installed app. It may leave the downloaded zip in a `unitconvert-upd-*` folder under `%TEMP%`, which is safe to delete. This zip will be gone from the next release. |
| `SHA256SUMS.txt` | The SHA-256 checksum of every other file of the release. |

UnitConvert 2.1.0 and later never download updates: when the optional version check finds a newer release, it only offers to open the release page.

## Checking a download

Compare the installer's checksum with its line in `SHA256SUMS.txt`:

```powershell
Get-FileHash .\<installer>.exe -Algorithm SHA256
```

The two values must match. If they do not, delete the file and download it again from the release
page.

## Stable

Production tags (`vX.Y.Z`) on the default branch. GitHub "Latest" non-prerelease. Use this unless you are testing.

## Beta

Prerelease tags named `*-beta.*` (GitHub prerelease flag). Expect breakage. Not for daily machines.

## Nightly / Dev

Convention only: `nightly-YYYYMMDD`. There is no public nightly pipeline: dev builds are not published.

## Isolation

Keep the installer of a known-good version and use Windows Sandbox when you want the app to outlive host OS churn. See `ISOLATION.md`.
