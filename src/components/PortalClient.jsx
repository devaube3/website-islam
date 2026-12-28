'use client';

import { useEffect, useState } from 'react';
import { getDict, getInitialLanguage, saveLanguage } from '../data/translations';
import { withBasePath } from '../lib/paths';
import PhoneShowcase from './PhoneShowcase';

const FEATURE_ICONS = [
  <svg key="0" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 11h4v-2h-3V7h-2v6z" /></svg>,
  <svg key="1" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5C4.7 20 4 19.3 4 18.5v-13zm9-1.5h5.5C19.3 4 20 4.7 20 5.5v13c0 .8-.7 1.5-1.5 1.5H13V4z" /></svg>,
  <svg key="2" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm3.5 6.5-2.3 5.2-5.2 2.3 2.3-5.2 5.2-2.3z" /></svg>,
  <svg key="3" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3 3 8v13h18V8l-9-5zm0 2.3L18.5 9H5.5L12 5.3z" /></svg>,
  <svg key="4" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5a9.5 9.5 0 1 0 9.5 9.5A9.5 9.5 0 0 0 12 2.5zm0 16a6.5 6.5 0 1 1 6.5-6.5 6.5 6.5 0 0 1-6.5 6.5z" /></svg>,
  <svg key="5" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6zm11 5a1.5 1.5 0 1 0 0 3h3v-3h-3z" /></svg>
];

function detectPlatform() {
  if (typeof navigator === 'undefined') return 'desktop';
  const ua = navigator.userAgent || '';
  const isIOS =
    /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isIOS) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'desktop';
}

