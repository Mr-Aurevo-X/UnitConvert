// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Mr-Aurevo-X
// Author: Mr-Aurevo-X | https://github.com/Mr-Aurevo-X

//! UnitConvert host (Tauri v2). Replaces the former Python/pywebview host.
//! Unit conversion runs in the webview (`ui/units.js`); this side owns the network
//! (Frankfurter rates, GitHub release check), the rates cache and the shared settings.

mod currency;
mod settings;
mod update;

use std::sync::Mutex;

use serde_json::{json, Value};
use tauri::{Manager, WebviewWindow, Window};
use tauri_runtime::ResizeDirection;

pub(crate) const APP_NAME: &str = "UnitConvert";
pub(crate) const RELEASE_REPO: &str = "Mr-Aurevo-X/UnitConvert";
/// Sent with both outgoing requests (Frankfurter rates, GitHub version check); see PRIVACY.md.
pub(crate) const USER_AGENT: &str = concat!(
    "UnitConvert/",
    env!("CARGO_PKG_VERSION"),
    " (+https://github.com/Mr-Aurevo-X/UnitConvert)"
);
const DISCORD_URL: &str = "https://discord.com/users/406891052516114442";
const CRYPTO_JSON: &str = include_str!("../crypto_donations.json");

pub(crate) struct CurrencyState(pub Mutex<currency::CurrencyData>);

// --- suite settings -------------------------------------------------------

#[tauri::command]
fn get_suite_settings() -> Value {
    json!({
        "ok": true,
        "accent": settings::resolve_accent(),
        "language": settings::resolve_language(),
        "theme": settings::resolve_theme(),
    })
}

#[tauri::command]
fn set_suite_language(lang: Option<String>) -> Value {
    let key = if lang.unwrap_or_default().trim().eq_ignore_ascii_case("en") {
        "en"
    } else {
        "fr"
    };
    settings::write_user_settings_merge(json!({ "language": key }));
    json!({ "ok": true, "language": key })
}

#[tauri::command]
fn get_update_prefs() -> Value {
    let enabled = settings::is_github_update_check_enabled();
    json!({
        "ok": true,
        "checkGithubUpdates": enabled,
        "checkUpdates": enabled,
        "autoUpdate": false,
        "repo": RELEASE_REPO,
        "repoUrl": format!("https://github.com/{RELEASE_REPO}"),
    })
}

#[tauri::command]
fn set_update_check_pref(enabled: Option<bool>) -> Value {
    let enabled = enabled.unwrap_or(true);
    settings::write_user_settings_merge(json!({ "checkGithubUpdates": enabled }));
    json!({
        "ok": true,
        "checkGithubUpdates": enabled,
        "checkUpdates": enabled,
        "path": settings::user_settings_path().to_string_lossy(),
    })
}

#[tauri::command]
fn get_version() -> Value {
    json!({
        "ok": true,
        "version": update::local_version(),
        "repo": RELEASE_REPO,
        "origin": settings::BUILD_ORIGIN,
    })
}

#[tauri::command]
async fn check_for_update() -> Value {
    update::check_for_update().await
}

#[tauri::command]
fn dismiss_update(version: Option<String>) -> Value {
    let ver = update::normalize_version(&version.unwrap_or_default());
    if !ver.is_empty() {
        settings::save_app_settings(json!({ "skipVersion": ver }));
        return json!({ "ok": true, "skipVersion": ver });
    }
    json!({ "ok": true, "skipVersion": null })
}

// --- external links (allowlisted, opened in the default browser) ----------

fn open_external(url: &str) -> Value {
    match tauri_plugin_opener::open_url(url, None::<&str>) {
        Ok(()) => json!({ "ok": true, "url": url }),
        Err(e) => json!({ "ok": false, "error": e.to_string(), "url": url }),
    }
}

/// Owners accepted for a release page. The repositories are moving from Mr-Aurevo-X to MrAurevo:
/// GitHub redirects the old address, and `html_url` then names the new owner. Exact names only,
/// compared in lower case.
const RELEASE_OWNERS: [&str; 2] = ["mr-aurevo-x", "mraurevo"];

fn allowed_release_url(raw: &str) -> bool {
    let Ok(parsed) = url::Url::parse(raw) else {
        return false;
    };
    let host = parsed.host_str().unwrap_or("").to_ascii_lowercase();
    let path = parsed.path().to_ascii_lowercase();
    let org = path.split('/').find(|p| !p.is_empty()).unwrap_or("");
    parsed.scheme() == "https"
        && (host == "github.com" || host == "www.github.com")
        && RELEASE_OWNERS.contains(&org)
        && path.contains("/releases")
}

