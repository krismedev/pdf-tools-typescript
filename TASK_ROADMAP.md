# แผนแม่บทโครงการ (Project Task Roadmap & AI Handoff Spec)
**krismekriss PDF Tools — ยกระดับสู่เครื่องมือ PDF ชั้นนำในไทย (Client-side 100%)**

> **บันทึกสำหรับ AI ในอนาคต / ผู้พัฒนาต่อ:**
> ไฟล์นี้คือ Single Source of Truth สำหรับการพัฒนาฟีเจอร์และปรับปรุงระบบ กรุณาทำตามลำดับเฟส ไม่ข้ามขั้นตอน รักษา **กฎเหล็ก 5 ข้อ** อย่างเคร่งครัด และอัปเดต Checkbox `[ ]` ➔ `[x]` ทุกครั้งที่จบงานย่อยพร้อมระบุเลข Commit

---

## 🔒 กฎเหล็กที่ห้ามละเมิดเด็ดขาด (Inviolable Rules)
1. **Zero-Server Upload (ความเป็นส่วนตัว 100%):** ห้ามส่งไฟล์หรือเนื้อหาไฟล์ของผู้ใช้ไปเซิร์ฟเวอร์ภายนอกหรือ Third-party API ทุกกรณี (รวมถึง AI APIs) ทุกอย่างต้องประมวลผลบนเบราว์เซอร์ผู้ใช้เท่านั้น (WebAssembly, Web Workers, Canvas, pdf-lib, pdf.js)
2. **No Regressions & Preserve URLs:** ห้ามทำให้เครื่องมือเดิม 22+ ตัวพัง และคงโครงสร้าง URL เดิมไว้ เช่น `/choose/merge.html`
3. **No Fake Metrics:** ห้ามสร้างตัวเลขสถิติ, รีวิว, หรือใบรับรองปลอมบนหน้าเว็บ
4. **Permissive Licensing & Lazy-Loading:** ไลบรารีใหม่ทุกตัวต้องเป็น MIT, Apache-2.0, BSD หรือลิขสิทธิ์ที่อนุญาตให้ใช้เชิงพาณิชย์ได้ และต้องทำ Lazy-load เฉพาะหน้าที่ใช้งาน ห้ามทำให้หน้าแรกช้าลง
5. **AdSense Safe & Zero CLS:** กล่องโฆษณาต้องมีขนาดตายตัว ไม่ดันเลย์เอาต์ (CLS = 0) และไม่บดบังปุ่มหรือพื้นที่ทำงาน

---

## 🗺️ สถานะงานแต่ละเฟส (Phase Progress Tracker)

### 📌 เฟส 1: ช่องว่างที่ผู้ใช้เจอบ่อยที่สุด (Core User Gaps)
- [ ] **1.1 Office → PDF (Word/Excel/PowerPoint/HTML เป็น PDF)**
  - [ ] ประเมินเครื่องมือแปลง DOCX / XLSX / HTML → PDF แบบ Client-side ล้วน (เช่น mammoth.js / docx-preview + pdf-lib หรือ html2pdf)
  - [ ] สร้างหน้า `/choose/office-to-pdf.html` (หรือแยก `word-to-pdf.html`, `excel-to-pdf.html`)
  - [ ] วางป้ายแจ้งเตือนข้อจำกัดเรื่องเค้าโครงเอกสาร (Layout limitations) อย่างซื่อสัตย์
  - [ ] เชื่อมโยงเข้าเมนูหลัก, หน้าแรก `index.html`, และ `sitemap.xml`
