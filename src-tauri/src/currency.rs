// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Mr-Aurevo-X
// Author: Mr-Aurevo-X | https://github.com/Mr-Aurevo-X

//! Currency rates: Frankfurter (ECB), offline cache `deviseconvert-rates.json`,
//! embedded snapshot fallback. Same source, path, format and behaviour as the Python host.

use std::path::PathBuf;
use std::time::Duration;

use serde_json::{json, Map, Value};

use crate::settings;

// api.frankfurter.app now answers with a 301 to this address: call it directly so the
// request reaches a single host.
const FRANKFURTER_URL: &str = "https://api.frankfurter.dev/v1/latest";
const USER_AGENT: &str = "UnitConvert/1.1 (+https://github.com/Mr-Aurevo-X/UnitConvert)";
const CACHE_NAME: &str = "deviseconvert-rates.json";
const MAX_BODY: usize = 256_000;

/// Display order + names (same order as the former `CURRENCY_NAMES`).
pub const CURRENCIES: [(&str, &str); 31] = [
    ("EUR", "Euro"),
    ("USD", "US Dollar"),
    ("GBP", "British Pound"),
    ("CHF", "Swiss Franc"),
    ("CAD", "Canadian Dollar"),
    ("AUD", "Australian Dollar"),
    ("JPY", "Japanese Yen"),
    ("CNY", "Chinese Yuan"),
    ("SEK", "Swedish Krona"),
    ("NOK", "Norwegian Krone"),
    ("DKK", "Danish Krone"),
    ("PLN", "Polish Zloty"),
    ("CZK", "Czech Koruna"),
    ("HUF", "Hungarian Forint"),
    ("RON", "Romanian Leu"),
    ("BGN", "Bulgarian Lev"),
    ("TRY", "Turkish Lira"),
    ("ISK", "Icelandic Krona"),
    ("ILS", "Israeli Shekel"),
    ("INR", "Indian Rupee"),
    ("KRW", "South Korean Won"),
    ("SGD", "Singapore Dollar"),
    ("HKD", "Hong Kong Dollar"),
    ("NZD", "New Zealand Dollar"),
    ("MXN", "Mexican Peso"),
    ("BRL", "Brazilian Real"),
    ("ZAR", "South African Rand"),
    ("MYR", "Malaysian Ringgit"),
    ("THB", "Thai Baht"),
    ("IDR", "Indonesian Rupiah"),
    ("PHP", "Philippine Peso"),
];

const SNAPSHOT: [(&str, f64); 31] = [
    ("EUR", 1.0),
    ("USD", 1.135),
    ("GBP", 0.842),
    ("CHF", 0.936),
    ("CAD", 1.556),
    ("AUD", 1.758),
    ("JPY", 163.2),
    ("CNY", 8.18),
    ("SEK", 10.92),
    ("NOK", 11.55),
    ("DKK", 7.46),
    ("PLN", 4.26),
    ("CZK", 24.85),
    ("HUF", 402.5),
    ("RON", 4.977),
    ("BGN", 1.9558),
    ("TRY", 44.3),
    ("ISK", 145.6),
    ("ILS", 4.05),
    ("INR", 97.1),
    ("KRW", 1562.0),
    ("SGD", 1.463),
    ("HKD", 8.9),
    ("NZD", 1.905),
    ("MXN", 22.0),
    ("BRL", 6.42),
    ("ZAR", 20.3),
    ("MYR", 4.81),
    ("THB", 37.2),
    ("IDR", 18450.0),
    ("PHP", 63.3),
];

#[derive(Clone, Debug)]
pub struct CurrencyData {
    pub base: String,
    pub date: Value,
    pub source: String,
    pub rates: Map<String, Value>,
}

pub fn cache_path() -> PathBuf {
    settings::local_appdata().join(CACHE_NAME)
}

fn snapshot() -> CurrencyData {
    let rates = SNAPSHOT
        .iter()
        .map(|(c, r)| (c.to_string(), json!(r)))
        .collect();
    CurrencyData {
        base: "EUR".into(),
        date: json!("2025-06-02"),
        source: "snapshot".into(),
        rates,
    }
}