export default function PortalClient() {
  const [lang, setLang] = useState('id');
  const [platform, setPlatform] = useState('desktop');
  const [previewTab, setPreviewTab] = useState('beranda');
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);

  const dict = getDict(lang);
  const apkHref = withBasePath('/downloads/LenteraHati-Release.apk');
  const ipaHref = withBasePath('/downloads/LenteraHati-Release.ipa');
  const webPwaHref = withBasePath('/app/');
  const logoSrc = withBasePath('/assets/icons/logo.svg');
  const swPath = withBasePath('/sw.js');
  const swScope = withBasePath('/');

  useEffect(() => {
    setLang(getInitialLanguage());
    setPlatform(detectPlatform());
    if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    const onAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register(swPath, { scope: swScope })
        .then((reg) => {
          if (reg && reg.update) reg.update().catch(() => {});
        })
        .catch(() => {});
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, [swPath, swScope]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = dict.pageTitle;
  }, [lang, dict.pageTitle]);

  const handleLanguageChange = (e) => {
    setLang(saveLanguage(e.target.value));
  };

  const handleInstallPortal = async () => {
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          setIsInstalled(true);
        }
      } catch (err) {
      } finally {
        setDeferredPrompt(null);
      }
      return;
    }
    const guideEl = document.getElementById('guide');
    if (guideEl) {
      guideEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  let platformNote = dict.platformNoteDesktop;
  if (platform === 'android') platformNote = dict.platformNoteAndroid;
  if (platform === 'ios') platformNote = dict.platformNoteIos;

  return (
    <>
      <header className="site-header">
        <div className="container nav-row">
          <a className="brand-link" href="#top">
            <img className="brand-logo" src={logoSrc} alt="LenteraHati" width={42} height={42} />
            <div>
              <div className="brand-name">LenteraHati</div>
              <div className="brand-pub">{dict.publisher}</div>
            </div>
          </a>

          <nav className="nav-links" aria-label="Main Navigation">
            <a href="#features">{dict.navFeatures}</a>
            <a href="#specs">{dict.navSpecs}</a>
            <a href="#download">{dict.navDownload}</a>
            <a href="#guide">{dict.navGuide}</a>
          </nav>

          <div className="nav-actions">
            <div className="lang-box">
              <label htmlFor="langSelect">{dict.langLabel}</label>
              <select
                id="langSelect"
                className="lang-select"
                aria-label="Language"
                value={lang}
                onChange={handleLanguageChange}
              >
                <option value="id">Indonesia</option>
                <option value="en">English</option>
                <option value="ar">العربية</option>
                <option value="ja">日本語</option>
              </select>
            </div>
            <a className="nav-cta" href={apkHref} download="LenteraHati-Release.apk">
              {dict.navCtaApk}
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section id="showcase" className="hero-section">
          <svg className="wm-mandala-left" viewBox="0 0 200 200" fill="none" stroke="#064E3B" strokeWidth="1.6" aria-hidden="true">
            <circle cx="100" cy="100" r="88" />
            <circle cx="100" cy="100" r="64" stroke="#B45309" />
            <rect x="38" y="38" width="124" height="124" rx="4" />
            <rect x="38" y="38" width="124" height="124" rx="4" transform="rotate(45 100 100)" />
            <polygon points="100,12 120,80 188,100 120,120 100,188 80,120 12,100 80,80" />
            <circle cx="100" cy="100" r="18" stroke="#B45309" />
          </svg>

          <svg className="wm-skyline-right" viewBox="0 0 420 170" fill="none" aria-hidden="true">
            <circle cx="290" cy="48" r="28" fill="#E8BE54" opacity="0.35" />
            <path d="M285 26a18 18 0 1 0 20 25 15 15 0 1 1-20-25z" fill="#064E3B" />
            <path d="M40 170v-44c0-12 16-22 26-29 10 7 26 17 26 29v44H40z" fill="#064E3B" opacity="0.45" />
            <path d="M110 170v-58c0-15 20-28 32-36 12 8 32 21 32 36v58h-64z" fill="#064E3B" opacity="0.65" />
            <path d="M192 170V62h12v108h-12zm6-130c-3 6-6 11-6 18h12c0-7-3-12-6-18z" fill="#064E3B" />
            <path d="M224 108c0-30 26-50 52-62 26 12 52 32 52 62v62H224v-62z" fill="#064E3B" />
            <path d="M276 28v18" stroke="#B45309" strokeWidth="2.5" />
            <path d="M336 170v-48c0-16 18-28 32-36 14 8 32 20 32 36v48h-64z" fill="#064E3B" opacity="0.72" />
            <path d="M388 170V46l6-16 6 16v124h-12z" fill="#064E3B" opacity="0.85" />
          </svg>

          <div className="container hero-layout">
            <div>
              <div className="hero-eyebrow">{dict.heroEyebrow}</div>
              <h1 className="hero-h1">{dict.heroTitle}</h1>
              <p className="hero-lead">{dict.heroSubtitle}</p>

              <div className="hero-cta-row">
                <a className="btn btn-emerald" href={apkHref} download="LenteraHati-Release.apk">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z" />
                  </svg>
                  <span>{dict.btnDownloadApk}</span>
                </a>
                <a className="btn btn-gold" href={ipaHref} download="LenteraHati-Release.ipa">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z" />
                  </svg>
                  <span>{dict.btnDownloadIpa}</span>
                </a>
                <a className="btn btn-white" href={webPwaHref} target="_blank" rel="noopener noreferrer">
                  {dict.btnOpenWebPwa}
                </a>
              </div>

              <div className="btn-subtext">
                {dict.btnDownloadMeta} • {platformNote}
              </div>

              <div className="hero-stats">
                <div>
                  <div className="stat-num">{dict.stat1Num}</div>
                  <div className="stat-label">{dict.stat1Label}</div>
                </div>
                <div>
                  <div className="stat-num">{dict.stat2Num}</div>
                  <div className="stat-label">{dict.stat2Label}</div>
                </div>
                <div>
                  <div className="stat-num">{dict.stat3Num}</div>
                  <div className="stat-label">{dict.stat3Label}</div>
                </div>
              </div>
            </div>

            <PhoneShowcase
              dict={dict}
              lang={lang}
              activeTab={previewTab}
              onTabChange={setPreviewTab}
            />
          </div>
        </section>

        <section className="contrast-band">
          <svg className="wm-kaaba-band" viewBox="0 0 280 110" fill="none" aria-hidden="true">
            <path d="M20 110V78a14 14 0 0 1 28 0v32H20zm42 0V78a14 14 0 0 1 28 0v32H62zm138 0V78a14 14 0 0 1 28 0v32h-28z" fill="#FFFFFF" opacity="0.45" />
            <path d="M238 110V26l4-10 4 10v84h-8z" fill="#FFFFFF" opacity="0.65" />
            <rect x="235" y="42" width="14" height="3.5" rx="1.75" fill="#F6E2A6" />
            <rect x="116" y="34" width="66" height="72" rx="4" fill="#FFFFFF" />
            <rect x="116" y="47" width="66" height="8" fill="#F6E2A6" opacity="0.9" />
            <rect x="155" y="64" width="12" height="22" rx="1.5" fill="#F6E2A6" opacity="0.7" />
          </svg>
          <div className="container">
            <h2 className="band-title">{dict.bandTitle}</h2>
            <div className="band-grid">
              {dict.bandItems.map((item) => (
                <div key={item.k} className="band-card">
                  <div className="band-card-title">{item.k}</div>
                  <div className="band-card-desc">{item.v}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="page-section">
          <div className="container">
            <div className="sec-header">
              <div className="sec-eyebrow">{dict.featuresEyebrow}</div>
              <h2 className="sec-title">{dict.featuresTitle}</h2>
              <p className="sec-sub">{dict.featuresSubtitle}</p>
            </div>
            <div className="features-grid">
              {dict.features.map((item, idx) => (
                <article key={item.title} className="feature-card">
                  <div className="feature-icon">{FEATURE_ICONS[idx % FEATURE_ICONS.length]}</div>
                  <h3 className="feature-title">{item.title}</h3>
                  <p className="feature-desc">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="specs" className="page-section alt-bg">
          <div className="container">
            <div className="sec-header">
              <div className="sec-eyebrow">{dict.specsEyebrow}</div>
              <h2 className="sec-title">{dict.specsTitle}</h2>
              <p className="sec-sub">{dict.specsSubtitle}</p>
            </div>

            <div className="specs-grid">
              <article className="specs-card">
                <h3>{dict.specsContentTitle}</h3>
                <ul className="catalog-list">
                  {dict.specsContentItems.map((itemText) => (
                    <li key={itemText} className="catalog-item">
                      <span className="catalog-check" aria-hidden="true">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" />
                        </svg>
                      </span>
                      <span className="catalog-txt">{itemText}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="specs-card">
                <h3>{dict.specsTechTitle}</h3>
                <div className="tech-table">
                  {dict.specsTechRows.map((row) => (
                    <div key={row.k} className="tech-row">
                      <span className="tech-k">{row.k}</span>
                      <span className="tech-v">{row.v}</span>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="download" className="page-section">
          <div className="container">
            <div className="sec-header">
              <div className="sec-eyebrow">{dict.downloadEyebrow}</div>
              <h2 className="sec-title">{dict.downloadTitle}</h2>
              <p className="sec-sub">{dict.downloadSubtitle}</p>
            </div>

            <div className="download-grid">
              <article className="dl-card featured">
                <div>
                  <div className="dl-tag">{dict.cardApkTag}</div>
                  <h3 className="dl-title">{dict.cardApkTitle}</h3>
                  <p className="dl-desc">{dict.cardApkDesc}</p>
                </div>
                <a className="btn btn-gold" href={apkHref} download="LenteraHati-Release.apk">
                  {dict.btnDownloadApk}
                </a>
              </article>

              <article className="dl-card">
                <div>
                  <div className="dl-tag">{dict.cardIosTag}</div>
                  <h3 className="dl-title">{dict.cardIosTitle}</h3>
                  <p className="dl-desc">{dict.cardIosDesc}</p>
                </div>
                <a className="btn btn-emerald" href={ipaHref} download="LenteraHati-Release.ipa">
                  {dict.cardIosBtn}
                </a>
              </article>

              <article className="dl-card">
                <div>
                  <div className="dl-tag">{dict.cardPwaTag}</div>
                  <h3 className="dl-title">{dict.cardPwaTitle}</h3>
                  <p className="dl-desc">{dict.cardPwaDesc}</p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <a className="btn btn-emerald" href={webPwaHref} target="_blank" rel="noopener noreferrer">
                    {dict.btnOpenWebPwa}
                  </a>
                  <button
                    id="btnInstallPortal"
                    type="button"
                    className="btn btn-white"
                    disabled={isInstalled}
                    onClick={handleInstallPortal}
                  >
                    {isInstalled ? dict.btnInstalled : dict.btnInstallPortal}
                  </button>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="guide" className="page-section alt-bg">
          <div className="container">
            <div className="sec-header">
              <div className="sec-eyebrow">{dict.guideEyebrow}</div>
              <h2 className="sec-title">{dict.guideTitle}</h2>
              <p className="sec-sub">{dict.guideSubtitle}</p>
            </div>

            <div className="guide-grid">
              <article className="guide-card">
                <h3>{dict.androidGuideTitle}</h3>
                <ol className="steps-list">
                  {dict.androidSteps.map((stepText, idx) => (
                    <li key={stepText} className="step-item">
                      <span className="step-num">{idx + 1}</span>
                      <span>{stepText}</span>
                    </li>
                  ))}
                </ol>
              </article>

              <article className="guide-card">
                <h3>{dict.iosGuideTitle}</h3>
                <ol className="steps-list">
                  {dict.iosSteps.map((stepText, idx) => (
                    <li key={stepText} className="step-item">
                      <span className="step-num">{idx + 1}</span>
                      <span>{stepText}</span>
                    </li>
                  ))}
                </ol>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">
                <img src={logoSrc} alt="LenteraHati" width={38} height={38} />
                <span>LenteraHati</span>
              </div>
              <p className="footer-desc">{dict.footerDesc}</p>
            </div>

            <div>
              <div className="footer-col-title">{dict.footerColNav}</div>
              <ul className="footer-links">
                <li><a href="#features">{dict.navFeatures}</a></li>
                <li><a href="#specs">{dict.navSpecs}</a></li>
                <li><a href="#download">{dict.navDownload}</a></li>
                <li><a href="#guide">{dict.navGuide}</a></li>
              </ul>
            </div>

            <div>
              <div className="footer-col-title">{dict.footerColPlatform}</div>
              <ul className="footer-links">
                <li>
                  <a href={apkHref} download="LenteraHati-Release.apk">{dict.footerApkLabel}</a>
                </li>
                <li>
                  <a href={ipaHref} download="LenteraHati-Release.ipa">{dict.footerIpaLabel}</a>
                </li>
                <li>
                  <a href={webPwaHref} target="_blank" rel="noopener noreferrer">{dict.footerPwaLabel}</a>
                </li>
              </ul>
            </div>

            <div>
              <div className="footer-col-title">{dict.footerColInfo}</div>
              <ul className="footer-links">
                <li>{dict.footerCompany}</li>
                <li>v1.2.1 (Build 21) • Release</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>{dict.footerRights}</span>
            <span>Indonesia • English • العربية • 日本語</span>
          </div>
        </div>
      </footer>
    </>
  );
}
