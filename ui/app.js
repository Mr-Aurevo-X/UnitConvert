/**
 * SPDX-License-Identifier: GPL-3.0-or-later
 * Copyright (C) 2026 Mr-Aurevo-X
 * Author: Mr-Aurevo-X · https://github.com/Mr-Aurevo-X
 */
/**
 * UnitConvert UI: units 100% local, currencies via Frankfurter (ECB rates).
 */
(() => {
  "use strict";
  // © 2026 Mr-Aurevo-X · UnitConvert · free · updates not guaranteed

  const SUITE_I18N = {
    fr: {
      tagline: "Unités · 100% local",
      taglineCurrency: "Devises · taux BCE",
      copyright: "Copyright (C) 2026 Mr-Aurevo-X — logiciel libre, GPL-3.0-or-later",
      title: "UnitConvert",
      subtitle: "Conversion live · facteurs locaux",
      subtitleCurrency: "Conversion de devises · taux BCE",
      tabUnits: "Unités",
      tabCurrency: "Devises",
      featuresTitle: "Catégories",
      features:
        "Longueur, masse, température, surface, volume, données, vitesse, temps — conversion live, copie.",
      featuresTitleCurrency: "Devises",
      featuresCurrency:
        "EUR, USD, GBP, CHF, CAD, AUD, JPY, CNY… — taux BCE en direct (Frankfurter), cache hors ligne, inversion, copie.",
      privacy: "Détail légal, chemins locaux et options réseau : À propos.",
      badgeFree: "100% gratuit",
      badgeEcb: "Taux BCE",
      legalFree: "100% gratuit",
      legalLocal:
        "100% sans télémétrie — seule connexion : vérif. versions + taux de conversion",
      legalRates:
        "100% sans télémétrie — seule connexion : vérif. versions + taux de conversion",
      legalOffline: "Cache local des taux si hors ligne",
      legalUpdates:
        "100% sans télémétrie — seule connexion : vérif. versions + taux de conversion",
      aboutTitle: "À propos — UnitConvert",
      aboutBody:
        "Convertisseur d'unités et de devises Mr-Aurevo-X. Unités 100% locales ; devises via Frankfurter (BCE), cache hors ligne. Gratuit, sans compte ni clé API. Mise à jour non garantie.",
      aboutRights:
        "Logiciel libre : vous pouvez l’utiliser, l’étudier, le modifier et le redistribuer selon la licence GPL-3.0-or-later. Fourni en l’état, sans aucune garantie.",
      btnAbout: "À propos",
      aboutRepoLabel: "Code source et versions (GitHub)",
      btnCopyRepo: "Copier",
      aboutCopied: "Lien copié.",

      langSwitchAria: "Langue",
      supportNote: "Si le boulot te plaît, un café — sinon profite.",
      aboutToggle: "Vérifier les nouvelles versions sur GitHub",
      aboutHintOn: "Quand activé : un appel API GitHub au démarrage (lecture seule, pas de téléchargement).",
      aboutHintOff: "Désactivé : aucune requête GitHub. 100% local hors actions utilisateur.",
      aboutVersion: "Version {ver}",
      aboutLegalTerms: "CGU",
      aboutLegalPrivacy: "Confidentialité",
      aboutLegalMentions: "Mentions",
      aboutLegalNotices: "Notices",
      btnOpenRelease: "Ouvrir sur GitHub",
      aboutPathsTitle: "Chemins locaux (désinstall / ménage)",
      aboutPathsIntro: "Identifie clairement quoi supprimer. Les préférences partagées Mr-Aurevo-X restent si d’autres apps les utilisent.",
      aboutPathCopied: "Chemin copié.",
      btnCopyPath: "Copier",
      btnDisableUpdateCheck: "Désactiver la vérif. GitHub",
      btnEnableUpdateCheck: "Réactiver la vérif. GitHub",
      aboutNetNote: "Unités 100% locales. Hors machine optionnel : devises Frankfurter (BCE) + vérif. GitHub Releases (désactivable ci-dessous).",
      btnClose: "Fermer",
      winGroup: "Fenêtre",
      winMinTitle: "Réduire",
      winMaxTitle: "Agrandir",
      winCloseTitle: "Fermer",
      winCloseLabel: "fermer",
      swapTitle: "Inverser",
      supportAria: "Soutien optionnel",
      supportCrypto: "Dons crypto",
      badgeLocal: "LOCAL",
      aboutRepoAria: "Dépôt GitHub",
      btnCopyRepoTitle: "Copier l’URL",
      aboutPathsAria: "Chemins locaux",
      aboutLegalAria: "Documents légaux",
      legalLoadError: "Impossible de charger {file}",
      convertError: "Conversion impossible",
      updateTitle: "Nouvelle version disponible",
      updateDetail: "v{local} → v{remote}",
      btnUpdate: "Mettre à jour",
      btnLater: "Plus tard",
      updateApplying: "Mise à jour des sources…",
      updateDone: "Sources à jour — relancez Lancer.bat",
      updateFail: "Mise à jour impossible",
      hostMissing: "Host indisponible",
      ready: "Prêt",
      fromLabel: "De",
      toLabel: "Vers",
      amountLabel: "Montant",
      resultLabel: "Résultat",
      btnCopy: "Copier le résultat",
      btnCopyPair: "Copier « X = Y »",
      btnRefresh: "Actualiser",
      refreshing: "Actualisation…",
      commonTitle: "Conversions courantes",
      copied: "Copié",
      copyFail: "Copie impossible",
      invalidNumber: "Nombre invalide",
      invalidAmount: "Montant invalide",
      rateLive: "Taux en direct du {date}",
      rateCache: "Cache — taux du {date}",
      rateSnapshot: "Taux embarqués (démo) — {date}",
      offline: "hors ligne",
      disclaimer:
        "Taux indicatifs BCE (via Frankfurter). Ceci n'est pas un conseil financier. La disponibilité et la mise à jour des taux ne sont pas garanties.",
      catLength: "Longueur",
      catMass: "Masse",
      catTemperature: "Température",
      catArea: "Surface",
      catVolume: "Volume",
      catData: "Données",
      catSpeed: "Vitesse",
      catTime: "Temps",
    },
    en: {
      tagline: "Units · 100% local",
      taglineCurrency: "Currencies · ECB rates",
      copyright: "Copyright (C) 2026 Mr-Aurevo-X — free software, GPL-3.0-or-later",
      title: "UnitConvert",
      subtitle: "Live conversion · local factors",
      subtitleCurrency: "Currency conversion · ECB rates",
      tabUnits: "Units",
      tabCurrency: "Currencies",
      featuresTitle: "Categories",
      features:
        "Length, mass, temperature, area, volume, data, speed, time — live conversion, copy.",
      featuresTitleCurrency: "Currencies",
      featuresCurrency:
        "EUR, USD, GBP, CHF, CAD, AUD, JPY, CNY… — live ECB rates (Frankfurter), offline cache, invert, copy.",
      privacy: "Legal details, local paths and network options: About.",
      badgeFree: "100% free",
      badgeEcb: "ECB rates",
      legalFree: "100% free",
      legalLocal:
        "100% no telemetry — only network: version check + conversion rates",
      legalRates:
        "100% no telemetry — only network: version check + conversion rates",
      legalOffline: "Local rates cache when offline",
      legalUpdates:
        "100% no telemetry — only network: version check + conversion rates",
      aboutTitle: "About — UnitConvert",
      aboutBody:
        "Mr-Aurevo-X unit and currency converter. Units 100% local; currencies via Frankfurter (ECB), offline cache. Free, no account or API key. Updates not guaranteed.",
      aboutRights:
        "Free software: you may use, study, change and share it under GPL-3.0-or-later. Provided as is, without warranty of any kind.",
      btnAbout: "About",
      aboutRepoLabel: "Source code and releases (GitHub)",
      btnCopyRepo: "Copy",
      aboutCopied: "Link copied.",

      langSwitchAria: "Language",
      supportNote: "If you like the work, a coffee — otherwise enjoy.",
      aboutToggle: "Check for new versions on GitHub",
      aboutHintOn: "When on: one GitHub API call at startup (read-only, no download).",
      aboutHintOff: "Off: no GitHub requests. 100% local except user actions.",
      aboutVersion: "Version {ver}",
      aboutLegalTerms: "Terms",
      aboutLegalPrivacy: "Privacy",
      aboutLegalMentions: "Legal notice",
      aboutLegalNotices: "Notices",
      btnOpenRelease: "Open on GitHub",
      aboutPathsTitle: "Local paths (uninstall / cleanup)",
      aboutPathsIntro: "Clear labels for what to remove. Shared Mr-Aurevo-X prefs stay if other apps use them.",
      aboutPathCopied: "Path copied.",
      btnCopyPath: "Copy",
      btnDisableUpdateCheck: "Disable GitHub update check",
      btnEnableUpdateCheck: "Enable GitHub update check",
      aboutNetNote: "Units 100% local. Optional off-machine: Frankfurter (ECB) rates + GitHub Releases check (disable below).",
      btnClose: "Close",
      winGroup: "Window",
      winMinTitle: "Minimize",
      winMaxTitle: "Maximize",
      winCloseTitle: "Close",
      winCloseLabel: "close",
      swapTitle: "Swap",
      supportAria: "Optional support",
      supportCrypto: "Crypto tips",
      badgeLocal: "LOCAL",
      aboutRepoAria: "GitHub repository",
      btnCopyRepoTitle: "Copy the URL",
      aboutPathsAria: "Local paths",
      aboutLegalAria: "Legal documents",
      legalLoadError: "Could not load {file}",
      convertError: "Conversion failed",
      updateTitle: "New version available",
      updateDetail: "v{local} → v{remote}",
      btnUpdate: "Update",
      btnLater: "Later",
      updateApplying: "Updating sources…",
      updateDone: "Sources updated — relaunch Lancer.bat",
      updateFail: "Update failed",
      hostMissing: "Host unavailable",
      ready: "Ready",
      fromLabel: "From",
      toLabel: "To",
      amountLabel: "Amount",
      resultLabel: "Result",
      btnCopy: "Copy result",
      btnCopyPair: "Copy “X = Y”",
      btnRefresh: "Refresh",
      refreshing: "Refreshing…",
      commonTitle: "Common conversions",
      copied: "Copied",
      copyFail: "Copy failed",
      invalidNumber: "Invalid number",
      invalidAmount: "Invalid amount",
      rateLive: "Live rates as of {date}",
      rateCache: "Cache — rates of {date}",
      rateSnapshot: "Bundled (demo) rates — {date}",
      offline: "offline",
      disclaimer:
        "Indicative ECB rates (via Frankfurter). This is not financial advice. Rate availability and updates are not guaranteed.",
      catLength: "Length",
      catMass: "Mass",
      catTemperature: "Temperature",
      catArea: "Area",
      catVolume: "Volume",
      catData: "Data",
      catSpeed: "Speed",
      catTime: "Time",
    },
  };

  const CAT_KEY = {
    length: "catLength", mass: "catMass", temperature: "catTemperature",
    area: "catArea", volume: "catVolume", data: "catData",
    speed: "catSpeed", time: "catTime",
  };

  const DEFAULT_PAIR = {
    length: ["m", "ft"], mass: ["kg", "lb"], temperature: ["C", "F"],
    area: ["m²", "ft²"], volume: ["L", "gal"], data: ["GB", "GiB"],
    speed: ["km/h", "mph"], time: ["h", "min"],
  };

  let suiteLang = "fr";
  const t = (key) => (SUITE_I18N[suiteLang] && SUITE_I18N[suiteLang][key]) || SUITE_I18N.fr[key] || key;

  const state = {
    topMode: "units",
    registry: [],
    category: "length",
    fromUnit: "m",
    toUnit: "ft",
    value: "1",
    result: null,
    currencies: [],
    rates: {},
    currencyDate: null,
    currencySource: "snapshot",
    currencyFrom: "EUR",
    currencyTo: "USD",
    currencyAmount: "100",
    currencyResult: null,
  };

  const el = {
    status: document.getElementById("status"),
    topModeTabs: document.getElementById("topModeTabs"),
    unitsPanel: document.getElementById("unitsPanel"),
    currencyPanel: document.getElementById("currencyPanel"),
    badgeRow: document.getElementById("badgeRow"),
    featureDesc: document.getElementById("featureDesc"),
    legalStrip: document.getElementById("legalStrip"),
    meta: document.getElementById("meta"),
    categoryTabs: document.getElementById("categoryTabs"),
    fromValue: document.getElementById("fromValue"),
    toValue: document.getElementById("toValue"),
    fromUnit: document.getElementById("fromUnit"),
    toUnit: document.getElementById("toUnit"),
    btnSwap: document.getElementById("btnSwap"),
    btnCopy: document.getElementById("btnCopy"),
    btnCopyPair: document.getElementById("btnCopyPair"),
    convFormula: document.getElementById("convFormula"),
    commonGrid: document.getElementById("commonGrid"),
    rateInfo: document.getElementById("rateInfo"),
    offlineBadge: document.getElementById("offlineBadge"),
    btnRefresh: document.getElementById("btnRefresh"),
    amount: document.getElementById("amount"),
    result: document.getElementById("result"),
    fromCode: document.getElementById("fromCode"),
    toCode: document.getElementById("toCode"),
    btnSwapCurrency: document.getElementById("btnSwapCurrency"),
    btnCopyCurrency: document.getElementById("btnCopyCurrency"),
    btnCopyPairCurrency: document.getElementById("btnCopyPairCurrency"),
    convFormulaCurrency: document.getElementById("convFormulaCurrency"),
    btnAbout: document.getElementById("btnAbout"),
    aboutDialog: document.getElementById("aboutDialog"),
    updateBanner: document.getElementById("updateBanner"),
    updateTitle: document.getElementById("updateTitle"),
    updateDetail: document.getElementById("updateDetail"),
    btnUpdateNow: document.getElementById("btnUpdateNow"),
    btnUpdateLater: document.getElementById("btnUpdateLater"),
  };

  let pendingRemoteVersion = null;
  let currencyBooted = false;

  function apiReady() {
    return new Promise((resolve) => {
      if (window.pywebview && window.pywebview.api) return resolve(window.pywebview.api);
      window.addEventListener("pywebviewready", () => resolve(window.pywebview.api), { once: true });
      setTimeout(() => resolve(window.pywebview && window.pywebview.api), 2500);
    });
  }

  function setStatus(msg) {
    if (!el.status) return;
    const text = msg || "";
    el.status.textContent = text;
    const readyFr = SUITE_I18N.fr.ready;
    const readyEn = SUITE_I18N.en.ready;
    const isReady = !!text && (text === t("ready") || text === readyFr || text === readyEn);
    el.status.classList.toggle("is-ready", isReady);
  }

  function formatMoney(n) {
    if (n == null || !isFinite(n)) return "—";
    return new Intl.NumberFormat(suiteLang === "en" ? "en-US" : "fr-FR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 4,
    }).format(n);
  }

  function currentCat() {
    return state.registry.find((c) => c.id === state.category) || state.registry[0];
  }

  function formatNum(n) {
    if (n == null || !isFinite(n)) return "—";
    if (n === 0) return "0";
    const abs = Math.abs(n);
    let s;
    if (abs < 1e-6 || abs >= 1e15) s = n.toExponential(6);
    else s = n.toPrecision(12);
    return String(parseFloat(s));
  }

  function localConvert(value, fromU, toU, cat) {
    if (cat.id === "temperature") return null;
    const units = cat.unitFactors;
    if (!units || units[fromU] == null || units[toU] == null) return null;
    return (value * units[fromU]) / units[toU];
  }

  function updateSidebarForMode() {
    const taglineEl = document.querySelector(".brand-text p[data-i18n='tagline']");
    if (state.topMode === "currency") {
      if (taglineEl) taglineEl.textContent = t("taglineCurrency");
      if (el.meta) el.meta.textContent = t("subtitleCurrency");
      if (el.featureDesc) {
        el.featureDesc.innerHTML =
          `<strong>${t("featuresTitleCurrency")}</strong> <span>${t("featuresCurrency")}</span>`;
      }
      if (el.badgeRow) {
        el.badgeRow.innerHTML =
          `<span class="badge ecb">${t("badgeEcb")}</span>`;
      }
      if (el.legalStrip) {
        el.legalStrip.innerHTML =
          `<li>${t("legalFree")}</li>` +
          `<li>${t("legalLocal")}</li>`;
      }
    } else {
      if (taglineEl) taglineEl.textContent = t("tagline");
      if (el.meta) el.meta.textContent = t("subtitle");
      if (el.featureDesc) {
        el.featureDesc.innerHTML =
          `<strong>${t("featuresTitle")}</strong> <span>${t("features")}</span>`;
      }
      if (el.badgeRow) {
        el.badgeRow.innerHTML =
          `<span class="badge">${t("badgeLocal")}</span>`;
      }
      if (el.legalStrip) {
        el.legalStrip.innerHTML =
          `<li>${t("legalFree")}</li>` +
          `<li>${t("legalLocal")}</li>`;
      }
    }
  }

  function setTopMode(mode) {
    state.topMode = mode;
    el.topModeTabs.querySelectorAll(".top-mode-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === mode);
    });
    el.unitsPanel.hidden = mode !== "units";
    el.currencyPanel.hidden = mode !== "currency";
    updateSidebarForMode();
    setStatus(t("ready"));
    if (mode === "currency" && !currencyBooted) {
      currencyBooted = true;
      bootCurrency();
    }
  }

  function renderCategoryTabs() {
    el.categoryTabs.innerHTML = "";
    state.registry.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mode-tab" + (state.category === c.id ? " active" : "");
      btn.textContent = t(CAT_KEY[c.id] || c.id);
      btn.addEventListener("click", () => {
        state.category = c.id;
        const pair = DEFAULT_PAIR[c.id] || [c.units[0], c.units[1] || c.units[0]];
        state.fromUnit = c.units.includes(pair[0]) ? pair[0] : c.units[0];
        state.toUnit = c.units.includes(pair[1]) ? pair[1] : (c.units[1] || c.units[0]);
        renderCategoryTabs();
        renderUnitSelects();
        convertUnits();
      });
      el.categoryTabs.appendChild(btn);
    });
  }

  function fillSelect(sel, items, selected, labelFn) {
    sel.innerHTML = "";
    items.forEach((item) => {
      const o = document.createElement("option");
      if (typeof item === "string") {
        o.value = item;
        o.textContent = labelFn ? labelFn(item) : item;
      } else {
        o.value = item.code || item;
        o.textContent = labelFn ? labelFn(item) : `${item.code} — ${item.name}`;
      }
      const val = typeof item === "string" ? item : item.code;
      if (val === selected) o.selected = true;
      sel.appendChild(o);
    });
  }

  function renderUnitSelects() {
    const cat = currentCat();
    if (!cat) return;
    fillSelect(el.fromUnit, cat.units, state.fromUnit);
    fillSelect(el.toUnit, cat.units, state.toUnit);
  }

  async function convertUnits() {
    const api = await apiReady();
    const cat = currentCat();
    if (!cat) return;
    const raw = String(el.fromValue.value || "").trim().replace(",", ".");
    if (raw === "" || raw === "-" || isNaN(Number(raw))) {
      el.toValue.value = "";
      el.convFormula.textContent = "";
      renderCommon(null);
      if (raw !== "") setStatus(t("invalidNumber"));
      return;
    }
    const value = Number(raw);
    state.value = raw;
    if (!api || !api.convert) {
      setStatus(t("hostMissing"));
      return;
    }
    try {
      const res = await api.convert(state.category, value, state.fromUnit, state.toUnit);
      if (!res || !res.ok) {
        setStatus(t("convertError"));
        return;
      }
      state.result = res.result;
      el.toValue.value = formatNum(res.result);
      el.convFormula.textContent =
        `${formatNum(value)} ${state.fromUnit} = ${formatNum(res.result)} ${state.toUnit}`;
      setStatus(t("ready"));
      renderCommon(value);
    } catch (_) {
      setStatus(t("convertError"));
    }
  }

  async function renderCommon(value) {
    const cat = currentCat();
    el.commonGrid.innerHTML = "";
    if (!cat || value == null) return;
    const api = await apiReady();
    for (const u of cat.units) {
      let out;
      if (cat.id === "temperature") {
        try {
          const r = await api.convert(cat.id, value, state.fromUnit, u);
          out = r && r.ok ? r.result : null;
        } catch (_) { out = null; }
      } else {
        out = localConvert(value, state.fromUnit, u, cat);
      }
      const cell = document.createElement("div");
      cell.className = "common-cell" + (u === state.toUnit ? " active" : "");
      cell.innerHTML =
        `<span class="common-unit">${u}</span><span class="common-val">${formatNum(out)}</span>`;
      cell.title = `${formatNum(value)} ${state.fromUnit} = ${formatNum(out)} ${u}`;
      cell.addEventListener("click", () => {
        state.toUnit = u;
        renderUnitSelects();
        convertUnits();
      });
      el.commonGrid.appendChild(cell);
    }
  }

  function swapUnits() {
    const a = state.fromUnit;
    state.fromUnit = state.toUnit;
    state.toUnit = a;
    if (el.toValue.value) el.fromValue.value = el.toValue.value;
    renderUnitSelects();
    convertUnits();
  }

  function applyCurrencyState(s) {
    if (!s || !s.ok) return;
    state.currencies = s.currencies || [];
    state.rates = s.rates || {};
    state.currencyDate = s.date;
    state.currencySource = s.source || "snapshot";
    if (!state.rates[state.currencyFrom]) state.currencyFrom = "EUR";
    if (!state.rates[state.currencyTo]) state.currencyTo = "USD";
    renderRateBar();
  }

  function renderRateBar() {
    const dateStr = state.currencyDate || "—";
    let key = "rateSnapshot";
    if (state.currencySource === "live") key = "rateLive";
    else if (state.currencySource === "cache") key = "rateCache";
    el.rateInfo.textContent = t(key).replace("{date}", dateStr);
    if (state.currencySource !== "live") {
      el.offlineBadge.textContent = t("offline");
      el.offlineBadge.hidden = false;
    } else {
      el.offlineBadge.hidden = true;
    }
  }

  function currencyName(c) {
    try {
      const name = new Intl.DisplayNames([suiteLang === "en" ? "en" : "fr"], { type: "currency" }).of(c.code);
      if (name && name !== c.code) return name;
    } catch (_) {}
    return c.name;
  }

  function renderCurrencySelects() {
    fillSelect(el.fromCode, state.currencies, state.currencyFrom, (c) => `${c.code} — ${currencyName(c)}`);
    fillSelect(el.toCode, state.currencies, state.currencyTo, (c) => `${c.code} — ${currencyName(c)}`);
  }

  function convertCurrency() {
    const raw = String(el.amount.value || "").trim().replace(",", ".");
    if (raw === "" || raw === "-" || isNaN(Number(raw))) {
      el.result.value = "";
      el.convFormulaCurrency.textContent = "";
      if (raw !== "") setStatus(t("invalidAmount"));
      return;
    }
    const amt = Number(raw);
    state.currencyAmount = raw;
    const rf = state.rates[state.currencyFrom];
    const rt = state.rates[state.currencyTo];
    if (rf == null || rt == null) {
      el.result.value = "";
      return;
    }
    const res = (amt / rf) * rt;
    const unit = (1 / rf) * rt;
    state.currencyResult = res;
    el.result.value = formatMoney(res);
    el.convFormulaCurrency.textContent =
      `${formatMoney(amt)} ${state.currencyFrom} = ${formatMoney(res)} ${state.currencyTo}  ·  1 ${state.currencyFrom} = ${formatMoney(unit)} ${state.currencyTo}`;
    setStatus(t("ready"));
  }

  async function refreshRates() {
    const api = await apiReady();
    const refreshFn = (api && (api.refresh_rates || api.refresh)) || null;
    if (!refreshFn) return;
    el.btnRefresh.disabled = true;
    setStatus(t("refreshing"));
    try {
      const s = await refreshFn.call(api);
      applyCurrencyState(s);
      renderCurrencySelects();
      convertCurrency();
      setStatus(t("ready"));
    } catch (_) {
      setStatus(t("ready"));
    } finally {
      el.btnRefresh.disabled = false;
    }
  }

  function swapCurrency() {
    const a = state.currencyFrom;
    state.currencyFrom = state.currencyTo;
    state.currencyTo = a;
    if (el.result.value) {
      const cleaned = el.result.value.replace(/\s/g, "").replace(",", ".").replace(/[^\d.-]/g, "");
      if (cleaned && !isNaN(Number(cleaned))) el.amount.value = cleaned;
    }
    renderCurrencySelects();
    convertCurrency();
  }

  async function bootCurrency() {
    const api = await apiReady();
    const getState = (api && (api.get_currency_state || api.get_state)) || null;
    if (getState) {
      try {
        const s = await getState.call(api);
        applyCurrencyState(s);
      } catch (_) {}
    }
    renderCurrencySelects();
    convertCurrency();
    setTimeout(() => refreshRates(), 200);
  }

  async function copyText(text) {
    const api = await apiReady();
    if (!text) return;
    try {
      if (api && api.copy_text) {
        const res = await api.copy_text(text);
        if (res && res.ok) { setStatus(t("copied")); return; }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        setStatus(t("copied"));
        return;
      }
      setStatus(t("copyFail"));
    } catch (_) {
      setStatus(t("copyFail"));
    }
  }

  function applyAccent(hex) {
    const accent = String(hex || "#3ec7ff").trim();
    if (!(accent.startsWith("#") && (accent.length === 4 || accent.length === 7))) return;
    let h = accent.slice(1);
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    const root = document.documentElement;
    root.style.setProperty("--accent", accent);
    root.style.setProperty("--accent-dim", `rgba(${r}, ${g}, ${b}, 0.2)`);
    root.style.setProperty("--accent-glow", `rgba(${r}, ${g}, ${b}, 0.4)`);
  }

  async function bootSuite(api) {
    const suite = window.MrAurevoXSuite;
    if (suite) {
      const settings = await suite.loadSuiteSettings(api);
      suiteLang = settings.language === "en" ? "en" : "fr";
      suite.applyAccent(settings.accent);
      suite.applyI18n(suiteLang, SUITE_I18N);
      return;
    }
    if (api && api.get_suite_settings) {
      try {
        const s = await api.get_suite_settings();
        if (s && s.accent) applyAccent(s.accent);
        if (s && s.language === "en") suiteLang = "en";
      } catch (_) {}
    }
  }

  function refreshChromeLabels() {
    el.btnCopy.textContent = t("btnCopy");
    el.btnCopyPair.textContent = t("btnCopyPair");
    el.btnCopyCurrency.textContent = t("btnCopy");
    el.btnCopyPairCurrency.textContent = t("btnCopyPair");
    el.btnRefresh.textContent = t("btnRefresh");
    el.btnAbout.textContent = t("btnAbout");
    el.topModeTabs.querySelectorAll(".top-mode-tab").forEach((btn) => {
      const key = btn.dataset.mode === "currency" ? "tabCurrency" : "tabUnits";
      btn.textContent = t(key);
    });
    if (el.updateTitle) el.updateTitle.textContent = t("updateTitle");
    if (el.btnUpdateNow) el.btnUpdateNow.textContent = t("btnUpdate");
    if (el.btnUpdateLater) el.btnUpdateLater.textContent = t("btnLater");
    updateSidebarForMode();
  }

  function showUpdateBanner(info) {
    if (!el.updateBanner || !info) return;
    pendingRemoteVersion = info.remote || null;
    const detail = t("updateDetail")
      .replace("{local}", info.local || "?")
      .replace("{remote}", info.remote || "?");
    if (el.updateDetail) el.updateDetail.textContent = detail;
    el.updateBanner.hidden = false;
  }

  function hideUpdateBanner() {
    if (el.updateBanner) el.updateBanner.hidden = true;
  }

  
  let updateCheckEnabled = true;

  
  
  function aboutLangIsEn() {
    try {
      if (typeof suiteLang === "string") return suiteLang === "en";
      if (typeof state !== "undefined" && state && state.lang === "en") return true;
    } catch (_) {}
    return false;
  }

  async function refreshAboutLocalPaths(api) {
    const list = document.getElementById("aboutPathsList");
    const pathHint = document.getElementById("aboutPathCopyHint");
    const title = document.querySelector("#aboutPaths .about-repo-label");
    const intro = document.querySelector("#aboutPaths > .about-note:not(#aboutPathCopyHint)");
    if (!list) return;
    if (title && typeof t === "function") title.textContent = t("aboutPathsTitle");
    if (intro && typeof t === "function") intro.textContent = t("aboutPathsIntro");
    list.replaceChildren();
    let paths = [];
    try {
      if (api && api.get_about_local_paths) {
        const r = await api.get_about_local_paths();
        if (r && Array.isArray(r.paths)) paths = r.paths;
      }
    } catch (_) {}
    const en = aboutLangIsEn();
    for (const entry of paths) {
      if (!entry || !entry.path) continue;
      const item = document.createElement("div");
      item.className = "about-path-item";
      const label = document.createElement("div");
      label.className = "about-path-label";
      label.textContent = (en && entry.labelEn) ? entry.labelEn : (entry.label || entry.id || "");
      const hint = document.createElement("div");
      hint.className = "about-path-hint";
      hint.textContent = (en && entry.hintEn) ? entry.hintEn : (entry.hint || "");
      const row = document.createElement("div");
      row.className = "about-repo-row";
      const input = document.createElement("input");
      input.type = "text";
      input.className = "about-repo-input";
      input.readOnly = true;
      input.spellcheck = false;
      input.value = entry.path;
      input.addEventListener("focus", () => { try { input.select(); } catch (_) {} });
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn accent";
      btn.textContent = t("btnCopyPath");
      btn.addEventListener("click", async (ev) => {
        ev.preventDefault();
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(entry.path);
          } else {
            input.focus();
            input.select();
            document.execCommand("copy");
          }
          if (pathHint) {
            pathHint.hidden = false;
            pathHint.textContent = t("aboutPathCopied");
            setTimeout(() => { pathHint.hidden = true; }, 1600);
          }
        } catch (_) {}
      });
      row.appendChild(input);
      row.appendChild(btn);
      item.appendChild(label);
      if (hint.textContent) item.appendChild(hint);
      item.appendChild(row);
      list.appendChild(item);
    }
  }

  
  function syncLangSwitch(lang) {
    const root = document.getElementById("langSwitch");
    if (!root) return;
    root.querySelectorAll(".hub-lang-seg").forEach((btn) => {
      const on = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  async function setAppLanguage(lang) {
    const next = lang === "en" ? "en" : "fr";
    try {
      const api = typeof apiReady === "function" ? await apiReady() : (window.pywebview && window.pywebview.api);
      if (api && api.set_suite_language) await api.set_suite_language(next);
    } catch (_) {}
    if (typeof suiteLang !== "undefined") suiteLang = next;
    try { if (typeof state !== "undefined" && state) state.lang = next; } catch (_) {}
    document.documentElement.lang = next;
    syncLangSwitch(next);
    const suiteApi = window.MrAurevoXSuite || window.suite;
    if (suiteApi && typeof suiteApi.applyI18n === "function" && typeof SUITE_I18N !== "undefined") {
      suiteApi.applyI18n(next, SUITE_I18N);
    }
    if (typeof refreshLabels === "function") refreshLabels();
    if (typeof applyLabels === "function") applyLabels();
    if (typeof refreshChromeLabels === "function") refreshChromeLabels();
    try {
      if (typeof updateSidebarForMode === "function") updateSidebarForMode();
      if (typeof renderCategoryTabs === "function") renderCategoryTabs();
      if (typeof renderUnitSelects === "function") renderUnitSelects();
      if (typeof renderCurrencySelects === "function") renderCurrencySelects();
      if (typeof convertUnits === "function") convertUnits();
      if (typeof convertCurrency === "function") convertCurrency();
    } catch (_) {}
    try {
      const api = typeof apiReady === "function" ? await apiReady() : (window.pywebview && window.pywebview.api);
      await refreshUpdateCheckButton(api);
      await fillAboutRepo(api);
      await refreshAboutLocalPaths(api);
      await refreshAboutVersion(api);
    } catch (_) {}
  }

  async function refreshAboutVersion(api) {
    const el = document.getElementById("aboutVersion");
    if (!el) return;
    let ver = "?";
    try {
      if (api && api.get_version) {
        const r = await api.get_version();
        if (r && r.version) ver = r.version;
      }
    } catch (_) {}
    const tpl = typeof t === "function" ? t("aboutVersion") : "Version {ver}";
    el.textContent = tpl.replace("{ver}", ver);
  }

  async function refreshGithubUpdateToggle(api) {
    const chk = document.getElementById("chkGithubUpdates");
    const hint = document.getElementById("aboutUpdateHint");
    if (!chk) return;
    let enabled = true;
    try {
      if (api && api.get_update_prefs) {
        const prefs = await api.get_update_prefs();
        if (prefs && prefs.ok) enabled = prefs.checkGithubUpdates !== false && prefs.checkUpdates !== false;
      }
    } catch (_) {}
    chk.checked = enabled;
    if (hint && typeof t === "function") hint.textContent = enabled ? t("aboutHintOn") : t("aboutHintOff");
  }

  async function wireRuleshubAbout() {
    const api = typeof apiReady === "function" ? await apiReady() : (window.pywebview && window.pywebview.api);
    await refreshGithubUpdateToggle(api);
    await refreshAboutVersion(api);
    const chk = document.getElementById("chkGithubUpdates");
    if (chk && !chk.dataset.wired) {
      chk.dataset.wired = "1";
      chk.addEventListener("change", async () => {
        const enabled = !!chk.checked;
        try {
          if (api && api.set_update_check_pref) await api.set_update_check_pref(enabled);
          else if (api && api.set_check_updates) await api.set_check_updates(enabled);
        } catch (_) {}
        const hint = document.getElementById("aboutUpdateHint");
        if (hint && typeof t === "function") hint.textContent = enabled ? t("aboutHintOn") : t("aboutHintOff");
      });
    }
    document.querySelectorAll("[data-legal]").forEach((btn) => {
      if (btn.dataset.wired) return;
      btn.dataset.wired = "1";
      btn.addEventListener("click", async (ev) => {
        ev.preventDefault();
        const kind = btn.getAttribute("data-legal");
        const body = document.getElementById("aboutLegalBody");
        if (!kind || !body) return;
        const lang = (typeof suiteLang === "string" && suiteLang === "en") ? "en" : "fr";
        const file = `${kind}.${lang}.md`;
        try {
          const res = await fetch(`legal/${file}`, { cache: "no-store" });
          body.textContent = res.ok ? await res.text() : t("legalLoadError").replace("{file}", file);
          body.hidden = false;
        } catch (err) {
          body.textContent = String(err);
          body.hidden = false;
        }
      });
    });
  }

  async function openReleaseInBrowser() {
    const api = typeof apiReady === "function" ? await apiReady() : (window.pywebview && window.pywebview.api);
    let url = "";
    try {
      if (window.__pendingReleaseUrl) url = window.__pendingReleaseUrl;
      else if (api && api.get_update_prefs) {
        const p = await api.get_update_prefs();
        if (p && p.repoUrl) url = p.repoUrl + "/releases/latest";
      }
    } catch (_) {}
    try {
      if (api && api.open_release_page) await api.open_release_page(url || "");
    } catch (_) {}
  }

  async function fillAboutRepo(api) {
    const input = document.getElementById("aboutRepoUrl");
    if (!input) return;
    try {
      let repo = null;
      if (api && api.get_update_prefs) {
        const prefs = await api.get_update_prefs();
        if (prefs && prefs.repoUrl) repo = prefs.repoUrl;
        else if (prefs && prefs.repo) repo = "https://github.com/" + prefs.repo;
      }
      if (!repo && api && api.get_version) {
        const ver = await api.get_version();
        if (ver && ver.repo) repo = "https://github.com/" + ver.repo;
      }
      if (repo) input.value = repo;
    } catch (_) {}
  }

  async function copyAboutRepo() {
    const input = document.getElementById("aboutRepoUrl");
    const hint = document.getElementById("aboutCopyHint");
    const url = (input && input.value || "").trim();
    if (!url) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        input.focus();
        input.select();
        document.execCommand("copy");
      }
      if (hint) {
        hint.hidden = false;
        hint.textContent = typeof t === "function" ? t("aboutCopied") : "Lien copié.";
        setTimeout(() => { hint.hidden = true; }, 1600);
      }
    } catch (_) {}
  }

  async function refreshUpdateCheckButton(api) {
    try { await refreshGithubUpdateToggle(api); } catch (_) {}
    // legacy button (if still present)

    const btn = document.getElementById("btnToggleUpdateCheck");
    const note = document.querySelector(".about-net");
    if (!btn) return;
    try {
      if (api && api.get_update_prefs) {
        const prefs = await api.get_update_prefs();
        if (prefs && prefs.ok) updateCheckEnabled = prefs.checkUpdates !== false;
      }
    } catch (_) {}
    btn.textContent = updateCheckEnabled
      ? (typeof t === "function" ? t("btnDisableUpdateCheck") : "Désactiver la vérif. GitHub")
      : (typeof t === "function" ? t("btnEnableUpdateCheck") : "Réactiver la vérif. GitHub");
    if (note && typeof t === "function") note.textContent = t("aboutNetNote");
    const repoLbl = document.querySelector('label[for="aboutRepoUrl"]');
    const btnCopy = document.getElementById("btnCopyRepo");
    if (repoLbl && typeof t === "function") repoLbl.textContent = t("aboutRepoLabel");
    if (btnCopy && typeof t === "function") btnCopy.textContent = t("btnCopyRepo");
  }

  async function toggleUpdateCheck() {
    const api = typeof apiReady === "function" ? await apiReady() : (window.pywebview && window.pywebview.api);
    if (!api || !api.set_check_updates) return;
    const next = !updateCheckEnabled;
    try {
      const res = await api.set_check_updates(next);
      if (res && res.ok) updateCheckEnabled = res.checkUpdates !== false;
    } catch (_) {}
    await refreshUpdateCheckButton(api);
    await fillAboutRepo(api);
    await refreshAboutLocalPaths(api);
  }

  async function runUpdateCheck(api) {
    if (!api || !api.check_for_update) return;
    try {
      if (api.get_update_prefs) {
        const prefs = await api.get_update_prefs();
        if (prefs && prefs.ok && (prefs.checkGithubUpdates === false || prefs.checkUpdates === false)) return;
      }
    } catch (_) {}

    try {
      const info = await api.check_for_update();
      if (!info || !info.ok || !info.updateAvailable) return;
      window.__pendingReleaseUrl = info.htmlUrl || (info.repo ? `https://github.com/${info.repo}/releases/latest` : "");
      showUpdateBanner(info);
    } catch (_) { /* offline / rate-limit — silent */ }
  }

  async function applyUpdateNow() {
    const api = await apiReady();
    if (!api || !api.apply_update) return;
    if (el.btnUpdateNow) el.btnUpdateNow.disabled = true;
    setStatus(t("updateApplying"));
    try {
      const res = await api.apply_update();
      if (res && res.ok && res.applied) { setStatus(t("updateDone")); hideUpdateBanner(); return; }
      setStatus((res && res.error) || t("updateFail"));
    } catch (e) {
      setStatus(String((e && e.message) || e) || t("updateFail"));
    } finally {
      if (el.btnUpdateNow) el.btnUpdateNow.disabled = false;
    }
  }

  async function dismissUpdateLater() {
    const api = await apiReady();
    hideUpdateBanner();
    try {
      if (api && api.dismiss_update) await api.dismiss_update(pendingRemoteVersion || "");
    } catch (_) {}
  }

  async function loadFactors(api) {
    for (const cat of state.registry) {
      if (cat.id === "temperature") continue;
      const factors = {};
      for (const u of cat.units) {
        try {
          const r = await api.convert(cat.id, 1, u, cat.base);
          factors[u] = r && r.ok ? r.result : null;
        } catch (_) { factors[u] = null; }
      }
      factors[cat.base] = 1;
      cat.unitFactors = factors;
    }
  }

  el.topModeTabs.querySelectorAll(".top-mode-tab").forEach((btn) => {
    btn.addEventListener("click", () => setTopMode(btn.dataset.mode));
  });
  el.fromValue.addEventListener("input", convertUnits);
  el.fromUnit.addEventListener("change", (e) => { state.fromUnit = e.target.value; convertUnits(); });
  el.toUnit.addEventListener("change", (e) => { state.toUnit = e.target.value; convertUnits(); });
  el.btnSwap.addEventListener("click", swapUnits);
  el.btnCopy.addEventListener("click", () => copyText(el.toValue.value || ""));
  el.btnCopyPair.addEventListener("click", () =>
    copyText(`${formatNum(Number(state.value))} ${state.fromUnit} = ${el.toValue.value} ${state.toUnit}`));
  el.amount.addEventListener("input", convertCurrency);
  el.fromCode.addEventListener("change", (e) => { state.currencyFrom = e.target.value; convertCurrency(); });
  el.toCode.addEventListener("change", (e) => { state.currencyTo = e.target.value; convertCurrency(); });
  el.btnSwapCurrency.addEventListener("click", swapCurrency);
  el.btnRefresh.addEventListener("click", refreshRates);
  el.btnCopyCurrency.addEventListener("click", () => copyText(el.result.value || ""));
  el.btnCopyPairCurrency.addEventListener("click", () =>
    copyText(`${formatMoney(Number(state.currencyAmount))} ${state.currencyFrom} = ${el.result.value} ${state.currencyTo}`));
  
  document.getElementById("langSwitch")?.addEventListener("click", (ev) => {
    const seg = ev.target.closest(".hub-lang-seg");
    if (!seg) return;
    const lang = seg.getAttribute("data-lang");
    if (lang) setAppLanguage(lang);
  });
  try {
    const bootLang = (typeof suiteLang === "string") ? suiteLang : "fr";
    syncLangSwitch(bootLang);
  } catch (_) {}

  el.btnAbout.addEventListener("click", async () => {
    const api = await apiReady();
    await refreshUpdateCheckButton(api);
    await fillAboutRepo(api);
    await refreshAboutLocalPaths(api);
    await wireRuleshubAbout();
    if (el.aboutDialog && el.aboutDialog.showModal) el.aboutDialog.showModal();
  });
  document.getElementById("btnCopyRepo")?.addEventListener("click", (ev) => {
    ev.preventDefault();
    copyAboutRepo();
  });
  document.getElementById("aboutRepoUrl")?.addEventListener("focus", (ev) => {
    try { ev.target.select(); } catch (_) {}
  });
  const btnRel = document.getElementById("btnOpenRelease") || el.btnUpdateNow;
  if (btnRel) btnRel.addEventListener("click", openReleaseInBrowser);
  if (el.btnUpdateLater) el.btnUpdateLater.addEventListener("click", dismissUpdateLater);

  (async () => {
    const api = await apiReady();
    await bootSuite(api);
    try { syncLangSwitch(suiteLang); } catch (_) {}
    refreshChromeLabels();
    if (api && api.get_registry) {
      try {
        const reg = await api.get_registry();
        if (reg && reg.ok) {
          state.registry = reg.categories.map((c) => ({ ...c, unitFactors: null }));
        }
      } catch (_) {}
    }
    await loadFactors(api);
    const first = state.registry[0];
    if (first) {
      state.category = first.id;
      const pair = DEFAULT_PAIR[first.id] || [first.units[0], first.units[1]];
      state.fromUnit = pair[0];
      state.toUnit = pair[1];
    }
    renderCategoryTabs();
    renderUnitSelects();
    await convertUnits();
    setTimeout(() => runUpdateCheck(api), 800);
  })();
})();
