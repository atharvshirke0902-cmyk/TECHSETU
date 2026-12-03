// TECHSETU: Smart Citizen Assistance - Interactive Logic

(function () {
  const LANG_KEY = "techsetuLang";
  const FONT_KEY = "techsetuFont";
  const CONTRAST_KEY = "techsetuContrast";

  const VALID_SECTIONS = ["home", "schemes", "healthcare", "education", "payments", "shopping", "services"];

  let currentLang = localStorage.getItem(LANG_KEY) || "en";
  if (!TECHSETU_I18N[currentLang]) currentLang = "en";

  let currentView = "home";
  let currentSchemeFilter = "all";

  // DOM References
  const viewHome = document.getElementById("view-home");
  const viewDetail = document.getElementById("view-detail");
  const detailTitle = document.getElementById("detailTitle");
  const detailSubtitle = document.getElementById("detailSubtitle");
  const detailFilterBar = document.getElementById("detailFilterBar");
  const detailCardsList = document.getElementById("detailCardsList");
  const trustedPlatformsPanel = document.getElementById("trustedPlatformsPanel");
  const trustedPlatformsGrid = document.getElementById("trustedPlatformsGrid");
  const helplinesGrid = document.getElementById("helplinesGrid");

  const globalSearchInput = document.getElementById("globalSearchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const searchResultsWrap = document.getElementById("searchResultsWrap");
  const searchResultsGrid = document.getElementById("searchResultsGrid");

  const contrastToggleBtn = document.getElementById("contrastToggleBtn");
  const heroSpeakBtn = document.getElementById("heroSpeakBtn");
  const voiceStatusBar = document.getElementById("voiceStatusBar");
  const voiceStatusText = document.getElementById("voiceStatusText");
  const stopVoiceBtn = document.getElementById("stopVoiceBtn");

  function t(key) {
    return (TECHSETU_I18N[currentLang] && TECHSETU_I18N[currentLang][key]) || TECHSETU_I18N.en[key] || key;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ==================== VOICE / TEXT-TO-SPEECH ====================
  function stopSpeaking() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    voiceStatusBar.classList.remove("visible");
  }

  function speakText(text, label) {
    if (!("speechSynthesis" in window)) {
      alert("Voice read-aloud is not supported in this browser.");
      return;
    }
    stopSpeaking();

    const utterance = new SpeechSynthesisUtterance(text);
    const langMap = { en: "en-IN", hi: "hi-IN", mr: "mr-IN" };
    const targetLocale = langMap[currentLang] || "en-IN";
    utterance.lang = targetLocale;
    utterance.rate = 0.92; // Clearer slower pace for senior citizens

    const voices = window.speechSynthesis.getVoices();
    const matchedVoice =
      voices.find((v) => v.lang.toLowerCase() === targetLocale.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(currentLang));
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onstart = () => {
      voiceStatusText.textContent = label || "Reading aloud...";
      voiceStatusBar.classList.add("visible");
    };
    utterance.onend = () => {
      voiceStatusBar.classList.remove("visible");
    };
    utterance.onerror = () => {
      voiceStatusBar.classList.remove("visible");
    };

    window.speechSynthesis.speak(utterance);
  }

  // ==================== TRANSLATIONS ====================
  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.title = `TECHSETU — ${t("siteName")}`;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (TECHSETU_I18N[currentLang][key]) {
        el.textContent = TECHSETU_I18N[currentLang][key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (TECHSETU_I18N[currentLang][key]) {
        el.setAttribute("placeholder", TECHSETU_I18N[currentLang][key]);
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLang);
    });
  }

  // ==================== RENDER HELPLINES ====================
  function renderHelplines() {
    helplinesGrid.innerHTML = TECHSETU_HELPLINES.map(
      (item) => `
      <div class="helpline-card">
        <div class="helpline-num">${escapeHtml(item.num)}</div>
        <div class="helpline-label">${escapeHtml(t(item.key))}</div>
      </div>
    `
    ).join("");
  }

  // ==================== RENDER DETAIL VIEW ====================
  function renderDetailView(sectionId, focusItemId) {
    const meta = SECTION_META[sectionId];
    if (!meta) return;

    detailTitle.textContent = meta.title[currentLang];
    detailSubtitle.textContent = meta.subtitle[currentLang];

    // Show filter bar only for Government Schemes
    detailFilterBar.style.display = sectionId === "schemes" ? "flex" : "none";

    // Show trusted platforms only for Online Shopping
    if (sectionId === "shopping") {
      trustedPlatformsPanel.style.display = "block";
      trustedPlatformsGrid.innerHTML = TRUSTED_SHOPPING_PLATFORMS.map(
        (plat) => `
        <div class="platform-card">
          <h4>${escapeHtml(plat.name)}</h4>
          <p>${escapeHtml(plat.desc[currentLang])}</p>
          <a href="${escapeHtml(plat.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-green" style="margin-top:auto; padding:9px 12px; font-size:0.86rem;">
            ${escapeHtml(t("btnOfficialSite"))} ↗
          </a>
        </div>
      `
      ).join("");
    } else {
      trustedPlatformsPanel.style.display = "none";
    }

    let items = SERVICE_ITEMS.filter((item) => item.section === sectionId);
    if (sectionId === "schemes" && currentSchemeFilter !== "all") {
      items = items.filter((item) => item.tags.includes(currentSchemeFilter));
    }

    detailCardsList.innerHTML = items
      .map((item) => {
        const docs = item.documents[currentLang] || item.documents.en;
        const steps = item.steps[currentLang] || item.steps.en;
        return `
        <article class="guide-card" id="item-${escapeHtml(item.id)}">
          <div class="guide-card-top">
            <div>
              <h2>${escapeHtml(item.title[currentLang])}</h2>
            </div>
            <button type="button" class="btn btn-outline speak-card-btn" data-speak-id="${escapeHtml(item.id)}" style="padding: 8px 14px; font-size: 0.86rem;">
              🔊 ${escapeHtml(t("voiceListen"))}
            </button>
          </div>

          <p class="guide-summary">${escapeHtml(item.summary[currentLang])}</p>

          <div class="guide-meta-grid">
            <div class="meta-panel">
              <strong>${escapeHtml(t("labelEligibility"))}</strong>
              <span>${escapeHtml(item.eligibility[currentLang])}</span>
            </div>
            <div class="meta-panel green">
              <strong>${escapeHtml(t("labelBenefits"))}</strong>
              <span>${escapeHtml(item.benefits[currentLang])}</span>
            </div>
          </div>

          <div style="margin-bottom: 14px;">
            <strong style="display:block; font-size:0.86rem; color:var(--blue-dark); margin-bottom:8px; text-transform:uppercase;">
              ${escapeHtml(t("labelDocuments"))}
            </strong>
            <div class="doc-list">
              ${docs.map((doc) => `<span class="doc-chip">${escapeHtml(doc)}</span>`).join("")}
            </div>
          </div>

          <div class="steps-box">
            <h3>${escapeHtml(t("labelSteps"))}</h3>
            <ol class="steps-list">
              ${steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
            </ol>
          </div>

          <div class="precaution-box">
            <strong>⚠ ${escapeHtml(t("labelSafetyTip"))}:</strong>
            <span>${escapeHtml(item.safetyTip[currentLang])}</span>
          </div>

          <div class="guide-card-footer">
            <span class="updated-tag">${escapeHtml(t("labelUpdated"))} ${escapeHtml(LAST_UPDATED_LABEL[currentLang])}</span>
            <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-blue">
              ${escapeHtml(item.urlLabel[currentLang])} ↗
            </a>
          </div>
        </article>
      `;
      })
      .join("");

    if (focusItemId) {
      setTimeout(() => {
        const target = document.getElementById(`item-${focusItemId}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  }

  // ==================== SMART GLOBAL SEARCH ====================
  function runSearch() {
    const query = globalSearchInput.value.trim().toLowerCase();
    if (!query) {
      searchResultsWrap.classList.remove("visible");
      searchResultsGrid.innerHTML = "";
      return;
    }

    const matches = SERVICE_ITEMS.filter((item) => {
      const text = [
        item.title.en,
        item.title.mr,
        item.title.hi,
        item.summary[currentLang],
        item.eligibility[currentLang],
        item.benefits[currentLang],
        (item.steps[currentLang] || []).join(" "),
        item.section,
        item.tags.join(" ")
      ]
        .join(" ")
        .toLowerCase();
      return text.includes(query);
    });

    searchResultsWrap.classList.add("visible");

    if (matches.length === 0) {
      searchResultsGrid.innerHTML = `<div class="search-card" style="grid-column:1/-1;"><p style="margin:0;">${escapeHtml(t("searchNoResults"))}</p></div>`;
      return;
    }

    searchResultsGrid.innerHTML = matches
      .map((item) => {
        const secMeta = SECTION_META[item.section];
        return `
        <div class="search-card">
          <span class="badge badge-blue" style="align-self:flex-start;">${escapeHtml(secMeta.title[currentLang])}</span>
          <strong style="color:var(--blue-dark); font-size:1rem;">${escapeHtml(item.title[currentLang])}</strong>
          <p style="margin:0; font-size:0.88rem; color:var(--text-muted);">${escapeHtml(item.summary[currentLang])}</p>
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:auto; padding-top:6px;">
            <button type="button" class="btn btn-blue search-open-btn" data-open-sec="${escapeHtml(item.section)}" data-open-id="${escapeHtml(item.id)}" style="padding:8px 12px; font-size:0.84rem;">
              ${escapeHtml(t("btnOpenSection"))}
            </button>
            <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="padding:8px 12px; font-size:0.84rem;">
              ${escapeHtml(t("btnOfficialSite"))} ↗
            </a>
          </div>
        </div>
      `;
      })
      .join("");
  }

  // ==================== NAVIGATION & ROUTING ====================
  function navigateTo(viewName, focusItemId, updateHash = true) {
    if (!VALID_SECTIONS.includes(viewName)) viewName = "home";
    currentView = viewName;
    stopSpeaking();

    document.querySelectorAll(".nav-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.getAttribute("data-nav") === viewName);
    });

    if (viewName === "home") {
      viewHome.classList.add("active");
      viewDetail.classList.remove("active");
    } else {
      viewHome.classList.remove("active");
      viewDetail.classList.add("active");
      renderDetailView(viewName, focusItemId);
    }

    if (updateHash) {
      window.location.hash = viewName === "home" ? "" : `#${viewName}`;
    }

    if (!focusItemId) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function setLanguage(lang) {
    if (!TECHSETU_I18N[lang]) return;
    currentLang = lang;
    localStorage.setItem(LANG_KEY, lang);
    stopSpeaking();
    applyTranslations();
    renderHelplines();
    runSearch();
    if (currentView !== "home") {
      renderDetailView(currentView);
    }
  }

  function setFontScale(scale) {
    document.documentElement.style.setProperty("--font-scale", scale);
    localStorage.setItem(FONT_KEY, scale);
    document.querySelectorAll("[data-font]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-font") === String(scale));
    });
  }

  function setHighContrast(enabled) {
    document.body.classList.toggle("high-contrast", enabled);
    contrastToggleBtn.classList.toggle("active", enabled);
    contrastToggleBtn.setAttribute("aria-pressed", String(enabled));
    localStorage.setItem(CONTRAST_KEY, enabled ? "1" : "0");
  }

  // ==================== EVENT LISTENERS ====================
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.getAttribute("data-lang")));
  });

  document.querySelectorAll("[data-font]").forEach((btn) => {
    btn.addEventListener("click", () => setFontScale(btn.getAttribute("data-font")));
  });

  contrastToggleBtn.addEventListener("click", () => {
    setHighContrast(!document.body.classList.contains("high-contrast"));
  });

  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.addEventListener("click", () => {
      navigateTo(el.getAttribute("data-nav"));
    });
  });

  detailFilterBar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    currentSchemeFilter = btn.getAttribute("data-filter");
    detailFilterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderDetailView("schemes");
  });

  detailCardsList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-speak-id]");
    if (!btn) return;
    const item = SERVICE_ITEMS.find((x) => x.id === btn.getAttribute("data-speak-id"));
    if (!item) return;

    const stepsText = (item.steps[currentLang] || [])
      .map((s, idx) => `${idx + 1}. ${s}`)
      .join(" ");
    const fullText = `${item.title[currentLang]}. ${item.summary[currentLang]}. ${t("labelSteps")}: ${stepsText}. ${t("labelSafetyTip")}: ${item.safetyTip[currentLang]}`;
    speakText(fullText, item.title[currentLang]);
  });

  heroSpeakBtn.addEventListener("click", () => {
    const text = `${t("siteName")}. ${t("heroHeading")}. ${t("heroIntro")}`;
    speakText(text, t("heroHeading"));
  });

  stopVoiceBtn.addEventListener("click", stopSpeaking);

  globalSearchInput.addEventListener("input", runSearch);
  clearSearchBtn.addEventListener("click", () => {
    globalSearchInput.value = "";
    runSearch();
    globalSearchInput.focus();
  });

  searchResultsGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".search-open-btn");
    if (!btn) return;
    navigateTo(btn.getAttribute("data-open-sec"), btn.getAttribute("data-open-id"));
  });

  window.addEventListener("hashchange", () => {
    const hash = window.location.hash.replace("#", "");
    navigateTo(VALID_SECTIONS.includes(hash) ? hash : "home", null, false);
  });

  // ==================== INIT ====================
  const savedFont = localStorage.getItem(FONT_KEY);
  if (savedFont) setFontScale(savedFont);

  const savedContrast = localStorage.getItem(CONTRAST_KEY) === "1";
  if (savedContrast) setHighContrast(true);

  applyTranslations();
  renderHelplines();

  const initialHash = window.location.hash.replace("#", "");
  if (VALID_SECTIONS.includes(initialHash) && initialHash !== "home") {
    navigateTo(initialHash, null, false);
  }
})();