- [ ] **1.2 ฟอนต์ไทยสมบูรณ์แบบในทุกเครื่องมือที่เขียนลง PDF**
  - [ ] สร้างโมดูลภาษาไทยกลาง `thai-font-utils.js` (รองรับ Noto Sans Thai และ TH Sarabun New)
  - [ ] สร้างระบบจัดการสระลอยและวรรณยุกต์ซ้อน (Thai Vowel & Tone Mark Shaping / Normalizer)
  - [ ] อัปเกรด `choose/page-numbers.html` ให้รองรับเลขหน้าภาษาไทย/เลขอารบิก + ฟอนต์ไทย (เลิกใช้ Helvetica built-in)
  - [ ] อัปเกรด `choose/watermark.html` ให้รองรับการเลือกฟอนต์ไทย + เวกเตอร์ข้อความไม่แตก
  - [ ] อัปเกรด `choose/edit.html` ให้มีตัวเลือกฟอนต์ไทย (Sarabun / Noto Sans) และพิมพ์ไทยไม่สระลอย
  - [ ] อัปเกรด `choose/sign.html` ให้ฟอนต์ลายเซ็นพิมพ์ชื่อภาษาไทยสวยงาม
- [ ] **1.3 PDF เป็น Word/Excel/PowerPoint (Layout Preservation & Honest UI)**
  - [ ] ปรับปรุงการจัดกลุ่มข้อความตามพิกัด (Bounding Box Grouping) ใน `pdf-to-office.html`
  - [ ] เพิ่มการตรวจจับตารางเบื้องต้นสำหรับ Excel (XLSX export)
  - [ ] แสดงป้ายระบุข้อจำกัดอย่างชัดเจนหน้าเครื่องมือ

---

### 📌 เฟส 2: ฟีเจอร์ที่ iLovePDF เก็บเงินหรือไม่มี (Competitive Moats)
- [ ] **2.1 Workflow / Pipeline ข้ามเครื่องมือแบบ Zero-upload**
  - [ ] สร้าง `pipeline-storage.js` ใช้ IndexedDB เก็บไฟล์ระหว่างส่งต่อในเครื่อง
  - [ ] เพิ่มแถบ Quick Action "ส่งไฟล์ผลลัพธ์นี้ไปทำต่อที่..." (เช่น รวมเสร็จ ➔ บีบอัดต่อทันที)
- [ ] **2.2 Unlimited Batch Processing พร้อม Web Workers**
  - [ ] สร้าง Worker Pool รองรับการประมวลผลหลายไฟล์พร้อมกัน
  - [ ] หน้า UI แสดง Progress รายไฟล์, ขนาดรวม, และปุ่มยกเลิก (Cancel)
  - [ ] ดาวน์โหลดผลลัพธ์รวมเป็น ZIP ด้วย JSZip
- [ ] **2.3 OCR ภาษาไทยขั้นสูง & Searchable PDF**
  - [ ] Canvas Pre-processing: Grayscale, Adaptive Contrast, Deskew (ปรับมุมเอียง)
  - [ ] รองรับการสร้าง Searchable PDF (ฝัง Text Layer โปร่งใสทับหน้าเอกสารต้นฉบับ)
  - [ ] Lazy-load `tha.traineddata` เฉพาะเมื่อเลือกภาษาไทย
- [ ] **2.4 PDF Forms (AcroForms Fill & Flatten)**
  - [ ] สร้างเครื่องมืออ่าน Form Fields (Text, Checkbox, Radio, Dropdown)
  - [ ] มีตัวเลือก "Flatten Form" (ล็อกข้อมูลถาวรเป็นเนื้อเอกสาร)
- [ ] **2.5 PDF/A Evaluation & Export**
  - [ ] ประเมินและสร้างฟังก์ชันใส่ XMP Metadata / PDF/A compliant header เท่าที่ Client-side ทำได้
- [ ] **2.6 PDF → Markdown / Plain Text**
  - [ ] สกัดโครงสร้างหัวข้อ (H1-H3), ย่อหน้า, รายการ (Bullets) ออกเป็น Markdown (.md)
- [ ] **2.7 ชุดเครื่องมือสำหรับงานราชการและธุรกิจไทย**
  - [ ] Preset ลายน้ำภาษาไทยยอดนิยม ("สำเนาถูกต้อง", "ใช้สำหรับ...เท่านั้น", "เอกสารลับ")
  - [ ] ปรับปรุงบีบอัด PDF กำหนดขนาดเป้าหมาย (เช่น "ไม่เกิน 2MB" สำหรับเว็บราชการ)
  - [ ] ปรับปรุง `auto-rename-pdf.html` ให้กำหนด Pattern ชื่อไฟล์ได้ เช่น `{เลขที่}_{วันที่}`

