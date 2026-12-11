export type LangCode = "th" | "en";

export interface MemoryEstimateOptions {
  pageCount?: number;
  tool?: string;
  pagesAtOnce?: number;
}

export interface MemoryEstimateResult {
  level: "ok" | "warn" | "danger";
  ratio: number;
  neededMB: number;
  budgetMB: number;
  memoryGB: number;
  sizeMB: number;
  pages: number;
  chunked: boolean;
  tool: string;
  batchPages: number;
}

export interface MemoryBannerOptions {
  chunkHint?: boolean;
  anchor?: HTMLElement | null;
  id?: string;
}

export interface ChunkRunOptions {
  batch?: number;
  signal?: { cancelled: boolean };
  onBatch?: (done: number, total: number) => void;
}

export interface ChunkRunResult {
  cancelled: boolean;
  done: number;
}

export interface PDFToolsMemoryApi {
  estimate(fileSizeBytes: number, options?: MemoryEstimateOptions): MemoryEstimateResult;
  banner(info: MemoryEstimateResult | null, options?: MemoryBannerOptions): HTMLElement | null;
  clearBanner(id?: string): void;
  refreshBanners(): void;
  run(
    total: number,
    task: (index: number) => Promise<void> | void,
    options?: ChunkRunOptions
  ): Promise<ChunkRunResult>;
  yieldToBrowser(): Promise<void>;
  deviceMemoryGB(): number;
  batchSizeFor(params: { sizeMB: number; factor: number; budgetMB: number }): number;
  releaseCanvas(canvas: HTMLCanvasElement | null | undefined): void;
  friendlyError(error: unknown): string | null;
}

export interface LoadEditablePdfOptions {
  password?: string;
  disableWorker?: boolean;
  scale?: number;
  quality?: number;
  onPage?: (pageNumber: number, totalPages: number) => void;
  signal?: { cancelled: boolean };
}

export interface LoadEditablePdfResult {
  document: PDFLibDocument;
  rasterized: boolean;
}

export interface PDFToolsPdfApi {
  loadEditablePdf(
    input: Uint8Array | ArrayBuffer,
    options?: LoadEditablePdfOptions
  ): Promise<LoadEditablePdfResult>;
}

export type ThaiFontFamily = "sarabun" | "noto";

export interface FontSourceEntry {
  name: string;
  regular: string[];
  bold: string[];
}

export interface PDFToolsThaiApi {
  correctThaiGlyphs(text: string): string;
  toThaiDigits(str: string | number | null | undefined): string;
  loadFontBytes(fontFamily?: ThaiFontFamily | string, isBold?: boolean): Promise<Uint8Array | null>;
  embedThaiFont(
    pdfDoc: PDFLibDocument,
    fontFamily?: ThaiFontFamily | string,
    isBold?: boolean
  ): Promise<PDFLibFont>;
  fontSources: Record<ThaiFontFamily, FontSourceEntry>;
}

export interface PDFi18nApi {
  lang: LangCode;
  t(key: string): string;
  pick<T>(which: string | undefined, th: T, en: T): T;
  setLang?(lang: LangCode): void;
  onChange?(cb: (lang: LangCode) => void): () => void;
  apply?(root?: ParentNode): void;
}

export interface AdSlotCustomConfig {
  type: "image" | "card" | "html";
  href?: string;
  imageUrl?: string;
  alt?: string;
  title?: string;
  description?: string;
  cta?: string;
  html?: string;
}

export interface AdSlotConfig {
  enabled: boolean;
  adSlot: string;
  format: "horizontal" | "auto" | "rectangle" | "vertical";
  maxWidth: number;
  minHeight: number;
  custom: AdSlotCustomConfig | null;
}

export interface PDFAdsConfig {
  enabled: boolean;
  provider: "adsense" | "custom";
  adsense: {
    client: string;
    autoAds: boolean;
    defaultAdSlot: string;
  };
  ux: {
    maxAdsPerPage: number;
    showLabel: boolean;
    labelTh: string;
    labelEn: string;
    collapseEmpty: boolean;
    previewMode: boolean;
    excludePaths: string[];
  };
  slots: Record<string, AdSlotConfig>;
}

export interface PDFLibFont {
  widthOfTextAtSize(text: string, size: number): number;
  heightAtSize(size: number): number;
}

export interface PDFLibImage {
  width: number;
  height: number;
  scale(factor: number): { width: number; height: number };
}

