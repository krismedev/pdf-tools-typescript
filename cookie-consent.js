(() => {
  // 1. Google Consent Mode v2 Bootstrap (Runs synchronously before any tag/script)
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;

  const STORAGE_KEY = 'pdf_cookie_consent_v1';

  const getSavedConsent = () => {
    try {
      const val = localStorage.getItem(STORAGE_KEY);
      return val === 'all' || val === 'essential' ? val : null;
    } catch (e) {
      return null;
    }
  };

  const syncAdSenseConsent = (choice) => {
    const isAll = choice === 'all';
    const nonPersonalized = isAll ? 0 : 1;

    // Legacy fallback for AdSense script
    window.adsbygoogle = window.adsbygoogle || [];
    window.adsbygoogle.requestNonPersonalizedAds = nonPersonalized;

    // Google Consent Mode v2 Standard Signal
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        ad_storage: isAll ? 'granted' : 'denied',
        ad_user_data: isAll ? 'granted' : 'denied',
        ad_personalization: isAll ? 'granted' : 'denied',
        analytics_storage: isAll ? 'granted' : 'denied'
      });
    }
  };

  // Set Default Consent Mode v2 immediately (Crucial for AdSense & privacy compliance)
  // If user already gave consent previously, use that; otherwise default to denied.
  const initialSaved = getSavedConsent();
  if (initialSaved) {
    window.gtag('consent', 'default', {
      ad_storage: initialSaved === 'all' ? 'granted' : 'denied',
      ad_user_data: initialSaved === 'all' ? 'granted' : 'denied',
      ad_personalization: initialSaved === 'all' ? 'granted' : 'denied',
      analytics_storage: initialSaved === 'all' ? 'granted' : 'denied'
    });
    syncAdSenseConsent(initialSaved);
  } else {
    window.gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied'
    });
  }

  if (window.__pdfCookieConsentInit) return;
  window.__pdfCookieConsentInit = true;

  const getLang = () => {
    if (window.PDFi18n && window.PDFi18n.lang) {
      return window.PDFi18n.lang === 'en' ? 'en' : 'th';
    }
    const htmlLang = (document.documentElement.getAttribute('lang') || 'th').toLowerCase();
    return htmlLang.startsWith('en') ? 'en' : 'th';
  };

  const getPrivacyHref = () => {
    return /\/choose\//.test(window.location.pathname) ? '../privacy.html' : 'privacy.html';
  };

  const TEXT = {
    th: {
      title: 'การใช้คุกกี้และความเป็นส่วนตัว',
      desc: 'ไฟล์ PDF ของคุณประมวลผลในเบราว์เซอร์ 100% ไม่มีการอัปโหลด เราใช้คุกกี้จำเป็นสำหรับการทำงาน และคุกกี้บุคคลที่สาม (Google) เพื่อวัดผลและแสดงโฆษณา คุณสามารถเลือกยอมรับหรือปฏิเสธได้ตลอดเวลา',
      more: 'อ่านนโยบายความเป็นส่วนตัว',
      reject: 'ปฏิเสธทั้งหมด',
      essential: 'เฉพาะที่จำเป็น',
      accept: 'ยอมรับทั้งหมด',
      settings: 'ตั้งค่าคุกกี้',
      close: 'ปิดหน้าต่างตั้งค่าคุกกี้'
    },
    en: {
      title: 'Cookies & Privacy Preferences',
      desc: 'Your PDF files are processed 100% locally in your browser. We use necessary cookies for core features and third-party cookies (Google) for analytics and relevant ads. You can accept or decline at any time.',
      more: 'Privacy Policy',
      reject: 'Reject All',
      essential: 'Essential Only',
      accept: 'Accept All',
      settings: 'Cookie Settings',
      close: 'Close cookie settings'
    }
  };

  const applyConsent = (choice) => {
    if (choice !== 'all' && choice !== 'essential') return;
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch (e) {
      // Ignore storage restrictions (e.g. private browsing)
    }
    syncAdSenseConsent(choice);
    try {
      window.dispatchEvent(new CustomEvent('pdf:cookie-consent-change', { detail: { choice } }));
    } catch (e) {
      // Ignore CustomEvent issues
    }
  };

  const injectStyles = () => {
    if (document.getElementById('pdf-consent-style')) return;
    const style = document.createElement('style');
    style.id = 'pdf-consent-style';
    style.textContent = `
      .pdf-consent-banner {
        position: fixed;
        left: 16px;
        bottom: calc(16px + env(safe-area-inset-bottom, 0px));
        z-index: 9990;
        width: min(440px, calc(100vw - 32px));
        background: rgba(255, 255, 255, 0.98);
        border: 1px solid #D2D2D7;
        border-radius: 16px;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.16);
        backdrop-filter: saturate(180%) blur(20px);
        -webkit-backdrop-filter: saturate(180%) blur(20px);
        padding: 16px;
        box-sizing: border-box;
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Noto Sans Thai", "Sarabun", sans-serif;
        color: #1D1D1F;
        animation: pdf-consent-in 0.2s ease both;
      }
      .pdf-consent-banner[hidden] {
        display: none !important;
      }
      @keyframes pdf-consent-in {
        from { opacity: 0; transform: translateY(8px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .pdf-consent-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 6px;
      }
      .pdf-consent-title {
        font-size: 14px;
        font-weight: 600;
        margin: 0;
        color: #1D1D1F;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .pdf-consent-close {
        width: 26px;
        height: 26px;
        border: 0;
        border-radius: 50%;
        background: rgba(0, 0, 0, 0.06);
        color: #6E6E73;
        font-size: 16px;
        line-height: 1;
        cursor: pointer;
        display: grid;
        place-items: center;
        flex: none;
        transition: background 0.15s ease, color 0.15s ease;
      }
      .pdf-consent-close:hover {
        background: rgba(0, 0, 0, 0.12);
        color: #1D1D1F;
      }
      .pdf-consent-desc {
        font-size: 12.5px;
        line-height: 1.55;
        color: #424245;
        margin: 0 0 14px;
      }
      .pdf-consent-desc a {
        color: #0071E3;
        text-decoration: none;
        font-weight: 500;
      }
      .pdf-consent-desc a:hover {
        text-decoration: underline;
      }
      .pdf-consent-actions {
        display: flex;
        align-items: stretch;
        justify-content: flex-end;
        gap: 8px;
      }
      .pdf-consent-btn {
        flex: 1 1 50%;
        border-radius: 10px;
        padding: 8px 12px;
        font-size: 13px;
        font-weight: 600;
        text-align: center;
        cursor: pointer;
        border: 1px solid #D2D2D7;
        background: #F5F5F7;
        color: #1D1D1F;
        font-family: inherit;
        transition: all 0.15s ease;
      }
      .pdf-consent-btn:hover {
        background: #E8E8ED;
        border-color: #86868B;
      }
      .pdf-consent-btn.is-primary {
        background: #0071E3;
        border-color: #0071E3;
        color: #FFFFFF;
      }
      .pdf-consent-btn.is-primary:hover {
        background: #0077ED;
      }
      .pdf-consent-btn.is-selected {
        box-shadow: 0 0 0 2px rgba(0, 113, 227, 0.35);
      }
      .footer-cookie-btn {
        background: none;
        border: 0;
        padding: 0;
        font: inherit;
        color: inherit;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .footer-cookie-btn:hover {
        text-decoration: underline;
        color: #0071E3;
      }
      .page-footer .footer-cookie-btn {
        color: var(--primary, var(--blue, #0071E3));
        font-weight: 500;
      }
      .tool-foot-nav {
        gap: 12px;
        flex-wrap: wrap;
        align-items: center;
      }
      .tool-foot-nav .footer-cookie-btn {
        padding: 9px 16px;
        border-radius: 980px;
        border: 1px solid #D2D2D7;
        background: #FFFFFF;
        color: #6E6E73;
        font-size: 13px;
        font-weight: 500;
        transition: all 0.16s ease;
      }
      .tool-foot-nav .footer-cookie-btn:hover {
        text-decoration: none;
        color: #0071E3;
        border-color: #0071E3;
        background: rgba(0, 113, 227, 0.06);
      }
    `;
    document.head.appendChild(style);
  };

  let bannerEl = null;
  let lastTriggerEl = null;

  const closeBanner = () => {
    if (!bannerEl || bannerEl.hidden) return;
    bannerEl.hidden = true;
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  };

  const renderBannerContent = () => {
    if (!bannerEl) return;
    const t = TEXT[getLang()] || TEXT.th;
    const saved = getSavedConsent();
    bannerEl.setAttribute('aria-label', t.title);
    bannerEl.innerHTML = `
      <div class="pdf-consent-head">
        <p class="pdf-consent-title">🛡️ ${t.title}</p>
        ${saved ? `<button type="button" class="pdf-consent-close" aria-label="${t.close}">×</button>` : ''}
      </div>
      <p class="pdf-consent-desc">${t.desc} <a href="${getPrivacyHref()}">${t.more}</a></p>
      <div class="pdf-consent-actions">
        <button type="button" class="pdf-consent-btn${saved === 'essential' ? ' is-selected' : ''}" data-consent-choice="essential">${saved === 'essential' ? '✓ ' : ''}${t.reject}</button>
        <button type="button" class="pdf-consent-btn is-primary${saved === 'all' ? ' is-selected' : ''}" data-consent-choice="all">${saved === 'all' ? '✓ ' : ''}${t.accept}</button>
      </div>
    `;
    const closeBtn = bannerEl.querySelector('.pdf-consent-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeBanner);
    }
    bannerEl.querySelectorAll('[data-consent-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyConsent(btn.getAttribute('data-consent-choice'));
        closeBanner();
      });
    });
  };

  const openBanner = (triggerEl = null) => {
    injectStyles();
    lastTriggerEl = triggerEl;
    if (!bannerEl) {
      bannerEl = document.createElement('aside');
      bannerEl.className = 'pdf-consent-banner';
      bannerEl.setAttribute('role', 'dialog');
      bannerEl.setAttribute('aria-modal', 'false');
      document.body.appendChild(bannerEl);
    }
    renderBannerContent();
    bannerEl.hidden = false;
    if (triggerEl) {
      const firstBtn = bannerEl.querySelector('[data-consent-choice]');
      if (firstBtn) firstBtn.focus();
    }
  };

  const wireFooterTriggers = () => {
    const t = TEXT[getLang()] || TEXT.th;
    const footerContainer = document.querySelector('.footer-links') || document.querySelector('.tool-foot-nav');
    if (footerContainer && !document.querySelector('[data-cookie-settings]')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'footer-cookie-btn';
      btn.setAttribute('data-cookie-settings', 'true');
      btn.textContent = t.settings;
      footerContainer.appendChild(btn);
    }

    document.querySelectorAll('[data-cookie-settings]').forEach((el) => {
      if (el.dataset.cookieBound) return;
      el.dataset.cookieBound = '1';
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openBanner(el);
      });
    });
  };

  const syncLanguageUI = () => {
    if (bannerEl && !bannerEl.hidden) {
      renderBannerContent();
    }
    const nextSettingsLabel = (TEXT[getLang()] || TEXT.th).settings;
    document.querySelectorAll('[data-cookie-settings]').forEach((el) => {
      if (!el.querySelector('[data-i18n]')) {
        el.textContent = nextSettingsLabel;
      }
    });
  };

  window.PDFCookieConsent = {
    open: () => openBanner(document.activeElement),
    get: getSavedConsent,
    set: applyConsent
  };

  const init = () => {
    injectStyles();
    wireFooterTriggers();

    const saved = getSavedConsent();
    if (saved) {
      syncAdSenseConsent(saved);
    } else {
      openBanner(null);
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && bannerEl && !bannerEl.hidden && getSavedConsent()) {
        closeBanner();
      }
    });

    if (window.PDFi18n && typeof window.PDFi18n.onChange === 'function') {
      window.PDFi18n.onChange(syncLanguageUI);
    }
    const observer = new MutationObserver(syncLanguageUI);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
