import { byId, ensurePdfJsWorker, escapeXml, loadLibraries, type ToolId } from "./tool-helpers";
import { tr } from "./tool-i18n-data";

export interface ProcessContext {
  readonly type: ToolId;
  readonly file: File;
  readonly selectedPages: ReadonlySet<number>;
  readonly cropState: {
    loaded: boolean;
    pageIndex: number;
    pageWidth: number;
    pageHeight: number;
  };
  showStatus(message: string, state?: string): void;
  saveOutput(blob: Blob, suffix: string, extension: string): void;
}

export interface WatermarkRenderOptions {
  text: string;
  logo: ImageBitmap | HTMLImageElement | null;
  opacity: number;
  size: number;
  font?: string;
}

function getInputValue(id: string, fallback = ""): string {
  const el = byId<HTMLInputElement | HTMLSelectElement>(id);
  return el ? el.value : fallback;
}

function requireLib<K extends keyof Window>(name: K): NonNullable<Window[K]> {
  const lib = window[name];
  if (!lib) {
    throw new Error(`กรุณารอสักครู่หรือตรวจสอบอินเทอร์เน็ต (ขาดไลบรารี ${String(name)})`);
  }
  return lib as NonNullable<Window[K]>;
}

export async function loadImageElement(
  blob: Blob
): Promise<ImageBitmap | HTMLImageElement> {
  if (typeof createImageBitmap === "function") {
    try {
      return await createImageBitmap(blob);
    } catch {
      // fall through to <img> fallback
    }
  }
  const url = URL.createObjectURL(blob);
  try {
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("อ่านไฟล์โลโก้ไม่สำเร็จ"));
      img.src = url;
    });
    return img;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function closeImageResource(
  img: ImageBitmap | HTMLImageElement | null
): void {
  if (img && "close" in img && typeof img.close === "function") {
    img.close();
  }
}

export function createWatermarkCanvas(
  width: number,
  height: number,
  scale: number,
  opts: WatermarkRenderOptions
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.ceil(width * scale));
  canvas.height = Math.max(1, Math.ceil(height * scale));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("เบราว์เซอร์ไม่สามารถสร้างลายน้ำได้");

  let size = opts.size * scale;
  const fontName =
    opts.font === "noto"
      ? '"Noto Sans Thai", sans-serif'
      : '"Sarabun", "TH Sarabun New", "Noto Sans Thai", sans-serif';
  const shapedText = window.PDFToolsThai
    ? window.PDFToolsThai.correctThaiGlyphs(opts.text)
    : opts.text;

  if (opts.text) {
    ctx.font = `600 ${size}px ${fontName}`;
    const maxWidth = Math.hypot(canvas.width, canvas.height) * 0.8;
    while (ctx.measureText(shapedText).width > maxWidth && size > 8) {
      size *= 0.9;
      ctx.font = `600 ${size}px ${fontName}`;
    }
  }

  ctx.globalAlpha = opts.opacity;
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(-Math.PI / 4);

  if (opts.logo) {
    const maxLogoWidth = canvas.width * 0.38;
    const maxLogoHeight = canvas.height * 0.38;
    const factor = Math.min(
      maxLogoWidth / opts.logo.width,
      maxLogoHeight / opts.logo.height
    );
    const logoWidth = opts.logo.width * factor;
    const logoHeight = opts.logo.height * factor;
    ctx.drawImage(
      opts.logo,
      -logoWidth / 2,
      opts.text ? -size - logoHeight / 2 : -logoHeight / 2,
      logoWidth,
      logoHeight
    );
  }

  if (opts.text) {
    ctx.fillStyle = "rgb(35,55,65)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(shapedText, 0, opts.logo ? size * 0.65 : 0);
  }

  return canvas;
}

