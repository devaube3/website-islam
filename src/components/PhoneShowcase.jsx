'use client';

const TILE_ICONS = [
  <svg key="0" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm3.5 6.5-2.3 5.2-5.2 2.3 2.3-5.2 5.2-2.3z"/></svg>,
  <svg key="1" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9zm0 14a5 5 0 1 1 5-5 5 5 0 0 1-5 5z"/></svg>,
  <svg key="2" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5A5.5 5.5 0 0 1 12 5a5.5 5.5 0 0 1 10 3.5c0 3.78-3.4 6.86-8.55 11.54z"/></svg>,
  <svg key="3" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 5h16v14H4V5zm3 3v2h10V8H7zm0 4v2h10v-2H7z"/></svg>,
  <svg key="4" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>,
  <svg key="5" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2h9l5 5v15H6V2zm8 1.5V8h4.5L14 3.5z"/></svg>,
  <svg key="6" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3 3 8v13h18V8l-9-5zm0 2.3L18.5 9H5.5L12 5.3z"/></svg>,
  <svg key="7" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7zm-2 7h14v11H5V9z"/></svg>
];

const PRAYER_TIMES = ['04:14', '11:48', '15:04', '17:58', '19:12'];

export default function PhoneShowcase({ dict, lang, activeTab, onTabChange }) {
  const navLabels = dict.previewNavLabels || ['Beranda', 'Sholat', "Al-Qur'an", 'Belajar', 'Profil'];
  const prayerNames = dict.previewPrayerNames || ['Subuh', 'Dzuhur', 'Ashar', 'Maghrib', 'Isya'];
  const activePrayerIdx = lang === 'ja' ? 2 : 1;

  return (
    <div className="showcase-col">
      <div className="showcase-halo" aria-hidden="true" />
      <div className="phone-tabs" role="tablist">
        <button
          id="previewTabBeranda"
          type="button"
          className={`phone-tab${activeTab === 'beranda' ? ' active' : ''}`}
          role="tab"
          aria-selected={activeTab === 'beranda'}
          onClick={() => onTabChange('beranda')}
        >
          {dict.previewTabBeranda}
        </button>
        <button
          id="previewTabPrayer"
          type="button"
          className={`phone-tab${activeTab === 'prayer' ? ' active' : ''}`}
          role="tab"
          aria-selected={activeTab === 'prayer'}
          onClick={() => onTabChange('prayer')}
        >
          {dict.previewTabPrayer}
        </button>
        <button
          id="previewTabQuran"
          type="button"
          className={`phone-tab${activeTab === 'quran' ? ' active' : ''}`}
          role="tab"
          aria-selected={activeTab === 'quran'}
          onClick={() => onTabChange('quran')}
        >
          {dict.previewTabQuran}
        </button>
        <button
          id="previewTabQibla"
          type="button"
          className={`phone-tab${activeTab === 'qibla' ? ' active' : ''}`}
          role="tab"
          aria-selected={activeTab === 'qibla'}
          onClick={() => onTabChange('qibla')}
        >
          {dict.previewTabQibla}
        </button>
      </div>

      <div className="phone-shell">
        <div className="phone-notch" aria-hidden="true" />
        <div className="phone-screen">
          <div id="phoneScreenBody">
            {activeTab === 'prayer' && (
              <>
                <div className="app-hero-card" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#BCE6D6', marginBottom: 4 }}>
                    {dict.previewScheduleTitle}
                  </div>
                  <div className="app-clock" style={{ fontSize: '2rem' }}>
                    {dict.previewClock}
                    <span className="app-clock-tz">{dict.previewTz}</span>
                  </div>
                  <div className="app-loc-row" style={{ justifyContent: 'center', marginTop: 5 }}>
                    {dict.previewCity}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 8 }}>
                    <span style={{ background: '#FFFFFF', color: '#064E3B', borderRadius: 999, padding: '4px 10px', fontSize: '0.64rem', fontWeight: 800 }}>
                      {dict.previewBtnCal}
                    </span>
                    <span style={{ background: '#FFFFFF', color: '#064E3B', borderRadius: 999, padding: '4px 10px', fontSize: '0.64rem', fontWeight: 800 }}>
                      {dict.previewBtnQibla}
                    </span>
                  </div>
                </div>
                <div className="app-body-card" style={{ padding: '8px 10px' }}>
                  {dict.previewScheduleRows.map((row) => (
                    <div key={row.k} className={`app-sched-row${row.active ? ' active' : ''}`}>
                      <span>{row.k}</span>
                      <span>{row.t}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'quran' && (
              <>
                <div className="app-hero-card">
                  <div className="app-top-meta">
                    <span>{dict.previewTabQuran}</span>
                    <span style={{ display: 'inline-flex', gap: 4 }}>
                      <span style={{ background: '#FFFFFF', color: '#064E3B', padding: '2px 7px', borderRadius: 999, fontSize: '0.6rem', fontWeight: 800 }}>
                        {dict.previewQuranModeSurah}
                      </span>
                      <span style={{ background: 'rgba(255,255,255,0.16)', padding: '2px 7px', borderRadius: 999, fontSize: '0.6rem' }}>
                        {dict.previewQuranModeJuz}
                      </span>
                    </span>
                  </div>
                  <div style={{ fontSize: '1.02rem', fontWeight: 800, marginTop: 6 }}>{dict.previewSurah}</div>
                  <div className="app-hijri">{dict.previewDateFull} • {dict.previewHijri}</div>
                </div>
                <div className="app-body-card">
                  <div className="app-quran-ar">{dict.previewQuranAr}</div>
                  <div style={{ fontSize: '0.78rem', color: '#4C655B', lineHeight: 1.5, marginBottom: 10 }}>
                    {dict.previewQuranId}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, paddingTop: 8, borderTop: '1px solid #E0E7E3' }}>
                    <span className="app-bookmark-tag">{dict.previewBookmark}</span>
                    <span style={{ background: '#064E3B', color: '#FFFFFF', borderRadius: 999, padding: '4px 10px', fontSize: '0.65rem', fontWeight: 800 }}>
                      {dict.previewPlayAyah}
                    </span>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'qibla' && (
              <>
                <div className="app-hero-card">
                  <div className="app-top-meta">
                    <span>{dict.previewQiblaHeading}</span>
                    <span style={{ display: 'inline-flex', gap: 4 }}>
                      <span style={{ background: '#FFFFFF', color: '#064E3B', padding: '2px 7px', borderRadius: 999, fontSize: '0.6rem', fontWeight: 800 }}>
                        {dict.previewQiblaModeStd}
                      </span>
                      <span style={{ background: 'rgba(255,255,255,0.16)', padding: '2px 7px', borderRadius: 999, fontSize: '0.6rem' }}>
                        {dict.previewQiblaModeAr}
                      </span>
                    </span>
                  </div>
                  <div className="app-loc-row" style={{ marginTop: 6 }}>{dict.previewCity}</div>
                  <div className="app-hijri">{dict.previewQiblaDist}</div>
                </div>
                <div className="app-body-card app-compass-wrap">
                  <svg width="136" height="136" viewBox="0 0 120 120" aria-hidden="true">
                    <circle cx="60" cy="60" r="52" fill="#ECFDF5" stroke="#064E3B" strokeWidth="3" />
                    <circle cx="60" cy="60" r="38" fill="none" stroke="#A7F3D0" strokeDasharray="4 4" strokeWidth="1.5" />
                    <polygon points="60,16 68,62 60,54 52,62" fill="#064E3B" />
                    <polygon points="60,104 68,62 60,70 52,62" fill="#E8BE54" />
                    <circle cx="60" cy="60" r="5" fill="#042419" />
                  </svg>
                  <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#064E3B', marginTop: 8 }}>
                    {dict.previewQiblaDeg}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'beranda' && (
              <>
                <div className="app-hero-card">
                  <div className="app-top-meta">
                    <span>LenteraHati</span>
                    <span className="app-hi-pill">{dict.previewHiUser}</span>
                  </div>
                  <div className="app-loc-row">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5z" />
                    </svg>
                    <span>{dict.previewCity}</span>
                  </div>
                  <div className="app-clock">
                    {dict.previewClock}
                    <span className="app-clock-tz">{dict.previewTz}</span>
                  </div>
                  <div className="app-hijri">{dict.previewDateFull} • {dict.previewHijri}</div>
                  <div className="app-next-pill">
                    <div className="app-next-head">
                      <div>
                        <div className="app-next-eyebrow">{dict.previewNextLabel}</div>
                        <div className="app-next-name">{dict.previewNextValue}</div>
                      </div>
                      <span className="app-countdown-badge">{dict.previewCountdown}</span>
                    </div>
                    <div className="app-prayer-row">
                      {prayerNames.map((name, idx) => (
                        <div key={name} className={`app-prayer-cell${idx === activePrayerIdx ? ' active' : ''}`}>
                          <div>{name}</div>
                          <div style={{ marginTop: 2, fontWeight: 700 }}>{PRAYER_TIMES[idx]}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="app-body-card">
                  <div className="app-ibadah-head">
                    <span className="app-ibadah-title">{dict.previewIbadahTitle}</span>
                    <span className="app-see-all">{dict.previewSeeAll}</span>
                  </div>
                  <div className="app-launcher-grid">
                    {dict.previewTiles.map((lbl, idx) => {
                      const warm = idx === 3 || idx === 4;
                      return (
                        <div key={lbl} className="app-tile">
                          <span className={`app-tile-box${warm ? ' warm' : ''}`}>
                            {TILE_ICONS[idx % TILE_ICONS.length]}
                          </span>
                          <span className="app-tile-lbl">{lbl}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="app-promo-strip">
                  <span className="app-promo-badge">{dict.previewPromoChip}</span>
                  <span className="app-promo-price">{dict.previewPromoPrice}</span>
                </div>
              </>
            )}
          </div>

          <div id="phoneBottomNav" className="app-bottom-nav">
            <div
              id="navPhoneHome"
              className={`app-nav-item${activeTab === 'beranda' ? ' active' : ''}`}
              onClick={() => onTabChange('beranda')}
            >
              <span className="app-nav-lbl">{navLabels[0]}</span>
            </div>
            <div
              id="navPhonePrayer"
              className={`app-nav-item${activeTab === 'prayer' ? ' active' : ''}`}
              onClick={() => onTabChange('prayer')}
            >
              <span className="app-nav-lbl">{navLabels[1]}</span>
            </div>
            <div
              id="navPhoneQuran"
              className={`app-nav-item${activeTab === 'quran' ? ' active' : ''}`}
              onClick={() => onTabChange('quran')}
            >
              <span className="app-nav-orb">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5C4.7 20 4 19.3 4 18.5v-13zm9-1.5h5.5C19.3 4 20 4.7 20 5.5v13c0 .8-.7 1.5-1.5 1.5H13V4z" />
                </svg>
              </span>
              <span className="app-nav-lbl">{navLabels[2]}</span>
            </div>
            <div className="app-nav-item">
              <span className="app-nav-lbl">{navLabels[3]}</span>
            </div>
            <div className="app-nav-item">
              <span className="app-nav-lbl">{navLabels[4]}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
