// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Mr-Aurevo-X
// Author: Mr-Aurevo-X | https://github.com/Mr-Aurevo-X

//! Shared suite settings (`%LOCALAPPDATA%\Mr-Aurevo-X\user-settings.json`) and the
//! legacy per-app file (`unitconvert-settings.json`), same layout as the Python host.

use std::path::PathBuf;

use serde_json::{Map, Value};

/// Where this build comes from: shown as the tooltip of the About version line.
pub const BUILD_ORIGIN: &str = "mr-aurevo-x/unitconvert";

const DEFAULT_ACCENT: &str = "#3ec7ff";
const ENV_ACCENT: &str = "MRAUREVOX_ACCENT";
const ENV_LANG: &str = "MRAUREVOX_LANG";

pub fn local_appdata() -> PathBuf {
    let base = std::env::var_os("LOCALAPPDATA")
        .map(PathBuf::from)
        .or_else(|| {
            std::env::var_os("USERPROFILE").map(|h| PathBuf::from(h).join("AppData").join("Local"))
        })
        .unwrap_or_else(|| PathBuf::from("."));
    base.join("Mr-Aurevo-X")
}

pub fn user_settings_path() -> PathBuf {
    local_appdata().join("user-settings.json")
}

pub fn app_settings_path() -> PathBuf {
    local_appdata().join("unitconvert-settings.json")
}

pub(crate) fn read_json_object(path: &PathBuf) -> Map<String, Value> {
    let Ok(text) = std::fs::read_to_string(path) else {
        return Map::new();
    };
    let text = text.trim_start_matches('\u{feff}');
    match serde_json::from_str::<Value>(text) {
        Ok(Value::Object(map)) => map,
        _ => Map::new(),
    }
}

fn merge_into(path: &PathBuf, patch: Value) -> Map<String, Value> {
    let mut current = read_json_object(path);
    if let Value::Object(p) = patch {
        for (k, v) in p {
            current.insert(k, v);
        }
    }
    if let Some(dir) = path.parent() {
        let _ = std::fs::create_dir_all(dir);
    }
    if let Ok(text) = serde_json::to_string_pretty(&Value::Object(current.clone())) {
        let _ = std::fs::write(path, text + "\n");
    }
    current
}

pub fn read_user_settings() -> Map<String, Value> {
    read_json_object(&user_settings_path())
}

pub fn write_user_settings_merge(patch: Value) -> Map<String, Value> {
    merge_into(&user_settings_path(), patch)
}

pub fn load_app_settings() -> Map<String, Value> {
    read_json_object(&app_settings_path())
}

pub fn save_app_settings(patch: Value) -> Map<String, Value> {
    merge_into(&app_settings_path(), patch)
}

fn suite_setting(key: &str) -> String {
    match read_user_settings().get(key) {
        Some(Value::String(s)) => s.trim().to_string(),
        _ => String::new(),
    }
}

fn valid_accent(s: &str) -> bool {
    s.starts_with('#') && (s.chars().count() == 4 || s.chars().count() == 7)
}

pub fn resolve_accent() -> String {
    let env = std::env::var(ENV_ACCENT)
        .unwrap_or_default()
        .trim()
        .to_string();
    if valid_accent(&env) {
        return env;
    }
    let val = suite_setting("accent");
    if valid_accent(&val) {
        return val;
    }
    DEFAULT_ACCENT.to_string()
}

pub fn resolve_language() -> String {
    let env = std::env::var(ENV_LANG)
        .unwrap_or_default()
        .trim()
        .to_lowercase();
    if env == "fr" || env == "en" {
        return env;
    }
    let val = suite_setting("language").to_lowercase();
    if val == "fr" || val == "en" {
        val
    } else {
        "fr".into()
    }
}

pub fn resolve_theme() -> String {
    let val = suite_setting("theme").to_lowercase();
    if val == "dark" || val == "light" {
        val
    } else {
        "dark".into()
    }
}

/// Python truthiness of a JSON value (matches `bool(val)` in the former host).
fn truthy(v: &Value) -> bool {
    match v {
        Value::Null => false,
        Value::Bool(b) => *b,
        Value::Number(n) => n.as_f64().map(|f| f != 0.0).unwrap_or(false),
        Value::String(s) => !s.is_empty(),
        Value::Array(a) => !a.is_empty(),
        Value::Object(o) => !o.is_empty(),
    }
}

/// Default true; opt-out via user-settings `checkGithubUpdates = false`
/// (one-time migration of the legacy per-app `checkUpdates`).
pub fn is_github_update_check_enabled() -> bool {
    match read_user_settings().get("checkGithubUpdates") {
        None | Some(Value::Null) => {
            if load_app_settings().get("checkUpdates") == Some(&Value::Bool(false)) {
                write_user_settings_merge(serde_json::json!({ "checkGithubUpdates": false }));
                return false;
            }
            true
        }
        Some(v) => truthy(v),
    }
}
