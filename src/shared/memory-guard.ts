import type {
  ChunkRunOptions,
  ChunkRunResult,
  MemoryBannerOptions,
  MemoryEstimateOptions,
  MemoryEstimateResult,
  PDFToolsMemoryApi,
} from "../types/globals";

const UNIT_MB = 1024 * 1024;

const DEFAULTS = {
  baseMB: 160,
  pageMB: { warn: 1.6, hard: 2.6 },
  utilization: 0.5,
  tabCeilingMB: 1400,
  fallbackDeviceMemory: 4,
  toolFactors: {
    "pdf-to-image": 2.5,
    "pdf-to-powerpoint": 2.5,
    watermark: 1.6,
    repair: 1.4,
    "pdf-to-office": 1.3,
    protect: 1.2,
  } as Record<string, number>,
};

interface MemGuardElement extends HTMLElement {
  _memGuardState?: {
    info: MemoryEstimateResult;
    options: MemoryBannerOptions;
  };
}

export function deviceMemoryGB(): number {
  if (typeof navigator === "undefined") return DEFAULTS.fallbackDeviceMemory;
  const value = Number(navigator.deviceMemory);
  return value > 0 ? value : DEFAULTS.fallbackDeviceMemory;
}

export function batchSizeFor(params: {
  sizeMB: number;
  factor: number;
  budgetMB: number;
}): number {
  const perPage = DEFAULTS.pageMB.hard * params.factor;
  const overhead = DEFAULTS.baseMB + params.sizeMB * 2.2;
  const available = Math.max(perPage, params.budgetMB - overhead);
  const raw = Math.floor(available / perPage);
  return Math.max(2, Math.min(20, raw));
}

export function estimateMemory(
  fileSizeBytes: number,
  options: MemoryEstimateOptions = {}
): MemoryEstimateResult {
  const sizeMB = Math.max(0, Number(fileSizeBytes) || 0) / UNIT_MB;
  const bodyTool =
    typeof document !== "undefined" ? document.body?.dataset.tool : undefined;
  const tool = options.tool || bodyTool || "";
  const factor = DEFAULTS.toolFactors[tool] ?? 1;
  const memoryGB = deviceMemoryGB();
  const budgetMB = Math.max(
    512,
    Math.min(memoryGB * 1024 * DEFAULTS.utilization, DEFAULTS.tabCeilingMB)
  );

  let fileMB = sizeMB * 2.2;
  const pageCount = Number(options.pageCount) || 0;
  if (!pageCount) fileMB = Math.max(fileMB, sizeMB * factor * 3);
  const pages = pageCount || Math.max(10, Math.round((sizeMB * 1024) / 80));

  const pagesAtOnce = Number(options.pagesAtOnce) || 0;
  const chunked = pagesAtOnce > 0;
  const perPageMB = DEFAULTS.pageMB.warn * factor;
  const pagesMB = chunked
    ? pagesAtOnce * perPageMB
    : Math.max(0, pages - 3) * perPageMB * 0.55;

  const neededMB = DEFAULTS.baseMB + fileMB + pagesMB;
  const ratio = neededMB / budgetMB;
  const level: MemoryEstimateResult["level"] =
    ratio >= 1.15 ? "danger" : ratio >= 0.75 ? "warn" : "ok";

  return {
    level,
    ratio,
    neededMB: Math.round(neededMB),
    budgetMB: Math.round(budgetMB),
    memoryGB,
    sizeMB,
    pages,
    chunked,
    tool,
    batchPages: batchSizeFor({ sizeMB, factor, budgetMB }),
  };
}

const TEXT = {
  titleWarn: {
    th: "⚠️ ไฟล์นี้ใหญ่เมื่อเทียบกับหน่วยความจำเครื่อง",
    en: "⚠️ This file is large for this device's memory",
  },
  titleDanger: {
    th: "🚫 เสี่ยงสูงที่แท็บจะค้างหรือปิดตัว",
    en: "🚫 High risk of the tab freezing or crashing",
  },
  body: {
    th: "ต้องการหน่วยความจำประมาณ {need} แต่เครื่องนี้ ({mem} GB) ปลอดภัยที่ประมาณ {budget} · ไฟล์ {size} · ประมาณ {pages} หน้า",
    en: "Needs about {need} of memory, but this device ({mem} GB) is safe to about {budget} · File {size} · ~{pages} pages",
  },
  tipPages: {
    th: "คำแนะนำ: แยกทำทีละชุดด้วยเครื่องมือ แยกไฟล์ PDF เพื่อไม่ให้แท็บพัง",
    en: "Tip: split the work into smaller batches with the Split PDF tool so the tab doesn't crash.",
  },
  tipChunk: {
    th: "ระบบจะประมวลผลแบบแบ่งหน้าอัตโนมัติ อย่าปิดแท็บระหว่างทำงาน",
    en: "Pages will be processed in chunks automatically. Keep this tab open while it runs.",
  },
  tipDanger: {
    th: "ปิดแท็บอื่นที่ไม่ใช้ หรือลองทำบนคอมพิวเตอร์ที่มี RAM มากกว่า",
    en: "Close other tabs, or try this on a computer with more RAM.",
  },
  splitLink: { th: "ไปที่เครื่องมือแยกไฟล์ →", en: "Open Split PDF →" },
};

const isEnglish = (): boolean =>
  typeof window !== "undefined" && window.PDFi18n?.lang === "en";

const pick = (pair: { th: string; en: string }): string =>
  isEnglish() ? pair.en : pair.th;