export interface PDFLibPage {
  getSize(): { width: number; height: number };
  getWidth(): number;
  getHeight(): number;
  getRotation(): { angle: number };
  setRotation(rotation: unknown): void;
  getCropBox(): { x: number; y: number; width: number; height: number };
  setCropBox(x: number, y: number, width: number, height: number): void;
  getMediaBox?(): { x: number; y: number; width: number; height: number };
  setMediaBox?(x: number, y: number, width: number, height: number): void;
  drawText(text: string, options: Record<string, unknown>): void;
  drawImage(image: PDFLibImage, options: Record<string, unknown>): void;
}

export interface PDFLibDocument {
  getPageCount(): number;
  getPages(): PDFLibPage[];
  getPage(index: number): PDFLibPage;
  getPageIndices(): number[];
  addPage(size?: [number, number]): PDFLibPage;
  copyPages(srcDoc: PDFLibDocument, indices: number[]): Promise<PDFLibPage[]>;
  removePage(index: number): void;
  embedFont(font: Uint8Array | string, options?: { subset?: boolean }): Promise<PDFLibFont>;
  embedPng(bytes: Uint8Array | ArrayBuffer): Promise<PDFLibImage>;
  embedJpg(bytes: Uint8Array | ArrayBuffer): Promise<PDFLibImage>;
  registerFontkit?(fontkit: unknown): void;
  encrypt?(options: Record<string, unknown>): void;
  save(options?: Record<string, unknown>): Promise<Uint8Array>;
}

export interface PDFLibNamespace {
  PDFDocument: {
    create(): Promise<PDFLibDocument>;
    load(bytes: Uint8Array | ArrayBuffer, options?: Record<string, unknown>): Promise<PDFLibDocument>;
  };
  StandardFonts: {
    Helvetica: string;
    HelveticaBold: string;
    [key: string]: string;
  };
  rgb(r: number, g: number, b: number): unknown;
  degrees(angle: number): unknown;
}

export interface PdfJsPage {
  getViewport(params: { scale: number; rotation?: number }): { width: number; height: number };
  render(params: { canvasContext: CanvasRenderingContext2D; viewport: unknown }): { promise: Promise<void> };
  getTextContent(): Promise<{ items: Array<{ str?: string; transform?: number[] }> }>;
  cleanup?(): void;
}

export interface PdfJsDocument {
  numPages: number;
  getPage(pageNumber: number): Promise<PdfJsPage>;
  destroy(): Promise<void>;
}

export interface PdfJsNamespace {
  GlobalWorkerOptions: {
    workerSrc: string;
  };
  getDocument(params: {
    data: Uint8Array | ArrayBuffer;
    password?: string;
    disableWorker?: boolean;
  }): { promise: Promise<PdfJsDocument> };
}

declare global {
  interface Navigator {
    deviceMemory?: number;
  }

  interface Window {
    PDFi18n?: PDFi18nApi;
    PDFToolsMemory?: PDFToolsMemoryApi;
    PDFToolsPdf?: PDFToolsPdfApi;
    PDFToolsThai?: PDFToolsThaiApi;
    PDF_ADS_CONFIG?: PDFAdsConfig;
    PDFLib?: PDFLibNamespace;
    pdfjsLib?: PdfJsNamespace;
    fontkit?: unknown;
    JSZip?: new () => {
      file(name: string, data: Blob | Uint8Array | ArrayBuffer | string): void;
      generateAsync(options: { type: "blob" }): Promise<Blob>;
      generateAsync(options: { type: "uint8array" }): Promise<Uint8Array>;
    };
    XLSX?: {
      utils: {
        book_new(): unknown;
        aoa_to_sheet(data: unknown[][]): unknown;
        book_append_sheet(wb: unknown, ws: unknown, name: string): void;
      };
      write(wb: unknown, options: { bookType: string; type: string }): ArrayBuffer;
    };
    PptxGenJS?: new () => {
      layout: string;
      author?: string;
      subject?: string;
      title?: string;
      addSlide(): {
        background?: { color: string };
        addImage(options: Record<string, unknown>): void;
      };
      write(options: { outputType: "blob" }): Promise<Blob>;
    };
    QRCode?: unknown;
    PDFEncrypt?: { encryptPDF(bytes: Uint8Array, password: string, options?: Record<string, unknown>): Promise<Uint8Array> };
    adsbygoogle?: unknown[] & { requestNonPersonalizedAds?: number };
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __pdfAdsInitialized?: boolean;
    __pdfCookieConsentInit?: boolean;
    __pdfToolsSwRegistered?: boolean;
  }
}
