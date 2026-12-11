(() => {
  if (window.__pdfAdsInitialized) return;
  window.__pdfAdsInitialized = true;

  const config = window.PDF_ADS_CONFIG;
  if (!config) return;

  const params = new URLSearchParams(window.location.search);
  const isPreview = !!(config.ux && config.ux.previewMode) || params.get('ad_preview') === '1';

  const syncConsentState = () => {
    try {
      const consent = localStorage.getItem('pdf_cookie_consent_v1');
      const isAll = consent === 'all';
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.requestNonPersonalizedAds = isAll ? 0 : 1;
      if (typeof window.gtag === 'function') {
        window.gtag('consent', 'update', {
          ad_storage: isAll ? 'granted' : 'denied',
          ad_user_data: isAll ? 'granted' : 'denied',
          ad_personalization: isAll ? 'granted' : 'denied',
          analytics_storage: isAll ? 'granted' : 'denied'
        });
      }
      return consent;
    } catch (e) {
      return null;
    }
  };

  // Sync consent state synchronously before any AdSense script/Auto Ads runs
  syncConsentState();

  const hideAllSlots = () => {
    document.querySelectorAll('.pdf-ad-slot').forEach((el) => {
      el.hidden = true;
    });
  };

  if (!config.enabled && !isPreview) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', hideAllSlots, { once: true });
    } else {
      hideAllSlots();
    }
    return;
  }

  // Normalize pathname (support both /privacy.html and clean URLs like /privacy)
  const rawPath = window.location.pathname || '/';
  const normalizedPath = rawPath === '/' ? '/index.html' : rawPath;
  const stripHtml = (p) => p.replace(/\.html$/i, '');
  const excluded = Array.isArray(config.ux && config.ux.excludePaths) ? config.ux.excludePaths : [];
  const isExcludedPath = excluded.some((p) => {
    const normEx = stripHtml(p);
    return normalizedPath.endsWith(p) || rawPath === p || stripHtml(normalizedPath).endsWith(normEx);
  });

  if (!isPreview && isExcludedPath) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', hideAllSlots, { once: true });
    } else {
      hideAllSlots();
    }
    return;
  }

  const getLang = () => {
    if (window.PDFi18n && window.PDFi18n.lang) return window.PDFi18n.lang;
    const htmlLang = (document.documentElement.getAttribute('lang') || 'th').toLowerCase();
    return htmlLang.startsWith('en') ? 'en' : 'th';
  };

  const getLabelText = () => {
    const ux = config.ux || {};
    return getLang() === 'en' ? (ux.labelEn || 'Sponsored') : (ux.labelTh || 'โฆษณา');
  };

  const injectStyles = () => {
    if (document.getElementById('pdf-ads-style')) return;
    const style = document.createElement('style');
    style.id = 'pdf-ads-style';
    style.textContent = `
      .pdf-ad-slot {
        width: 100%;
        margin: 24px auto;
        padding: 0 12px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        align-items: center;
        contain: layout style;
      }
      .pdf-ad-slot[hidden] {
        display: none !important;
      }
      .pdf-ad-inner {
        width: 100%;
        max-width: var(--ad-max-width, 728px);
        min-height: var(--ad-min-height, 90px);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        border-radius: 14px;
        overflow: hidden;
      }
      .pdf-ad-label {
        font-size: 10.5px;
        line-height: 1.2;
        letter-spacing: 0.04em;
        color: #86868B;
        margin-bottom: 6px;
        text-transform: uppercase;
        user-select: none;
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Noto Sans Thai", "Sarabun", sans-serif;
      }
      .pdf-ad-slot ins.adsbygoogle {
        display: block;
        width: 100%;
        min-height: var(--ad-min-height, 90px);
      }
      .pdf-ad-preview {
        width: 100%;
        min-height: var(--ad-min-height, 90px);
        border: 1.5px dashed #C7C7CC;
        background: rgba(245, 245, 247, 0.85);
        border-radius: 14px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        padding: 12px 16px;
        box-sizing: border-box;
        text-align: center;
        color: #6E6E73;
        font-size: 12.5px;
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Noto Sans Thai", "Sarabun", sans-serif;
      }
      .pdf-ad-preview strong {
        color: #1D1D1F;
        font-size: 13px;
      }
      .pdf-ad-custom-banner {
        display: block;
        width: 100%;
        text-decoration: none;
        border-radius: 14px;
        overflow: hidden;
        border: 1px solid #E5E5EA;
        background: #FFFFFF;
        transition: transform 0.16s ease, box-shadow 0.16s ease;
      }
      .pdf-ad-custom-banner:hover {
        transform: translateY(-1px);
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
      }
      .pdf-ad-custom-banner img {
        display: block;
        width: 100%;
        height: auto;
        max-height: 160px;
        object-fit: cover;
      }
      .pdf-ad-custom-card {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        width: 100%;
        padding: 14px 18px;
        box-sizing: border-box;
        text-decoration: none;
        color: #1D1D1F;
        background: #FFFFFF;
        border: 1px solid #E5E5EA;
        border-radius: 14px;
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Noto Sans Thai", "Sarabun", sans-serif;
        transition: border-color 0.16s ease, box-shadow 0.16s ease;
      }
      .pdf-ad-custom-card:hover {
        border-color: #0071E3;
        box-shadow: 0 4px 14px rgba(0, 113, 227, 0.08);
      }
      .pdf-ad-custom-card-body {
        min-width: 0;
        flex: 1;
      }
      .pdf-ad-custom-card-title {
        font-weight: 600;
        font-size: 14.5px;
        color: #1D1D1F;
        margin: 0 0 2px;
      }
      .pdf-ad-custom-card-desc {
        font-size: 13px;
        color: #6E6E73;
        margin: 0;
      }
      .pdf-ad-custom-card-cta {
        flex: none;
        padding: 7px 14px;
        border-radius: 980px;
        background: rgba(0, 113, 227, 0.08);
        color: #0071E3;
        font-size: 12.5px;
        font-weight: 600;
        white-space: nowrap;
      }
      @media (max-width: 600px) {
        .pdf-ad-slot {
          margin: 18px auto;
          padding: 0 8px;
        }
        .pdf-ad-custom-card {
          flex-direction: column;
          align-items: flex-start;
          gap: 10px;
        }
      }
    `;
    document.head.appendChild(style);
  };

  const ensureAdSenseScript = () => {
    const client = config.adsense && config.adsense.client;
    if (!client) return;
    if (document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')) {
      return;
    }
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`;
    script.crossOrigin = 'anonymous';
    document.head.appendChild(script);
  };

  const autoPlaceToolSlots = () => {
    // Only auto-place on /choose/ tool pages that aren't excluded
    if (!/\/choose\//.test(rawPath)) return;

    const infoSection = document.querySelector('.tool-info-section');
    if (infoSection && !document.querySelector('[data-ad-slot="tool_after_workspace"]')) {
      const slotEl = document.createElement('div');
      slotEl.className = 'pdf-ad-slot';
      slotEl.dataset.adSlot = 'tool_after_workspace';
      infoSection.parentNode.insertBefore(slotEl, infoSection);
    }

    const footNav = document.querySelector('.tool-foot-nav');
    if (footNav && !document.querySelector('[data-ad-slot="tool_bottom"]')) {
      const slotEl = document.createElement('div');
      slotEl.className = 'pdf-ad-slot';
      slotEl.dataset.adSlot = 'tool_bottom';
      footNav.parentNode.insertBefore(slotEl, footNav);
    }
  };

  const renderCustom = (inner, custom) => {
    if (custom.html) {
      inner.innerHTML = custom.html;
      return true;
    }
    if (custom.image && custom.href) {
      const link = document.createElement('a');
      link.className = 'pdf-ad-custom-banner';
      link.href = custom.href;
      link.target = '_blank';
      link.rel = 'noopener sponsored';
      const img = document.createElement('img');
      img.src = custom.image;
      img.alt = custom.alt || 'Sponsored';
      img.loading = 'lazy';
      link.appendChild(img);
      inner.appendChild(link);
      return true;
    }
    if (custom.title && custom.href) {
      const link = document.createElement('a');
      link.className = 'pdf-ad-custom-card';
      link.href = custom.href;
      link.target = '_blank';
      link.rel = 'noopener sponsored';

      const body = document.createElement('div');
      body.className = 'pdf-ad-custom-card-body';
      const title = document.createElement('p');
      title.className = 'pdf-ad-custom-card-title';
      title.textContent = custom.title;
      body.appendChild(title);

      if (custom.description) {
        const desc = document.createElement('p');
        desc.className = 'pdf-ad-custom-card-desc';
        desc.textContent = custom.description;
        body.appendChild(desc);
      }
      link.appendChild(body);

      if (custom.cta) {
        const cta = document.createElement('span');
        cta.className = 'pdf-ad-custom-card-cta';
        cta.textContent = custom.cta;
        link.appendChild(cta);
      }
      inner.appendChild(link);
      return true;
    }
    return false;
  };

  const renderSlot = (container, slotName, slotCfg) => {
    container.style.setProperty('--ad-max-width', `${slotCfg.maxWidth || 728}px`);
    container.style.setProperty('--ad-min-height', `${slotCfg.minHeight || 90}px`);

    const resolvedAdSlot = slotCfg.adSlot || (config.adsense && config.adsense.defaultAdSlot) || '';
    const hasCustom = !!(slotCfg.custom && (slotCfg.custom.html || slotCfg.custom.image || slotCfg.custom.title));
    const hasAdSense = !!(resolvedAdSlot && config.adsense && config.adsense.client);
    const shouldCollapse = config.ux && config.ux.collapseEmpty !== false;

    if (!isPreview && !hasCustom && !hasAdSense && shouldCollapse) {
      container.hidden = true;
      return false;
    }

    container.hidden = false;
    container.innerHTML = '';

    if (config.ux && config.ux.showLabel !== false) {
      const label = document.createElement('span');
      label.className = 'pdf-ad-label';
      label.textContent = getLabelText();
      container.appendChild(label);
    }

    const inner = document.createElement('div');
    inner.className = 'pdf-ad-inner';
    container.appendChild(inner);

    if (isPreview && !hasCustom && !hasAdSense) {
      const box = document.createElement('div');
      box.className = 'pdf-ad-preview';
      box.innerHTML = `<strong>Ad Slot: ${slotName}</strong><span>${slotCfg.maxWidth || 728}×${slotCfg.minHeight || 90}px • ${slotCfg.enabled ? 'Enabled' : 'Disabled in config'}</span>`;
      inner.appendChild(box);
      return true;
    }

    if (hasCustom && (config.provider === 'custom' || !hasAdSense)) {
      return renderCustom(inner, slotCfg.custom);
    }

    if (hasAdSense) {
      ensureAdSenseScript();
      syncConsentState();
      const ins = document.createElement('ins');
      ins.className = 'adsbygoogle';
      ins.style.display = 'block';
      ins.dataset.adClient = config.adsense.client;
      ins.dataset.adSlot = resolvedAdSlot;
      ins.dataset.adFormat = slotCfg.format || 'auto';
      ins.dataset.fullWidthResponsive = 'true';
      inner.appendChild(ins);
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) {
        // Ignore if adblocker or script not ready yet
      }
      return true;
    }

    return false;
  };

  const init = () => {
    injectStyles();
    autoPlaceToolSlots();

    if (config.enabled && config.adsense && config.adsense.autoAds) {
      ensureAdSenseScript();
    }

    const maxAds = (config.ux && typeof config.ux.maxAdsPerPage === 'number') ? config.ux.maxAdsPerPage : 2;
    const slotElements = Array.from(document.querySelectorAll('.pdf-ad-slot[data-ad-slot]'));
    let renderedCount = 0;

    for (const el of slotElements) {
      const name = el.dataset.adSlot;
      const slotCfg = config.slots && config.slots[name];
      if (!slotCfg || (!slotCfg.enabled && !isPreview) || renderedCount >= maxAds) {
        el.hidden = true;
        continue;
      }
      const didRender = renderSlot(el, name, slotCfg);
      if (didRender) renderedCount += 1;
    }

    // Keep ad label synced if user switches language (TH / EN)
    const syncLabels = () => {
      const nextText = getLabelText();
      document.querySelectorAll('.pdf-ad-label').forEach((lbl) => {
        if (lbl.textContent !== nextText) lbl.textContent = nextText;
      });
    };
    if (window.PDFi18n && typeof window.PDFi18n.onChange === 'function') {
      window.PDFi18n.onChange(syncLabels);
    }
    const observer = new MutationObserver(syncLabels);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    // Debug helper for owner (run PDFAds.status() in DevTools Console)
    window.PDFAds = {
      status: () => ({
        enabled: !!config.enabled,
        provider: config.provider,
        preview: isPreview,
        consent: (() => {
          try { return localStorage.getItem('pdf_cookie_consent_v1') || 'unset'; } catch (e) { return 'unavailable'; }
        })(),
        nonPersonalizedAds: !!(window.adsbygoogle && window.adsbygoogle.requestNonPersonalizedAds),
        slots: Array.from(document.querySelectorAll('.pdf-ad-slot[data-ad-slot]')).map((el) => ({
          slot: el.dataset.adSlot,
          visible: !el.hidden
        }))
      })
    };
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