async function makeOfficeLines(
  bytes: ArrayBuffer,
  showStatus: (msg: string) => void
): Promise<string[][]> {
  await loadLibraries(["pdfjsLib"]);
  const pdfjs = requireLib("pdfjsLib");
  ensurePdfJsWorker();
  const doc = await pdfjs.getDocument({ data: new Uint8Array(bytes) }).promise;
  const pages: string[][] = [];

  try {
    for (let pageNumber = 1; pageNumber <= doc.numPages; pageNumber++) {
      const page = await doc.getPage(pageNumber);
      const content = await page.getTextContent();
      const items = content.items
        .filter((item) => typeof item.str === "string" && item.str.trim())
        .map((item) => ({
          text: (item.str ?? "").trim(),
          x: item.transform?.[4] ?? 0,
          y: item.transform?.[5] ?? 0,
        }))
        .sort((a, b) => b.y - a.y || a.x - b.x);

      const lines: Array<{ y: number; parts: string[] }> = [];
      for (const item of items) {
        let line = lines[lines.length - 1];
        if (!line || Math.abs(line.y - item.y) > 3.5) {
          line = { y: item.y, parts: [] };
          lines.push(line);
        }
        line.parts.push(item.text);
      }

      pages.push(
        lines
          .map((line) => line.parts.join(" ").replace(/\s+/g, " ").trim())
          .filter(Boolean)
      );
      page.cleanup?.();
      showStatus(`กำลังอ่านข้อความหน้า ${pageNumber}/${doc.numPages}…`);
    }
  } finally {
    await doc.destroy();
  }

  if (!pages.some((lines) => lines.length > 0)) {
    throw new Error(
      "ไม่พบข้อความใน PDF หากเป็นไฟล์สแกนภาพ ให้ใช้เครื่องมือ OCR ก่อน"
    );
  }
  return pages;
}

