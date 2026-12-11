import type {
  LoadEditablePdfOptions,
  LoadEditablePdfResult,
  PDFToolsPdfApi,
} from "../types/globals";

export async function loadEditablePdf(
  input: Uint8Array | ArrayBuffer,
  options: LoadEditablePdfOptions = {}
): Promise<LoadEditablePdfResult> {
  const pdfLib = window.PDFLib;
  if (!pdfLib) throw new Error("PDFLib is not loaded");

  const bytes = input instanceof Uint8Array ? input.slice() : new Uint8Array(input);
  try {
    return {
      document: await pdfLib.PDFDocument.load(bytes.slice()),
      rasterized: false,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error ?? "");
    if (!/encrypted/i.test(message)) throw error;

    const pdfjs = window.pdfjsLib;
    if (!pdfjs) throw new Error("pdfjsLib is not loaded for encrypted PDF fallback");
    if (!pdfjs.GlobalWorkerOptions.workerSrc) {
      pdfjs.GlobalWorkerOptions.workerSrc = "/vendor/pdf.worker.min.js";
    }

    const source = await pdfjs.getDocument({
      data: bytes.slice(),
      password: options.password,
      disableWorker: options.disableWorker ?? true,
    }).promise;

    try {
      const output = await pdfLib.PDFDocument.create();
      const scale = options.scale ?? 2;
      const quality = options.quality ?? 0.94;
      const memory = window.PDFToolsMemory;
      const batchSize = memory
        ? Math.max(
            2,
            memory.estimate(bytes.length, {
              tool: document.body?.dataset.tool,
              pagesAtOnce: 4,
            }).batchPages
          )
        : 1;
      const onPage = typeof options.onPage === "function" ? options.onPage : null;
      const signal = options.signal ?? { cancelled: false };

      for (let pageNumber = 1; pageNumber <= source.numPages; pageNumber++) {
        if (signal.cancelled) throw new Error("cancelled");
        const page = await source.getPage(pageNumber);
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.ceil(viewport.width));
        canvas.height = Math.max(1, Math.ceil(viewport.height));

        try {
          const context = canvas.getContext("2d");
          if (!context) throw new Error("Could not create a PDF rendering canvas");
          context.fillStyle = "#fff";
          context.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvasContext: context, viewport }).promise;

          const imageBlob = await new Promise<Blob | null>((resolve) =>
            canvas.toBlob(resolve, "image/jpeg", quality)
          );
          if (!imageBlob) throw new Error(`Could not render PDF page ${pageNumber}`);

          const image = await output.embedJpg(await imageBlob.arrayBuffer());
          const pageSize = page.getViewport({ scale: 1 });
          output.addPage([pageSize.width, pageSize.height]).drawImage(image, {
            x: 0,
            y: 0,
            width: pageSize.width,
            height: pageSize.height,
          });
        } finally {
          canvas.width = 0;
          canvas.height = 0;
          page.cleanup?.();
        }

        onPage?.(pageNumber, source.numPages);
        if (pageNumber % batchSize === 0) {
          if (memory) await memory.yieldToBrowser();
          else await new Promise((resolve) => setTimeout(resolve, 0));
        }
      }

      return { document: output, rasterized: true };
    } finally {
      await source.destroy();
    }
  }
}

const api: PDFToolsPdfApi = Object.freeze({ loadEditablePdf });

if (typeof window !== "undefined") {
  window.PDFToolsPdf = api;
}