const fill = (template: string, vars: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match
  );

function renderBanner(
  el: HTMLElement,
  info: MemoryEstimateResult,
  tips: string[]
): void {
  const fmtMB = (mb: number) =>
    mb >= 1024 ? `${(mb / 1024).toFixed(1)} GB` : `${Math.round(mb)} MB`;

  const title = pick(
    info.level === "danger" ? TEXT.titleDanger : TEXT.titleWarn
  );
  const body = fill(pick(TEXT.body), {
    need: fmtMB(info.neededMB),
    budget: fmtMB(info.budgetMB),
    mem: info.memoryGB,
    size:
      info.sizeMB >= 1024
        ? `${(info.sizeMB / 1024).toFixed(2)} GB`
        : `${info.sizeMB.toFixed(1)} MB`,
    pages: info.pages,
  });

  el.innerHTML =
    `<div class="memguard-head"><span class="memguard-title">${title}</span></div>` +
    `<p class="memguard-body">${body}</p>` +
    `<p class="memguard-tips">${tips.map((t) => `<span class="memguard-tip">${t}</span>`).join("")}</p>` +
    `<a class="memguard-link" href="split.html">${pick(TEXT.splitLink)}</a>`;
  el.setAttribute("translate", "no");
}

function buildTips(
  info: MemoryEstimateResult,
  options: MemoryBannerOptions
): string[] {
  const tips = [pick(TEXT.tipPages)];
  if (options.chunkHint) tips.unshift(pick(TEXT.tipChunk));
  if (info.level === "danger") tips.splice(1, 0, pick(TEXT.tipDanger));
  return tips;
}

export function clearBanner(id = "memGuard"): void {
  if (typeof document === "undefined") return;
  document.getElementById(id)?.remove();
}

export function banner(
  info: MemoryEstimateResult | null,
  options: MemoryBannerOptions = {}
): HTMLElement | null {
  if (typeof document === "undefined") return null;
  if (!info || info.level === "ok") {
    clearBanner(options.id);
    return null;
  }

  const id = options.id || "memGuard";
  let el = document.getElementById(id) as MemGuardElement | null;
  if (!el) {
    el = document.createElement("div") as MemGuardElement;
    el.id = id;
    el.className = "memguard";
    el.setAttribute("role", "alert");
    const target =
      options.anchor ||
      document.querySelector<HTMLElement>(".panel") ||
      document.querySelector<HTMLElement>("main") ||
      document.body;
    if (options.anchor) {
      options.anchor.after(el);
    } else {
      target.prepend(el);
    }
  }

  el.dataset.level = info.level;
  el.dataset.memguard = id;
  el._memGuardState = { info, options };
  renderBanner(el, info, buildTips(info, options));
  return el;
}

export function refreshBanners(): void {
  if (typeof document === "undefined") return;
  document.querySelectorAll<MemGuardElement>(".memguard").forEach((el) => {
    const state = el._memGuardState;
    if (!state) return;
    renderBanner(el, state.info, buildTips(state.info, state.options));
  });
}

export function yieldToBrowser(): Promise<void> {
  return new Promise((resolve) => {
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(() => {
        if (typeof requestIdleCallback === "function") {
          requestIdleCallback(() => resolve(), { timeout: 120 });
        } else {
          setTimeout(resolve, 0);
        }
      });
    } else {
      setTimeout(resolve, 0);
    }
  });
}

export async function runChunked(
  total: number,
  task: (index: number) => Promise<void> | void,
  options: ChunkRunOptions = {}
): Promise<ChunkRunResult> {
  const batch = Math.max(1, Math.min(200, Number(options.batch) || 1));
  const signal = options.signal ?? { cancelled: false };
  for (let index = 0; index < total; index++) {
    if (signal.cancelled) return { cancelled: true, done: index };
    await task(index);
    if ((index + 1) % batch === 0) {
      await yieldToBrowser();
      options.onBatch?.(index + 1, total);
    }
  }
  return { cancelled: false, done: total };
}

export function releaseCanvas(canvas: HTMLCanvasElement | null | undefined): void {
  if (!canvas) return;
  try {
    canvas.width = 0;
    canvas.height = 0;
  } catch {
    // ignore
  }
}

export function friendlyError(error: unknown): string | null {
  const raw =
    error instanceof Error
      ? error.message
      : typeof error === "object" && error !== null && "message" in error
        ? String((error as { message: unknown }).message)
        : String(error || "");
  const outOfMemory =
    /out of memory|allocation failed|Array buffer allocation|Invalid array length|Cannot allocate|OOM|памяти|heap/i.test(
      raw
    );
  if (!outOfMemory) return null;
  return isEnglish()
    ? "The device ran out of memory while processing this file. Try a smaller file, close other tabs, or split the PDF into smaller parts first."
    : "หน่วยความจำของเครื่องไม่พอสำหรับไฟล์นี้ ลองใช้ไฟล์เล็กลง ปิดแท็บอื่น หรือแยกไฟล์ PDF เป็นชุดเล็ก ๆ ก่อน";
}

const api: PDFToolsMemoryApi = Object.freeze({
  estimate: estimateMemory,
  batchSizeFor,
  banner,
  clearBanner,
  refreshBanners,
  run: runChunked,
  yieldToBrowser,
  deviceMemoryGB,
  releaseCanvas,
  friendlyError,
});

if (typeof window !== "undefined") {
  window.PDFToolsMemory = api;
}