#[tauri::command]
fn open_release_page(url: Option<String>) -> Value {
    let raw = url.unwrap_or_default().trim().to_string();
    let raw = if raw.is_empty() {
        format!("https://github.com/{RELEASE_REPO}/releases/latest")
    } else {
        raw
    };
    if !allowed_release_url(&raw) {
        return json!({ "ok": false, "error": "release URL rejected" });
    }
    open_external(&raw)
}

#[tauri::command]
fn open_support_url(kind: Option<String>) -> Value {
    let key = kind.unwrap_or_default().trim().to_ascii_lowercase();
    match key.as_str() {
        "discord" => {
            let mut out = open_external(DISCORD_URL);
            out["kind"] = json!("discord");
            out
        }
        _ => json!({ "ok": false, "error": format!("unknown support kind: {key:?}") }),
    }
}

#[tauri::command]
fn list_crypto_donations() -> Value {
    let data: Value = serde_json::from_str(CRYPTO_JSON).unwrap_or(Value::Null);
    let mut out = Vec::new();
    if let Some(rows) = data.get("assets").and_then(Value::as_array) {
        for row in rows {
            let s = |k: &str| {
                row.get(k)
                    .and_then(Value::as_str)
                    .unwrap_or("")
                    .trim()
                    .to_string()
            };
            let id = s("id").to_ascii_lowercase();
            let address = s("address");
            if id.is_empty() || address.is_empty() {
                continue;
            }
            let mut item = json!({
                "id": id, "symbol": s("symbol"), "name": s("name"),
                "network": s("network"), "address": address,
            });
            let note = s("note");
            if !note.is_empty() {
                item["note"] = json!(note);
            }
            out.push(item);
        }
    }
    json!({ "ok": true, "count": out.len(), "assets": out })
}

// --- about: local paths -----------------------------------------------------

#[tauri::command]
fn get_about_local_paths(app: tauri::AppHandle) -> Value {
    let mut paths = Vec::new();
    if let Some(dir) = std::env::current_exe()
        .ok()
        .and_then(|p| p.parent().map(|d| d.to_path_buf()))
    {
        paths.push(json!({
            "id": "app",
            "label": "Install (dossier de l’exe)",
            "labelEn": "Install (exe folder)",
            "path": dir.to_string_lossy(),
            "hint": "Dossier d’installation. Désinstalle via Paramètres Windows › Applications (ou unins de ce dossier).",
            "hintEn": "Install folder. Uninstall via Windows Settings › Apps (or the uninstaller in this folder).",
        }));
    }
    paths.push(json!({
        "id": "settings",
        "label": format!("Préférences {APP_NAME} (legacy)"),
        "labelEn": format!("{APP_NAME} prefs (legacy)"),
        "path": settings::app_settings_path().to_string_lossy(),
        "hint": "Ancien fichier app (skipVersion…) — safe à supprimer.",
        "hintEn": "Legacy app file (skipVersion…) — safe to delete.",
    }));
    paths.push(json!({
        "id": "shared",
        "label": "Préférences partagées (accent, langue, vérif. maj)",
        "labelEn": "Shared prefs (accent, language, update check)",
        "path": settings::user_settings_path().to_string_lossy(),
        "hint": "user-settings.json partagé (checkGithubUpdates) — à garder si d’autres apps restent.",
        "hintEn": "Shared user-settings.json (checkGithubUpdates) — keep if other apps remain.",
    }));
    paths.push(json!({
        "id": "data-rates",
        "label": "Cache taux devises (Frankfurter)",
        "labelEn": "Currency rates cache (Frankfurter)",
        "path": currency::cache_path().to_string_lossy(),
        "hint": "Cache local des taux BCE — optionnel si tu n’utilises plus les devises.",
        "hintEn": "Local ECB rates cache — optional if you no longer use currencies.",
        "optional": true,
    }));
    if let Ok(dir) = app.path().app_local_data_dir() {
        paths.push(json!({
            "id": "webview",
            "label": "Données WebView2 (cache de la fenêtre)",
            "labelEn": "WebView2 data (window cache)",
            "path": dir.to_string_lossy(),
            "hint": "Cache technique du moteur d’affichage — safe à supprimer après désinstallation.",
            "hintEn": "Rendering engine technical cache — safe to delete after uninstalling.",
            "optional": true,
        }));
    }
    json!({ "ok": true, "paths": paths })
}

