import type { ToolId } from "./tool-helpers";

export interface ToolConfig {
  readonly title: string;
  readonly icon: string;
  readonly description: string;
  readonly button: string;
  readonly options: string;
}

export interface ToolLocaleConfig {
  readonly title: string;
  readonly description: string;
  readonly button: string;
  readonly options: string;
}

export const TOOL_CONFIGS_TH: Record<ToolId, ToolConfig> = {
  "pdf-to-image": {
    title: "PDF เป็นรูปภาพ",
    icon: "🖼️",
    description: "แปลงหน้า PDF เป็น JPG หรือ PNG ประมวลผลในเบราว์เซอร์",
    button: "แปลงเป็นรูปภาพ",
    options:
      '<div class="field"><label for="imageFormat">รูปแบบไฟล์</label><select id="imageFormat"><option value="jpg">JPG</option><option value="png">PNG</option></select></div><div class="field"><label for="imageScale">ความละเอียด</label><select id="imageScale"><option value="1.5">มาตรฐาน (150%)</option><option value="2" selected>สูง (200%)</option><option value="3">สูงสุด (300%)</option></select></div>',
  },
  protect: {
    title: "ตั้งรหัสผ่าน PDF",
    icon: "🔐",
    description: "เข้ารหัสเอกสารด้วย AES-256 และตั้งรหัสผ่านสำหรับเปิดไฟล์",
    button: "เข้ารหัส PDF",
    options:
      '<div class="field"><label for="password">รหัสผ่านเปิดไฟล์</label><input id="password" type="password" autocomplete="new-password" minlength="8" required><span class="hint">แนะนำอย่างน้อย 8 ตัวอักษร</span></div><div class="field"><label for="confirmPassword">ยืนยันรหัสผ่าน</label><input id="confirmPassword" type="password" autocomplete="new-password" minlength="8" required></div><div class="field full"><label for="ownerPassword">รหัสผ่านเจ้าของ (ไม่บังคับ)</label><input id="ownerPassword" type="password" autocomplete="new-password"><span class="hint">ใช้จัดการสิทธิ์เอกสาร หากไม่ระบุจะใช้รหัสผ่านเดียวกัน</span></div>',
  },
  watermark: {
    title: "ใส่ลายน้ำ PDF",
    icon: "💧",
    description: "ประทับข้อความลายน้ำแบบโปร่งใสบนทุกหน้าในเอกสาร",
    button: "ใส่ลายน้ำ",
    options:
      '<div class="field full"><label for="watermarkPreset">ข้อความสำเร็จรูป (Preset)</label><select id="watermarkPreset"><option value="">-- เลือกข้อความยอดนิยม (หรือพิมพ์เองด้านล่าง) --</option><option value="สำเนาถูกต้อง">สำเนาถูกต้อง</option><option value="ใช้สำหรับสมัครงานเท่านั้น">ใช้สำหรับสมัครงานเท่านั้น</option><option value="ใช้สำหรับติดต่อราชการเท่านั้น">ใช้สำหรับติดต่อราชการเท่านั้น</option><option value="ใช้สำหรับเปิดบัญชีเท่านั้น">ใช้สำหรับเปิดบัญชีเท่านั้น</option><option value="เอกสารลับ / CONFIDENTIAL">เอกสารลับ / CONFIDENTIAL</option><option value="ร่าง / DRAFT">ร่าง / DRAFT</option><option value="ตัวอย่าง / SAMPLE">ตัวอย่าง / SAMPLE</option></select></div><div class="field full"><label for="watermarkText">ข้อความลายน้ำ (ไม่บังคับ)</label><input id="watermarkText" type="text" maxlength="100" value="ตัวอย่าง"></div><div class="field"><label for="watermarkFont">ฟอนต์ (Font)</label><select id="watermarkFont"><option value="sarabun">TH Sarabun (ทางการ/ราชการ)</option><option value="noto">Noto Sans Thai (อ่านง่าย)</option></select></div><div class="field"><label for="watermarkOpacity">ความโปร่งใส <span id="opacityValue">25%</span></label><input id="watermarkOpacity" type="range" min="10" max="70" value="25"></div><div class="field"><label for="watermarkSize">ขนาดข้อความ (pt)</label><input id="watermarkSize" type="number" min="12" max="96" value="36"></div><div class="field full"><label for="watermarkLogo">โลโก้ (ไม่บังคับ)</label><input id="watermarkLogo" type="file" accept="image/png,image/jpeg,image/webp"><span class="hint">ใช้ไฟล์ PNG, JPG หรือ WebP เลือกข้อความ โลโก้ หรือใส่ทั้งคู่</span></div>',
  },
  "page-numbers": {
    title: "ใส่เลขหน้า PDF",
    icon: "🔢",
    description: "เพิ่มเลขหน้าพร้อมจำนวนหน้าทั้งหมดลงในเอกสาร",
    button: "ใส่เลขหน้า",
    options:
      '<div class="field"><label for="numberFont">ฟอนต์ (Font)</label><select id="numberFont"><option value="sarabun">TH Sarabun (ทางการ/ราชการ)</option><option value="noto">Noto Sans Thai</option><option value="helvetica">Latin (Helvetica)</option></select></div><div class="field"><label for="numberFormat">รูปแบบเลขหน้า</label><select id="numberFormat"><option value="page-total">หน้า 1 / 10</option><option value="number-total">1 / 10</option><option value="number">1</option><option value="page-thai-total">หน้า ๑ / ๑๐ (เลขไทย)</option><option value="thai-total">๑ / ๑๐ (เลขไทย)</option><option value="thai-single">๑ (เลขไทย)</option></select></div><div class="field"><label for="numberPosition">ตำแหน่งแนวตั้ง</label><select id="numberPosition"><option value="bottom">ด้านล่าง</option><option value="top">ด้านบน</option></select></div><div class="field"><label for="numberAlign">จัดแนว</label><select id="numberAlign"><option value="center">กึ่งกลาง</option><option value="left">ชิดซ้าย</option><option value="right">ชิดขวา</option></select></div><div class="field"><label for="numberSize">ขนาดตัวเลข (pt)</label><input id="numberSize" type="number" min="8" max="36" value="12"></div>',
  },
  qrcode: {
    title: "สร้าง QR Code",
    icon: "▣",
    description: "สร้าง QR Code จากข้อความหรือลิงก์ แล้วดาวน์โหลดเป็นภาพ PNG",
    button: "สร้าง QR Code",
    options:
      '<div class="field full"><label for="qrText">ข้อความหรือลิงก์</label><input id="qrText" type="text" maxlength="1000" placeholder="https://…" autocomplete="off"><span class="hint">ข้อความภาษาไทย ลิงก์เว็บไซต์ เบอร์โทร หรือข้อมูลใด ๆ</span></div><div class="field"><label for="qrSize">ขนาดภาพ</label><select id="qrSize"><option value="4" selected>ปกติ</option><option value="6">ใหญ่</option><option value="8">ใหญ่มาก</option><option value="12">พิมพ์งาน</option></select></div><div class="field"><label for="qrLevel">การแก้ไขข้อผิดพลาด</label><select id="qrLevel"><option value="L">L — ต่ำ (ข้อมูลได้มาก)</option><option value="M" selected>M — ปานกลาง (แนะนำ)</option><option value="Q">Q — สูง</option><option value="H">H — สูงสุด (ทนพราง)</option></select></div>',
  },
  "password-generator": {
    title: "สร้างรหัสผ่าน (Gen Pass)",
    icon: "🔑",
    description:
      "สร้างรหัสผ่านแบบสุ่มที่ปลอดภัยสูง ปรับความยาวและตัวอักษรได้ทันทีในเบราว์เซอร์",
    button: "",
    options: "",
  },
  "pdf-to-office": {
    title: "PDF เป็น Word / Excel",
    icon: "📄",
    description: "ดึงข้อความจาก PDF แล้วส่งออกเป็นเอกสาร Word หรือ Excel",
    button: "แปลงเอกสาร",
    options:
      '<div class="field"><label for="officeFormat">รูปแบบไฟล์ปลายทาง</label><select id="officeFormat"><option value="docx">Word (.docx)</option><option value="xlsx">Excel (.xlsx)</option></select></div><p class="hint field full">แปลงข้อความและลำดับหน้า ไม่คงรูปแบบหน้ากระดาษเดิม หากเป็น PDF สแกนภาพ ให้ใช้ OCR ก่อน</p>',
  },
  crop: {
    title: "ครอบตัด PDF",
    icon: "✂️",
    description:
      "ลากกรอบบนภาพตัวอย่างเพื่อครอบตัดได้ทันที หรือกำหนดระยะขอบเป็นมิลลิเมตร",
    button: "ครอบตัด PDF",
    options:
      '<div class="field"><label for="cropTop">ขอบบน (มม.)</label><input id="cropTop" type="number" min="0" step="1" value="0"></div><div class="field"><label for="cropRight">ขอบขวา (มม.)</label><input id="cropRight" type="number" min="0" step="1" value="0"></div><div class="field"><label for="cropBottom">ขอบล่าง (มม.)</label><input id="cropBottom" type="number" min="0" step="1" value="0"></div><div class="field"><label for="cropLeft">ขอบซ้าย (มม.)</label><input id="cropLeft" type="number" min="0" step="1" value="0"></div><p class="hint field full">ลากกรอบในพรีวิวเพื่อกำหนดพื้นที่ (ค่าด้านบนจะอัปเดตตาม). การครอบตัดจะเปลี่ยนขอบเขตที่แสดงผลใน PDF ไม่ได้ลบข้อมูลต้นฉบับออกจากไฟล์</p>',
  },
  rotate: {
    title: "หมุนหน้า PDF",
    icon: "🔄",
    description: "เลือกหน้า แล้วดูพรีวิวการหมุนได้ทันทีก่อนบันทึก",
    button: "หมุนหน้า PDF",
    options:
      '<div class="field full"><label for="rotation">ทิศทางการหมุน</label><select id="rotation"><option value="90" selected>ตามเข็มนาฬิกา 90°</option><option value="180">180°</option><option value="270">ทวนเข็มนาฬิกา 90°</option></select></div><p class="hint field full">ภาพตัวอย่างด้านบนแสดงการหมุนแบบสด ๆ เลือกหน้าที่ต้องการแล้วกดปุ่มหมุนหน้า PDF</p>',
  },
  "delete-pages": {
    title: "ลบหน้า PDF",
    icon: "🗑️",
    description: "ลบหน้าที่ไม่ต้องการออกจากเอกสาร แล้วบันทึกเป็น PDF ใหม่",
    button: "ลบหน้าที่เลือก",
    options:
      '<p class="hint field full">แตะหรือคลิกภาพตัวอย่างหน้าเพื่อเลือกหน้า แล้วกดปุ่มลบหน้าที่เลือก</p>',
  },
  repair: {
    title: "ซ่อมไฟล์ PDF",
    icon: "🛠️",
    description: "ลองอ่านและสร้างโครงสร้าง PDF ใหม่สำหรับไฟล์ที่ยังเปิดอ่านได้",
    button: "ซ่อมและบันทึก PDF",
    options:
      '<p class="hint field full">การซ่อมนี้ช่วยสร้างไฟล์ใหม่จาก PDF ที่ยังอ่านได้ หากไฟล์เสียหายหนักหรือขาดข้อมูลต้นฉบับ อาจไม่สามารถกู้คืนได้</p>',
  },
  "pdf-to-powerpoint": {
    title: "PDF เป็น PowerPoint",
    icon: "📊",
    description: "แปลงแต่ละหน้า PDF เป็นสไลด์ PowerPoint โดยคงหน้าตาเอกสารไว้",
    button: "แปลงเป็น PowerPoint",
    options:
      '<div class="field"><label for="slideScale">ความละเอียดภาพในสไลด์</label><select id="slideScale"><option value="1">มาตรฐาน</option><option value="1.5" selected>สูง</option><option value="2">สูงมาก</option></select></div><p class="hint field full">แต่ละหน้า PDF จะเป็นภาพเต็มสไลด์ จึงคงรูปแบบเดิมได้ดี แต่ข้อความในสไลด์จะไม่สามารถแก้ไขแยกชิ้นได้</p>',
  },
};

