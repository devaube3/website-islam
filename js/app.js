(function (global) {
  'use strict';

  var APP_CONFIG = {
    version: 'v1.2.1',
    apkSizeLabel: '5.9 MB',
    apkUrl: './downloads/LenteraHati-Release.apk',
    // Hosted statically under ./app/ alongside the download portal (update if moved to custom domain)
    webPwaUrl: './app/'
  };

  var state = {
    lang: global.LenteraI18n.getInitialLanguage(),
    previewTab: 'beranda',
    deferredInstallPrompt: null,
    isPortalInstalled: false
  };

  function detectPlatform() {
    var ua = (global.navigator && global.navigator.userAgent) || '';
    var isIOS = /iPhone|iPad|iPod/i.test(ua) ||
      (global.navigator && global.navigator.platform === 'MacIntel' && global.navigator.maxTouchPoints > 1);
    var isAndroid = /Android/i.test(ua);
    if (isIOS) return 'ios';
    if (isAndroid) return 'android';
    return 'desktop';
  }

  function el(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getTileIconSvg(idx) {
    var icons = [
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm3.5 6.5-2.3 5.2-5.2 2.3 2.3-5.2 5.2-2.3z"/></svg>',
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9zm0 14a5 5 0 1 1 5-5 5 5 0 0 1-5 5z"/></svg>',
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5A5.5 5.5 0 0 1 12 5a5.5 5.5 0 0 1 10 3.5c0 3.78-3.4 6.86-8.55 11.54z"/></svg>',
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M4 5h16v14H4V5zm3 3v2h10V8H7zm0 4v2h10v-2H7z"/></svg>',
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>',
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6 2h9l5 5v15H6V2zm8 1.5V8h4.5L14 3.5z"/></svg>',
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 3 8v13h18V8l-9-5zm0 2.3L18.5 9H5.5L12 5.3z"/></svg>',
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7zm-2 7h14v11H5V9z"/></svg>'
    ];
    return icons[idx % icons.length];
  }

  function renderPhonePreview(dict) {
    var screen = el('phoneScreenBody');
    if (!screen) return;

    el('previewTabBeranda').textContent = dict.previewTabBeranda;
    el('previewTabPrayer').textContent = dict.previewTabPrayer;
    el('previewTabQuran').textContent = dict.previewTabQuran;
    el('previewTabQibla').textContent = dict.previewTabQibla;

    el('previewTabBeranda').classList.toggle('active', state.previewTab === 'beranda');
    el('previewTabPrayer').classList.toggle('active', state.previewTab === 'prayer');
    el('previewTabQuran').classList.toggle('active', state.previewTab === 'quran');
    el('previewTabQibla').classList.toggle('active', state.previewTab === 'qibla');

    var navMap = { beranda: 0, prayer: 1, quran: 2 };
    var bottomNav = el('phoneBottomNav');
    if (bottomNav) {
      var navItems = bottomNav.querySelectorAll('.app-nav-item');
      for (var i = 0; i < navItems.length; i++) {
        navItems[i].classList.toggle('active', navMap[state.previewTab] === i);
      }
    }

    if (state.previewTab === 'prayer') {
      var schedHtml = dict.previewScheduleRows.map(function (r) {
        return '<div class="app-sched-row' + (r.active ? ' active' : '') + '"><span>' +
          escapeHtml(r.k) + '</span><span>' + escapeHtml(r.t) + '</span></div>';
      }).join('');
      screen.innerHTML =
        '<div class="app-hero-card" style="text-align:center;">' +
          '<div style="font-size:0.74rem;font-weight:800;color:#BCE6D6;margin-bottom:4px;">' + escapeHtml(dict.previewScheduleTitle) + '</div>' +
          '<div class="app-clock" style="font-size:2rem;">' + escapeHtml(dict.previewClock) + '<span class="app-clock-tz">' + escapeHtml(dict.previewTz) + '</span></div>' +
          '<div class="app-loc-row" style="justify-content:center;margin-top:5px;">' + escapeHtml(dict.previewCity) + '</div>' +
          '<div style="display:flex;justify-content:center;gap:8px;margin-top:8px;">' +
            '<span style="background:#FFFFFF;color:#064E3B;border-radius:999px;padding:4px 10px;font-size:0.64rem;font-weight:800;">' + escapeHtml(dict.previewBtnCal) + '</span>' +
            '<span style="background:#FFFFFF;color:#064E3B;border-radius:999px;padding:4px 10px;font-size:0.64rem;font-weight:800;">' + escapeHtml(dict.previewBtnQibla) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="app-body-card" style="padding:8px 10px;">' + schedHtml + '</div>';
      return;
    }

    if (state.previewTab === 'quran') {
      screen.innerHTML =
        '<div class="app-hero-card">' +
          '<div class="app-top-meta"><span>' + escapeHtml(dict.previewTabQuran) + '</span>' +
            '<span style="display:inline-flex;gap:4px;">' +
              '<span style="background:#FFFFFF;color:#064E3B;padding:2px 7px;border-radius:999px;font-size:0.6rem;font-weight:800;">' + escapeHtml(dict.previewQuranModeSurah) + '</span>' +
              '<span style="background:rgba(255,255,255,0.16);padding:2px 7px;border-radius:999px;font-size:0.6rem;">' + escapeHtml(dict.previewQuranModeJuz) + '</span>' +
            '</span>' +
          '</div>' +
          '<div style="font-size:1.02rem;font-weight:800;margin-top:6px;">' + escapeHtml(dict.previewSurah) + '</div>' +
          '<div class="app-hijri">' + escapeHtml(dict.previewDateFull) + ' • ' + escapeHtml(dict.previewHijri) + '</div>' +
        '</div>' +
        '<div class="app-body-card">' +
          '<div class="app-quran-ar">' + escapeHtml(dict.previewQuranAr) + '</div>' +
          '<div style="font-size:0.78rem;color:#4C655B;line-height:1.5;margin-bottom:10px;">' + escapeHtml(dict.previewQuranId) + '</div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding-top:8px;border-top:1px solid #E0E7E3;">' +
            '<span class="app-bookmark-tag">' + escapeHtml(dict.previewBookmark) + '</span>' +
            '<span style="background:#064E3B;color:#FFFFFF;border-radius:999px;padding:4px 10px;font-size:0.65rem;font-weight:800;">' + escapeHtml(dict.previewPlayAyah) + '</span>' +
          '</div>' +
        '</div>';
      return;
    }

    if (state.previewTab === 'qibla') {
      screen.innerHTML =
        '<div class="app-hero-card">' +
          '<div class="app-top-meta"><span>' + escapeHtml(dict.previewQiblaHeading) + '</span>' +
            '<span style="display:inline-flex;gap:4px;">' +
              '<span style="background:#FFFFFF;color:#064E3B;padding:2px 7px;border-radius:999px;font-size:0.6rem;font-weight:800;">' + escapeHtml(dict.previewQiblaModeStd) + '</span>' +
              '<span style="background:rgba(255,255,255,0.16);padding:2px 7px;border-radius:999px;font-size:0.6rem;">' + escapeHtml(dict.previewQiblaModeAr) + '</span>' +
            '</span>' +
          '</div>' +
          '<div class="app-loc-row" style="margin-top:6px;">' + escapeHtml(dict.previewCity) + '</div>' +
          '<div class="app-hijri">' + escapeHtml(dict.previewQiblaDist) + '</div>' +
        '</div>' +
        '<div class="app-body-card app-compass-wrap">' +
          '<svg width="136" height="136" viewBox="0 0 120 120" aria-hidden="true">' +
            '<circle cx="60" cy="60" r="52" fill="#ECFDF5" stroke="#064E3B" stroke-width="3"/>' +
            '<circle cx="60" cy="60" r="38" fill="none" stroke="#A7F3D0" stroke-dasharray="4 4" stroke-width="1.5"/>' +
            '<polygon points="60,16 68,62 60,54 52,62" fill="#064E3B"/>' +
            '<polygon points="60,104 68,62 60,70 52,62" fill="#E8BE54"/>' +
            '<circle cx="60" cy="60" r="5" fill="#042419"/>' +
          '</svg>' +
          '<div style="font-weight:800;font-size:1.05rem;color:#064E3B;margin-top:8px;">' + escapeHtml(dict.previewQiblaDeg) + '</div>' +
        '</div>';
      return;
    }

    // Default: Actual Beranda (Home) matching IslamicDashboard.js
    var pNames = dict.previewPrayerNames || ['Subuh', 'Dzuhur', 'Ashar', 'Maghrib', 'Isya'];
    var pTimes = ['04:14', '11:48', '15:04', '17:58', '19:12'];
    var activeIdx = state.lang === 'ja' ? 2 : 1;
    var cells = pNames.map(function (name, idx) {
      return '<div class="app-prayer-cell' + (idx === activeIdx ? ' active' : '') + '"><div>' +
        escapeHtml(name) + '</div><div style="margin-top:2px;font-weight:700;">' + pTimes[idx] + '</div></div>';
    }).join('');

    var tilesHtml = dict.previewTiles.map(function (lbl, idx) {
      var warm = idx === 3 || idx === 4;
      return '<div class="app-tile">' +
        '<span class="app-tile-box' + (warm ? ' warm' : '') + '">' + getTileIconSvg(idx) + '</span>' +
        '<span class="app-tile-lbl">' + escapeHtml(lbl) + '</span>' +
      '</div>';
    }).join('');

    screen.innerHTML =
      '<div class="app-hero-card">' +
        '<div class="app-top-meta"><span>LenteraHati</span><span class="app-hi-pill">' + escapeHtml(dict.previewHiUser) + '</span></div>' +
        '<div class="app-loc-row">' +
          '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5z"/></svg>' +
          '<span>' + escapeHtml(dict.previewCity) + '</span>' +
        '</div>' +
        '<div class="app-clock">' + escapeHtml(dict.previewClock) + '<span class="app-clock-tz">' + escapeHtml(dict.previewTz) + '</span></div>' +
        '<div class="app-hijri">' + escapeHtml(dict.previewDateFull) + ' • ' + escapeHtml(dict.previewHijri) + '</div>' +
        '<div class="app-next-pill">' +
          '<div class="app-next-head">' +
            '<div><div class="app-next-eyebrow">' + escapeHtml(dict.previewNextLabel) + '</div><div class="app-next-name">' + escapeHtml(dict.previewNextValue) + '</div></div>' +
            '<span class="app-countdown-badge">' + escapeHtml(dict.previewCountdown) + '</span>' +
          '</div>' +
          '<div class="app-prayer-row">' + cells + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="app-body-card">' +
        '<div class="app-ibadah-head">' +
          '<span class="app-ibadah-title">' + escapeHtml(dict.previewIbadahTitle) + '</span>' +
          '<span class="app-see-all">' + escapeHtml(dict.previewSeeAll) + '</span>' +
        '</div>' +
        '<div class="app-launcher-grid">' + tilesHtml + '</div>' +
      '</div>' +
      '<div class="app-promo-strip">' +
        '<span class="app-promo-badge">' + escapeHtml(dict.previewPromoChip) + '</span>' +
        '<span class="app-promo-price">' + escapeHtml(dict.previewPromoPrice) + '</span>' +
      '</div>';
  }

  function renderBand(dict) {
    el('bandTitle').textContent = dict.bandTitle;
    var grid = el('bandGrid');
    grid.innerHTML = '';
    dict.bandItems.forEach(function (item) {
      var card = document.createElement('div');
      card.className = 'band-card';
      var t = document.createElement('div');
      t.className = 'band-card-title';
      t.textContent = item.k;
      var d = document.createElement('div');
      d.className = 'band-card-desc';
      d.textContent = item.v;
      card.appendChild(t);
      card.appendChild(d);
      grid.appendChild(card);
    });
  }

  function renderFeatures(dict) {
    var grid = el('featuresGrid');
    if (!grid) return;
    var icons = [
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 11h4v-2h-3V7h-2v6z"/></svg>',
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5C4.7 20 4 19.3 4 18.5v-13zm9-1.5h5.5C19.3 4 20 4.7 20 5.5v13c0 .8-.7 1.5-1.5 1.5H13V4z"/></svg>',
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm3.5 6.5-2.3 5.2-5.2 2.3 2.3-5.2 5.2-2.3z"/></svg>',
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 3 8v13h18V8l-9-5zm0 2.3L18.5 9H5.5L12 5.3z"/></svg>',
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5a9.5 9.5 0 1 0 9.5 9.5A9.5 9.5 0 0 0 12 2.5zm0 16a6.5 6.5 0 1 1 6.5-6.5 6.5 6.5 0 0 1-6.5 6.5z"/></svg>',
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6zm11 5a1.5 1.5 0 1 0 0 3h3v-3h-3z"/></svg>'
    ];
    grid.innerHTML = '';
    dict.features.forEach(function (item, idx) {
      var card = document.createElement('article');
      card.className = 'feature-card';
      card.innerHTML =
        '<div class="feature-icon">' + icons[idx % icons.length] + '</div>' +
        '<h3 class="feature-title"></h3>' +
        '<p class="feature-desc"></p>';
      card.querySelector('.feature-title').textContent = item.title;
      card.querySelector('.feature-desc').textContent = item.desc;
      grid.appendChild(card);
    });
  }

  function renderSpecs(dict) {
    el('specsEyebrow').textContent = dict.specsEyebrow;
    el('specsTitle').textContent = dict.specsTitle;
    el('specsSubtitle').textContent = dict.specsSubtitle;
    el('specsContentTitle').textContent = dict.specsContentTitle;
    el('specsTechTitle').textContent = dict.specsTechTitle;

    var cList = el('specsContentList');
    cList.innerHTML = '';
    dict.specsContentItems.forEach(function (itemText) {
      var li = document.createElement('li');
      li.className = 'catalog-item';
      li.innerHTML =
        '<span class="catalog-check" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg></span>' +
        '<span class="catalog-txt"></span>';
      li.querySelector('.catalog-txt').textContent = itemText;
      cList.appendChild(li);
    });

    var tTable = el('specsTechTable');
    tTable.innerHTML = '';
    dict.specsTechRows.forEach(function (row) {
      var div = document.createElement('div');
      div.className = 'tech-row';
      var k = document.createElement('span');
      k.className = 'tech-k';
      k.textContent = row.k;
      var v = document.createElement('span');
      v.className = 'tech-v';
      v.textContent = row.v;
      div.appendChild(k);
      div.appendChild(v);
      tTable.appendChild(div);
    });
  }

  function fillSteps(listEl, steps) {
    if (!listEl) return;
    listEl.innerHTML = '';
    steps.forEach(function (stepText, idx) {
      var li = document.createElement('li');
      li.className = 'step-item';
      var num = document.createElement('span');
      num.className = 'step-num';
      num.textContent = String(idx + 1);
      var txt = document.createElement('span');
      txt.textContent = stepText;
      li.appendChild(num);
      li.appendChild(txt);
      listEl.appendChild(li);
    });
  }

  function render() {
    var dict = global.LenteraI18n.getDict(state.lang);
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = dict.pageTitle;

    el('brandPublisher').textContent = dict.publisher;
    el('navFeatures').textContent = dict.navFeatures;
    el('navSpecs').textContent = dict.navSpecs;
    el('navDownload').textContent = dict.navDownload;
    el('navGuide').textContent = dict.navGuide;
    el('navCtaApk').textContent = dict.navCtaApk;
    el('navCtaApk').setAttribute('href', APP_CONFIG.apkUrl);

    el('langLabel').textContent = dict.langLabel;
    el('langSelect').value = state.lang;

    el('heroEyebrow').textContent = dict.heroEyebrow;
    el('heroTitle').textContent = dict.heroTitle;
    el('heroSubtitle').textContent = dict.heroSubtitle;

    el('heroBtnApkText').textContent = dict.btnDownloadApk;
    el('heroBtnApk').setAttribute('href', APP_CONFIG.apkUrl);
    el('heroBtnWebPwa').textContent = dict.btnOpenWebPwa;
    el('heroBtnWebPwa').setAttribute('href', APP_CONFIG.webPwaUrl);
    el('heroBtnIosSoon').textContent = dict.btnIosSoonShort;

    var platform = detectPlatform();
    var note = dict.platformNoteDesktop;
    if (platform === 'android') note = dict.platformNoteAndroid;
    if (platform === 'ios') note = dict.platformNoteIos;
    el('heroSubNote').textContent = dict.btnDownloadMeta + ' • ' + note;

    el('stat1Num').textContent = dict.stat1Num;
    el('stat1Label').textContent = dict.stat1Label;
    el('stat2Num').textContent = dict.stat2Num;
    el('stat2Label').textContent = dict.stat2Label;
    el('stat3Num').textContent = dict.stat3Num;
    el('stat3Label').textContent = dict.stat3Label;

    var navEl = el('phoneBottomNav');
    if (navEl && dict.previewNavLabels) {
      var lbls = navEl.querySelectorAll('.app-nav-lbl');
      for (var ni = 0; ni < lbls.length && ni < dict.previewNavLabels.length; ni++) {
        lbls[ni].textContent = dict.previewNavLabels[ni];
      }
    }

    renderPhonePreview(dict);
    renderBand(dict);

    el('featuresEyebrow').textContent = dict.featuresEyebrow;
    el('featuresTitle').textContent = dict.featuresTitle;
    el('featuresSubtitle').textContent = dict.featuresSubtitle;
    renderFeatures(dict);
    renderSpecs(dict);

    el('downloadEyebrow').textContent = dict.downloadEyebrow;
    el('downloadTitle').textContent = dict.downloadTitle;
    el('downloadSubtitle').textContent = dict.downloadSubtitle;

    el('cardApkTag').textContent = dict.cardApkTag;
    el('cardApkTitle').textContent = dict.cardApkTitle;
    el('cardApkDesc').textContent = dict.cardApkDesc;
    el('cardApkBtn').textContent = dict.btnDownloadApk;
    el('cardApkBtn').setAttribute('href', APP_CONFIG.apkUrl);

    el('cardIosTag').textContent = dict.cardIosTag;
    el('cardIosTitle').textContent = dict.cardIosTitle;
    el('cardIosDesc').textContent = dict.cardIosDesc;
    el('cardIosBtn').textContent = dict.cardIosBtn;

    el('cardPwaTag').textContent = dict.cardPwaTag;
    el('cardPwaTitle').textContent = dict.cardPwaTitle;
    el('cardPwaDesc').textContent = dict.cardPwaDesc;
    el('cardPwaBtn').textContent = dict.btnOpenWebPwa;
    el('cardPwaBtn').setAttribute('href', APP_CONFIG.webPwaUrl);

    var installBtn = el('btnInstallPortal');
    if (state.isPortalInstalled) {
      installBtn.textContent = dict.btnInstalled;
      installBtn.disabled = true;
    } else {
      installBtn.textContent = dict.btnInstallPortal;
      installBtn.disabled = false;
    }

    el('guideEyebrow').textContent = dict.guideEyebrow;
    el('guideTitle').textContent = dict.guideTitle;
    el('guideSubtitle').textContent = dict.guideSubtitle;
    el('androidGuideTitle').textContent = dict.androidGuideTitle;
    el('iosGuideTitle').textContent = dict.iosGuideTitle;
    fillSteps(el('androidStepsList'), dict.androidSteps);
    fillSteps(el('iosStepsList'), dict.iosSteps);

    el('footerDesc').textContent = dict.footerDesc;
    el('footerColNav').textContent = dict.footerColNav;
    el('footerColPlatform').textContent = dict.footerColPlatform;
    el('footerColInfo').textContent = dict.footerColInfo;
    el('footerNavFeatures').textContent = dict.navFeatures;
    el('footerNavSpecs').textContent = dict.navSpecs;
    el('footerNavDownload').textContent = dict.navDownload;
    el('footerNavGuide').textContent = dict.navGuide;
    el('footerApkLink').textContent = dict.footerApkLabel;
    el('footerApkLink').setAttribute('href', APP_CONFIG.apkUrl);
    el('footerIosSoonText').textContent = dict.footerIosSoonLabel;
    el('footerPwaLink').textContent = dict.footerPwaLabel;
    el('footerPwaLink').setAttribute('href', APP_CONFIG.webPwaUrl);
    el('footerCompany').textContent = dict.footerCompany;
    el('footerRights').textContent = dict.footerRights;
  }

  function bindEvents() {
    el('langSelect').addEventListener('change', function (e) {
      state.lang = global.LenteraI18n.saveLanguage(e.target.value);
      render();
    });

    el('previewTabBeranda').addEventListener('click', function () {
      state.previewTab = 'beranda';
      renderPhonePreview(global.LenteraI18n.getDict(state.lang));
    });
    el('previewTabPrayer').addEventListener('click', function () {
      state.previewTab = 'prayer';
      renderPhonePreview(global.LenteraI18n.getDict(state.lang));
    });
    el('previewTabQuran').addEventListener('click', function () {
      state.previewTab = 'quran';
      renderPhonePreview(global.LenteraI18n.getDict(state.lang));
    });
    el('previewTabQibla').addEventListener('click', function () {
      state.previewTab = 'qibla';
      renderPhonePreview(global.LenteraI18n.getDict(state.lang));
    });

    var navMap = { navPhoneHome: 'beranda', navPhonePrayer: 'prayer', navPhoneQuran: 'quran' };
    Object.keys(navMap).forEach(function (btnId) {
      var btn = el(btnId);
      if (btn) {
        btn.addEventListener('click', function () {
          state.previewTab = navMap[btnId];
          renderPhonePreview(global.LenteraI18n.getDict(state.lang));
        });
      }
    });

    el('btnInstallPortal').addEventListener('click', function () {
      if (state.deferredInstallPrompt) {
        state.deferredInstallPrompt.prompt();
        state.deferredInstallPrompt.userChoice.then(function (choice) {
          if (choice && choice.outcome === 'accepted') {
            state.isPortalInstalled = true;
          }
          state.deferredInstallPrompt = null;
          render();
        }).catch(function () {});
        return;
      }
      var guideEl = el('guide');
      if (guideEl && guideEl.scrollIntoView) {
        guideEl.scrollIntoView({ behavior: 'smooth' });
      }
    });

    global.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      render();
    });

    global.addEventListener('appinstalled', function () {
      state.isPortalInstalled = true;
      state.deferredInstallPrompt = null;
      render();
    });
  }

  function init() {
    if (global.matchMedia && global.matchMedia('(display-mode: standalone)').matches) {
      state.isPortalInstalled = true;
    }
    bindEvents();
    render();

    if ('serviceWorker' in global.navigator) {
      global.addEventListener('load', function () {
        global.navigator.serviceWorker.register('./sw.js', { scope: './' }).then(function (reg) {
          if (reg && reg.update) reg.update().catch(function () {});
        }).catch(function () {});
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