---

### 📌 เฟส 3: จุดขายที่ iLovePDF ทำไม่ได้โดยโครงสร้าง (Privacy & Local-First)
- [x] **3.1 Full Offline PWA (ทำงานได้แม้ไม่มีเน็ต)**
  - [x] อัปเกรด `service-worker.js` และ `site.webmanifest` — สร้าง service-worker.js ใหม่ (precache คอรเชลล์ + vendor libs, SWR สำหรับสคริปต์หลัก/ฟอนต์/vendor assets) และอัปเกรด site.webmanifest (เพิ่ม scope, orientation, maskable icons, screenshots, shortcuts)
  - [x] แคชสคริปต์หลัก, ฟอนต์, และ vendor assets แบบ Stale-While-Revalidate
- [ ] **3.2 หน้าพิสูจน์ความเป็นส่วนตัว & CSP เข้มงวด**
  - [ ] กำหนด Content Security Policy (connect-src) ป้องกันการส่งข้อมูลเอกสารออก
  - [ ] สร้างหน้า `/privacy-audit.html` สาธิตวิธีเปิด DevTools Network และตัดเน็ตทดสอบ
- [ ] **3.3 Memory Guard & Chunked Processing**
  - [ ] ตรวจจับขนาดไฟล์เทียบกับ Memory เบื้องต้น แจ้งเตือนก่อนเกิด Tab Crash
  - [ ] ระบบประมวลผลแบ่งหน้าสำหรับไฟล์ที่มีขนาดใหญ่

---

### 📌 เฟส 4: คุณภาพ การเติบโต และความเสถียร (SEO & Polish)
- [ ] **4.1 SEO ภาษาไทยขั้นสูง & JSON-LD Rich Snippets**
  - [ ] เพิ่ม Schema `SoftwareApplication`, `FAQPage`, `HowTo` ครบทุกหน้า
  - [ ] ปรับปรุง Meta Description & Canonical & Hreflang
- [ ] **4.2 หน้าเปรียบเทียบ "krismekriss PDF Tools vs iLovePDF"**
  - [ ] สร้างหน้า `/compare-ilovepdf.html` เปรียบเทียบจุดแข็งจุดอ่อนอย่างซื่อสัตย์
- [ ] **4.3 Performance Optimization & Zero CLS**
  - [ ] ล็อกขนาด AdSense Container ป้องกัน Layout Shift
  - [ ] ดันคะแนน Lighthouse Mobile ≥ 90
- [ ] **4.4 Accessibility (a11y) & Mobile UX**
  - [ ] Dark Mode Support ตาม System Preference
  - [ ] คีย์บอร์ด Focus & Screen Reader Friendly
- [ ] **4.5 Automated Test Suite**
  - [ ] สคริปต์ทดสอบไฟล์ตัวอย่างไทย, รหัสผ่าน, สแกน, และไฟล์เสีย

---

## 📁 สรุปไฟล์สำคัญในระบบ
- `index.html`: สารบัญเครื่องมือและการค้นหา
- `i18n.js`: ระบบสองภาษาหน้าแรก (TH/EN)
- `choose/menu.js`: แถบนำทางด้านบนและ Drawer เมนูทุกหน้า
- `choose/tool-page.js`: Framework กลางสำหรับหน้าเครื่องมือมาตรฐาน
- `choose/tool-i18n.js`: พจนานุกรมสองภาษาหน้าเครื่องมือ
- `choose/ui.css` & `choose/tool.css`: สไตล์ UI และธีมระบบ
- `vendor/`: แหล่งเก็บไลบรารีออฟไลน์ (`pdf.min.js`, `pdf-lib.min.js`, `pdf.worker.min.js`)
