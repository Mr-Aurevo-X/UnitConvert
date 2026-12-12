// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Mr-Aurevo-X
// Author: Mr-Aurevo-X | https://github.com/Mr-Aurevo-X

//! Read-only GitHub Releases check (no download, no in-app install: the banner only
//! opens the release page, the user runs the new *-setup.exe).

use std::time::Duration;

use serde_json::{json, Value};

use crate::{settings, APP_NAME, RELEASE_REPO};

const VERSION_FILE: &str = include_str!("../../VERSION");

pub fn local_version() -> String {
    let v = normalize_version(VERSION_FILE);
    if v.is_empty() {
        "0.0.0".into()
    } else {
        v
    }
}

/// "v2.0.2-beta" -> "2.0.2" (leading digits/dots), like the former `_normalize_version`.
pub fn normalize_version(raw: &str) -> String {
    let s = raw.trim();
    let s = s
        .strip_prefix('v')
        .or_else(|| s.strip_prefix('V'))
        .unwrap_or(s);
    let mut end = 0;
    let bytes = s.as_bytes();
    let mut i = 0;
    while i < bytes.len() && bytes[i].is_ascii_digit() {
        while i < bytes.len() && bytes[i].is_ascii_digit() {
            i += 1;
        }
        end = i;
        if i < bytes.len()
            && bytes[i] == b'.'
            && i + 1 < bytes.len()
            && bytes[i + 1].is_ascii_digit()
        {
            i += 1;
        } else {
            break;
        }
    }
    if end == 0 {
        s.to_string()
    } else {
        s[..end].to_string()
    }
}

fn parse_version(raw: &str) -> Vec<i64> {
    let mut out: Vec<i64> = normalize_version(raw)
        .split('.')
        .map(|p| p.trim().parse().unwrap_or(0))
        .collect();
    while out.len() < 3 {
        out.push(0);
    }
    out
}

fn is_newer(remote: &str, local: &str) -> bool {
    parse_version(remote) > parse_version(local)
}

fn pick_asset(release: &Value) -> Option<Value> {
    let assets = release.get("assets")?.as_array()?;
    let name_of = |a: &Value| {
        a.get("name")
            .and_then(Value::as_str)
            .unwrap_or("")
            .trim()
            .to_lowercase()
    };
    let exe = format!("{}.exe", APP_NAME.to_lowercase());
    assets
        .iter()
        .find(|a| name_of(a).ends_with("-setup.exe"))
        .or_else(|| assets.iter().find(|a| name_of(a) == exe))
        .or_else(|| assets.iter().find(|a| name_of(a).ends_with(".zip")))
        .cloned()
}

pub async fn check_for_update() -> Value {
    let local = local_version();
    let releases_url = format!("https://github.com/{RELEASE_REPO}/releases/latest");
    if !settings::is_github_update_check_enabled() {
        return json!({
            "ok": true, "updateAvailable": false, "local": local, "remote": null,
            "error": null, "reason": "check_disabled", "checkGithubUpdates": false,
            "checkUpdates": false, "autoUpdate": false, "mode": "exe", "gitClone": false,
            "repo": RELEASE_REPO, "htmlUrl": releases_url,
        });
    }
    let skipped = settings::load_app_settings()
        .get("skipVersion")
        .and_then(Value::as_str)
        .unwrap_or("")
        .trim()
        .to_string();
    let meta = |mut v: Value| {
        v["autoUpdate"] = json!(false);
        v["checkUpdates"] = json!(true);
        v["checkGithubUpdates"] = json!(true);
        v["mode"] = json!("exe");
        v["gitClone"] = json!(false);
        v["repo"] = json!(RELEASE_REPO);
        v
    };

    let api = format!("https://api.github.com/repos/{RELEASE_REPO}/releases/latest");
    let client = match reqwest::Client::builder()
        .user_agent(format!(
            "{APP_NAME}-Updater/1.0 (+https://github.com/{RELEASE_REPO})"
        ))
        .timeout(Duration::from_secs(45))
        .build()
    {
        Ok(c) => c,
        Err(e) => {
            return meta(
                json!({ "ok": false, "updateAvailable": false, "local": local, "remote": null, "error": e.to_string() }),
            )
        }
    };
    let req = client
        .get(&api)
        .header(reqwest::header::ACCEPT, "application/vnd.github+json")
        .header("X-GitHub-Api-Version", "2022-11-28");
    let resp = match req.send().await {
        Ok(r) => r,
        Err(e) => {
            return meta(
                json!({ "ok": false, "updateAvailable": false, "local": local, "remote": null, "error": e.to_string() }),
            )
        }
    };
    let status = resp.status().as_u16();
    if status == 404 {
        return meta(
            json!({ "ok": true, "updateAvailable": false, "local": local, "remote": null, "error": null, "reason": "no_releases" }),
        );
    }
    if !(200..300).contains(&status) {
        return meta(
            json!({ "ok": false, "updateAvailable": false, "local": local, "remote": null, "error": format!("HTTP {status}") }),
        );
    }
    let release: Value = match resp.json().await {
        Ok(v) => v,
        Err(e) => {
            return meta(
                json!({ "ok": false, "updateAvailable": false, "local": local, "remote": null, "error": e.to_string() }),
            )
        }
    };

    let s = |k: &str| {
        release
            .get(k)
            .and_then(Value::as_str)
            .unwrap_or("")
            .trim()
            .to_string()
    };
    let tag = {
        let t = s("tag_name");
        if t.is_empty() {
            s("name")
        } else {
            t
        }
    };
    let remote = normalize_version(&tag);
    let asset = pick_asset(&release);
    let newer = !remote.is_empty() && is_newer(&remote, &local);
    let mut available = newer && asset.is_some();
    let err = if asset.is_some() || !newer {
        Value::Null
    } else {
        json!("no_asset")
    };
    if !skipped.is_empty() && normalize_version(&skipped) == remote {
        available = false;
    }
    let body: String = s("body").chars().take(2000).collect();
    let field = |k: &str| {
        asset
            .as_ref()
            .and_then(|a| a.get(k))
            .cloned()
            .unwrap_or(Value::Null)
    };
    meta(json!({
        "ok": true,
        "updateAvailable": available,
        "local": local,
        "remote": if remote.is_empty() { Value::Null } else { json!(remote) },
        "tag": if tag.is_empty() { Value::Null } else { json!(tag) },
        "name": release.get("name").cloned().unwrap_or(Value::Null),
        "body": body,
        "htmlUrl": release.get("html_url").cloned().unwrap_or(json!(releases_url)),
        "assetName": field("name"),
        "assetUrl": field("browser_download_url"),
        "assetApiUrl": field("url"),
        "error": err,
    }))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn versions() {
        assert_eq!(normalize_version("v2.0.2"), "2.0.2");
        assert_eq!(normalize_version(" 2.1.0-beta\n"), "2.1.0");
        assert_eq!(normalize_version("2."), "2");
        assert!(is_newer("2.0.10", "2.0.2"));
        assert!(!is_newer("2.0.2", "2.0.2"));
        assert!(is_newer("3", "2.9.9"));
    }
}
