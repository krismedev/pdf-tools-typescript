/*
   PDF Tools — bilingual UI / ระบบสองภาษา (ไทย / English)

   - Add <script src="i18n.js"></script> to a page (index.html).
     Tool pages use <script src="../i18n.js"></script> plus tool-i18n.js.
   - Mark text to translate with a key, Thai as the default content:
       <span data-i18n="nav.popular">ยอดนิยม</span>
     Choosing English replaces it automatically.
   - The choice is stored in localStorage and in the URL (?lang=en) so every
     page (index and tools) shows the same language.
*/
(() => {
  "use strict";

  const STORAGE_KEY = "pdftools-lang";
  const LEGACY_STORAGE_KEY = "pdftools_lang";
  const HTML_LANG = { th: "th", en: "en" };

  const MATERIAL_ICONS = new Map(
    Object.entries({
      "↔": "compare_arrows",
      "⏭️": "skip_next",
      "♥": "favorite",
      "♾️": "all_inclusive",
      "⚖️": "balance",
      "⚠️": "warning",
      "✂️": "content_cut",
      "✉️": "mail",
      "✋": "pan_tool",
      "✍️": "draw",
      "✏️": "edit",
      "⬆": "north",
      "⬛": "square",
      "⭐": "star",
      "🌄": "landscape",
      "🌐": "public",
      "🍡": "volunteer_activism",
      "🎉": "celebration",
      "🏷️": "sell",
      "👁": "visibility",
      "💧": "water_drop",
      "💻": "computer",
      "📄": "description",
      "📊": "bar_chart",
      "📎": "attach_file",
      "📐": "straighten",
      "📑": "library_books",
      "📝": "edit_note",
      "📷": "photo_camera",
      "🔄": "autorenew",
      "🔍": "search",
      "🔎": "search",
      "🔐": "lock",
      "🔒": "lock",
      "🔓": "lock_open",
      "🔢": "pin",
      "🔤": "text_fields",
      "🔥": "local_fire_department",
      "🖼️": "image",
      "🗂️": "folder_copy",
      "🗑️": "delete",
      "🗜️": "compress",
      "🙈": "visibility_off",
      "🛠️": "build",
      "🛡️": "shield",
      "ℹ️": "info",
    }).map(([emoji, icon]) => [emoji.replace(/\uFE0F/g, ""), icon]),
  );

  function installMaterialIcons() {
    if (!document.querySelector('link[data-material-icons]')) {
      const font = document.createElement("link");
      font.rel = "stylesheet";
      font.href = "https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,400,0,0&display=block";
      font.dataset.materialIcons = "";
      document.head.appendChild(font);
    }

    if (!document.querySelector("style[data-material-icons]")) {
      const style = document.createElement("style");
      style.dataset.materialIcons = "";
      style.textContent = `.material-symbols-rounded{font-family:"Material Symbols Rounded";font-weight:normal;font-style:normal;font-size:1.2em;line-height:1;letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;direction:ltr;font-feature-settings:"liga";-webkit-font-feature-settings:"liga";-webkit-font-smoothing:antialiased;vertical-align:-.18em}`;
      document.head.appendChild(style);
    }

    const emojiPattern = new RegExp(
      `${[...MATERIAL_ICONS.keys()].sort((a, b) => b.length - a.length).map((emoji) => emoji.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")}(?:\\uFE0F)?`,
      "gu",
    );
    const skipTags = new Set(["SCRIPT", "STYLE", "SVG", "NOSCRIPT", "TEXTAREA"]);

    function replaceEmoji(textNode) {
      const originalText = textNode.nodeValue;
      const text = originalText.replace(/\uFE0F/g, "");
      if (!text) {
        textNode.remove();
        return;
      }
      if (!emojiPattern.test(text)) {
        emojiPattern.lastIndex = 0;
        if (text !== originalText) textNode.nodeValue = text;
        return;
      }
      emojiPattern.lastIndex = 0;

      const fragment = document.createDocumentFragment();
      let offset = 0;
      for (const match of text.matchAll(emojiPattern)) {
        const emoji = match[0];
        const iconName = MATERIAL_ICONS.get(emoji.replace(/\uFE0F/g, ""));
        if (!iconName) continue;
        fragment.append(text.slice(offset, match.index));
        const icon = document.createElement("span");
        icon.className = "material-symbols-rounded";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = iconName;
        fragment.append(icon);
        offset = match.index + emoji.length;
      }
      fragment.append(text.slice(offset));

      const parent = textNode.parentElement;
      if (parent?.tagName === "BUTTON" && !parent.hasAttribute("aria-label") && !parent.hasAttribute("title") && !text.replace(emojiPattern, "").trim()) {
        const iconName = [...text.matchAll(emojiPattern)]
          .map((match) => MATERIAL_ICONS.get(match[0].replace(/\uFE0F/g, "")))
          .find(Boolean);
        if (iconName) {
          const label = iconName === "visibility"
            ? lang === "th" ? "แสดงหรือซ่อนรหัสผ่าน" : "Show or hide password"
            : iconName.replace(/_/g, " ");
          parent.setAttribute("aria-label", label);
        }
      }
      textNode.replaceWith(fragment);
    }

    function convert(root) {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const textNodes = [];
      let textNode;
      while ((textNode = walker.nextNode())) textNodes.push(textNode);
      for (const textNode of textNodes) {
        if (textNode.parentElement?.closest([...skipTags].map((tag) => tag.toLowerCase()).join(","))) continue;
        if (textNode.parentElement?.classList.contains("material-symbols-rounded")) continue;
        replaceEmoji(textNode);
      }
    }

    convert(document.body);
    new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === "characterData") convert(record.target.parentElement);
        record.addedNodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE) replaceEmoji(node);
          else if (node.nodeType === Node.ELEMENT_NODE && !skipTags.has(node.tagName)) convert(node);
        });
      }
    }).observe(document.body, { childList: true, characterData: true, subtree: true });
  }


  /* ---------- 1) พจนานุกรมข้อความ (key → {th, en}) ---------- */
  const DICT = {
    /* ===== index.html ===== */
    skip: { th: "ข้ามไปยังเครื่องมือ", en: "Skip to tools" },
    "lang.group": { th: "เลือกภาษา", en: "Choose language" },
    "brand.home": { th: "PDF Tools หน้าแรก", en: "PDF Tools home" },
    "brand.sub": {
      th: "เครื่องมือ PDF ออนไลน์ ฟรี",
      en: "Free online PDF tools",
    },
    "support.btn": { th: "สนับสนุน", en: "Support" },
    "hero.badge": {
      th: "ประมวลผลในเครื่อง 100% · ปลอดภัย ไม่ส่งไฟล์ขึ้นเซิร์ฟเวอร์",
      en: "100% on-device · Private, files never leave your browser",
    },
    "hero.title.a": { th: "เครื่องมือ PDF ฟรี", en: "Free PDF tools" },
    "hero.title.b": {
      th: "ใช้ง่าย รวดเร็ว ปลอดภัย",
      en: "easy, fast, and secure",
    },
    "hero.lead": {
      th: "รวม แยก บีบอัด แปลงไฟล์ เซ็นเอกสาร และแก้ไข PDF ได้ทันทีบนเว็บเบราว์เซอร์ของคุณ",
      en: "Merge, split, compress, convert, sign, and edit PDF files right in your browser.",
    },
    "search.label": { th: "ค้นหาเครื่องมือ", en: "Search tools" },
    "search.placeholder": {
      th: "ค้นหาเครื่องมือ เช่น รวมไฟล์, บีบอัด, เซ็น, Word",
      en: "Search tools, e.g. merge, compress, sign, Word",
    },
    "search.clear": { th: "ล้างการค้นหา", en: "Clear search" },
    "search.kbd": { th: "กดปุ่ม / เพื่อเริ่มค้นหา", en: "Press / to search" },

    "nav.label": { th: "หมวดหมู่เครื่องมือ PDF", en: "PDF tool categories" },
    "nav.popular": { th: "ยอดนิยม", en: "Popular" },
    "nav.organize": { th: "จัดการหน้า", en: "Page tools" },
    "nav.convert": { th: "แปลงไฟล์ & OCR", en: "Convert & OCR" },
    "nav.edit": { th: "แก้ไข & ปรับแต่ง", en: "Edit & optimize" },
    "nav.security": { th: "ความปลอดภัย", en: "Security" },
    "nav.extra": { th: "เครื่องมือเสริม & QR", en: "Extra & QR" },
    "count.tools": { th: "26 เครื่องมือ", en: "26 tools" },

    "empty.title": {
      th: "ไม่พบเครื่องมือที่ตรงกับคำค้นหา",
      en: "No tools match your search",
    },
    "empty.desc": {
      th: 'ลองค้นหาด้วยคำอื่น เช่น "รวม", "แยก", "บีบอัด", "รูปภาพ", หรือ "เซ็น"',
      en: 'Try another keyword, e.g. "merge", "split", "compress", "image", or "sign".',
    },
    "empty.reset": { th: "ดูเครื่องมือทั้งหมด", en: "Show all tools" },

    "cat.popular.title": { th: "ยอดนิยม", en: "Quick tools" },
    "cat.popular.desc": {
      th: "เข้าถึงเครื่องมือหลักที่ใช้บ่อยได้ทันทีในคลิกเดียว",
      en: "Jump straight into the tools people use most.",
    },
    "cat.organize.title": { th: "จัดการหน้าเอกสาร", en: "Page management" },
    "cat.organize.desc": {
      th: "รวม แยก จัดเรียง หมุน ลบ และปรับขอบหน้ากระดาษได้อย่างอิสระ",
      en: "Merge, split, reorder, rotate, delete, and crop pages freely.",
    },
    "cat.convert.title": { th: "แปลงไฟล์ & OCR", en: "Convert & OCR" },
    "cat.convert.desc": {
      th: "แปลงไฟล์รูปภาพหรือเอกสาร Office และดึงข้อความจากภาพสแกนด้วย OCR",
      en: "Convert images or Office documents, and extract text from scans with OCR.",
    },
    "cat.edit.title": { th: "แก้ไข & ปรับแต่ง", en: "Edit & optimize" },
    "cat.edit.desc": {
      th: "บีบอัดขนาดไฟล์ เซ็นเอกสาร เพิ่มข้อความ ลายน้ำ เลขหน้า และซ่อมไฟล์เสีย",
      en: "Compress, sign, add text, watermarks, page numbers, and repair broken files.",
    },
    "cat.security.title": {
      th: "ความปลอดภัย & ความเป็นส่วนตัว",
      en: "Security & privacy",
    },
    "cat.security.desc": {
      th: "ปลดล็อกรหัสผ่าน เข้ารหัสป้องกันไฟล์ และถมดำเซนเซอร์ข้อมูลสำคัญ",
      en: "Remove passwords, encrypt files, and permanently redact sensitive data.",
    },
    "cat.extra.title": { th: "เครื่องมือเสริม & QR", en: "Extra & QR tools" },
    "cat.extra.desc": {
      th: "เครื่องมือเสริมที่นอกเหนือจาก PDF เช่น การสร้าง QR Code",
      en: "Handy extras beyond PDF, such as QR code generation.",
    },
    "badge.tools.unit": { th: "เครื่องมือ", en: "tools" },
    "badge.tools.prefix": { th: "", en: "Page " },
    "badge.quick.prefix": { th: "", en: "All " },
    "badge.quick.unit": { th: "เครื่องมือหลัก", en: "essential tools" },

    "badge.new": { th: "ใหม่", en: "New" },
    "badge.popular": { th: "ยอดนิยม", en: "Popular" },
    "badge.smart": { th: "แม่นยำ", en: "Accurate" },

    /* ===== ชื่อเครื่องมือ (menu + การ์ด) ===== */
    "tool.merge.name": { th: "รวมไฟล์ PDF", en: "Merge PDF" },
    "tool.merge.desc": {
      th: "รวมหลายไฟล์ให้เป็น PDF เดียวตามลำดับที่ต้องการ",
      en: "Combine several files into one PDF in the order you choose.",
    },
    "tool.merge.desc2": {
      th: "เลือกหน้าที่ต้องการหรือแบ่งเอกสารเป็นหลายไฟล์",
      en: "Combine files into a single PDF, in any order.",
    },
    "tool.split.name": { th: "แยกไฟล์ PDF", en: "Split PDF" },
    "tool.split.desc": {
      th: "ดึงเฉพาะหน้าที่ต้องการหรือแบ่งออกเป็นหลายไฟล์",
      en: "Extract the pages you need or split into several files.",
    },
    "tool.compress.name": { th: "บีบอัด PDF", en: "Compress PDF" },
    "tool.compress.desc": {
      th: "ลดขนาดไฟล์ให้เล็กลงโดยคงความคมชัดของเอกสาร",
      en: "Shrink file size while keeping documents sharp.",
    },
    "tool.compress.desc2": {
      th: "ลดขนาดไฟล์ PDF และรูปภาพ โดยคงคุณภาพตามต้องการ",
      en: "Reduce the size of PDFs and images while keeping quality.",
    },
    "tool.imagetopdf.name": { th: "รูปภาพเป็น PDF", en: "Image to PDF" },
    "tool.imagetopdf.desc": {
      th: "รวมและแปลงภาพ JPG, PNG, WebP เป็นไฟล์ PDF",
      en: "Combine JPG, PNG, and WebP images into a PDF.",
    },
    "tool.imagetopdf.desc2": {
      th: "แปลง JPG, PNG หรือ WebP เป็น PDF",
      en: "Convert JPG, PNG, or WebP images to PDF.",
    },
    "tool.sign.name": { th: "เซ็น PDF ออนไลน์", en: "Sign PDF" },
    "tool.sign.desc": {
      th: "วาดลายเซ็นหรือวางรูปลายมือชื่อลงบนเอกสารทันที",
      en: "Draw a signature or place your signature image on the document.",
    },
    "tool.sign.desc2": {
      th: "วาดลายเซ็น อัปโหลดรูปลายมือ หรือประทับตราบนเอกสาร",
      en: "Draw, upload, or stamp a signature on your document.",
    },
    "tool.unlock.name": { th: "ปลดล็อก PDF", en: "Unlock PDF" },
    "tool.unlock.desc": {
      th: "ลบรหัสผ่านออกจากไฟล์เพื่อเปิดใช้งานได้ทันที",
      en: "Remove the password so the file opens without one.",
    },
    "tool.unlock.desc2": {
      th: "ลบรหัสผ่านออกจากไฟล์ เพื่อเปิดและพิมพ์ได้สะดวก",
      en: "Remove the password so you can open and print freely.",
    },
    "tool.organize.name": { th: "จัดเรียงหน้า PDF", en: "Organize PDF" },
    "tool.organize.desc": {
      th: "ลากสลับลำดับหน้า หมุน หรือลบหน้าในที่เดียว",
      en: "Drag to reorder, rotate, or delete pages in one place.",
    },
    "tool.rotate.name": { th: "หมุนหน้า PDF", en: "Rotate PDF" },
    "tool.rotate.desc": {
      th: "หมุนหน้าเอกสาร 90° หรือ 180° ทุกหน้าหรือทีละหน้า",
      en: "Rotate pages 90° or 180°, all at once or one by one.",
    },
    "tool.deletepages.name": { th: "ลบหน้า PDF", en: "Delete pages" },
    "tool.deletepages.desc": {
      th: "เลือกตัดหน้าที่ไม่ต้องการออก แล้วดาวน์โหลดทันที",
      en: "Remove the pages you do not need and download right away.",
    },
    "tool.crop.name": { th: "ครอบตัด PDF", en: "Crop PDF" },
    "tool.crop.desc": {
      th: "ตัดขอบขาวหรือปรับขนาดหน้ากระดาษให้พอดี",
      en: "Trim white margins or resize the page area.",
    },
    "tool.scan.name": { th: "สแกนเอกสารเป็น PDF", en: "Scan to PDF" },
    "tool.scan.desc": {
      th: "ใช้กล้องถ่ายเอกสาร ตรวจจับขอบอัตโนมัติ รวมหลายหน้าเป็น PDF",
      en: "Scan with your camera, auto-detect edges, and combine pages into a PDF.",
    },
    "tool.pdftoimage.name": { th: "PDF เป็นรูปภาพ", en: "PDF to images" },
    "tool.pdftoimage.desc": {
      th: "แปลงหน้า PDF เป็นภาพ JPG หรือ PNG ความละเอียดสูง",
      en: "Convert PDF pages to high-resolution JPG or PNG images.",
    },
    "tool.pdftooffice.name": {
      th: "PDF เป็น Word / Excel",
      en: "PDF to Word / Excel",
    },
    "tool.pdftooffice.desc": {
      th: "ส่งออกข้อความจาก PDF เป็นเอกสาร DOCX หรือ XLSX",
      en: "Export PDF text as DOCX or XLSX documents.",
    },
    "tool.pdftoppt.name": {
      th: "PDF เป็น PowerPoint",
      en: "PDF to PowerPoint",
    },
    "tool.pdftoppt.desc": {
      th: "แปลงแต่ละหน้าเป็นสไลด์ PPTX คงรูปแบบหน้าเดิม",
      en: "Turn each page into a PPTX slide that keeps its original layout.",
    },
    "tool.ocr.name": { th: "OCR สแกนข้อความ", en: "OCR text extraction" },
    "tool.ocr.desc": {
      th: "อ่านและดึงข้อความภาษาไทย/อังกฤษจากเอกสารภาพสแกน",
      en: "Read Thai/English text from scanned image documents.",
    },
    "tool.edit.name": { th: "แก้ไข PDF", en: "Edit PDF" },
    "tool.edit.desc": {
      th: "พิมพ์ข้อความเพิ่ม ไฮไลต์ประเด็นสำคัญ และวาดเส้น",
      en: "Add text, highlight key points, and draw lines.",
    },
    "tool.watermark.name": { th: "ใส่ลายน้ำ PDF", en: "Watermark PDF" },
    "tool.watermark.desc": {
      th: 'ประทับข้อความ "สำเนาถูกต้อง" หรือลายน้ำบนทุกหน้า',
      en: "Stamp text or a watermark on every page.",
    },
    "tool.pagenumbers.name": { th: "ใส่เลขหน้า", en: "Page numbers" },
    "tool.pagenumbers.desc": {
      th: "รันหมายเลขหน้า เลือกตำแหน่ง มุม และรูปแบบได้อิสระ",
      en: "Add page numbers with your choice of position and format.",
    },
    "tool.compare.name": { th: "เปรียบเทียบ PDF", en: "Compare PDF" },
    "tool.compare.desc": {
      th: "ตรวจสอบหาจุดที่แตกต่างระหว่างเอกสาร 2 ไฟล์",
      en: "Spot the differences between two documents.",
    },
    "tool.rename.name": { th: "ตั้งชื่อ PDF อัตโนมัติ", en: "Auto rename PDF" },
    "tool.rename.desc": {
      th: "ตั้งชื่อ PDF หลายไฟล์จากข้อความในเอกสาร แล้วดาวน์โหลดเป็น ZIP",
      en: "Rename many PDFs from their content, then download as a ZIP.",
    },
    "tool.repair.name": { th: "ซ่อมไฟล์ PDF", en: "Repair PDF" },
    "tool.repair.desc": {
      th: "กู้คืนและสร้างไฟล์ใหม่จาก PDF ที่ชำรุดเสียหาย",
      en: "Recover and rebuild damaged PDF files.",
    },
    "tool.protect.name": { th: "ตั้งรหัสผ่าน PDF", en: "Protect PDF" },
    "tool.protect.desc": {
      th: "เข้ารหัสเอกสารด้วยมาตรฐานความปลอดภัยสูง",
      en: "Encrypt your document with strong security.",
    },
    "tool.redact.name": { th: "ปิดข้อมูลลับ (Redact)", en: "Redact PDF" },
    "tool.redact.desc": {
      th: "ถมดำเซนเซอร์ข้อความลับหรือข้อมูลส่วนตัวอย่างถาวร",
      en: "Permanently black out confidential or personal information.",
    },
    "tool.qrcode.name": { th: "สร้าง QR Code", en: "QR Code Generator" },
    "tool.qrcode.desc": {
      th: "สร้าง QR Code จากข้อความหรือลิงก์ ดาวน์โหลดเป็น PNG",
      en: "Create a QR code from text or a link and download as PNG.",
    },
    "tool.passgen.name": { th: "สร้างรหัสผ่าน (Gen Pass)", en: "Password Generator" },
    "tool.passgen.desc": {
      th: "สุ่มรหัสผ่านที่ปลอดภัยสูง ปรับความยาวและตัวอักษรได้ทันที",
      en: "Generate strong random passwords locally with custom length and characters.",
    },
    "tool.difftext.name": { th: "เปรียบเทียบข้อความ (Diff Text)", en: "Text Diff Compare" },
    "tool.difftext.desc": {
      th: "เปรียบเทียบความต่างข้อความ 2 ชุดแบบ Side-by-Side และ Unified",
      en: "Compare two texts side-by-side or unified by line, word, or character.",
    },
    "tool.colorextract.name": { th: "ดึงชุดสีจากรูปภาพ (Color Extractor)", en: "Image Color Extractor" },
    "tool.colorextract.desc": {
      th: "สกัดชุดสี HEX, RGB, HSL, OKLCH และชุดสีคู่ประสานจากรูปภาพ",
      en: "Extract HEX, RGB, HSL, OKLCH palettes and color harmonies from images.",
    },
    "cat.recommended.title": { th: "บริการแนะนำ", en: "Recommended Services" },
    "cat.recommended.desc": {
      th: "เครื่องมือและเว็บแอปคุณภาพจากเครือข่ายเดียวกัน ใช้งานฟรี 100% ในเบราว์เซอร์",
      en: "Free, 100% client-side web apps and tools from the same ecosystem.",
    },
    "rec.localkit.badge": { th: "571+ เครื่องมือ", en: "571+ Tools" },
    "rec.localkit.title": {
      th: "นอกจาก PDF ยังมีเครื่องมือสารพัดประโยชน์อีกเพียบ",
      en: "Beyond PDFs — hundreds of everyday utility tools",
    },
    "rec.localkit.desc": {
      th: "จัดการรูปภาพ, แปลงไฟล์, โค้ด, ข้อมูล CSV/JSON และสร้าง QR Code ทั้งหมดทำงานในเบราว์เซอร์ 0 Uploads",
      en: "Image tools, file converters, code formatters, CSV/JSON & QR tools — all in-browser with 0 uploads.",
    },
    "rec.localkit.meta": { th: "ประมวลผลในเครื่อง 100%", en: "100% On-Device Processing" },
    "rec.localkit.cta": { th: "เปิดใช้งาน LocalKit", en: "Open LocalKit" },
    "rec.focusflow.title": {
      th: "ทำงานเอกสารต่อเนื่องแบบมีสมาธิ",
      en: "Stay focused while working on documents",
    },
    "rec.focusflow.desc": {
      th: "เลือกโหมด 15m / 25m / 50m พร้อมสถิติและเสียง Ambient",
      en: "Choose 15m / 25m / 50m focus modes with stats and ambient sounds.",
    },
    "rec.focusflow.meta": { th: "ฟรี ไม่มีโฆษณาคั่น", en: "Free, No Ad Interruptions" },
    "rec.focusflow.cta": { th: "เริ่มจับเวลา FocusFlow", en: "Start FocusFlow" },

    /* ===== Footer / modal ===== */
    "footer.privacy": {
      th: "ความเป็นส่วนตัว 100%: เอกสารทั้งหมดประมวลผลผ่าน WebAssembly ภายในเบราว์เซอร์ของคุณโดยตรง ไม่มีการอัปโหลด จัดเก็บ หรือส่งข้อมูลขึ้นสู่เซิร์ฟเวอร์ใดๆ ทั้งสิ้น",
      en: "100% private: every document is processed with WebAssembly directly inside your browser. Nothing is uploaded, stored, or sent to any server.",
    },
    "footer.about": {
      th: "เกี่ยวกับเรา",
      en: "About Us",
    },
    "footer.privacy_policy": {
      th: "นโยบายความเป็นส่วนตัว",
      en: "Privacy Policy",
    },
    "footer.terms": {
      th: "ข้อกำหนดการใช้งาน",
      en: "Terms of Use",
    },
    "footer.contact": {
      th: "ติดต่อเรา",
      en: "Contact Us",
    },
    "nav.review": {
      th: "รีวิวและเสนอแนะ",
      en: "Review & feedback",
    },
    "footer.personal": {
      th: "พัฒนาสำหรับการใช้งานส่วนบุคคลและการศึกษา",
      en: "Built for personal and educational use",
    },
    "footer.copy": {
      th: "PDF และ Adobe เป็นเครื่องหมายการค้าจดทะเบียนของ Adobe Inc. — เว็บไซต์นี้ไม่มีส่วนเกี่ยวข้องกับ Adobe Inc.",
      en: "PDF and Adobe are registered trademarks of Adobe Inc. — this site is not affiliated with Adobe Inc.",
    },
    "modal.close": { th: "ปิดหน้าต่างสนับสนุน", en: "Close support dialog" },
    "modal.title": { th: "สนับสนุนค่าขนม", en: "Buy me a snack" },
    "modal.sub": {
      th: "ถ้าเครื่องมือนี้ช่วยอำนวยความสะดวกในงานของคุณ สามารถสนับสนุนค่าขนมเป็นกำลังใจได้นะครับ ขอบคุณมากๆ ครับ",
      en: "If these tools save you some time, a small tip is a lovely way to say thanks. Thank you!",
    },
    "modal.pp.label": { th: "พร้อมเพย์", en: "PromptPay" },
    "modal.pp.copy": {
      th: "คัดลอกหมายเลขพร้อมเพย์",
      en: "Copy PromptPay number",
    },
    "modal.pp.copied": { th: "คัดลอกเรียบร้อยแล้ว ✓", en: "Copied ✓" },
    "modal.feedback": {
      th: "ต้องการรีเควสเครื่องมือหรือส่งคำแนะนำติชม:",
      en: "Want to request a tool or send feedback?",
    },
    "modal.site": { th: "เว็บไซต์ของเรา", en: "Our website" },

    /* ===== สคริปต์ index.html ===== */
    "status.none": { th: "ไม่พบเครื่องมือ", en: "No tools found" },
    "status.found": { th: "พบ {n} เครื่องมือ", en: "{n} tools found" },
    "status.all": { th: "24 เครื่องมือ", en: "24 tools" },

    /* ===== หน้าเครื่องมือ (choose/*.html) ===== */
    "nav.main": { th: "เมนูหลัก", en: "Main navigation" },
    "nav.home": { th: "หน้าแรก", en: "Home" },
    "nav.openmenu": { th: "เปิดเมนูเครื่องมือ", en: "Open tool menu" },
    "nav.back": { th: "กลับไปหน้าเลือกเครื่องมือ", en: "Back to all tools" },
    "nav.tools": { th: "เครื่องมือ PDF", en: "PDF tools" },
    "nav.terms": {
      th: "ข้อกำหนดการใช้งาน & ความเป็นส่วนตัว (Personal Use Only)",
      en: "Terms of use & privacy (personal use only)",
    },
    "common.eyebrow": { th: "เครื่องมือ PDF", en: "PDF tool" },
    "common.backlink": { th: "กลับไปเลือกเครื่องมือ", en: "Back to all tools" },
    "common.drop": { th: "วางไฟล์ PDF ที่นี่", en: "Drop your PDF here" },
    "common.dropp": {
      th: "รองรับไฟล์ PDF ประมวลผลในเครื่องของคุณ",
      en: "PDF only — processed right on your device",
    },
    "common.pick": { th: "เลือกไฟล์ PDF", en: "Choose PDF file" },
    "common.remove": { th: "เอาไฟล์ออก", en: "Remove file" },
    "common.download": { th: "ดาวน์โหลดผลลัพธ์", en: "Download result" },
    "common.ready": {
      th: "เลือกไฟล์ PDF เพื่อเริ่มต้น",
      en: "Choose a PDF file to get started",
    },
    "common.privacy": {
      th: "เป็นส่วนตัว: ไฟล์ประมวลผลในเบราว์เซอร์ ไม่มีการอัปโหลด",
      en: "Private: files are processed in your browser and never uploaded",
    },
    "common.inputlabel": { th: "วางไฟล์ PDF ที่นี่", en: "Drop your PDF here" },
    "common.pdfonly": {
      th: "กรุณาเลือกไฟล์ PDF เท่านั้น",
      en: "Please choose a PDF file only",
    },
    "common.fileselected": {
      th: "เลือกไฟล์แล้ว พร้อมประมวลผล",
      en: "File selected — ready to process",
    },
    "common.selected": { th: "เลือกแล้ว {n} หน้า", en: "{n} pages selected" },
    "common.selected.min": {
      th: "เลือกแล้ว {n} หน้า — ต้องเหลืออย่างน้อย 1 หน้า",
      en: "{n} pages selected — at least 1 page must remain",
    },
    "common.selecthint": {
      th: "แตะหรือคลิกภาพตัวอย่างหน้าเพื่อเลือกหน้า แล้วกดปุ่มลบหน้าที่เลือก",
      en: "Tap a page thumbnail to select it, then press the delete button.",
    },
    "common.save": { th: "บันทึกผลลัพธ์", en: "Save result" },
    "common.processing": { th: "กำลังประมวลผล…", en: "Processing…" },

    /* หน้า tools ที่ใช้ tool-page.js */
    "tp.compress.title": { th: "บีบอัด PDF และรูปภาพ", en: "Compress PDF & Images" },
    "tp.compress.desc": {
      th: "ลดขนาดไฟล์ PDF หรือรูปภาพ ประมวลผลในเบราว์เซอร์",
      en: "Compress PDF or image files right in your browser.",
    },
    "tp.compress.btn": { th: "บีบอัดไฟล์", en: "Compress files" },
    "tp.pdftoimage.desc": {
      th: "แปลงหน้า PDF เป็น JPG หรือ PNG ประมวลผลในเบราว์เซอร์",
      en: "Convert PDF pages to JPG or PNG images right in your browser.",
    },
    "tp.pdftoimage.btn": { th: "แปลงเป็นรูปภาพ", en: "Convert to images" },
    "tp.protect.title": { th: "ตั้งรหัสผ่าน PDF", en: "Protect PDF" },
    "tp.protect.desc": {
      th: "เข้ารหัสเอกสารด้วย AES-256 และตั้งรหัสผ่านสำหรับเปิดไฟล์",
      en: "Encrypt the document with AES-256 and set an open password.",
    },
    "tp.protect.btn": { th: "เข้ารหัส PDF", en: "Encrypt PDF" },
    "tp.watermark.title": { th: "ใส่ลายน้ำ PDF", en: "Watermark PDF" },
    "tp.watermark.desc": {
      th: "ประทับข้อความลายน้ำแบบโปร่งใสบนทุกหน้าในเอกสาร",
      en: "Stamp a translucent watermark on every page.",
    },
    "tp.watermark.btn": { th: "ใส่ลายน้ำ", en: "Add watermark" },
    "tp.pagenumbers.title": { th: "ใส่เลขหน้า PDF", en: "Add page numbers" },
    "tp.pagenumbers.desc": {
      th: "เพิ่มเลขหน้าพร้อมจำนวนหน้าทั้งหมดลงในเอกสาร",
      en: "Add page numbers with the total page count.",
    },
    "tp.pagenumbers.btn": { th: "ใส่เลขหน้า", en: "Add page numbers" },
    "tp.pdftooffice.title": {
      th: "PDF เป็น Word / Excel",
      en: "PDF to Word / Excel",
    },
    "tp.pdftooffice.desc": {
      th: "ดึงข้อความจาก PDF แล้วส่งออกเป็นเอกสาร Word หรือ Excel",
      en: "Extract text from a PDF and export it as Word or Excel.",
    },
    "tp.pdftooffice.btn": { th: "แปลงเอกสาร", en: "Convert document" },
    "tp.crop.title": { th: "ครอบตัด PDF", en: "Crop PDF" },
    "tp.crop.desc": {
      th: "ลากกรอบบนภาพตัวอย่างเพื่อครอบตัดได้ทันที หรือกำหนดระยะขอบเป็นมิลิเมตร",
      en: "Drag a box on the preview to crop, or set margins in millimetres.",
    },
    "tp.crop.btn": { th: "ครอบตัด PDF", en: "Crop PDF" },
    "tp.rotate.title": { th: "หมุนหน้า PDF", en: "Rotate PDF" },
    "tp.rotate.desc": {
      th: "เลือกหน้า แล้วดูพรีวิวการหมุนได้ทันทีก่อนบันทึก",
      en: "Select pages and preview the rotation before saving.",
    },
    "tp.rotate.btn": { th: "หมุนหน้า PDF", en: "Rotate PDF" },
    "tp.deletepages.title": { th: "ลบหน้า PDF", en: "Delete pages" },
    "tp.deletepages.desc": {
      th: "ลบหน้าที่ไม่ต้องการออกจากเอกสาร แล้วบันทึกเป็น PDF ใหม่",
      en: "Delete unwanted pages and save a new PDF.",
    },
    "tp.deletepages.btn": { th: "ลบหน้าที่เลือก", en: "Delete selected pages" },
    "tp.repair.title": { th: "ซ่อมไฟล์ PDF", en: "Repair PDF" },
    "tp.repair.desc": {
      th: "ลองอ่านและสร้างโครงสร้าง PDF ใหม่สำหรับไฟล์ที่ยังเปิดอ่านได้",
      en: "Try reading and rebuilding the structure of a readable PDF.",
    },
    "tp.repair.btn": { th: "ซ่อมและบันทึก PDF", en: "Repair and save PDF" },
    "tp.pdftoppt.title": { th: "PDF เป็น PowerPoint", en: "PDF to PowerPoint" },
    "tp.pdftoppt.desc": {
      th: "แปลงแต่ละหน้า PDF เป็นสไลด์ PowerPoint โดยคงหน้าตาเอกสารไว้",
      en: "Turn each PDF page into a PowerPoint slide while keeping its layout.",
    },
    "tp.pdftoppt.btn": {
      th: "แปลงเป็น PowerPoint",
      en: "Convert to PowerPoint",
    },

    /* ตัวเลือกในหน้า crop */
    "crop.h2": {
      th: "ลากกรอบบนตัวอย่างเพื่อกำหนดพื้นที่ครอบตัด",
      en: "Drag a box on the preview to set the crop area",
    },
    "crop.hint": {
      th: "ลากบนหน้าเอกสารเพื่อสร้างกรอบใหม่ หรือลากมุม/ขอบของกรอบเพื่อปรับขนาด",
      en: "Drag on the page to create a new box, or drag its edges and corners to resize.",
    },
    "crop.prev": { th: "หน้าก่อนหน้า", en: "Previous page" },
    "crop.next": { th: "หน้าถัดไป", en: "Next page" },
    "crop.pagelabel": { th: "หน้า – / –", en: "Page – / –" },
    "crop.canvas": {
      th: "ภาพตัวอย่างหน้าเอกสารสำหรับครอบตัด",
      en: "Document page preview for cropping",
    },
    "crop.box": {
      th: "กรอบครอบตัด ใช้ลูกศรเลื่อน และใช้ Shift กับลูกศรเพื่อปรับขนาด",
      en: "Crop box — use arrow keys to move, Shift + arrows to resize",
    },
    "crop.resizer": { th: "ตัวปรับขนาด", en: "Resize handle" },
    "crop.summary": {
      th: "ยังไม่ได้ครอบตัด — ครอบคลุมทั้งหน้า",
      en: "Not cropped yet — the full page is used",
    },
    "crop.allpages": {
      th: "ใช้กรอบนี้กับทุกหน้า",
      en: "Apply this box to every page",
    },
    "crop.reset": { th: "รีเซ็ตกรอบ", en: "Reset box" },
    "crop.area": { th: "พรีวิวการครอบตัด", en: "Crop preview" },
    "crop.pdf": { th: "ครอบตัด PDF", en: "Crop PDF" },
  };

  /* ---------- 2) ภาษาเริ่มต้น ---------- */
  function readLang() {
    try {
      const urlLang = new URLSearchParams(location.search).get("lang");
      if (urlLang === "en" || urlLang === "th") return urlLang;
    } catch {
      /* ignore */
    }
    try {
      const saved =
        localStorage.getItem(STORAGE_KEY) ||
        localStorage.getItem(LEGACY_STORAGE_KEY);
      if (saved === "en" || saved === "th") return saved;
    } catch {
      /* localStorage อาจถูกบล็อก */
    }
    return "th";
  }

  let lang = readLang();
  function persistLangPreference(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
      localStorage.setItem(LEGACY_STORAGE_KEY, value);
    } catch {
      /* localStorage อาจถูกบล็อก */
    }
  }
  persistLangPreference(lang);
  const listeners = [];

  /* ---------- 3) ตัวช่วย ---------- */
  function interpolate(str, vars) {
    return vars
      ? str.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m))
      : str;
  }

  function t(key, vars) {
    const entry = DICT[key];
    if (!entry) return null;
    return interpolate(entry[lang] || entry.th, vars);
  }

  // แปลงค่าจาก data-* ให้ตรง lang ที่เลือก: data-i18n-en / data-i18n-th
  function readVar(el, name) {
    const v = el.getAttribute("data-" + name);
    return v ? v.replace(/_/g, " ") : v;
  }

  function applyNode(el) {
    const key = el.getAttribute("data-i18n");
    const value = key ? t(key) : null;
    const fallback =
      lang === "en" ? readVar(el, "i18n-en") : readVar(el, "i18n-th");
    const text = value || fallback;
    if (text != null) el.textContent = text;
  }

  function applyAttrs(el) {
    ["placeholder", "aria-label", "title", "content", "alt"].forEach((attr) => {
      const key = el.getAttribute("data-i18n-attr-" + attr);
      if (!key) return;
      const value = t(key);
      if (value != null) el.setAttribute(attr, value);
    });
  }

  function translate(root = document) {
    root.querySelectorAll("[data-i18n]").forEach(applyNode);
    // (ข้อความคู่ TH/EN ในหน้าเครื่องมือจัดการโดย tool-i18n.js)
    root
      .querySelectorAll("[data-i18n-en], [data-i18n-th]")
      .forEach(function (el) {
        if (el.hasAttribute("data-i18n")) return;
        const value =
          lang === "en" ? readVar(el, "i18n-en") : readVar(el, "i18n-th");
        if (value != null) el.textContent = value;
      });
    root
      .querySelectorAll(
        "[data-i18n-attr-placeholder], [data-i18n-attr-aria-label], [data-i18n-attr-title], [data-i18n-attr-content], [data-i18n-attr-alt]",
      )
      .forEach(applyAttrs);
    if (root === document) applyDocumentLevel();
  }

  function applyDocumentLevel() {
    document.documentElement.lang = HTML_LANG[lang];
    // <title> — ใช้ data-title-en บน <html> หรือบน <title> (หน้าเครื่องมือ)
    const titleEl = document.querySelector("title");
    const titleEn =
      document.documentElement.getAttribute("data-title-en") ||
      (titleEl ? titleEl.getAttribute("data-title-en") : null);
    const titleTh =
      document.documentElement.getAttribute("data-title-th") ||
      (titleEl ? titleEl.getAttribute("data-title-th") : null) ||
      document.title;
    if (titleEn && titleTh) document.title = lang === "en" ? titleEn : titleTh;
    // meta / og ที่ต้องสลับ
    document.querySelectorAll("meta[data-i18n-content-en]").forEach((meta) => {
      if (!meta.dataset.contentTh)
        meta.dataset.contentTh = meta.getAttribute("content") || "";
      meta.setAttribute(
        "content",
        lang === "en" ? meta.dataset.contentEn : meta.dataset.contentTh,
      );
    });
    document
      .querySelectorAll('link[rel="canonical"][data-href-en]')
      .forEach((link) => {
        if (!link.dataset.hrefTh)
          link.dataset.hrefTh = link.getAttribute("href") || "";
        link.setAttribute(
          "href",
          lang === "en" ? link.dataset.hrefEn : link.dataset.hrefTh,
        );
      });
    syncLangLinks();
    document.dispatchEvent(
      new CustomEvent("pdftools:lang", { detail: { lang } }),
    );
  }

  /* ---------- 4) สลับภาษา ---------- */
  function syncSwitchButtons() {
    document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang-switch") === lang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  // เปลี่ยนภาษา → เก็บภาษาใน URL (?lang=en) แล้วโหลดหน้าใหม่
  // เพื่อให้ title / meta / สคริปต์ของหน้าเครื่องมือแสดงภาษาเดียวกันทั้งหมด
  function setLang(target) {
    if (target !== "th" && target !== "en") return;
    persistLangPreference(target);
    if (target === lang) {
      syncSwitchButtons();
      translate(document);
      return;
    }

    const url = new URL(location.href);
    if (target === "th") url.searchParams.delete("lang");
    else url.searchParams.set("lang", target);
    location.replace(url.pathname + url.search + url.hash);
  }

  // ปรับ ?lang ให้ลิงก์ภายในหน้า เพื่อให้คงภาษาที่เลือกไว้ตลอดการนำทาง
  function applyLangToLinks() {
    document.querySelectorAll("a[href]").forEach((a) => {
      const attr = a.getAttribute("href");
      if (!attr || /^(#|https?:|mailto:|tel:|javascript:|\/\/)/i.test(attr))
        return;
      const [beforeHash, hash] = [
        attr.split("#")[0],
        attr.includes("#") ? "#" + attr.split("#")[1] : "",
      ];
      if (!beforeHash) return;
      if (
        /\.(png|jpe?g|svg|ico|webp|gif|css|js|xml|txt|webmanifest)$/i.test(
          beforeHash,
        )
      )
        return;

      const [path, query] = beforeHash.split("?");
      const params = new URLSearchParams(query || "");

      if (lang === "en") {
        params.set("lang", "en");
      } else {
        params.delete("lang");
      }

      const queryString = params.toString() ? "?" + params.toString() : "";
      a.setAttribute("href", path + queryString + hash);
    });
  }

  function syncLangLinks() {
    syncSwitchButtons();
    applyLangToLinks();
  }

  /* ---------- 5) API สาธารณะ ---------- */
  window.PDFi18n = {
    get lang() {
      return lang;
    },
    t,
    setLang,
    translate,
    onChange(fn) {
      listeners.push(fn);
      fn(lang);
    },
    // ให้สคริปต์อื่น/หน้าเครื่องมืออ่านคู่ TH/EN ได้ง่าย ๆ
    // เช่น PDFi18n.pair('รวมไฟล์', 'Merge files') เลือกตามภาษาปัจจุบัน
    // หรือ PDFi18n.pick('en', 'Merge files') เลือกตามภาษาที่ระบุ
    pair(th, en) {
      return lang === "en" ? en : th;
    },
    pick(which, th, en) {
      return which === "en" ? en : th;
    },
    // ใช้โดย tool-i18n.js: ผูกเหตุการณ์คลิกให้ปุ่ม [data-lang-switch]
    bootstrapSwitchButtons() {
      document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
        if (btn.dataset.langBound) return;
        btn.dataset.langBound = "1";
        btn.addEventListener("click", () =>
          setLang(btn.getAttribute("data-lang-switch")),
        );
      });
      syncSwitchButtons();
    },
  };

  /* ---------- 6) เริ่มทำงาน ---------- */
  function boot() {
    translate(document);
    window.PDFi18n.bootstrapSwitchButtons();
    installMaterialIcons();

    const url = new URL(location.href);
    if (lang === "th") url.searchParams.delete("lang");
    else url.searchParams.set("lang", lang);
    if (url.href !== location.href)
      history.replaceState(history.state, "", url.pathname + url.search + url.hash);
  }

  // เรียกได้ทันที (สคริปต์ถูกโหลดแบบ defer/ท้าย body)
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }

  // เผื่อเนื้อหาถูกเพิ่มภายหลัง (เช่น innerHTML จากสคริปต์อื่น)
  document.addEventListener("pdftools:translate", () => translate(document));

  // Register Service Worker จากหน้าย่อยทุกหน้า (ให้ PWA/Offline ทำงานได้ไม่ว่าจะเข้าจาก URL ไหน)
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register("/service-worker.js", { scope: "/" }).catch(() => {});
  }
})();
