export type ToolId =
  | "pdf-to-image"
  | "protect"
  | "watermark"
  | "page-numbers"
  | "qrcode"
  | "password-generator"
  | "pdf-to-office"
  | "crop"
  | "rotate"
  | "delete-pages"
  | "repair"
  | "pdf-to-powerpoint";

export interface LibraryDescriptor {
  readonly globalKey: keyof Window;
  readonly urls: readonly string[];
}

export const LIBRARY_SOURCES: Record<string, LibraryDescriptor> = {
  PDFLib: {
    globalKey: "PDFLib",
    urls: [
      "/vendor/pdf-lib.min.js",
      "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js",
    ],
  },
  pdfjsLib: {
    globalKey: "pdfjsLib",
    urls: [
      "/vendor/pdf.min.js",
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",
    ],
  },
  fontkit: {
    globalKey: "fontkit",
    urls: [
      "https://cdn.jsdelivr.net/npm/@pdf-lib/fontkit@1.1.1/dist/fontkit.umd.min.js",
    ],
  },
  JSZip: {
    globalKey: "JSZip",
    urls: [
      "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js",
      "https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js",
    ],
  },
  XLSX: {
    globalKey: "XLSX",
    urls: [
      "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js",
      "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js",
    ],
  },
  PptxGenJS: {
    globalKey: "PptxGenJS",
    urls: [
      "https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.bundle.js",
    ],
  },
};

export function byId<T extends HTMLElement = HTMLElement>(id: string): T | null {
  return document.getElementById(id) as T | null;
}

export function loadScript(src: string, timeoutMs = 20000): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === "1") {
        resolve();
        return;
      }
    }

    const script = document.createElement("script");
    script.src = src;
    script.async = true;

    const timer = setTimeout(() => {
      script.remove();
      reject(new Error(`Timeout loading ${src}`));
    }, timeoutMs);

    script.onload = () => {
      clearTimeout(timer);
      script.dataset.loaded = "1";
      resolve();
    };
    script.onerror = () => {
      clearTimeout(timer);
      script.remove();
      reject(new Error(`Could not load ${src}`));
    };
    document.head.appendChild(script);
  });
}

export async function loadLibraries(names: readonly string[]): Promise<void> {
  for (const name of names) {
    const desc = LIBRARY_SOURCES[name];
    if (!desc) continue;
    if (window[desc.globalKey]) continue;

    let loaded = false;
    let lastError: unknown = null;
    for (const url of desc.urls) {
      try {
        await loadScript(url);
        if (window[desc.globalKey]) {
          loaded = true;
          break;
        }
      } catch (err) {
        lastError = err;
      }
    }
    if (!loaded && !window[desc.globalKey]) {
      throw lastError instanceof Error
        ? lastError
        : new Error(`Failed to load library: ${name}`);
    }
  }
}

export function ensurePdfJsWorker(): void {
  if (window.pdfjsLib && !window.pdfjsLib.GlobalWorkerOptions.workerSrc) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = "/vendor/pdf.worker.min.js";
  }
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 1024) return `${Math.max(0, Math.round(bytes))} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function buildOutputFilename(
  originalName: string | undefined,
  suffix: string,
  extension: string
): string {
  const base = (originalName || "document").replace(/\.pdf$/i, "");
  return `${base}-${suffix}.${extension}`;
}

export function triggerBlobDownload(
  blob: Blob,
  filename: string
): { url: string; revoke: () => void } {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = "noopener";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  const revoke = () => URL.revokeObjectURL(url);
  setTimeout(revoke, 60_000);
  return { url, revoke };
}
