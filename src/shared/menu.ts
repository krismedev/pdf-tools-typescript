interface ToolMenuItem {
  readonly file: string;
  readonly icon: string;
  readonly title: string;
  readonly thai: string;
}

const TOOLS: readonly ToolMenuItem[] = [
  { file: "merge.html", icon: "📎", title: "Merge PDF", thai: "รวมไฟล์ PDF" },
  { file: "split.html", icon: "✂️", title: "Split PDF", thai: "แยกไฟล์ PDF" },
  { file: "compress.html", icon: "🗜️", title: "Compress PDF", thai: "บีบอัด PDF" },
  { file: "convert-pictopdf.html", icon: "🖼️", title: "Image to PDF", thai: "แปลงรูปภาพเป็น PDF" },
  { file: "convert-pictopdf-2.html", icon: "✂️", title: "Crop, Scan & Sign PDF", thai: "ครอบ/สแกนรูป → PDF / เซ็น" },
  { file: "unlock.html", icon: "🔓", title: "Unlock PDF", thai: "ปลดล็อก PDF" },
  { file: "organize.html", icon: "🗂️", title: "Organize PDF", thai: "จัดเรียง PDF" },
  { file: "compare.html", icon: "🔍", title: "Compare PDF", thai: "เปรียบเทียบ PDF" },
  { file: "edit.html", icon: "✏️", title: "Edit PDF", thai: "แก้ไข PDF" },
  { file: "ocr.html", icon: "🔤", title: "OCR PDF", thai: "อ่านข้อความจาก PDF" },
  { file: "redact.html", icon: "⬛", title: "Redact PDF", thai: "ปิดข้อมูลใน PDF" },
  { file: "sign.html", icon: "✍️", title: "Sign PDF", thai: "เซ็น PDF" },
  { file: "pdf-to-image.html", icon: "🖼️", title: "PDF to Images", thai: "แปลง PDF เป็น JPG/PNG" },
  { file: "protect.html", icon: "🔐", title: "Protect PDF", thai: "ตั้งรหัสผ่าน PDF" },
  { file: "watermark.html", icon: "💧", title: "Watermark PDF", thai: "ใส่ลายน้ำ PDF" },
  { file: "page-numbers.html", icon: "🔢", title: "Page Numbers", thai: "ใส่เลขหน้า PDF" },
  { file: "qrcode.html", icon: "▣", title: "QR Code Generator", thai: "สร้าง QR Code" },
  { file: "password-generator.html", icon: "🔑", title: "Password Generator", thai: "สร้างรหัสผ่าน" },
  { file: "diff-text.html", icon: "📝", title: "DiffText", thai: "เปรียบเทียบข้อความ" },
  { file: "Image-Color-Extractor.html", icon: "🎨", title: "Color Extractor", thai: "ดึงชุดสีจากรูปภาพ" },
  { file: "pdf-to-office.html", icon: "📄", title: "PDF to Word/Excel", thai: "แปลง PDF เป็น Word/Excel" },
  { file: "crop.html", icon: "✂️", title: "Crop PDF", thai: "ครอบตัด PDF" },
  { file: "rotate.html", icon: "🔄", title: "Rotate PDF", thai: "หมุนหน้า PDF" },
  { file: "delete-pages.html", icon: "🗑️", title: "Delete PDF Pages", thai: "ลบหน้า PDF" },
  { file: "repair.html", icon: "🛠️", title: "Repair PDF", thai: "ซ่อมไฟล์ PDF" },
  { file: "pdf-to-powerpoint.html", icon: "📊", title: "PDF to PowerPoint", thai: "แปลง PDF เป็น PowerPoint" },
  { file: "auto-rename-pdf.html", icon: "🏷️", title: "Auto Rename PDF", thai: "ตั้งชื่อ PDF จากข้อความ" },
  { file: "scan.html", icon: "📷", title: "Scan to PDF", thai: "สแกนเอกสารเป็น PDF" },
];