export const TOOL_CONFIGS_EN: Partial<Record<ToolId, ToolLocaleConfig>> = {
  "pdf-to-image": {
    title: "PDF to Images",
    description: "Convert PDF pages to JPG or PNG images right in your browser.",
    button: "Convert to images",
    options:
      '<div class="field"><label for="imageFormat">File format</label><select id="imageFormat"><option value="jpg">JPG</option><option value="png">PNG</option></select></div><div class="field"><label for="imageScale">Resolution</label><select id="imageScale"><option value="1.5">Standard (150%)</option><option value="2" selected>High (200%)</option><option value="3">Maximum (300%)</option></select></div>',
  },
  protect: {
    title: "Protect PDF",
    description: "Encrypt the document with AES-256 and set a password to open it.",
    button: "Encrypt PDF",
    options:
      '<div class="field"><label for="password">Open password</label><input id="password" type="password" autocomplete="new-password" minlength="8" required><span class="hint">At least 8 characters recommended</span></div><div class="field"><label for="confirmPassword">Confirm password</label><input id="confirmPassword" type="password" autocomplete="new-password" minlength="8" required></div><div class="field full"><label for="ownerPassword">Owner password (optional)</label><input id="ownerPassword" type="password" autocomplete="new-password"><span class="hint">Used to manage document permissions. Defaults to the same password.</span></div>',
  },
  watermark: {
    title: "Watermark PDF",
    description: "Stamp a translucent watermark on every page.",
    button: "Add watermark",
    options:
      '<div class="field full"><label for="watermarkPreset">Preset text</label><select id="watermarkPreset"><option value="">-- Choose preset or type below --</option><option value="Certified True Copy">Certified True Copy</option><option value="CONFIDENTIAL">CONFIDENTIAL</option><option value="DRAFT">DRAFT</option><option value="SAMPLE">SAMPLE</option></select></div><div class="field full"><label for="watermarkText">Watermark text (optional)</label><input id="watermarkText" type="text" maxlength="100" value="Sample"></div><div class="field"><label for="watermarkFont">Font</label><select id="watermarkFont"><option value="sarabun">TH Sarabun (Official)</option><option value="noto">Noto Sans Thai</option></select></div><div class="field"><label for="watermarkOpacity">Opacity <span id="opacityValue">25%</span></label><input id="watermarkOpacity" type="range" min="10" max="70" value="25"></div><div class="field"><label for="watermarkSize">Text size (pt)</label><input id="watermarkSize" type="number" min="12" max="96" value="36"></div><div class="field full"><label for="watermarkLogo">Logo (optional)</label><input id="watermarkLogo" type="file" accept="image/png,image/jpeg,image/webp"><span class="hint">PNG, JPG, or WebP — use text, a logo, or both</span></div>',
  },
  "page-numbers": {
    title: "Add page numbers",
    description: "Add page numbers together with the total page count.",
    button: "Add page numbers",
    options:
      '<div class="field"><label for="numberFont">Font</label><select id="numberFont"><option value="sarabun">TH Sarabun</option><option value="noto">Noto Sans Thai</option><option value="helvetica">Latin (Helvetica)</option></select></div><div class="field"><label for="numberFormat">Format</label><select id="numberFormat"><option value="page-total">Page 1 / 10</option><option value="number-total">1 / 10</option><option value="number">1</option><option value="page-thai-total">หน้า ๑ / ๑๐ (Thai digits)</option><option value="thai-total">๑ / ๑๐ (Thai digits)</option><option value="thai-single">๑ (Thai digits)</option></select></div><div class="field"><label for="numberPosition">Vertical position</label><select id="numberPosition"><option value="bottom">Bottom</option><option value="top">Top</option></select></div><div class="field"><label for="numberAlign">Alignment</label><select id="numberAlign"><option value="center">Center</option><option value="left">Left</option><option value="right">Right</option></select></div><div class="field"><label for="numberSize">Font size (pt)</label><input id="numberSize" type="number" min="8" max="36" value="12"></div>',
  },
  qrcode: {
    title: "QR Code Generator",
    description: "Create a QR code from text or a link and download it as PNG.",
    button: "Generate QR code",
    options:
      '<div class="field full"><label for="qrText">Text or link</label><input id="qrText" type="text" maxlength="1000" placeholder="https://…" autocomplete="off"><span class="hint">Thai text, a website URL, a phone number, or anything</span></div><div class="field"><label for="qrSize">Image size</label><select id="qrSize"><option value="4" selected>Normal</option><option value="6">Large</option><option value="8">Extra large</option><option value="12">Print</option></select></div><div class="field"><label for="qrLevel">Error correction</label><select id="qrLevel"><option value="L">L — Low (more data)</option><option value="M" selected>M — Medium (Recommended)</option><option value="Q">Q — High</option><option value="H">H — Highest</option></select></div>',
  },
  "pdf-to-office": {
    title: "PDF to Word / Excel",
    description: "Extract text from a PDF and export it as Word or Excel.",
    button: "Convert document",
    options:
      '<div class="field"><label for="officeFormat">Output format</label><select id="officeFormat"><option value="docx">Word (.docx)</option><option value="xlsx">Excel (.xlsx)</option></select></div><p class="hint field full">Text and page order are converted; the original layout is not preserved. For scanned PDFs, run OCR first.</p>',
  },
  crop: {
    title: "Crop PDF",
    description: "Drag a box on the preview to crop, or set margins in millimetres.",
    button: "Crop PDF",
    options:
      '<div class="field"><label for="cropTop">Top margin (mm)</label><input id="cropTop" type="number" min="0" step="1" value="0"></div><div class="field"><label for="cropRight">Right margin (mm)</label><input id="cropRight" type="number" min="0" step="1" value="0"></div><div class="field"><label for="cropBottom">Bottom margin (mm)</label><input id="cropBottom" type="number" min="0" step="1" value="0"></div><div class="field"><label for="cropLeft">Left margin (mm)</label><input id="cropLeft" type="number" min="0" step="1" value="0"></div><p class="hint field full">Drag the box in the preview to set the area (the values above update automatically). Cropping changes the visible page area, it does not delete data from the file.</p>',
  },
  rotate: {
    title: "Rotate PDF",
    description: "Select pages and preview the rotation before saving.",
    button: "Rotate PDF",
    options:
      '<div class="field full"><label for="rotation">Direction</label><select id="rotation"><option value="90" selected>Clockwise 90°</option><option value="180">180°</option><option value="270">Counter-clockwise 90°</option></select></div><p class="hint field full">The preview above shows the rotation live. Choose your pages, then press Rotate PDF.</p>',
  },
  "delete-pages": {
    title: "Delete pages",
    description: "Delete unwanted pages and save a new PDF.",
    button: "Delete selected pages",
    options:
      '<p class="hint field full">Tap or click a page thumbnail to select it, then press the delete button.</p>',
  },
  repair: {
    title: "Repair PDF",
    description: "Try reading and rebuilding the structure of a readable PDF.",
    button: "Repair and save PDF",
    options:
      '<p class="hint field full">This rebuilds a new file from a still-readable PDF. Heavily damaged files or missing original data may not be recoverable.</p>',
  },
  "pdf-to-powerpoint": {
    title: "PDF to PowerPoint",
    description: "Turn each PDF page into a PowerPoint slide while keeping its layout.",
    button: "Convert to PowerPoint",
    options:
      '<div class="field"><label for="slideScale">Slide image resolution</label><select id="slideScale"><option value="1">Standard</option><option value="1.5" selected>High</option><option value="2">Very high</option></select></div><p class="hint field full">Each page becomes a full-slide image, so the layout is preserved but text cannot be edited separately.</p>',
  },
};