fn load_cache() -> Option<CurrencyData> {
    let path = cache_path();
    if !path.is_file() {
        return None;
    }
    let obj = settings::read_json_object(&path);
    let rates = obj.get("rates")?.as_object()?.clone();
    let base = obj
        .get("base")
        .and_then(Value::as_str)
        .unwrap_or("EUR")
        .to_string();
    Some(CurrencyData {
        base,
        date: obj.get("date").cloned().unwrap_or(Value::Null),
        source: "cache".into(),
        rates,
    })
}

pub fn initial_data() -> CurrencyData {
    load_cache().unwrap_or_else(snapshot)
}

pub fn save_cache(data: &CurrencyData) {
    let path = cache_path();
    if let Some(dir) = path.parent() {
        let _ = std::fs::create_dir_all(dir);
    }
    let payload = json!({
        "base": data.base,
        "date": data.date,
        "rates": data.rates,
        "fetchedAt": utc_now_iso(),
    });
    if let Ok(text) = serde_json::to_string_pretty(&payload) {
        let _ = std::fs::write(&path, text + "\n");
    }
}

pub fn state_payload(data: &CurrencyData) -> Value {
    let currencies: Vec<Value> = CURRENCIES
        .iter()
        .filter(|(c, _)| data.rates.contains_key(*c))
        .map(|(c, n)| json!({ "code": c, "name": n }))
        .collect();
    json!({
        "ok": true,
        "base": data.base,
        "date": data.date,
        "source": data.source,
        "offline": data.source != "live",
        "currencies": currencies,
        "rates": data.rates,
    })
}

/// Fetch latest EUR-based rates from Frankfurter (ECB).
pub async fn fetch_rates() -> Result<CurrencyData, String> {
    let client = reqwest::Client::builder()
        .user_agent(USER_AGENT)
        .timeout(Duration::from_secs(12))
        .build()
        .map_err(|e| e.to_string())?;
    let resp = client
        .get(FRANKFURTER_URL)
        .header(reqwest::header::ACCEPT, "application/json")
        .send()
        .await
        .map_err(|e| e.to_string())?;
    if !resp.status().is_success() {
        return Err(format!("HTTP Error {}", resp.status().as_u16()));
    }
    let bytes = resp.bytes().await.map_err(|e| e.to_string())?;
    if bytes.len() > MAX_BODY {
        return Err("response too large".into());
    }
    let data: Value = serde_json::from_slice(&bytes).map_err(|e| e.to_string())?;
    let base = data
        .get("base")
        .and_then(Value::as_str)
        .filter(|s| !s.is_empty())
        .unwrap_or("EUR")
        .to_string();
    let mut raw: Map<String, Value> = data
        .get("rates")
        .and_then(Value::as_object)
        .cloned()
        .unwrap_or_default();
    raw.insert(base.clone(), json!(1.0));
    let mut rates = Map::new();
    for (code, _) in CURRENCIES.iter() {
        if let Some(v) = raw.get(*code) {
            let f = v.as_f64().ok_or_else(|| format!("bad rate for {code}"))?;
            rates.insert(code.to_string(), json!(f));
        }
    }
    rates.entry("EUR".to_string()).or_insert(json!(1.0));
    let date = match data.get("date") {
        Some(Value::String(s)) => json!(s),
        _ => json!(""),
    };
    Ok(CurrencyData {
        base,
        date,
        source: "live".into(),
        rates,
    })
}

/// RFC 3339 UTC timestamp without extra crates (matches Python's isoformat shape).
fn utc_now_iso() -> String {
    let now = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .unwrap_or_default();
    let secs = now.as_secs() as i64;
    let micros = now.subsec_micros();
    let days = secs.div_euclid(86_400);
    let rem = secs.rem_euclid(86_400);
    // civil_from_days (Howard Hinnant)
    let z = days + 719_468;
    let era = z.div_euclid(146_097);
    let doe = z - era * 146_097;
    let yoe = (doe - doe / 1460 + doe / 36_524 - doe / 146_096) / 365;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let d = doy - (153 * mp + 2) / 5 + 1;
    let m = if mp < 10 { mp + 3 } else { mp - 9 };
    let y = yoe + era * 400 + if m <= 2 { 1 } else { 0 };
    format!(
        "{y:04}-{m:02}-{d:02}T{:02}:{:02}:{:02}.{micros:06}+00:00",
        rem / 3600,
        (rem % 3600) / 60,
        rem % 60
    )
}