// --- currency ---------------------------------------------------------------

#[tauri::command]
fn get_currency_state(state: tauri::State<'_, CurrencyState>) -> Value {
    let data = state.0.lock().expect("currency state");
    currency::state_payload(&data)
}

#[tauri::command]
async fn refresh_rates(state: tauri::State<'_, CurrencyState>) -> Result<Value, ()> {
    match currency::fetch_rates().await {
        Ok(fresh) => {
            currency::save_cache(&fresh);
            let mut data = state.0.lock().expect("currency state");
            *data = fresh;
            let mut out = currency::state_payload(&data);
            out["refreshed"] = json!(true);
            Ok(out)
        }
        Err(err) => {
            let data = state.0.lock().expect("currency state");
            let mut out = currency::state_payload(&data);
            out["refreshed"] = json!(false);
            out["error"] = json!(err);
            Ok(out)
        }
    }
}

// --- frameless window chrome -----------------------------------------------

#[tauri::command]
fn window_minimize(window: WebviewWindow) -> Value {
    json!({ "ok": window.minimize().is_ok() })
}

#[tauri::command]
fn window_toggle_maximize(window: WebviewWindow) -> Value {
    let maximized = window.is_maximized().unwrap_or(false);
    let res = if maximized {
        window.unmaximize()
    } else {
        window.maximize()
    };
    json!({ "ok": res.is_ok(), "maximized": !maximized })
}

#[tauri::command]
fn window_close(window: WebviewWindow) -> Value {
    json!({ "ok": window.close().is_ok() })
}

#[tauri::command]
fn window_start_drag(window: WebviewWindow) -> Value {
    json!({ "ok": window.start_dragging().is_ok() })
}

#[tauri::command]
fn window_start_resize(window: Window, edge: Option<String>) -> Value {
    // A maximised window has no border to drag: an edge resize would un-maximise it
    // under the cursor.
    if window.is_maximized().unwrap_or(false) {
        return json!({ "ok": false, "error": "maximized" });
    }
    let dir = match edge.as_deref().unwrap_or("right") {
        "top" => ResizeDirection::North,
        "bottom" => ResizeDirection::South,
        "left" => ResizeDirection::West,
        "top-left" => ResizeDirection::NorthWest,
        "top-right" => ResizeDirection::NorthEast,
        "bottom-left" => ResizeDirection::SouthWest,
        "bottom-right" => ResizeDirection::SouthEast,
        _ => ResizeDirection::East,
    };
    json!({ "ok": window.start_resize_dragging(dir).is_ok() })
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .manage(CurrencyState(Mutex::new(currency::initial_data())))
        .invoke_handler(tauri::generate_handler![
            get_suite_settings,
            set_suite_language,
            get_update_prefs,
            set_update_check_pref,
            get_version,
            check_for_update,
            dismiss_update,
            open_release_page,
            open_support_url,
            list_crypto_donations,
            get_about_local_paths,
            get_currency_state,
            refresh_rates,
            window_minimize,
            window_toggle_maximize,
            window_close,
            window_start_drag,
            window_start_resize,
        ])
        .run(tauri::generate_context!())
        .expect("error while running UnitConvert");
}

#[cfg(test)]
mod release_owner {
    use super::*;

    #[test]
    fn both_owners_are_accepted_and_nothing_else() {
        for ok in [
            "https://github.com/Mr-Aurevo-X/UnitConvert/releases/tag/v9.0.0",
            "https://github.com/MrAurevo/UnitConvert/releases/tag/v9.0.0",
            "https://github.com/mraurevo/UnitConvert/releases/latest",
        ] {
            assert!(allowed_release_url(ok), "{ok}");
        }
        for bad in [
            "https://github.com/mraurevo-x/UnitConvert/releases/tag/v9.0.0",
            "https://github.com/mr-aurevo/UnitConvert/releases/tag/v9.0.0",
            "https://github.com/evil/MrAurevo/UnitConvert/releases/tag/v9.0.0",
            "https://github.com.evil.example/MrAurevo/UnitConvert/releases/tag/v9.0.0",
            "https://github.com@evil.example/MrAurevo/UnitConvert/releases/tag/v9.0.0",
            "http://github.com/MrAurevo/UnitConvert/releases/tag/v9.0.0",
            "https://github.com/MrAurevo/UnitConvert",
            "",
        ] {
            assert!(!allowed_release_url(bad), "{bad}");
        }
    }
}