(() => {
  const isIndex =
    /(^|\/)index\.html$/.test(location.pathname) || /\/$/.test(location.pathname);
  const i18n = window.PDFi18n;
  const isEn = i18n?.lang === "en";
  const langSuffix = isEn ? "?lang=en" : "";
  const linkFor = (file: string): string => (isIndex ? `./${file}` : file) + langSuffix;
  const current = location.pathname.split("/").pop() ?? "";
  const top = document.querySelector<HTMLElement>(".top");
  if (!top) return;

  ["https://fonts.googleapis.com", "https://fonts.gstatic.com"].forEach((href, index) => {
    if (document.querySelector(`link[rel="preconnect"][href="${href}"]`)) return;
    const connection = document.createElement("link");
    connection.rel = "preconnect";
    connection.href = href;
    if (index === 1) connection.crossOrigin = "anonymous";
    document.head.appendChild(connection);
  });

  const googleFont = document.createElement("link");
  googleFont.rel = "stylesheet";
  googleFont.href =
    "https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;600;700&display=swap";
  document.head.appendChild(googleFont);

  const currentScriptSrc =
    document.currentScript instanceof HTMLScriptElement
      ? document.currentScript.src
      : "";

  if (!document.querySelector('link[rel="stylesheet"][href*="ui.css"]')) {
    const sharedStyles = document.createElement("link");
    sharedStyles.rel = "stylesheet";
    sharedStyles.href = currentScriptSrc
      ? new URL("ui.css", currentScriptSrc).href
      : "/choose/ui.css";
    document.head.appendChild(sharedStyles);
  }

  const back = document.createElement("a");
  back.className = "backhome";
  back.href = "../index.html" + langSuffix;
  back.setAttribute("aria-label", i18n ? i18n.t("nav.back") : "กลับไปหน้าเลือกเครื่องมือ");
  back.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 19l-7-7 7-7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const logo = document.createElement("a");
  logo.className = "logo";
  logo.href = "../index.html" + langSuffix;
  logo.textContent = "PDF Tools";

  const button = document.createElement("button");
  button.className = "menubtn";
  button.type = "button";
  button.setAttribute("aria-label", i18n ? i18n.t("nav.openmenu") : "เปิดเมนูเครื่องมือ");
  button.innerHTML =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="6" cy="6" r="1.8"/><circle cx="12" cy="6" r="1.8"/><circle cx="18" cy="6" r="1.8"/><circle cx="6" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="18" cy="12" r="1.8"/><circle cx="6" cy="18" r="1.8"/><circle cx="12" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></svg>';

  const existingSwitch = top.querySelector(".lang-switch");
  top.replaceChildren(back, logo, ...(existingSwitch ? [existingSwitch] : []), button);

  const menu = document.createElement("nav");
  menu.className = "tool-menu";
  menu.setAttribute("aria-label", i18n ? i18n.t("nav.tools") : "เครื่องมือ PDF");
  menu.innerHTML =
    TOOLS.map(
      ({ file, icon, title, thai }) => `
    <a href="${linkFor(file)}" class="${current === file ? "current" : ""}">
      <span class="tool-menu-icon">${icon}</span><span><b>${title}</b>${isEn ? "" : `<small>${thai}</small>`}</span>
    </a>`
    ).join("") +
    `
    <div class="tool-menu-foot">
      <a href="${linkFor("terms.html")}">🛡️ ${i18n ? i18n.t("nav.terms") : "ข้อกำหนดการใช้งาน & ความเป็นส่วนตัว"}</a>
      <div class="tool-menu-sublinks">
        <a href="${linkFor("../about.html")}">${i18n ? i18n.t("footer.about") : "เกี่ยวกับเรา"}</a>
        <a href="${linkFor("../privacy.html")}">${i18n ? i18n.t("footer.privacy_policy") : "นโยบายความเป็นส่วนตัว"}</a>
        <a href="${linkFor("../contact.html")}">${i18n ? i18n.t("footer.contact") : "ติดต่อเรา"}</a>
      </div>
    </div>`;



  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-haspopup", "true");
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    const open = menu.classList.toggle("open");
    button.setAttribute("aria-expanded", String(open));
  });
  top.appendChild(menu);

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (target instanceof Node && !menu.contains(target) && target !== button) {
      menu.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      menu.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
      button.focus();
    }
  });

  const downloadToast = document.createElement("div");
  downloadToast.className = "download-toast";
  downloadToast.setAttribute("role", "status");
  downloadToast.setAttribute("aria-live", "polite");
  downloadToast.setAttribute("aria-atomic", "true");
  document.body.appendChild(downloadToast);
  let downloadToastTimer: ReturnType<typeof setTimeout> | undefined;

  document.addEventListener(
    "click",
    (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>("a[download]");
      if (!link || !link.href) return;

      const filename =
        link.download ||
        decodeURIComponent(new URL(link.href).pathname.split("/").pop() || "");
      if (!filename) return;

      const isEnglish = window.PDFi18n?.lang === "en";
      downloadToast.textContent = isEnglish
        ? `Download started: ${filename}. Check your browser's Downloads.`
        : `เริ่มดาวน์โหลด ${filename} แล้ว ตรวจสอบไฟล์ได้ที่รายการดาวน์โหลดของเบราว์เซอร์`;
      downloadToast.classList.add("is-visible");
      if (downloadToastTimer) clearTimeout(downloadToastTimer);
      downloadToastTimer = setTimeout(
        () => downloadToast.classList.remove("is-visible"),
        5200
      );
    },
    true
  );

  if (currentScriptSrc) {
    if (!window.__pdfAdsInitialized) {
      const adsCfgScript = document.createElement("script");
      adsCfgScript.src = new URL("../ads-config.js", currentScriptSrc).href;
      adsCfgScript.onload = () => {
        const adsScript = document.createElement("script");
        adsScript.src = new URL("../ads.js", currentScriptSrc).href;
        document.head.appendChild(adsScript);
      };
      document.head.appendChild(adsCfgScript);
    }
    if (!window.__pdfCookieConsentInit) {
      const consentScript = document.createElement("script");
      consentScript.src = new URL("../cookie-consent.js", currentScriptSrc).href;
      document.head.appendChild(consentScript);
    }
  }
})();