async function createDocx(pages: string[][]): Promise<Blob> {
  await loadLibraries(["JSZip"]);
  const JSZipCtor = requireLib("JSZip");
  const zip = new JSZipCtor();
  const paragraphs: string[] = [];

  pages.forEach((lines, pageIndex) => {
    if (pageIndex > 0) {
      paragraphs.push('<w:p><w:r><w:br w:type="page"/></w:r></w:p>');
    }
    paragraphs.push(
      `<w:p><w:r><w:rPr><w:b/></w:rPr><w:t>หน้า ${pageIndex + 1}</w:t></w:r></w:p>`
    );
    for (const line of lines) {
      paragraphs.push(
        `<w:p><w:r><w:t xml:space="preserve">${escapeXml(line)}</w:t></w:r></w:p>`
      );
    }
  });

  zip.file(
    "[Content_Types].xml",
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'
  );
  zip.file(
    "_rels/.rels",
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'
  );
  zip.file(
    "word/document.xml",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${paragraphs.join("")}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr></w:body></w:document>`
  );

  const bytes = await zip.generateAsync({ type: "uint8array" });
  return new Blob([new Uint8Array(bytes)], {
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  });
}

export async function processPdfTask(ctx: ProcessContext): Promise<void> {
  const { type, file, selectedPages, cropState, showStatus, saveOutput } = ctx;
  await loadLibraries(type === "crop" ? ["PDFLib", "pdfjsLib"] : ["PDFLib"]);
  await document.fonts?.ready;

  const bytes = await file.arrayBuffer();
  const memory = window.PDFToolsMemory;
  const batch = memory
    ? memory.batchSizeFor({
        sizeMB: file.size / 1048576,
        factor: 1,
        budgetMB: (memory.deviceMemoryGB() * 1024) / 2,
      })
    : 1;
  const yieldNow = (): Promise<void> =>
    memory
      ? memory.yieldToBrowser()
      : new Promise((resolve) => setTimeout(resolve, 0));

  switch (type) {
    case "pdf-to-image": {
      await loadLibraries(["pdfjsLib", "JSZip"]);
      const pdfjs = requireLib("pdfjsLib");
      const JSZipCtor = requireLib("JSZip");
      ensurePdfJsWorker();

      const doc = await pdfjs.getDocument({ data: new Uint8Array(bytes) }).promise;
      const format = getInputValue("imageFormat", "jpg");
      const scale = Number(getInputValue("imageScale", "2")) || 2;
      const extension = format === "jpg" ? "jpg" : "png";
      const files: Array<{ name: string; blob: Blob }> = [];

      try {
        for (let n = 1; n <= doc.numPages; n++) {
          const page = await doc.getPage(n);
          const viewport = page.getViewport({ scale });
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.ceil(viewport.width));
          canvas.height = Math.max(1, Math.ceil(viewport.height));

          try {
            const context = canvas.getContext("2d", { alpha: format !== "jpg" });
            if (!context) throw new Error("เบราว์เซอร์ไม่สามารถสร้างภาพได้");
            if (format === "jpg") {
              context.fillStyle = "#fff";
              context.fillRect(0, 0, canvas.width, canvas.height);
            }
            await page.render({ canvasContext: context, viewport }).promise;
            const blob = await new Promise<Blob>((resolve, reject) =>
              canvas.toBlob(
                (result) =>
                  result
                    ? resolve(result)
                    : reject(new Error("บันทึกรูปภาพไม่สำเร็จ")),
                format === "jpg" ? "image/jpeg" : "image/png",
                0.92
              )
            );
            files.push({
              name: `page-${String(n).padStart(3, "0")}.${extension}`,
              blob,
            });
          } finally {
            canvas.width = 0;
            canvas.height = 0;
            page.cleanup?.();
          }

          showStatus(`กำลังแปลงหน้า ${n}/${doc.numPages}…`);
          if (n % batch === 0) await yieldNow();
        }
      } finally {
        await doc.destroy();
      }

      if (files.length === 1 && files[0]) {
        saveOutput(files[0].blob, "page-001", extension);
        return;
      }
      const zip = new JSZipCtor();
      for (const image of files) zip.file(image.name, image.blob);
      const archive = await zip.generateAsync({ type: "blob" });
      saveOutput(archive, "images", "zip");
      return;
    }

    case "protect": {
      const encryptor = requireLib("PDFEncrypt");
      const password = getInputValue("password");
      if (password.length < 8) {
        throw new Error("ตั้งรหัสผ่านอย่างน้อย 8 ตัวอักษร");
      }
      if (password !== getInputValue("confirmPassword")) {
        throw new Error("รหัสผ่านและการยืนยันไม่ตรงกัน");
      }
      if (!window.crypto?.subtle) {
        throw new Error(
          "การเข้ารหัส AES-256 ต้องเปิดเว็บไซต์ผ่าน HTTPS หรือ localhost"
        );
      }
      showStatus(tr("กำลังเข้ารหัส AES-256…"));
      const protectedBytes = await encryptor.encryptPDF(
        new Uint8Array(bytes),
        password,
        {
          ownerPassword: getInputValue("ownerPassword") || password,
          algorithm: "AES-256",
        }
      );
      saveOutput(
        new Blob([new Uint8Array(protectedBytes)], { type: "application/pdf" }),
        "protected",
        "pdf"
      );
      return;
    }

    case "watermark": {
      requireLib("PDFLib");
      const pdfTools = requireLib("PDFToolsPdf");
      const text = getInputValue("watermarkText").trim();
      const logoInput = byId<HTMLInputElement>("watermarkLogo");
      const logoFile = logoInput?.files?.[0] ?? null;
      if (!text && !logoFile) {
        throw new Error("กรุณาระบุข้อความหรือเลือกไฟล์โลโก้");
      }

      const loaded = await pdfTools.loadEditablePdf(bytes, {
        onPage: (done, total) => showStatus(`กำลังเตรียมหน้า ${done}/${total}…`),
      });
      const doc = loaded.document;
      const pages = doc.getPages();
      const opacity = (Number(getInputValue("watermarkOpacity", "25")) || 25) / 100;
      const requestedSize = Number(getInputValue("watermarkSize", "36")) || 36;
      const font = getInputValue("watermarkFont", "sarabun");
      const logo = logoFile ? await loadImageElement(logoFile) : null;

      try {
        await document.fonts?.ready;
        for (let i = 0; i < pages.length; i++) {
          const page = pages[i];
          if (!page) continue;
          const { width, height } = page.getSize();
          const scale = Math.min(2, 3000 / Math.max(width, height));
          const canvas = createWatermarkCanvas(width, height, scale, {
            text,
            logo,
            opacity,
            size: requestedSize,
            font,
          });
          try {
            const png = await new Promise<Blob>((resolve, reject) =>
              canvas.toBlob(
                (blob) =>
                  blob
                    ? resolve(blob)
                    : reject(new Error("สร้างลายน้ำไม่สำเร็จ")),
                "image/png"
              )
            );
            const image = await doc.embedPng(await png.arrayBuffer());
            page.drawImage(image, { x: 0, y: 0, width, height });
          } finally {
            canvas.width = 0;
            canvas.height = 0;
          }
          showStatus(`กำลังใส่ลายน้ำหน้า ${i + 1}/${pages.length}…`);
          if ((i + 1) % batch === 0) await yieldNow();
        }
      } finally {
        closeImageResource(logo);
      }

      const output = await doc.save();
      saveOutput(new Blob([new Uint8Array(output)], { type: "application/pdf" }), "watermarked", "pdf");
      if (loaded.rasterized) {
        showStatus(
          "ใส่ลายน้ำสำเร็จ — PDF ที่มีการเข้ารหัสถูกเรนเดอร์เป็นภาพ ข้อความค้นหา/คัดลอกไม่ได้",
          "success"
        );
      }
      return;
    }

    case "page-numbers": {
      const pdfLib = requireLib("PDFLib");
      const doc = await pdfLib.PDFDocument.load(bytes);
      const selectedFont = getInputValue("numberFont", "sarabun");
      let font;
      if (selectedFont === "helvetica" || !window.PDFToolsThai) {
        font = await doc.embedFont(pdfLib.StandardFonts.Helvetica);
      } else {
        showStatus("กำลังเตรียมฟอนต์ภาษาไทย…");
        font = await window.PDFToolsThai.embedThaiFont(doc, selectedFont, false);
      }

      const pages = doc.getPages();
      const size = Number(getInputValue("numberSize", "12")) || 12;
      const format = getInputValue("numberFormat", "page-total");
      const align = getInputValue("numberAlign", "center");
      const position = getInputValue("numberPosition", "bottom");
      const isEn = window.PDFi18n?.lang === "en";

      for (let i = 0; i < pages.length; i++) {
        const page = pages[i];
        if (!page) continue;
        const { width, height } = page.getSize();
        const cur = i + 1;
        const tot = pages.length;
        let label = "";

        if (format === "page-thai-total") {
          const curTh = window.PDFToolsThai ? window.PDFToolsThai.toThaiDigits(cur) : cur;
          const totTh = window.PDFToolsThai ? window.PDFToolsThai.toThaiDigits(tot) : tot;
          label = `หน้า ${curTh} / ${totTh}`;
        } else if (format === "thai-total") {
          const curTh = window.PDFToolsThai ? window.PDFToolsThai.toThaiDigits(cur) : cur;
          const totTh = window.PDFToolsThai ? window.PDFToolsThai.toThaiDigits(tot) : tot;
          label = `${curTh} / ${totTh}`;
        } else if (format === "thai-single") {
          label = window.PDFToolsThai ? window.PDFToolsThai.toThaiDigits(cur) : String(cur);
        } else if (format === "page-total") {
          label = isEn ? `Page ${cur} / ${tot}` : `หน้า ${cur} / ${tot}`;
        } else if (format === "number-total") {
          label = `${cur} / ${tot}`;
        } else {
          label = String(cur);
        }

        if (window.PDFToolsThai) {
          label = window.PDFToolsThai.correctThaiGlyphs(label);
        }

        const margin = 28;
        let textWidth = size * label.length * 0.5;
        try {
          textWidth = font.widthOfTextAtSize(label, size);
        } catch {
          // fallback approximate width
        }
        const x =
          align === "left"
            ? margin
            : align === "right"
              ? width - margin - textWidth
              : (width - textWidth) / 2;
        const y = position === "top" ? height - margin - size : margin;
        page.drawText(label, {
          x,
          y,
          size,
          font,
          color: pdfLib.rgb(0.22, 0.28, 0.32),
        });
        showStatus(`กำลังใส่เลขหน้า ${i + 1}/${pages.length}…`);
        if ((i + 1) % batch === 0) await yieldNow();
      }

      const output = await doc.save();
      saveOutput(new Blob([new Uint8Array(output)], { type: "application/pdf" }), "numbered", "pdf");
      return;
    }

    case "pdf-to-office": {
      const pages = await makeOfficeLines(bytes, showStatus);
      if (getInputValue("officeFormat", "docx") === "docx") {
        const output = await createDocx(pages);
        saveOutput(output, "converted", "docx");
        return;
      }
      await loadLibraries(["XLSX"]);
      const xlsx = requireLib("XLSX");
      const rows: unknown[][] = [["หน้า", "บรรทัด", "ข้อความ"]];
      pages.forEach((lines, pageIndex) =>
        lines.forEach((line, lineIndex) =>
          rows.push([pageIndex + 1, lineIndex + 1, line])
        )
      );
      const workbook = xlsx.utils.book_new();
      xlsx.utils.book_append_sheet(
        workbook,
        xlsx.utils.aoa_to_sheet(rows),
        "ข้อความ PDF"
      );
      const output = xlsx.write(workbook, { bookType: "xlsx", type: "array" });
      saveOutput(
        new Blob([output], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        }),
        "converted",
        "xlsx"
      );
      return;
    }

    case "rotate": {
      const pdfLib = requireLib("PDFLib");
      const doc = await pdfLib.PDFDocument.load(bytes);
      const pages = [...selectedPages].sort((a, b) => a - b);
      if (!pages.length) {
        throw new Error("กรุณาเลือกหน้าที่ต้องการหมุนจากภาพตัวอย่าง");
      }
      if (pages.some((index) => index < 0 || index >= doc.getPageCount())) {
        throw new Error(
          "หน้าที่เลือกไม่ตรงกับไฟล์ PDF ปัจจุบัน กรุณาเลือกหน้าอีกครั้ง"
        );
      }
      const rotation = Number(getInputValue("rotation", "90")) || 90;
      for (const index of pages) {
        const page = doc.getPage(index);
        const current = ((page.getRotation().angle % 360) + 360) % 360;
        page.setRotation(pdfLib.degrees((current + rotation) % 360));
        showStatus(`กำลังหมุนหน้า ${index + 1}…`);
      }
      const output = await doc.save();
      saveOutput(new Blob([new Uint8Array(output)], { type: "application/pdf" }), "rotated", "pdf");
      return;
    }

    case "delete-pages": {
      const pdfLib = requireLib("PDFLib");
      const doc = await pdfLib.PDFDocument.load(bytes);
      const pages = [...selectedPages].sort((a, b) => a - b);
      if (!pages.length) {
        throw new Error("กรุณาเลือกหน้าที่ต้องการลบจากภาพตัวอย่าง");
      }
      if (pages.some((index) => index < 0 || index >= doc.getPageCount())) {
        throw new Error(
          "หน้าที่เลือกไม่ตรงกับไฟล์ PDF ปัจจุบัน กรุณาเลือกหน้าอีกครั้ง"
        );
      }
      if (pages.length >= doc.getPageCount()) {
        throw new Error("ไม่สามารถลบทุกหน้าได้ ต้องเหลืออย่างน้อย 1 หน้า");
      }
      for (const index of pages.sort((a, b) => b - a)) {
        doc.removePage(index);
        showStatus(`กำลังลบหน้า ${index + 1}…`);
      }
      const output = await doc.save();
      saveOutput(
        new Blob([new Uint8Array(output)], { type: "application/pdf" }),
        "pages-removed",
        "pdf"
      );
      return;
    }

    case "repair": {
      const pdfLib = requireLib("PDFLib");
      try {
        const doc = await pdfLib.PDFDocument.load(bytes, {
          throwOnInvalidObject: false,
        });
        const output = await doc.save({ useObjectStreams: true });
        const verified = await pdfLib.PDFDocument.load(output);
        if (verified.getPageCount() !== doc.getPageCount()) {
          throw new Error("จำนวนหน้าไม่ตรงกันหลังบันทึก");
        }
        saveOutput(new Blob([new Uint8Array(output)], { type: "application/pdf" }), "repaired", "pdf");
        return;
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : "ไฟล์อาจเสียหายหนักหรือมีการเข้ารหัส";
        throw new Error(`ไม่สามารถซ่อมไฟล์นี้ได้: ${message}`);
      }
    }

    case "pdf-to-powerpoint": {
      await loadLibraries(["pdfjsLib", "PptxGenJS"]);
      const pdfjs = requireLib("pdfjsLib");
      const PptxCtor = requireLib("PptxGenJS");
      ensurePdfJsWorker();

      const pdfDocument = await pdfjs.getDocument({ data: new Uint8Array(bytes) }).promise;
      const pptx = new PptxCtor();
      pptx.layout = "LAYOUT_WIDE";
      pptx.author = "PDF Tools";
      pptx.subject = "Converted from PDF";
      pptx.title = file.name.replace(/\.pdf$/i, "");
      const slideWidth = 13.333;
      const slideHeight = 7.5;
      const requestedScale = Number(getInputValue("slideScale", "1.5")) || 1.5;

      try {
        for (let pageNumber = 1; pageNumber <= pdfDocument.numPages; pageNumber++) {
          const page = await pdfDocument.getPage(pageNumber);
          const baseViewport = page.getViewport({ scale: 1 });
          const scale = Math.min(
            requestedScale,
            3200 / Math.max(baseViewport.width, baseViewport.height)
          );
          const viewport = page.getViewport({ scale });
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.ceil(viewport.width));
          canvas.height = Math.max(1, Math.ceil(viewport.height));

          try {
            const context = canvas.getContext("2d", { alpha: false });
            if (!context) {
              throw new Error("เบราว์เซอร์ไม่สามารถสร้างภาพสไลด์ได้");
            }
            context.fillStyle = "#fff";
            context.fillRect(0, 0, canvas.width, canvas.height);
            await page.render({ canvasContext: context, viewport }).promise;
            const data = canvas.toDataURL("image/jpeg", 0.92);
            const imageWidth = baseViewport.width;
            const imageHeight = baseViewport.height;
            const fit = Math.min(
              slideWidth / imageWidth,
              slideHeight / imageHeight
            );
            const width = imageWidth * fit;
            const height = imageHeight * fit;
            const slide = pptx.addSlide();
            slide.background = { color: "FFFFFF" };
            slide.addImage({
              data,
              x: (slideWidth - width) / 2,
              y: (slideHeight - height) / 2,
              w: width,
              h: height,
            });
          } finally {
            canvas.width = 0;
            canvas.height = 0;
            page.cleanup?.();
          }

          showStatus(`กำลังสร้างสไลด์ ${pageNumber}/${pdfDocument.numPages}…`);
          if (pageNumber % batch === 0) await yieldNow();
        }
      } finally {
        await pdfDocument.destroy();
      }

      const output = await pptx.write({ outputType: "blob" });
      const presentation = new Blob([output], {
        type: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      });
      saveOutput(presentation, "converted", "pptx");
      return;
    }

    case "crop": {
      requireLib("PDFLib");
      const pdfTools = requireLib("PDFToolsPdf");
      const [top = 0, right = 0, bottom = 0, left = 0] = [
        "cropTop",
        "cropRight",
        "cropBottom",
        "cropLeft",
      ].map((id) => Number(getInputValue(id, "0")));

      if (
        [top, right, bottom, left].some(
          (value) => !Number.isFinite(value) || value < 0
        )
      ) {
        throw new Error("ระยะตัดขอบต้องเป็นตัวเลขตั้งแต่ 0 ขึ้นไป");
      }

      const loaded = await pdfTools.loadEditablePdf(bytes);
      const doc = loaded.document;
      const pages = doc.getPages();
      const cropAllCheckbox = byId<HTMLInputElement>("cropAllPages");
      let targetPages = pages;
      if (cropState.loaded && cropAllCheckbox && !cropAllCheckbox.checked) {
        const single = pages[cropState.pageIndex];
        if (single) targetPages = [single];
      }

      for (const page of targetPages) {
        const box = page.getCropBox();
        const scaleX = cropState.loaded ? box.width / cropState.pageWidth : 1;
        const scaleY = cropState.loaded ? box.height / cropState.pageHeight : 1;
        const trimLeft = Math.min(left, box.width) * scaleX;
        const trimRight = Math.min(right, box.width) * scaleX;
        const trimTop = Math.min(top, box.height) * scaleY;
        const trimBottom = Math.min(bottom, box.height) * scaleY;
        const width = box.width - trimLeft - trimRight;
        const height = box.height - trimTop - trimBottom;
        if (width <= 0 || height <= 0) {
          throw new Error(
            `ระยะครอบตัดมากกว่าขนาดหน้า ${pages.indexOf(page) + 1}`
          );
        }
        const x = box.x + trimLeft;
        const y = box.y + trimBottom;
        page.setCropBox(x, y, width, height);
        if (
          typeof page.setMediaBox === "function" &&
          typeof page.getMediaBox === "function"
        ) {
          const media = page.getMediaBox();
          if (media && (media.x !== box.x || media.y !== box.y)) {
            page.setMediaBox(media.x, media.y, media.width, media.height);
          }
        }
      }

      showStatus(`กำลังบันทึกผลลัพธ์สำหรับ ${targetPages.length} หน้า…`);
      const output = await doc.save();
      saveOutput(new Blob([new Uint8Array(output)], { type: "application/pdf" }), "cropped", "pdf");
      if (loaded.rasterized) {
        showStatus(
          "ครอบตัดสำเร็จ — PDF ที่มีการเข้ารหัสถูกเรนเดอร์เป็นภาพ ข้อความค้นหา/คัดลอกไม่ได้",
          "success"
        );
      }
      return;
    }

    default:
      return;
  }
}
