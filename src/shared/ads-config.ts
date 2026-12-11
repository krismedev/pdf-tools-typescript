import type { PDFAdsConfig } from "../types/globals";

const config: PDFAdsConfig = {
  enabled: true,
  provider: "adsense",
  adsense: {
    client: "ca-pub-6820575619799201",
    autoAds: false,
    defaultAdSlot: "",
  },
  ux: {
    maxAdsPerPage: 2,
    showLabel: true,
    labelTh: "โฆษณา",
    labelEn: "Sponsored",
    collapseEmpty: true,
    previewMode: false,
    excludePaths: [
      "/privacy.html",
      "/choose/terms.html",
      "/choose/convert-pictopdf-2.html",
    ],
  },
  slots: {
    home_mid: {
      enabled: true,
      adSlot: "",
      format: "horizontal",
      maxWidth: 728,
      minHeight: 90,
      custom: null,
    },
    home_bottom: {
      enabled: true,
      adSlot: "",
      format: "auto",
      maxWidth: 970,
      minHeight: 90,
      custom: null,
    },
    tool_after_workspace: {
      enabled: true,
      adSlot: "",
      format: "horizontal",
      maxWidth: 728,
      minHeight: 90,
      custom: null,
    },
    tool_bottom: {
      enabled: false,
      adSlot: "",
      format: "auto",
      maxWidth: 728,
      minHeight: 90,
      custom: null,
    },
    info_bottom: {
      enabled: true,
      adSlot: "",
      format: "auto",
      maxWidth: 728,
      minHeight: 90,
      custom: null,
    },
  },
};

window.PDF_ADS_CONFIG = config;
