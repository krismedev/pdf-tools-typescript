import type {
  FontSourceEntry,
  PDFLibDocument,
  PDFLibFont,
  PDFToolsThaiApi,
  ThaiFontFamily,
} from "../types/globals";

const fontCache = new Map<string, Uint8Array>();

export const FONT_SOURCES: Record<ThaiFontFamily, FontSourceEntry> = {
  sarabun: {
    name: "Sarabun (ราชการ/ทางการ)",
    regular: [
      "https://cdn.jsdelivr.net/npm/@fontsource/sarabun@5.0.13/files/sarabun-thai-400-normal.woff",
      "https://cdn.jsdelivr.net/gh/googlefonts/sarabun@master/fonts/ttf/Sarabun-Regular.ttf",
    ],
    bold: [
      "https://cdn.jsdelivr.net/npm/@fontsource/sarabun@5.0.13/files/sarabun-thai-700-normal.woff",
      "https://cdn.jsdelivr.net/gh/googlefonts/sarabun@master/fonts/ttf/Sarabun-Bold.ttf",
    ],
  },
  noto: {
    name: "Noto Sans Thai (ทันสมัย/อ่านง่าย)",
    regular: [
      "https://cdn.jsdelivr.net/npm/@fontsource/noto-sans-thai@5.0.12/files/noto-sans-thai-thai-400-normal.woff",
      "https://cdn.jsdelivr.net/gh/google/fonts@main/ofl/notosansthai/NotoSansThai%5Bwdth,wght%5D.ttf",
    ],
    bold: [
      "https://cdn.jsdelivr.net/npm/@fontsource/noto-sans-thai@5.0.12/files/noto-sans-thai-thai-700-normal.woff",
      "https://cdn.jsdelivr.net/gh/google/fonts@main/ofl/notosansthai/NotoSansThai%5Bwdth,wght%5D.ttf",
    ],
  },
};

const TALL_CONSONANTS = new Set(["\u0E1B", "\u0E1D", "\u0E1F", "\u0E2C"]); // ป, ฝ, ฟ, ฬ
const LOWER_CONSONANTS = new Set(["\u0E0D", "\u0E10"]); // ญ, ฐ
const UPPER_VOWELS = new Set([
  "\u0E34",
  "\u0E35",
  "\u0E36",
  "\u0E37",
  "\u0E31",
  "\u0E47",
  "\u0E4D",
]);
const LOWER_VOWELS = new Set(["\u0E38", "\u0E39", "\u0E3A"]);
const TONES = new Set(["\u0E48", "\u0E49", "\u0E4A", "\u0E4B", "\u0E4C"]);

const TONE_TOP: Record<string, string> = {
  "\u0E48": "\uF705",
  "\u0E49": "\uF706",
  "\u0E4A": "\uF707",
  "\u0E4B": "\uF708",
  "\u0E4C": "\uF709",
};

const TONE_LOW: Record<string, string> = {
  "\u0E48": "\uF70A",
  "\u0E49": "\uF70B",
  "\u0E4A": "\uF70C",
  "\u0E4B": "\uF70D",
  "\u0E4C": "\uF70E",
};

const UPPER_SHIFT_LEFT: Record<string, string> = {
  "\u0E34": "\uF710",
  "\u0E35": "\uF711",
  "\u0E36": "\uF712",
  "\u0E37": "\uF713",
  "\u0E31": "\uF714",
  "\u0E47": "\uF715",
  "\u0E4D": "\uF716",
};

const THAI_DIGITS = ["๐", "๑", "๒", "๓", "๔", "๕", "๖", "๗", "๘", "๙"] as const;

export function correctThaiGlyphs(text: string): string {
  if (!text || typeof text !== "string") return text || "";

  const res: string[] = [];
  const chars = Array.from(text);
  const n = chars.length;

  for (let i = 0; i < n; i++) {
    const c = chars[i] ?? "";
    const prev1 = i > 0 ? (chars[i - 1] ?? "") : "";
    const prev2 = i > 1 ? (chars[i - 2] ?? "") : "";
    const next1 = i + 1 < n ? (chars[i + 1] ?? "") : "";

    if (LOWER_CONSONANTS.has(c) && LOWER_VOWELS.has(next1)) {
      res.push(c === "\u0E10" ? "\uF718" : "\uF719");
      continue;
    }

    if (UPPER_VOWELS.has(c) && TALL_CONSONANTS.has(prev1)) {
      res.push(UPPER_SHIFT_LEFT[c] ?? c);
      continue;
    }

    if (TONES.has(c)) {
      if (UPPER_VOWELS.has(prev1) && TALL_CONSONANTS.has(prev2)) {
        res.push(TONE_TOP[c] ?? c);
      } else if (TALL_CONSONANTS.has(prev1) || !UPPER_VOWELS.has(prev1)) {
        res.push(TONE_LOW[c] ?? c);
      } else {
        res.push(TONE_TOP[c] ?? c);
      }
      continue;
    }

    res.push(c);
  }

  return res.join("");
}

export function toThaiDigits(str: string | number | null | undefined): string {
  if (str === null || str === undefined) return "";
  return String(str).replace(/[0-9]/g, (digit) => THAI_DIGITS[Number(digit)] ?? digit);
}

export async function loadFontBytes(
  fontFamily: ThaiFontFamily | string = "sarabun",
  isBold = false
): Promise<Uint8Array | null> {
  const family: ThaiFontFamily = fontFamily === "noto" ? "noto" : "sarabun";
  const key = `${family}-${isBold ? "bold" : "regular"}`;
  const cached = fontCache.get(key);
  if (cached) return cached;

  const config = FONT_SOURCES[family];
  const urls = isBold ? config.bold : config.regular;

  for (const url of urls) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        const buffer = await response.arrayBuffer();
        const bytes = new Uint8Array(buffer);
        fontCache.set(key, bytes);
        return bytes;
      }
    } catch {
      // ลอง URL ถัดไป
    }
  }

  if (family !== "noto") {
    return loadFontBytes("noto", isBold);
  }
  return null;
}

export async function embedThaiFont(
  pdfDoc: PDFLibDocument,
  fontFamily: ThaiFontFamily | string = "sarabun",
  isBold = false
): Promise<PDFLibFont> {
  if (!pdfDoc) throw new Error("PDFDocument instance is required");

  if (typeof window !== "undefined" && window.fontkit && typeof pdfDoc.registerFontkit === "function") {
    try {
      pdfDoc.registerFontkit(window.fontkit);
    } catch {
      // อาจเคย register ไปแล้ว
    }
  }

  const fontBytes = await loadFontBytes(fontFamily, isBold);
  if (!fontBytes) {
    console.warn("Could not fetch Thai font bytes, falling back to standard Helvetica");
    const std = typeof window !== "undefined" ? window.PDFLib?.StandardFonts : undefined;
    const fallbackFont = isBold
      ? std?.HelveticaBold ?? "Helvetica-Bold"
      : std?.Helvetica ?? "Helvetica";
    return pdfDoc.embedFont(fallbackFont);
  }

  return pdfDoc.embedFont(fontBytes, { subset: true });
}

const api: PDFToolsThaiApi = Object.freeze({
  correctThaiGlyphs,
  toThaiDigits,
  loadFontBytes,
  embedThaiFont,
  fontSources: FONT_SOURCES,
});

if (typeof window !== "undefined") {
  window.PDFToolsThai = api;
}
