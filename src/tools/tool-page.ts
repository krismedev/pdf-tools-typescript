import { TOOL_CONFIGS_EN, TOOL_CONFIGS_TH } from "./tool-configs";
import {
  byId,
  ensurePdfJsWorker,
  formatBytes,
  loadLibraries,
  type ToolId,
} from "./tool-helpers";
import { tr, trDynamic, translateRegion } from "./tool-i18n-data";
import {
  closeImageResource,
  createWatermarkCanvas,
  loadImageElement,
  processPdfTask,
} from "./tool-processors";
import type { PdfJsDocument } from "../types/globals";

(() => {
  const rawType = document.body.dataset.tool;
  if (!rawType || !(rawType in TOOL_CONFIGS_TH)) return;
  const type = rawType as ToolId;

  const config = TOOL_CONFIGS_TH[type];
  const i18n = window.PDFi18n;
  const memory = window.PDFToolsMemory;

  const fileInput = byId<HTMLInputElement>("fileInput");
  const dropZone = byId<HTMLElement>("dropZone");
  const runButton = byId<HTMLButtonElement>("runButton");
  const optionsEl = byId<HTMLElement>("options");

  let file: File | null = null;
  let resultUrl: string | null = null;
  const selectedPages = new Set<number>();
  let previewPageCount = 0;
  let previewGeneration = 0;
  let cropGeneration = 0;
  let previewTask: { destroy?(): Promise<void> } | null = null;
  let loadedPageCount = 0;
  let fileGeneration = 0;

  const isCrop = type === "crop";
  const isRotate = type === "rotate";
  const isWatermark = type === "watermark";
  const chunkedTools = new Set<ToolId>([
    "pdf-to-image",
    "pdf-to-powerpoint",
    "watermark",
  ]);

  function showStatus(message: string, state = ""): void {
    const status = byId<HTMLElement>("status");
    if (!status) return;
    if (!i18n || i18n.lang !== "en") status.dataset.th = message;
    status.textContent = message;
    status.className = `status ${state}`.trim();
  }

  function clearResult(): void {
    if (resultUrl) {
      URL.revokeObjectURL(resultUrl);
      resultUrl = null;
    }
    const link = byId<HTMLAnchorElement>("downloadLink");
    if (link) {
      link.hidden = true;
      link.removeAttribute("href");
    }
  }

  function saveOutput(blob: Blob, suffix: string, extension: string): void {
    const base = (file?.name || "document").replace(/\.pdf$/i, "");
    const name = `${base}-${suffix}.${extension}`;
    clearResult();
    resultUrl = URL.createObjectURL(blob);
    const link = byId<HTMLAnchorElement>("downloadLink");
    if (link) {
      link.href = resultUrl;
      link.download = name;
      link.textContent = trDynamic(`ดาวน์โหลด ${name}`);
      link.hidden = false;
    }
    showStatus(tr("✓ ประมวลผลเสร็จแล้ว ไฟล์ยังอยู่ในเครื่องของคุณ"), "success");
  }

  function renderShell(which: string): void {
    const enCfg = which === "en" ? TOOL_CONFIGS_EN[type] : undefined;
    const iconEl = byId("toolIcon");
    const titleEl = byId("pageTitle");
    const descEl = byId("pageDescription");
    if (iconEl) iconEl.textContent = config.icon;
    if (titleEl) titleEl.textContent = enCfg ? enCfg.title : config.title;
    if (descEl) descEl.textContent = enCfg ? enCfg.description : config.description;
    if (runButton) runButton.textContent = enCfg ? enCfg.button : config.button;

    const focused = document.activeElement;
    const focusId = focused instanceof HTMLElement && focused.id ? focused.id : null;
    if (optionsEl) optionsEl.innerHTML = enCfg ? enCfg.options : config.options;
    if (focusId) byId(focusId)?.focus();
    translateRegion();
  }

  function rerenderOptions(): void {
    const snapshot = Array.from(
      optionsEl?.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input, select") ?? []
    )
      .map((el) => {
        if (el instanceof HTMLInputElement && (el.type === "checkbox" || el.type === "radio")) {
          return { id: el.id, value: el.checked };
        }
        if (el instanceof HTMLInputElement && el.type === "file") return null;
        return { id: el.id, value: el.value };
      })
      .filter((item): item is { id: string; value: string | boolean } => item !== null && Boolean(item.id));

    renderShell(i18n ? i18n.lang : "th");

    for (const item of snapshot) {
      const el = byId<HTMLInputElement | HTMLSelectElement>(item.id);
      if (!el) continue;
      if (typeof item.value === "boolean" && el instanceof HTMLInputElement) {
        el.checked = item.value;
      } else if (typeof item.value === "string") {
        el.value = item.value;
      }
    }
    const opVal = byId("opacityValue");
    const opInput = byId<HTMLInputElement>("watermarkOpacity");
    if (opVal && opInput) opVal.textContent = `${opInput.value}%`;
  }

  renderShell(i18n ? i18n.lang : "th");

  // ---------- Memory Guard ----------
  async function readPageCount(selectedFile: File): Promise<number> {
    try {
      await loadLibraries(["pdfjsLib"]);
      if (!window.pdfjsLib) return 0;
      ensurePdfJsWorker();
      const doc = await window.pdfjsLib.getDocument({
        data: new Uint8Array(await selectedFile.arrayBuffer()),
      }).promise;
      const total = doc.numPages;
      await doc.destroy();
      return total;
    } catch {
      return 0;
    }
  }

  function checkMemory(): void {
    if (!memory || !file) return;
    const info = memory.estimate(file.size, {
      pageCount: loadedPageCount,
      tool: type,
    });
    const anchor = byId("fileInfo");
    if (!anchor || info.level === "ok") {
      memory.clearBanner("memGuard");
      return;
    }
    memory.banner(info, {
      anchor,
      chunkHint: chunkedTools.has(type) || isCrop,
      id: "memGuard",
    });
  }

  // ---------- Rotate & Delete Page Previews ----------
  let rotateDetailPage = -1;

  function currentRotation(): number {
    const val = Number(byId<HTMLSelectElement>("rotation")?.value);
    return Number.isFinite(val) ? ((val % 360) + 360) % 360 : 90;
  }

  function updateRotateBadge(): void {
    const badge = byId("rotatePreviewBadge");
    if (!badge) return;
    const rotation = currentRotation();
    const arrow = rotation === 90 ? "↻" : rotation === 180 ? "⟳" : "↺";
    const count = selectedPages.size;
    badge.textContent = count
      ? `${arrow} ${rotation}° · ${count} หน้า`
      : `${arrow} ${rotation}° · ยังไม่ได้เลือกหน้า`;
    badge.classList.toggle("ok", count > 0);
    const detailLabel = byId("rotateDetailLabel");
    if (detailLabel) detailLabel.textContent = `${arrow} หมุน ${rotation}°`;
  }

  function renderRotateDetail(): void {
    if (!isRotate) return;
    const frame = byId<HTMLElement>("rotateFrame");
    const empty = byId<HTMLElement>("rotateEmpty");
    if (!frame || !empty) return;
    const pages = [...selectedPages].sort((a, b) => a - b);
    const hint = byId("rotateDetailHint");
    let canvas = frame.querySelector<HTMLCanvasElement>("canvas");

    if (!pages.length) {
      canvas?.remove();
      empty.hidden = false;
      frame.style.width = "";
      frame.style.height = "";
      frame.removeAttribute("data-rotation");
      if (hint) {
        hint.textContent = "เลือกหน้าที่ต้องการหมุนก่อน — ภาพจะหมุนให้เห็นทันที";
      }
      return;
    }
    if (!pages.includes(rotateDetailPage)) {
      rotateDetailPage = pages[0] ?? 0;
    }
    empty.hidden = true;

    const source = byId("pageThumbnails")?.querySelector<HTMLCanvasElement>(
      `.page-thumb[data-page="${rotateDetailPage}"] canvas`
    );
    if (!source) return;
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.className = "rotate-canvas";
      frame.prepend(canvas);
    }

    const rotation = currentRotation();
    const quarter = rotation === 90 || rotation === 270;
    canvas.width = source.width;
    canvas.height = source.height;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.imageSmoothingQuality = "high";
    context.drawImage(source, 0, 0, canvas.width, canvas.height);

    const stage = frame.parentElement;
    const maxHeight = Math.min(360, Math.max(200, window.innerHeight * 0.36));
    const maxWidth = Math.max(
      200,
      Math.min((stage?.clientWidth || 520) - 44, 560)
    );
    const baseW = canvas.width;
    const baseH = canvas.height;
    const fit = Math.min(maxWidth / baseW, maxHeight / baseH);
    const footW = quarter ? baseH * fit : baseW * fit;
    const footH = quarter ? baseW * fit : baseH * fit;
    canvas.style.width = `${baseW * fit}px`;
    canvas.style.height = `${baseH * fit}px`;
    canvas.style.maxWidth = "none";
    canvas.style.transform = `rotate(${rotation}deg)`;
    frame.style.width = `${footW}px`;
    frame.style.height = `${footH}px`;
    frame.dataset.rotation = String(rotation);

    if (hint) {
      hint.textContent = `หน้า ${rotateDetailPage + 1} จาก ${previewPageCount} · เลือกแล้ว ${pages.length} หน้า — หน้าที่ยังไม่เลือกจะไม่หมุน`;
    }
  }

  function syncRotateDetail(pageIndex: number): void {
    if (!isRotate) return;
    rotateDetailPage = selectedPages.has(pageIndex)
      ? pageIndex
      : ([...selectedPages].sort((a, b) => a - b)[0] ?? -1);
    renderRotateDetail();
  }

  function applyRotationPreview(): void {
    if (!isRotate) return;
    const rotation = currentRotation();
    const thumb = byId("pageThumbnails");
    if (!thumb) return;
    thumb.classList.toggle("is-landscape", rotation === 90 || rotation === 270);
    thumb.querySelectorAll<HTMLElement>(".page-thumb").forEach((button) => {
      const canvas = button.querySelector<HTMLCanvasElement>("canvas");
      if (!canvas) return;
      const selected = selectedPages.has(Number(button.dataset.page));
      const degrees = selected ? rotation : 0;
      const quarter = degrees === 90 || degrees === 270;
      button.style.setProperty("--rot", `${degrees}deg`);
      canvas.style.transform = degrees ? `rotate(${degrees}deg)` : "";
      canvas.style.maxWidth = quarter ? "62%" : "100%";
      canvas.style.maxHeight = quarter ? "62%" : "170px";
      button.classList.toggle("is-rotated", selected && degrees !== 0);
    });
    updateRotateBadge();
    renderRotateDetail();
  }

  function buildRotateDetail(): void {
    if (!isRotate || byId("rotateDetail") || !optionsEl?.parentNode) return;
    const section = document.createElement("section");
    section.id = "rotateDetail";
    section.className = "rotate-detail";
    section.innerHTML = `
      <div class="rotate-detail-head">
        <div><h2>พรีวิวการหมุน</h2><p id="rotateDetailHint">เลือกหน้าที่ต้องการหมุนก่อน — ภาพจะหมุนให้เห็นทันที</p></div>
        <span class="rotate-badge" id="rotateDetailLabel">↻ หมุน 90°</span>
      </div>
      <div class="rotate-stage"><div class="rotate-frame" id="rotateFrame"><div class="rotate-empty" id="rotateEmpty">ยังไม่ได้เลือกหน้า</div></div></div>
    `;
    optionsEl.parentNode.insertBefore(section, optionsEl);
    updateRotateBadge();
  }

  if (isRotate && !byId("rotatePreviewBadge")) {
    const head = byId("pageSelection")?.querySelector(".page-selection-head > div");
    if (head) {
      const badge = document.createElement("span");
      badge.id = "rotatePreviewBadge";
      badge.className = "rotate-badge";
      head.append(badge);
    }
    buildRotateDetail();
    applyRotationPreview();
  }

  function updatePageSelection(): void {
    const count = selectedPages.size;
    const deletingAllPages =
      type === "delete-pages" && previewPageCount > 0 && count === previewPageCount;
    const selectionEl = byId("selectionCount");
    if (selectionEl) {
      selectionEl.textContent = deletingAllPages
        ? trDynamic(`เลือกแล้ว ${count} หน้า — ต้องเหลืออย่างน้อย 1 หน้า`)
        : trDynamic(`เลือกแล้ว ${count} หน้า`);
    }
    if (runButton) {
      runButton.disabled = !file || count === 0 || deletingAllPages;
    }
    byId("pageThumbnails")
      ?.querySelectorAll<HTMLElement>(".page-thumb")
      .forEach((button) => {
        const selected = selectedPages.has(Number(button.dataset.page));
        button.setAttribute("aria-pressed", String(selected));
        button.classList.toggle(
          "is-rotated",
          selected && isRotate && currentRotation() !== 0
        );
      });
    if (isRotate) {
      updateRotateBadge();
      applyRotationPreview();
    }
  }

  async function renderPagePreviews(selectedFile: File): Promise<void> {
    const generation = ++previewGeneration;
    await previewTask?.destroy?.();
    previewTask = null;
    selectedPages.clear();
    previewPageCount = 0;

    const thumbnailsEl = byId("pageThumbnails");
    const selectionWrap = byId("pageSelection");
    thumbnailsEl?.replaceChildren();
    if (selectionWrap) {
      selectionWrap.hidden = false;
      selectionWrap.setAttribute("aria-busy", "true");
    }
    updatePageSelection();

    let pdfDocument: PdfJsDocument | null = null;
    try {
      await loadLibraries(["pdfjsLib"]);
      if (!window.pdfjsLib) throw new Error("pdfjsLib not loaded");
      ensurePdfJsWorker();
      const task = window.pdfjsLib.getDocument({
        data: new Uint8Array(await selectedFile.arrayBuffer()),
      });
      previewTask = task as unknown as { destroy?(): Promise<void> };
      pdfDocument = await task.promise;
      previewPageCount = pdfDocument.numPages;
      if (isRotate) buildRotateDetail();

      for (let pageNumber = 1; pageNumber <= pdfDocument.numPages; pageNumber++) {
        if (generation !== previewGeneration) return;
        const page = await pdfDocument.getPage(pageNumber);
        const pageViewport = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({
          scale: Math.min(
            0.45,
            180 / Math.max(pageViewport.width, pageViewport.height)
          ),
        });
        const button = document.createElement("button");
        button.type = "button";
        button.className = "page-thumb";
        button.dataset.page = String(pageNumber - 1);
        button.setAttribute("aria-pressed", "false");
        button.setAttribute(
          "aria-label",
          `เลือกหน้าที่ ${pageNumber} เพื่อ${type === "rotate" ? "หมุน" : "ลบ"}`
        );

        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.ceil(viewport.width));
        canvas.height = Math.max(1, Math.ceil(viewport.height));
        const context = canvas.getContext("2d", { alpha: false });
        if (!context) {
          throw new Error("เบราว์เซอร์ไม่สามารถสร้างภาพตัวอย่างได้");
        }
        context.fillStyle = "#fff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: context, viewport }).promise;

        const label = document.createElement("span");
        label.className = "page-thumb-label";
        label.textContent = trDynamic(`หน้า ${pageNumber}`);

        const check = document.createElement("span");
        check.className = "page-thumb-check";
        check.setAttribute("aria-hidden", "true");
        check.textContent = "✓";

        button.append(canvas, label, check);
        button.addEventListener("click", () => {
          if (selectedPages.has(pageNumber - 1)) {
            selectedPages.delete(pageNumber - 1);
          } else {
            selectedPages.add(pageNumber - 1);
          }
          updatePageSelection();
          clearResult();
          showStatus(
            `เลือกหน้าที่ต้องการ${type === "rotate" ? "หมุน" : "ลบ"} แล้วกดปุ่ม${type === "rotate" ? "หมุนหน้า PDF" : "ลบหน้าที่เลือก"}`
          );
          if (isRotate) syncRotateDetail(pageNumber - 1);
        });

        thumbnailsEl?.append(button);
        page.cleanup?.();
        if (isRotate) applyRotationPreview();
        showStatus(`กำลังสร้างภาพตัวอย่างหน้า ${pageNumber}/${pdfDocument.numPages}…`);
      }

      if (generation === previewGeneration) {
        showStatus(
          `เลือกหน้าที่ต้องการ${type === "rotate" ? "หมุน" : "ลบ"}จากภาพตัวอย่าง (${pdfDocument.numPages} หน้า)`
        );
        selectionWrap?.removeAttribute("aria-busy");
        updatePageSelection();
        if (isRotate) applyRotationPreview();
      }
    } catch (error) {
      if (generation === previewGeneration) {
        if (selectionWrap) {
          selectionWrap.hidden = true;
          selectionWrap.removeAttribute("aria-busy");
        }
        const msg =
          error instanceof Error
            ? error.message
            : "เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ";
        showStatus(`สร้างภาพตัวอย่างไม่สำเร็จ: ${msg}`, "error");
      }
    } finally {
      if (pdfDocument) await pdfDocument.destroy();
      previewTask = null;
    }
  }

  // ---------- Crop Preview ----------
  const MM_PER_PT = 25.4 / 72;
  interface CropBox {
    x: number;
    y: number;
    w: number;
    h: number;
  }

  const cropState = {
    doc: null as PdfJsDocument | null,
    pageCount: 0,
    pageIndex: 0,
    pageWidth: 0,
    pageHeight: 0,
    box: { x: 0, y: 0, w: 0, h: 0 } as CropBox,
    ratio: 1,
    loaded: false,
  };

  const cropEls = isCrop
    ? {
        tool: byId<HTMLElement>("cropTool"),
        stage: byId<HTMLElement>("cropStage"),
        page: byId<HTMLElement>("cropPage"),
        canvas: byId<HTMLCanvasElement>("cropCanvas"),
        overlay: byId<HTMLElement>("cropOverlay"),
        box: byId<HTMLElement>("cropBox"),
        size: byId<HTMLElement>("cropSize"),
        summary: byId<HTMLElement>("cropSummary"),
        pageLabel: byId<HTMLElement>("cropPageLabel"),
        prev: byId<HTMLButtonElement>("cropPrev"),
        next: byId<HTMLButtonElement>("cropNext"),
        reset: byId<HTMLButtonElement>("cropReset"),
      }
    : null;

  function resetCropPreview(): void {
    if (!isCrop || !cropEls) return;
    cropGeneration++;
    void cropState.doc?.destroy();
    cropState.doc = null;
    cropState.pageCount = 0;
    cropState.pageIndex = 0;
    cropState.pageWidth = 0;
    cropState.pageHeight = 0;
    cropState.box = { x: 0, y: 0, w: 0, h: 0 };
    cropState.ratio = 1;
    cropState.loaded = false;
    if (cropEls.tool) cropEls.tool.hidden = true;
    if (cropEls.canvas) {
      cropEls.canvas.width = 0;
      cropEls.canvas.height = 0;
    }
    if (cropEls.overlay) cropEls.overlay.style.display = "none";
  }

  function paintCropBox(): void {
    if (!isCrop || !cropEls?.canvas?.width) return;
    const { x, y, w, h } = cropState.box;
    const r = cropState.ratio;
    if (cropEls.box) {
      cropEls.box.style.left = `${x * r}px`;
      cropEls.box.style.top = `${y * r}px`;
      cropEls.box.style.width = `${w * r}px`;
      cropEls.box.style.height = `${h * r}px`;
    }
    if (cropEls.size) {
      cropEls.size.textContent = `${(w * MM_PER_PT).toFixed(0)} × ${(h * MM_PER_PT).toFixed(0)} มม.`;
    }
    const coverFull =
      Math.abs(w - cropState.pageWidth) < 0.5 &&
      Math.abs(h - cropState.pageHeight) < 0.5;
    if (cropEls.summary) {
      cropEls.summary.textContent = coverFull
        ? "ยังไม่ได้ครอบตัด — ครอบคลุมทั้งหน้า"
        : `พื้นที่ใหม่ ${(w * MM_PER_PT).toFixed(0)} × ${(h * MM_PER_PT).toFixed(0)} มม. · ตัดออก ${(cropState.pageWidth * MM_PER_PT - w * MM_PER_PT).toFixed(0)} × ${(cropState.pageHeight * MM_PER_PT - h * MM_PER_PT).toFixed(0)} มม. · หน้า ${cropState.pageIndex + 1}`;
      cropEls.summary.classList.toggle("ok", !coverFull);
    }
  }

  function syncCropInputs(): void {
    if (!isCrop || !cropState.loaded) return;
    const { x, y, w, h } = cropState.box;
    const values: Record<string, number> = {
      cropTop: y * MM_PER_PT,
      cropRight: (cropState.pageWidth - x - w) * MM_PER_PT,
      cropBottom: (cropState.pageHeight - y - h) * MM_PER_PT,
      cropLeft: x * MM_PER_PT,
    };
    for (const [id, value] of Object.entries(values)) {
      const input = byId<HTMLInputElement>(id);
      if (input && document.activeElement !== input) {
        input.value = String(Math.max(0, Math.round(value)));
      }
    }
  }

  function setCropBox(box: CropBox): void {
    const minSize = 12 / (cropState.ratio || 1);
    const x = Math.max(0, Math.min(box.x, cropState.pageWidth - minSize));
    const y = Math.max(0, Math.min(box.y, cropState.pageHeight - minSize));
    const w = Math.max(minSize, Math.min(box.w, cropState.pageWidth - x));
    const h = Math.max(minSize, Math.min(box.h, cropState.pageHeight - y));
    cropState.box = { x, y, w, h };
    paintCropBox();
    syncCropInputs();
    clearResult();
  }

  async function showCropPage(index: number): Promise<void> {
    const doc = cropState.doc;
    if (!doc || !cropEls?.canvas || !cropEls.stage || !cropEls.overlay) return;
    const generation = cropGeneration;
    cropState.pageIndex = Math.max(0, Math.min(index, doc.numPages - 1));
    cropEls.tool?.setAttribute("aria-busy", "true");
    try {
      const page = await doc.getPage(cropState.pageIndex + 1);
      if (generation !== cropGeneration) return;
      const base = page.getViewport({ scale: 1 });
      cropState.pageWidth = base.width;
      cropState.pageHeight = base.height;

      const maxHeight = Math.min(window.innerHeight * 0.52, 560);
      const maxWidth = Math.max(
        260,
        Math.min(cropEls.stage.clientWidth - 40, 640)
      );
      const scale = Math.max(
        0.1,
        Math.min(maxWidth / base.width, maxHeight / base.height)
      );
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = page.getViewport({ scale });

      cropEls.canvas.width = Math.max(1, Math.ceil(viewport.width * dpr));
      cropEls.canvas.height = Math.max(1, Math.ceil(viewport.height * dpr));
      cropEls.canvas.style.width = `${Math.ceil(viewport.width)}px`;
      cropEls.canvas.style.height = `${Math.ceil(viewport.height)}px`;
      const context = cropEls.canvas.getContext("2d", { alpha: false });
      if (!context) throw new Error("เบราว์เซอร์ไม่สามารถสร้างภาพตัวอย่างได้");
      context.fillStyle = "#fff";
      context.fillRect(0, 0, cropEls.canvas.width, cropEls.canvas.height);
      await page.render({
        canvasContext: context,
        viewport: page.getViewport({ scale: scale * dpr }),
      }).promise;
      if (generation !== cropGeneration) return;

      cropState.ratio = viewport.width / base.width;
      if (!cropState.box.w || !cropState.box.h) {
        cropState.box = {
          x: 0,
          y: 0,
          w: cropState.pageWidth,
          h: cropState.pageHeight,
        };
      }
      cropEls.overlay.style.display = "block";
      cropEls.overlay.style.width = `${Math.ceil(viewport.width)}px`;
      cropEls.overlay.style.height = `${Math.ceil(viewport.height)}px`;
      paintCropBox();

      if (cropEls.pageLabel) {
        cropEls.pageLabel.textContent = trDynamic(
          `หน้า ${cropState.pageIndex + 1} / ${doc.numPages}`
        );
      }
      if (cropEls.prev) cropEls.prev.disabled = cropState.pageIndex === 0;
      if (cropEls.next) {
        cropEls.next.disabled = cropState.pageIndex >= doc.numPages - 1;
      }
      page.cleanup?.();
    } finally {
      cropEls.tool?.removeAttribute("aria-busy");
    }
  }

  async function loadCropPreview(selectedFile: File): Promise<void> {
    if (!cropEls) return;
    resetCropPreview();
    const generation = ++cropGeneration;
    if (cropEls.tool) {
      cropEls.tool.hidden = false;
      cropEls.tool.setAttribute("aria-busy", "true");
    }
    try {
      await loadLibraries(["PDFLib", "pdfjsLib"]);
      if (!window.PDFLib || !window.pdfjsLib || !window.PDFToolsPdf) {
        throw new Error("ไม่สามารถโหลดไลบรารี PDF ได้");
      }
      ensurePdfJsWorker();
      const sourceBytes = new Uint8Array(await selectedFile.arrayBuffer());
      let previewBytes = sourceBytes;
      let encryptedPreview = false;
      try {
        await window.PDFLib.PDFDocument.load(sourceBytes.slice());
      } catch (error) {
        const msg = error instanceof Error ? error.message : "";
        if (!/encrypted/i.test(msg)) throw error;
        const loaded = await window.PDFToolsPdf.loadEditablePdf(sourceBytes, {
          scale: 1,
          quality: 0.9,
        });
        if (!loaded.rasterized) throw error;
        previewBytes = new Uint8Array(await loaded.document.save());
        encryptedPreview = true;
      }

      const doc = await window.pdfjsLib.getDocument({
        data: previewBytes.slice(),
        disableWorker: true,
      }).promise;
      if (generation !== cropGeneration) {
        await doc.destroy();
        return;
      }
      cropState.doc = doc;
      cropState.pageCount = doc.numPages;
      cropState.loaded = true;
      cropState.box = { x: 0, y: 0, w: 0, h: 0 };
      await showCropPage(0);
      showStatus(
        encryptedPreview
          ? "พรีวิว PDF ที่มีการเข้ารหัสพร้อมแล้ว — ผลลัพธ์จะเป็นภาพและข้อความค้นหา/คัดลอกไม่ได้"
          : tr("ลากกรอบบนตัวอย่างเพื่อกำหนดพื้นที่ครอบตัดได้เลย")
      );
    } catch (error) {
      resetCropPreview();
      const msg =
        error instanceof Error ? error.message : "เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ";
      showStatus(`สร้างภาพตัวอย่างไม่สำเร็จ: ${msg}`, "error");
    } finally {
      cropEls.tool?.removeAttribute("aria-busy");
    }
  }

  function applyInputsToPreview(): void {
    if (!isCrop || !cropState.loaded) return;
    const read = (id: string) => {
      const value = Number(byId<HTMLInputElement>(id)?.value);
      return Number.isFinite(value) && value >= 0 ? value : NaN;
    };
    const [top = NaN, right = NaN, bottom = NaN, left = NaN] = [
      "cropTop",
      "cropRight",
      "cropBottom",
      "cropLeft",
    ].map(read);
    if ([top, right, bottom, left].some(Number.isNaN)) return;

    const next: CropBox = {
      x: left / MM_PER_PT,
      y: top / MM_PER_PT,
      w: cropState.pageWidth - (left + right) / MM_PER_PT,
      h: cropState.pageHeight - (top + bottom) / MM_PER_PT,
    };
    if (next.w <= 0 || next.h <= 0) return;

    const eq =
      Math.abs(next.x - cropState.box.x) < 0.5 &&
      Math.abs(next.y - cropState.box.y) < 0.5 &&
      Math.abs(next.w - cropState.box.w) < 0.5 &&
      Math.abs(next.h - cropState.box.h) < 0.5;
    if (!eq) {
      cropState.box = next;
      paintCropBox();
      clearResult();
    }
  }

  if (isCrop && cropEls) {
    cropEls.overlay?.addEventListener("pointerdown", (event) => {
      if (!cropState.loaded || !cropEls.overlay || !cropEls.box) return;
      event.preventDefault();
      const overlayRect = cropEls.overlay.getBoundingClientRect();
      const ratio = overlayRect.width / cropState.pageWidth;
      const toPoint = (clientX: number, clientY: number) => ({
        x: (clientX - overlayRect.left) / ratio,
        y: (clientY - overlayRect.top) / ratio,
      });

      const target = event.target instanceof Element ? event.target : null;
      const handle = target?.closest<HTMLElement>(".crop-handle")?.dataset.handle;
      const start = toPoint(event.clientX, event.clientY);
      const origin = { ...cropState.box };
      const mode = handle
        ? "resize"
        : target === cropEls.box
          ? "move"
          : "create";
      cropEls.box.classList.add("dragging");

      const onMove = (moveEvent: PointerEvent) => {
        const point = toPoint(moveEvent.clientX, moveEvent.clientY);
        const dx = point.x - start.x;
        const dy = point.y - start.y;

        if (mode === "move") {
          setCropBox({ ...origin, x: origin.x + dx, y: origin.y + dy });
        } else if (mode === "create") {
          const left = Math.min(start.x, point.x);
          const top = Math.min(start.y, point.y);
          setCropBox({
            x: left,
            y: top,
            w: Math.abs(point.x - start.x),
            h: Math.abs(point.y - start.y),
          });
        } else if (handle) {
          let { x, y, w, h } = origin;
          if (handle.includes("w")) {
            x = origin.x + dx;
            w = origin.w - dx;
          }
          if (handle.includes("e")) w = origin.w + dx;
          if (handle.includes("n")) {
            y = origin.y + dy;
            h = origin.h - dy;
          }
          if (handle.includes("s")) h = origin.h + dy;
          if (w < 0) {
            x += w;
            w = -w;
          }
          if (h < 0) {
            y += h;
            h = -h;
          }
          setCropBox({ x, y, w, h });
        }
      };

      const onUp = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        cropEls.box?.classList.remove("dragging");
        if (mode === "create" && cropState.box.w < 4) {
          setCropBox({
            x: 0,
            y: 0,
            w: cropState.pageWidth,
            h: cropState.pageHeight,
          });
        } else {
          showStatus("ปรับกรอบแล้ว กดปุ่มด้านล่างเพื่อครอบตัด", "");
        }
      };

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });

    cropEls.box?.addEventListener("keydown", (event) => {
      if (!cropState.loaded) return;
      const step = event.altKey ? 1 : 5;
      const { x, y, w, h } = cropState.box;
      const resize = event.shiftKey;
      let next: CropBox | null = null;
      if (event.key === "ArrowLeft") {
        next = resize ? { x, y, w: w - step, h } : { ...cropState.box, x: x - step };
      } else if (event.key === "ArrowRight") {
        next = resize ? { x, y, w: w + step, h } : { ...cropState.box, x: x + step };
      } else if (event.key === "ArrowUp") {
        next = resize ? { x, y, w, h: h - step } : { ...cropState.box, y: y - step };
      } else if (event.key === "ArrowDown") {
        next = resize ? { x, y, w, h: h + step } : { ...cropState.box, y: y + step };
      } else {
        return;
      }
      event.preventDefault();
      setCropBox(next);
    });

    cropEls.prev?.addEventListener("click", () => {
      void showCropPage(cropState.pageIndex - 1);
      clearResult();
    });
    cropEls.next?.addEventListener("click", () => {
      void showCropPage(cropState.pageIndex + 1);
      clearResult();
    });
    cropEls.reset?.addEventListener("click", () => {
      setCropBox({
        x: 0,
        y: 0,
        w: cropState.pageWidth,
        h: cropState.pageHeight,
      });
      const cropAll = byId<HTMLInputElement>("cropAllPages");
      if (cropAll) cropAll.checked = true;
      showStatus(tr("รีเซ็ตกรอบแล้ว — ครอบคลุมทั้งหน้า"));
    });

    let resizeRaf = 0;
    window.addEventListener("resize", () => {
      if (!cropState.loaded) return;
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        if (cropState.loaded) void showCropPage(cropState.pageIndex);
      });
    });
  }

  // ---------- Watermark Preview ----------
  const wmState = {
    doc: null as PdfJsDocument | null,
    pageIndex: 0,
    pageCount: 0,
    pageWidth: 0,
    pageHeight: 0,
    scale: 1,
    loaded: false,
    renderToken: 0,
    baseImage: null as ImageData | null,
  };

  const wmEls = isWatermark
    ? {
        panel: byId<HTMLElement>("wmPreview"),
        canvas: byId<HTMLCanvasElement>("wmCanvas"),
        summary: byId<HTMLElement>("wmSummary"),
        pageLabel: byId<HTMLElement>("wmPageLabel"),
        prev: byId<HTMLButtonElement>("wmPrev"),
        next: byId<HTMLButtonElement>("wmNext"),
      }
    : null;

  function resetWatermarkPreview(): void {
    if (!isWatermark || !wmEls) return;
    void wmState.doc?.destroy();
    wmState.doc = null;
    wmState.loaded = false;
    wmState.pageCount = 0;
    wmState.pageIndex = 0;
    wmState.baseImage = null;
    if (wmEls.panel) wmEls.panel.hidden = true;
    if (wmEls.canvas) {
      wmEls.canvas.width = 0;
      wmEls.canvas.height = 0;
    }
  }

  async function drawWatermarkPreview(): Promise<void> {
    if (!isWatermark || !wmState.loaded || !wmState.baseImage || !wmEls?.canvas) {
      return;
    }
    const token = ++wmState.renderToken;
    const text = byId<HTMLInputElement>("watermarkText")?.value.trim() || "";
    const logoFile = byId<HTMLInputElement>("watermarkLogo")?.files?.[0] ?? null;
    const opacity =
      (Number(byId<HTMLInputElement>("watermarkOpacity")?.value) || 25) / 100;
    const size = Number(byId<HTMLInputElement>("watermarkSize")?.value) || 36;
    const font = byId<HTMLSelectElement>("watermarkFont")?.value || "sarabun";
    const context = wmEls.canvas.getContext("2d");
    if (!context) return;

    context.putImageData(wmState.baseImage, 0, 0);
    if (!text && !logoFile) {
      if (wmEls.summary) {
        wmEls.summary.textContent = "ยังไม่มีลายน้ำ — พิมพ์ข้อความหรือเลือกโลโก้";
        wmEls.summary.classList.remove("ok");
      }
      return;
    }

    let logo: ImageBitmap | HTMLImageElement | null = null;
    if (logoFile) {
      try {
        logo = await loadImageElement(logoFile);
      } catch {
        logo = null;
      }
    }
    if (token !== wmState.renderToken) {
      closeImageResource(logo);
      return;
    }

    await document.fonts?.ready;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const canvas = createWatermarkCanvas(
      wmState.pageWidth,
      wmState.pageHeight,
      wmState.scale * dpr,
      { text, logo, opacity, size, font }
    );
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.globalAlpha = 1;
    context.drawImage(canvas, 0, 0);
    canvas.width = 0;
    canvas.height = 0;
    closeImageResource(logo);

    if (wmEls.summary) {
      const parts: string[] = [];
      if (text) parts.push(`ข้อความ “${text}”`);
      if (logoFile) parts.push(`โลโก้ ${logoFile.name}`);
      parts.push(`ความโปร่งใส ${Math.round(opacity * 100)}%`);
      parts.push(`ขนาด ${size} pt`);
      wmEls.summary.textContent = `พรีวิว: ${parts.join(" · ")} · ใช้กับทุกหน้า`;
      wmEls.summary.classList.add("ok");
    }
  }

  async function showWatermarkPage(index: number): Promise<void> {
    const doc = wmState.doc;
    if (!doc || !wmEls?.canvas || !wmEls.panel) return;
    const generation = previewGeneration;
    wmState.pageIndex = Math.max(0, Math.min(index, doc.numPages - 1));
    try {
      const page = await doc.getPage(wmState.pageIndex + 1);
      if (generation !== previewGeneration) return;
      const base = page.getViewport({ scale: 1 });
      wmState.pageWidth = base.width;
      wmState.pageHeight = base.height;
      const maxHeight = Math.min(window.innerHeight * 0.52, 560);
      const maxWidth = Math.max(
        260,
        Math.min(wmEls.panel.clientWidth - 40, 640)
      );
      const scale = Math.max(
        0.1,
        Math.min(maxWidth / base.width, maxHeight / base.height)
      );
      wmState.scale = scale;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = page.getViewport({ scale: scale * dpr });
      wmEls.canvas.width = Math.max(1, Math.ceil(viewport.width));
      wmEls.canvas.height = Math.max(1, Math.ceil(viewport.height));
      wmEls.canvas.style.width = `${Math.ceil(base.width * scale)}px`;
      wmEls.canvas.style.height = `${Math.ceil(base.height * scale)}px`;
      const context = wmEls.canvas.getContext("2d", { alpha: false });
      if (!context) throw new Error("เบราว์เซอร์ไม่สามารถสร้างภาพตัวอย่างได้");
      context.fillStyle = "#fff";
      context.fillRect(0, 0, wmEls.canvas.width, wmEls.canvas.height);
      await page.render({ canvasContext: context, viewport }).promise;
      page.cleanup?.();
      if (generation !== previewGeneration) return;

      if (wmEls.pageLabel) {
        wmEls.pageLabel.textContent = trDynamic(
          `หน้า ${wmState.pageIndex + 1} / ${doc.numPages}`
        );
      }
      if (wmEls.prev) wmEls.prev.disabled = wmState.pageIndex === 0;
      if (wmEls.next) wmEls.next.disabled = wmState.pageIndex >= doc.numPages - 1;
      wmState.baseImage = context.getImageData(
        0,
        0,
        wmEls.canvas.width,
        wmEls.canvas.height
      );
      await drawWatermarkPreview();
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : "เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ";
      showStatus(`สร้างพรีวิวไม่สำเร็จ: ${msg}`, "error");
    }
  }

  async function loadWatermarkPreview(selectedFile: File): Promise<void> {
    if (!wmEls) return;
    const generation = ++previewGeneration;
    resetWatermarkPreview();
    if (wmEls.panel) {
      wmEls.panel.hidden = false;
      wmEls.panel.setAttribute("aria-busy", "true");
    }
    try {
      await loadLibraries(["pdfjsLib"]);
      if (!window.pdfjsLib) throw new Error("pdfjsLib not loaded");
      ensurePdfJsWorker();
      const data = await selectedFile.arrayBuffer();
      let doc: PdfJsDocument;
      try {
        doc = await window.pdfjsLib.getDocument({ data: new Uint8Array(data) })
          .promise;
      } catch {
        doc = await window.pdfjsLib.getDocument({
          data: new Uint8Array(data),
          disableWorker: true,
        }).promise;
      }
      if (generation !== previewGeneration) {
        await doc.destroy();
        return;
      }
      wmState.doc = doc;
      wmState.pageCount = doc.numPages;
      wmState.loaded = true;
      await showWatermarkPage(0);
      showStatus(tr("พรีวิวพร้อมแล้ว — ปรับตัวเลือกเพื่อดูผลทันที"));
    } catch (error) {
      resetWatermarkPreview();
      const msg =
        error instanceof Error ? error.message : "เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ";
      showStatus(`สร้างพรีวิวไม่สำเร็จ: ${msg}`, "error");
    } finally {
      wmEls.panel?.removeAttribute("aria-busy");
    }
  }

  let wmRenderTimer: ReturnType<typeof setTimeout> | undefined;
  function scheduleWatermarkPreview(): void {
    if (!isWatermark) return;
    if (wmRenderTimer) clearTimeout(wmRenderTimer);
    wmRenderTimer = setTimeout(() => {
      void drawWatermarkPreview();
    }, 120);
  }

  if (isWatermark && wmEls) {
    wmEls.prev?.addEventListener(
      "click",
      () => void showWatermarkPage(wmState.pageIndex - 1)
    );
    wmEls.next?.addEventListener(
      "click",
      () => void showWatermarkPage(wmState.pageIndex + 1)
    );
    let wmResizeRaf = 0;
    window.addEventListener("resize", () => {
      if (!wmState.loaded) return;
      cancelAnimationFrame(wmResizeRaf);
      wmResizeRaf = requestAnimationFrame(
        () => void showWatermarkPage(wmState.pageIndex)
      );
    });
  }

  // ---------- Event delegation on #options (survives language switch!) ----------
  optionsEl?.addEventListener("input", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    if (target.id === "watermarkOpacity" && target instanceof HTMLInputElement) {
      const opVal = byId("opacityValue");
      if (opVal) opVal.textContent = `${target.value}%`;
    }
    if (
      isWatermark &&
      [
        "watermarkPreset",
        "watermarkFont",
        "watermarkText",
        "watermarkOpacity",
        "watermarkSize",
        "watermarkLogo",
      ].includes(target.id)
    ) {
      scheduleWatermarkPreview();
    }
    if (
      isCrop &&
      ["cropTop", "cropRight", "cropBottom", "cropLeft"].includes(target.id)
    ) {
      applyInputsToPreview();
    }
  });

  optionsEl?.addEventListener("change", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    if (target.id === "watermarkPreset" && target instanceof HTMLSelectElement) {
      const wmText = byId<HTMLInputElement>("watermarkText");
      if (target.value && wmText) {
        wmText.value = target.value;
        scheduleWatermarkPreview();
      }
    }
    if (
      isWatermark &&
      [
        "watermarkPreset",
        "watermarkFont",
        "watermarkText",
        "watermarkOpacity",
        "watermarkSize",
        "watermarkLogo",
      ].includes(target.id)
    ) {
      scheduleWatermarkPreview();
    }
    if (isRotate && target.id === "rotation") {
      clearResult();
      applyRotationPreview();
      showStatus(
        `พรีวิวการหมุน ${currentRotation()}° — หน้าที่ยังไม่เลือกจะคงเดิม`
      );
    }
  });

  if (isRotate) {
    byId("pageThumbnails")?.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const card = target?.closest<HTMLElement>(".page-thumb");
      if (card) {
        window.setTimeout(() => syncRotateDetail(Number(card.dataset.page)), 0);
      }
    });
  }

  // ---------- File Selection & Drop Zone ----------
  async function setFile(nextFile: File | undefined | null): Promise<void> {
    if (!nextFile) return;
    if (
      nextFile.type !== "application/pdf" &&
      !nextFile.name.toLowerCase().endsWith(".pdf")
    ) {
      showStatus(tr("กรุณาเลือกไฟล์ PDF เท่านั้น"), "error");
      return;
    }
    file = nextFile;
    const generation = ++fileGeneration;
    loadedPageCount = 0;
    clearResult();
    memory?.clearBanner("memGuard");

    const fileInfoEl = byId("fileInfo");
    const fileNameEl = byId("fileName");
    const fileSizeEl = byId("fileSize");
    if (fileInfoEl) fileInfoEl.hidden = false;
    if (fileNameEl) fileNameEl.textContent = file.name;
    if (fileSizeEl) fileSizeEl.textContent = formatBytes(file.size);
    if (runButton) runButton.disabled = false;
    showStatus(tr("เลือกไฟล์แล้ว พร้อมประมวลผล"));

    checkMemory();
    void readPageCount(file).then((count) => {
      if (generation !== fileGeneration || !count) return;
      loadedPageCount = count;
      checkMemory();
    });

    if (type === "delete-pages" || type === "rotate") {
      void renderPagePreviews(file);
    }
    if (isCrop) await loadCropPreview(file);
    if (isWatermark) await loadWatermarkPreview(file);
  }

  byId("pickFile")?.addEventListener("click", () => fileInput?.click());
  fileInput?.addEventListener("change", () => void setFile(fileInput.files?.[0]));

  if (type === "delete-pages" || type === "rotate") {
    byId("selectAllPages")?.addEventListener("click", () => {
      for (let page = 0; page < previewPageCount; page++) {
        selectedPages.add(page);
      }
      clearResult();
      if (isRotate) rotateDetailPage = 0;
      updatePageSelection();
      if (isRotate) applyRotationPreview();
      showStatus(
        type === "delete-pages"
          ? "เลือกทุกหน้าแล้ว แต่ต้องเหลืออย่างน้อย 1 หน้าเพื่อลบ"
          : "เลือกทุกหน้าเพื่อหมุนแล้ว"
      );
    });

    byId("clearSelectedPages")?.addEventListener("click", () => {
      selectedPages.clear();
      clearResult();
      if (isRotate) rotateDetailPage = -1;
      updatePageSelection();
      if (isRotate) applyRotationPreview();
      showStatus(tr("ล้างรายการหน้าที่เลือกแล้ว"));
    });
  }

  byId("removeFile")?.addEventListener("click", () => {
    previewGeneration++;
    void previewTask?.destroy?.();
    previewTask = null;
    file = null;
    fileGeneration++;
    loadedPageCount = 0;
    memory?.clearBanner("memGuard");
    if (fileInput) fileInput.value = "";
    const fileInfoEl = byId("fileInfo");
    if (fileInfoEl) fileInfoEl.hidden = true;
    selectedPages.clear();
    if (isCrop) resetCropPreview();
    if (isWatermark) resetWatermarkPreview();
    if (isRotate) {
      rotateDetailPage = -1;
      applyRotationPreview();
    }
    if (type === "delete-pages" || type === "rotate") {
      previewPageCount = 0;
      const sel = byId("pageSelection");
      if (sel) {
        sel.hidden = true;
        sel.removeAttribute("aria-busy");
      }
      byId("pageThumbnails")?.replaceChildren();
      updatePageSelection();
    }
    if (runButton) runButton.disabled = true;
    clearResult();
    showStatus(tr("เลือกไฟล์ PDF เพื่อเริ่มต้น"));
  });

  for (const eventName of ["dragenter", "dragover"] as const) {
    dropZone?.addEventListener(eventName, (event) => {
      event.preventDefault();
      dropZone.classList.add("over");
    });
  }
  for (const eventName of ["dragleave", "drop"] as const) {
    dropZone?.addEventListener(eventName, (event) => {
      event.preventDefault();
      dropZone.classList.remove("over");
    });
  }
  dropZone?.addEventListener("drop", (event) => {
    void setFile(event.dataTransfer?.files?.[0]);
  });

  if (i18n?.onChange) {
    i18n.onChange(() => {
      rerenderOptions();
      memory?.refreshBanners();
      const status = byId("status");
      if (status && status.textContent?.trim()) {
        showStatus(tr(status.dataset.th || status.textContent));
      }
      const count = selectedPages.size;
      const selection = byId("selectionCount");
      if (selection && count) {
        const deletingAllPages =
          type === "delete-pages" &&
          previewPageCount > 0 &&
          count === previewPageCount;
        selection.textContent = deletingAllPages
          ? trDynamic(`เลือกแล้ว ${count} หน้า — ต้องเหลืออย่างน้อย 1 หน้า`)
          : trDynamic(`เลือกแล้ว ${count} หน้า`);
      }
      document.querySelectorAll(".page-thumb-label").forEach((label) => {
        const n = label.textContent?.match(/\d+/);
        if (n) label.textContent = trDynamic(`หน้า ${n[0]}`);
      });
    });
  }

  if (runButton && type !== "qrcode") {
    runButton.addEventListener("click", async () => {
      if (!file) {
        showStatus(tr("กรุณาเลือกไฟล์ PDF เท่านั้น"), "error");
        return;
      }
      runButton.disabled = true;
      const dl = byId("downloadLink");
      if (dl) dl.hidden = true;
      showStatus(tr("กำลังประมวลผลไฟล์ในเบราว์เซอร์…"));
      try {
        await processPdfTask({
          type,
          file,
          selectedPages,
          cropState,
          showStatus,
          saveOutput,
        });
      } catch (error) {
        console.error(error);
        const friendly = memory?.friendlyError(error);
        const message =
          error instanceof Error ? error.message : "เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ";
        showStatus(
          friendly
            ? `ทำรายการไม่สำเร็จ: ${friendly}`
            : `ทำรายการไม่สำเร็จ: ${message}`,
          "error"
        );
      } finally {
        runButton.disabled = !file;
      }
    });
  }

  window.addEventListener("beforeunload", clearResult);
})();
