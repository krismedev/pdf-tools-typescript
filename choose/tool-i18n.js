/* ============================================================
   tool-i18n.js — ภาษาไทย / English สำหรับหน้าเครื่องมือ (choose/*.html)
   ============================================================ */
(() => {
  "use strict";

  const EN = {
  "(คงหน้าเดิมไว้ — เร็วขึ้น)": "(Keep original pages — faster)",
  "0 หน้า — กดเลือกหน้าเพื่อปรับขอบซ้ำ": "0 pages — click page to readjust crop",
  "144 DPI (ไฟล์เล็ก)": "144 DPI (Small file)",
  "150 DPI — เร็ว": "150 DPI — Fast",
  "200 DPI — สมดุล (แนะนำ)": "200 DPI — Balanced (Recommended)",
  "216 DPI (แนะนำ)": "216 DPI (Recommended)",
  "288 DPI (คมชัดสุด)": "288 DPI (Maximum sharpness)",
  "300 DPI — ละเอียดสูง (ช้า)": "300 DPI — High resolution (Slower)",
  "Aa พิมพ์": "Aa Type",
  "Abc กขค 123": "Abc 123",
  "OCR PDF ออนไลน์ ฟรี — แปลงไฟล์ PDF สแกนหรือรูปภาพเป็นข้อความ | krismekriss": "OCR PDF Online — Convert Scanned PDFs & Images to Text | krismekriss",
  "OCR เสร็จสิ้น": "OCR Completed",
  "PDF Tools หน้าแรก": "PDF Tools Home",
  "PDF แบบค้นหาได้ (Searchable PDF)": "Searchable PDF",
  "PNG, JPG, SVG • ลากวางหรือคลิกเลือก": "PNG, JPG, SVG • Drag & drop or click to choose",
  "กรอบครอบตัด ใช้ลูกศรเลื่อน และใช้ Shift กับลูกศรเพื่อปรับขนาด": "Crop box — use arrow keys to move, Shift + arrows to resize",
  "กลับลำดับ": "Reverse order",
  "กลับลำดับทั้งหมด": "Reverse all",
  "กลับหน้าแรก": "Back to home",
  "กลับไปหน้าเลือกเครื่องมือ": "Back to all tools",
  "กล่องไฮไลต์ / ปิดทับ": "Highlight / Redact box",
  "การจัดวางรูปภาพ": "Image layout",
  "กำลังตรวจจับขอบ…": "Detecting edges…",
  "กำลังทำ OCR": "Performing OCR…",
  "กำลังเตรียม…": "Preparing…",
  "กำลังโหลดไลบรารี…": "Loading libraries…",
  "ขนาดจริง": "Original size",
  "ขนาดฟอนต์": "Font size",
  "ขนาดรวม": "Total size",
  "ขนาดหน้า": "Page size",
  "ขยาย": "Zoom in",
  "ขั้นตอนการใช้งาน": "Instructions",
  "ขาว": "White",
  "ข้ามหน้าที่": "Skip page",
  "คงข้อความให้ค้นหา/คัดลอกได้ (แนะนำ)": "Keep text searchable & selectable (Recommended)",
  "ครอบตัด PDF": "Crop PDF",
  "ครอบตัด PDF ออนไลน์ ฟรี — Crop PDF": "Crop PDF Online — Free Crop Tool | krismekriss",
  "ครอบตัดทุกหน้า": "Crop all pages",
  "ครอบเต็มหน้ากระดาษ อาจตัดส่วนขอบ": "Fill page completely, edges may be cropped",
  "คลิกที่ข้อความหรือรูปที่วางไว้ เพื่อปรับแต่งที่นี่": "Click on placed text or image to customize here",
  "ความละเอียด": "Resolution",
  "ความหนาเส้น": "Line thickness",
  "คัดลอกข้อความ ค้นหา และใช้งานต่อได้ทันที — ความแม่นยำสูง": "Copy, search, and reuse text instantly — high accuracy",
  "คำนำหน้าชื่อไฟล์": "Filename prefix",
  "คุณภาพดี บีบอัดดี": "Good quality, balanced compression",
  "คุณภาพต่ำ บีบอัดสูงสุด": "Low quality, maximum compression",
  "คุณภาพสูง บีบอัดน้อย": "High quality, low compression",
  "คุณภาพหน้า": "Page quality",
  "ค่าเริ่มต้นเครื่องมือ": "Tool defaults",
  "ค้นหา & ปิด": "Search & redact",
  "ค้นหาข้อความในผลเปรียบเทียบ": "Search text in comparison",
  "ค้นหาและปิดอัตโนมัติ": "Auto search & redact",
  "จะได้ไฟล์ย่อยละ 1 หน้า": "Produces 1-page individual PDFs",
  "จัดเรียง / หมุน / ลบหน้า ในเครื่องคุณ 100% • ลากการ์ดสลับตำแหน่งได้เลย": "Organize, rotate, delete pages on-device 100% • Drag cards to reorder",
  "จัดเรียงหน้า PDF ออนไลน์ ฟรี — หมุนหน้า ลบหน้า สลับลำดับเอกสาร PDF | krismekriss": "Organize PDF Online — Reorder, Rotate & Delete Pages | krismekriss",
  "ดำ": "Black",
  "ดาวน์โหลด PDF": "Download PDF",
  "ดาวน์โหลด PDF (ค้นหาได้)": "Download PDF (Searchable)",
  "ดาวน์โหลด PDF ที่เซ็นแล้ว": "Download signed PDF",
  "ดาวน์โหลด ZIP": "Download ZIP",
  "ดาวน์โหลด ZIP อีกครั้ง": "Download ZIP again",
  "ดาวน์โหลดข้อความ (.txt)": "Download text (.txt)",
  "ดาวน์โหลดผลลัพธ์": "Download result",
  "ดูรายการหน้าและดาวน์โหลด": "View page list and download",
  "ตัวปรับขนาด": "Resize handle",
  "ตัดแยกหน้าในเครื่องคุณ 100% • ไฟล์ไม่ถูกส่งขึ้นเซิร์ฟเวอร์": "Split pages on-device 100% • Files never uploaded to server",
  "ตำแหน่งกล่อง": "Box position",
  "ตรวจชื่อและดาวน์โหลด": "Review names & download",
  "ต้องใส่รหัส": "Password required",
  "ต้นแบบ": "Template",
  "ถ้าเอกสารมีหน้าจำนวนมาก แนะนำให้เลือกเฉพาะหน้าที่ต้องการ เพื่อความรวดเร็ว": "For large documents, selecting specific pages is recommended for speed.",
  "ถูกลบไป": "Deleted",
  "ถูกหมุน": "Rotated",
  "ถ่ายภาพ": "Capture photo",
  "บวมขอบ (Padding)": "Padding",
  "บันทึก PDF ที่ปิดข้อมูลแล้ว": "Save redacted PDF",
  "บันทึกลายเซ็นนี้ไว้ใช้ครั้งหน้า": "Save this signature for next time",
  "บีบอัด PDF": "Compress PDF",
  "บีบอัด PDF ออนไลน์ ฟรี — ลดขนาดไฟล์ PDF ให้เล็กลง คุณภาพยังชัด | krismekriss": "Compress PDF Online — Reduce PDF File Size | krismekriss",
  "บีบอัดในเครื่องคุณ 100% • ไฟล์ไม่ถูกส่งขึ้นเซิร์ฟเวอร์": "100% on-device compression • Files never sent to server",
  "บีบอัด PDF และรูปภาพ ออนไลน์ ฟรี — ลดขนาดไฟล์ให้เล็กลง | krismekriss": "Compress PDF & Images Online — Free File Compressor | krismekriss",
  "บีบอัด PDF และรูปภาพ": "Compress PDF & Images",
  "บีบอัดไฟล์": "Compress files",
  "บีบอัด PDF หรือรูปภาพ": "Compress PDF or images",
  "ลากไฟล์ PDF หรือรูปภาพมาวางที่นี่": "Drop PDF or image files here",
  "เลือกไฟล์": "Choose files",
  "ไม่พบไฟล์ PDF หรือรูปภาพที่รองรับ": "No supported PDF or image files found",
  "รูปภาพ • ": "Image • ",
  "กำลังบีบอัด": "Compressing",
  "⚠ อ่านไฟล์ไม่ได้": "⚠ Unable to read file",
  "กำลังโหลดพรีวิว…": "Loading preview…",
  "ปรับข้อความ ขนาด หรือความโปร่งใส แล้วดูผลได้ทันที": "Adjust text, size, or opacity to see results instantly",
  "ปรับขอบ": "Adjust crop",
  "ปรับขอบ 4 ด้าน": "Adjust 4 corners",
  "ปิดทับแบบถมดำถาวร": "Permanent black redact",
  "ปิดทับแบบถมขาว": "Whiteout box",
  "ปิดทับเฉพาะคำที่ตรงกันทั้งหมด (Match whole word)": "Match whole word only",
  "ปิดทั้งหน้านี้": "Redact entire page",
  "ปิดเฉพาะหน้าที่ระบุ": "Redact specified pages only",
  "ปลดล็อก PDF ออนไลน์ ฟรี — ถอดรหัสผ่านและลบข้อจำกัดเอกสาร PDF | krismekriss": "Unlock PDF Online — Remove Password & Restrictions | krismekriss",
  "ปลดล็อกในเครื่องคุณ 100% • รหัสผ่านไม่ถูกส่งออกไปไหนทั้งสิ้น": "100% on-device unlock • Passwords never leave your device",
  "พรีวิวการครอบตัด": "Crop preview",
  "พรีวิวตัวอย่างผลลัพธ์": "Result preview",
  "พรีวิวภาพถ่าย": "Photo preview",
  "พรีวิวภาพถ่าย / ปรับขอบ": "Photo preview / Adjust crop",
  "พรีวิวภาพพร้อมลายน้ำ": "Preview with watermark",
  "พรีวิวภาพเอกสาร": "Document preview",
  "พรีวิวภาพและขอบเอกสาร": "Preview image and edges",
  "พรีวิวผลการเปรียบเทียบ": "Comparison preview",
  "พรีวิวผลลัพธ์": "Result preview",
  "พรีวิวและดาวน์โหลด": "Preview & download",
  "พรีวิวและดาวน์โหลด PDF": "Preview & download PDF",
  "พอดีความกว้าง": "Fit width",
  "พอดีหน้า": "Fit to page",
  "พิมพ์ชื่อ หรือข้อความตรงนี้": "Type your name or text here",
  "พิมพ์รหัสผ่านที่นี่ (ถ้ามี)": "Type password here (if any)",
  "ภาพตัวอย่างหน้าเอกสารสำหรับครอบตัด": "Document page preview for cropping",
  "ภาพตัวอย่างหน้าเอกสารพร้อมลายน้ำ": "Document page preview with watermark",
  "ภาษาของเอกสาร": "Document language",
  "มุมมองตาราง": "Grid view",
  "มุมมองรายการ": "List view",
  "ยกเลิก": "Cancel",
  "ยังไม่ได้ครอบตัด — ครอบคลุมทั้งหน้า": "Not cropped yet — full page is used",
  "ยังไม่ได้เลือกวัตถุ": "No object selected",
  "ยังไม่ได้เลือกหน้า": "No page selected",
  "ยังไม่มีลายเซ็นที่บันทึกไว้": "No saved signatures",
  "ยังไม่มีลายเซ็นในเอกสารนี้": "No signatures on this document",
  "ยังไม่มีลายน้ำ": "No watermark yet",
  "ยังไม่มีไฟล์": "No files yet",
  "ยังไม่มีจุดที่ทำเครื่องหมาง": "No areas marked",
  "ลากเมาส์บนหน้ากระดาษ หรือใช้ช่องค้นหาด้านบน": "Drag on the page or use the search field above",
  "วางไฟล์ PDF ต้นฉบับ": "Drop the original PDF",
  "วางไฟล์ PDF ที่แก้ไขแล้ว": "Drop the edited PDF",
  "ลากไฟล์มาวาง หรือกดปุ่มด้านล่าง": "Drag a file here or use the button below",
  "ไม่มีการอัปโหลดขึ้นเซิร์ฟเวอร์": "No files are uploaded to a server",
  "พร้อมใช้งาน — ลากไฟล์ PDF หรือกดเลือกไฟล์": "Ready — drop a PDF or choose a file",
  "พรีวิวการหมุน": "Rotation preview",
  "เลือกหน้าที่ต้องการหมุนก่อน — ภาพจะหมุนให้เห็นทันที": "Select pages to rotate — the preview updates instantly",
  "↻ หมุน 90°": "↻ Rotate 90°",
  "รวมทุกช่วงเป็นไฟล์ PDF เดียว": "Merge all ranges into a single PDF",
  "รวมหลายไฟล์เป็นเล่มเดียว • ประมวลผลในเครื่องคุณ 100%": "Combine multiple files into one • 100% processed on-device",
  "รวมไฟล์ PDF ออนไลน์ ฟรี — รวมเอกสาร PDF หลายไฟล์เป็นไฟล์เดียว | krismekriss": "Merge PDF Online — Combine Multiple PDF Files | krismekriss",
  "ระดับการบีบอัด": "Compression level",
  "ระดับคุณภาพ": "Quality level",
  "ระบุหน้าที่ต้องการ": "Specify page range",
  "รีเซ็ตกรอบ": "Reset box",
  "รูปภาพ:": "Image:",
  "ลดขนาดไฟล์": "Reduce file size",
  "ลบหน้า PDF": "Delete PDF pages",
  "ลบหน้า PDF ออนไลน์ ฟรี": "Delete PDF Pages Online — Free Tool",
  "ลบหน้าที่เลือก": "Delete selected pages",
  "ลบหน้านี้": "Delete this page",
  "ลากกรอบบนตัวอย่างเพื่อกำหนดพื้นที่ครอบตัด": "Drag a box on the preview to set the crop area",
  "ลากการ์ดเพื่อสลับลำดับ": "Drag cards to reorder",
  "ลากรูปภาพมาวางที่นี่": "Drop images here",
  "ลากเพื่อครอบตัด": "Drag to crop",
  "ลากไฟล์ PDF ที่ล็อกมาวางที่นี่": "Drop locked PDF files here",
  "ลากไฟล์ PDF มาวางที่นี่": "Drop your PDF here",
  "ล้าง": "Clear",
  "ล้างการค้นหา": "Clear search",
  "ล้างที่เลือก": "Clear selection",
  "ล้างทั้งหมด": "Clear all",
  "ล้างหน้านี้": "Clear this page",
  "ลายเซ็นที่บันทึกไว้": "Saved signatures",
  "ลายเซ็นในเอกสาร": "Signatures on document",
  "วาดด้วยมือ": "Freehand drawing",
  "วางลงเอกสาร": "Place on document",
  "วางไฟล์ PDF ที่นี่": "Drop your PDF here",
  "วัตถุที่เพิ่ม": "Added objects",
  "สลับไฟล์เดิม/ใหม่": "Swap Old/New files",
  "สแกนเอกสาร": "Scan document",
  "สแกนเอกสารเป็น PDF": "Scan Document to PDF",
  "สแกนเอกสารเป็น PDF ออนไลน์ ฟรี — ใช้กล้องถ่ายเอกสารแบบ Lens": "Scan to PDF Online — Camera Document Scanner | krismekriss",
  "สำหรับใช้งานส่วนบุคคล (Personal Use Only):": "For Personal Use Only:",
  "สี": "Color",
  "สีกล่องปิดทับ": "Redaction box color",
  "หน้าที่แก้ไข": "Edited pages",
  "หน้าก่อนหน้า": "Previous page",
  "หน้าต้นฉบับ": "Original pages",
  "หน้าถัดไป": "Next page",
  "หน้าทั้งหมดตอนนี้": "Current pages",
  "หน้าแรก": "Home",
  "หน้า – / –": "Page – / –",
  "หมุน 90°": "Rotate 90°",
  "หมุนทุกหน้าขวา 90°": "Rotate all pages right 90°",
  "หมุนหน้า PDF": "Rotate PDF pages",
  "หมุนหน้า PDF ออนไลน์ ฟรี": "Rotate PDF Pages Online — Free Tool",
  "หมุนหน้าที่เลือก": "Rotate selected pages",
  "หมายเหตุ:": "Note:",
  "หยุดกล้อง": "Stop camera",
  "หลังประมวลผล": "After processing",
  "อัปโหลด": "Upload",
  "อัปโหลดรูปลายเซ็นหรือตราประทับ": "Upload signature image or stamp",
  "อ่านข้อกำหนดทางกฎหมาย": "Read legal terms",
  "เอกสารขาวดำ": "Black & white document",
  "เอกสารสี": "Color document",
  "เอาไฟล์ออก": "Remove file",
  "เขียนด้วยลายมือ": "Handwritten",
  "เซ็น PDF ออนไลน์ ฟรี — เพิ่มลายเซ็นอิเล็กทรอนิกส์ในเอกสาร PDF | krismekriss": "Sign PDF Online — Add Electronic Signature to PDF | krismekriss",
  "เซ็นเอกสาร PDF": "Sign PDF document",
  "เซ็นในเครื่องคุณ 100% • ไฟล์ไม่ถูกส่งขึ้นเซิร์ฟเวอร์": "100% on-device signing • Files never leave your browser",
  "เติมข้อความ": "Add text",
  "เต็มหน้า": "Fill page",
  "เปลี่ยนไฟล์": "Change file",
  "เปิดกล้อง": "Open camera",
  "เปิดกล้องเพื่อสแกนเอกสาร": "Open camera to scan document",
  "เปิดเมนูเครื่องมือ": "Open tool menu",
  "เพิ่มข้อความ": "Add text",
  "เพิ่มข้อความ รูปภาพ ลายเซ็น ไฮไลต์ • ทำงานในเครื่องคุณ 100%": "Add text, images, signatures, highlights • 100% on-device",
  "เพิ่มภาพจากเครื่อง": "Add image from device",
  "เพิ่มรูปภาพ": "Add image",
  "เพิ่มรูปภาพ (ย่อ/ขยาย/หมุนได้)": "Add image (resize/rotate)",
  "เพิ่มไฟล์": "Add file",
  "เพิ่มไฟล์ PDF": "Add PDF file",
  "เมนู": "Menu",
  "เมนูหลัก": "Main navigation",
  "เรียงกลับตามลำดับเดิม": "Reset to original order",
  "เรียงตามชื่อ A-Z": "Sort A-Z",
  "เริ่มใหม่": "Start over",
  "เลือก / ลากย้าย": "Select / Move",
  "เลือกต้นแบบและพื้นที่": "Select template and area",
  "เลือกฟอนต์ลายเซ็น": "Choose signature font",
  "เลือกภาพจากเครื่อง": "Choose image from device",
  "เลือกหน้า": "Select pages",
  "เลือกหน้าที่ต้องการ": "Select desired pages",
  "เลือกหน้าที่ต้องการลบ": "Select pages to delete",
  "เลือกหน้าที่ต้องการหมุน": "Select pages to rotate",
  "เลือกทั้งหมด": "Select all",
  "เลือกไฟล์ PDF": "Choose PDF file",
  "เลือกไฟล์ PDF เพื่อเริ่มต้น": "Choose a PDF file to get started",
  "เลือกไฟล์รูปภาพ": "Choose image files",
  "เลือกแล้ว 0 หน้า": "0 pages selected",
  "เลื่อนหน้าจอพร้อมกัน": "Sync scrolling",
  "แยกทุกหน้า": "Split all pages",
  "แยกทุก ๆ กี่หน้า": "Split every N pages",
  "แยกไฟล์ PDF ออนไลน์ ฟรี — ตัดแยกหน้า PDF หรือบันทึกเป็นหลายไฟล์ | krismekriss": "Split PDF Online — Extract or Split PDF Pages | krismekriss",
  "แนวนอน": "Landscape",
  "แนวตั้ง": "Portrait",
  "แปลง PDF เป็น PowerPoint": "Convert PDF to PowerPoint",
  "แปลง PDF เป็น PowerPoint ออนไลน์ ฟรี": "Convert PDF to PowerPoint Online — Free Tool",
  "แปลง PDF เป็น Word หรือ Excel": "Convert PDF to Word or Excel",
  "แปลง PDF เป็น Word หรือ Excel ออนไลน์ ฟรี": "Convert PDF to Word or Excel Online — Free Tool",
  "แปลง PDF เป็นรูปภาพ": "Convert PDF to images",
  "แปลง PDF เป็นรูปภาพ JPG/PNG ออนไลน์ ฟรี": "Convert PDF to Images JPG/PNG Online — Free Tool",
  "แปลงเอกสาร": "Convert document",
  "แปลงเป็น PDF": "Convert to PDF",
  "แปลงเป็น PowerPoint": "Convert to PowerPoint",
  "แปลงเป็นรูปภาพ": "Convert to images",
  "แปลงรูปภาพเป็น PDF ออนไลน์ ฟรี — สร้าง PDF จาก JPG PNG WebP | krismekriss": "Convert Images to PDF Online — JPG, PNG, WebP to PDF | krismekriss",
  "แปลงรูปภาพเป็น PDF ในเครื่องคุณ 100% • ไฟล์ไม่ถูกส่งขึ้นเซิร์ฟเวอร์": "Convert images to PDF on-device • Files never sent to server",
  "รูปภาพเป็น PDF": "Image to PDF",
  "เปรียบเทียบ PDF ออนไลน์ ฟรี — ตรวจสอบความแตกต่างระหว่างเอกสารสองไฟล์ | krismekriss": "Compare PDF Online — Side-by-side Document Difference Checker | krismekriss",
  "เปรียบเทียบการเปลี่ยนแปลงของข้อความระหว่างไฟล์ PDF สองไฟล์ พร้อมไฮไลต์ตำแหน่งที่เปลี่ยนบนหน้าเอกสารจริง": "Compare text changes between two PDF files with highlighted diffs on actual pages",
  "เปรียบเทียบภาพซ้อนทับ": "Overlay comparison",
  "เข้ารหัส PDF": "Encrypt PDF",
  "เห็นรูปครบ ไม่ตัด ไม่ครอบ": "Show full image without cropping",
  "ใช้กรอบนี้กับทุกหน้า": "Apply this box to every page",
  "ใช้รหัสเดียวกันทุกไฟล์": "Use same password for all files",
  "ซ่อมและบันทึก PDF": "Repair and save PDF",
  "ซ่อมไฟล์ PDF": "Repair PDF file",
  "ซ่อมไฟล์ PDF ออนไลน์ ฟรี": "Repair PDF Online — Free Tool",
  "ตั้งชื่อ PDF หลายไฟล์อัตโนมัติ": "Auto Rename Multiple PDF Files",
  "ตั้งชื่อ PDF หลายไฟล์อัตโนมัติ — PDF Tools": "Auto Rename PDF Online — Free PDF Tools",
  "ตั้งชื่อทุกไฟล์": "Rename all files",
  "ตั้งรหัสผ่าน PDF": "Protect PDF with password",
  "ตั้งรหัสผ่าน PDF — Protect PDF ออนไลน์ ฟรี": "Protect PDF with Password Online — Free Tool",
  "ใส่ลายน้ำ": "Add watermark",
  "ใส่ลายน้ำ PDF": "Watermark PDF",
  "ใส่ลายน้ำ PDF ออนไลน์ ฟรี — Watermark PDF": "Watermark PDF Online — Free Tool",
  "ใส่เลขหน้า": "Add page numbers",
  "ใส่เลขหน้า PDF": "Add Page Numbers to PDF",
  "ใส่เลขหน้า PDF ออนไลน์ ฟรี — Add Page Numbers": "Add Page Numbers to PDF Online — Free Tool",
  "เดิม": "Old",
  "ใหม่": "New",
  "ไฟล์ PDF": "PDF files",
  "ไฟล์ของคุณ": "Your files",
  "ไฟล์ต้นฉบับ (เดิม)": "Original file (Old)",
  "ไฟล์ที่แก้ไข (ใหม่)": "Modified file (New)",
  "ไฟล์ประมวลผลในเบราว์เซอร์ ไม่มีการอัปโหลด": "Files are processed in your browser and never uploaded",
  "ไฟล์และรหัสผ่านประมวลผลในเบราว์เซอร์ รหัสผ่านไม่ถูกส่งออกจากเครื่อง": "Files and passwords processed in your browser. Passwords never leave your device.",
  "ไม่ขยายรูป ย่อเฉพาะที่ใหญ่เกินหน้า": "Original size, scale down only if larger than page",
  "ไม่มีรหัสผ่าน": "No password",
  "← กลับไปเลือกเครื่องมือ": "← Back to all tools",
  "← กลับไปเลือกเครื่องมืออื่น": "← Back to other tools",
  "↶ ย้อนกลับ": "↶ Undo",
  "↺ ล้างกรอบ": "↺ Reset box",
  "↺ เริ่มใหม่กับไฟล์อื่น": "↺ Start over with another file",
  "⇄ สลับไฟล์": "⇄ Swap files",
  "✎ วาด": "✎ Draw",
  "✓ เพิ่มหน้านี้": "✓ Add this page",
  "✕ ยกเลิก": "✕ Cancel",
  "⤓ ข้อความ .txt": "⤓ Text (.txt)",
  "⤓ ดาวน์โหลด PDF (ค้นหาได้)": "⤓ Download PDF (Searchable)",
  "⤓ ดาวน์โหลดอีกครั้ง": "⤓ Download again",
  "⤓ ดาวน์โหลดไฟล์": "⤓ Download file",
  "⤓ ดาวน์โหลด PDF": "⤓ Download PDF",
  "✓ เสร็จแล้ว — กดปุ่มดาวน์โหลดไฟล์": "✓ Ready — choose Download file",
  "⧉ คัดลอกข้อความ": "⧉ Copy text",
  "⬆ อัปโหลด": "⬆ Upload",
  "⬛ ปิดทั้งหน้านี้": "⬛ Redact entire page",
  "📄 สร้าง PDF": "📄 Generate PDF",
  "📷 สแกนเอกสารเป็น PDF": "📷 Scan Document to PDF",
  "🗑 เริ่มใหม่": "🗑 Start over",
  "กรอบสีน้ำเงินใช้กับหน้าแรกเท่านั้น และเลือก Text Item ที่มีจุดกึ่งกลางอยู่ในกรอบ\n    หากขนาดหน้า CropBox, Rotation หรือ UserUnit ไม่ตรงกับต้นแบบ ระบบจะข้ามไฟล์นั้น\n    เพื่อไม่ตั้งชื่อจากตำแหน่งที่คลาดเคลื่อน\n    ไฟล์สแกนต้องผ่าน OCR ก่อน และไฟล์เข้ารหัสต้องถอดรหัสก่อนนำเข้า": "The blue box applies to page 1 only, selecting text items whose center falls inside.\nIf CropBox, rotation, or user unit differs from the template, the file will be skipped.\nScanned PDFs require OCR first, and encrypted files must be unlocked beforehand.",
  "กล้องใช้ได้เฉพาะผ่าน HTTPS หรือ localhost หากไม่มีกล้อง ใช้ปุ่ม\n        \"เลือกภาพจากเครื่อง\" ได้": "Camera works only over HTTPS or localhost. If no camera is available, use \"Choose image from device\".",
  "ครั้งแรกจะดาวน์โหลดแพ็กภาษาและเอนจิน (~10–15 MB) และถูกแคชไว้ใช้ต่อไป · อย่าปิดหน้านี้ระหว่างประมวลผล": "First run downloads language packs & engine (~10–15 MB) and caches them locally. Do not close this tab during processing.",
  "จำนวนหน้า": "Total pages",
  "จำนวนหน้ารวม": "Total pages",
  "จำนวนไฟล์": "Total files",
  "จุดที่ทำเครื่องหมางไว้": "Marked areas",
  "จุดที่ปิด": "Redacted areas",
  "จุดที่แตกต่าง": "Differences",
  "ตรวจจับขอบ: ปิด": "Edge detection: Off",
  "ตัวอย่างข้อความที่อ่านได้": "Extracted text preview",
  "ตัวเลือก": "Options",
  "ตั้งค่าการ OCR": "OCR Settings",
  "ตามสัดส่วนภาพ": "Maintain aspect ratio",
  "ต้นฉบับ": "Original",
  "ปรับขอบเอกสาร": "Adjust document borders",
  "ปรับแสง": "Adjust lighting",
  "ปิดกล้อง": "Close camera",
  "ปิดข้อมูลลับแบบถาวร (True Redaction) • ทำงานในเครื่องคุณ 100% ไม่มีไฟล์ออกจากเครื่อง": "Permanent true redaction • 100% on-device, files never leave your browser",
  "ปิดข้อมูลลับใน PDF ออนไลน์ ฟรี — ลบข้อความและข้อมูลสำคัญถาวร (Redact) | krismekriss": "Redact PDF Online — Permanently Remove Sensitive Data | krismekriss",
  "ปิดแบบถาวร ไม่ใช่แค่ทับสี": "Permanent redaction, not just a colored overlay",
  "ผลลัพธ์จะเป็นไฟล์ใหม่ที่": "Result will be a new file that is",
  "พรีวิวภาพหลังครอปและแก้ perspective": "Preview after cropping & perspective correction",
  "พรีวิวลายน้ำ": "Watermark preview",
  "พรีวิวลำดับหน้า": "Page order preview",
  "พรีวิวหลังครอป (รูปนี้จะถูกใส่ใน PDF)": "Cropped preview (this image will be embedded in PDF)",
  "พร้อม Deploy บน Cloudflare Pages / GitHub Pages โดยไม่ต้องมี Backend — ไม่มีค่าใช้จ่าย Server": "Ready to deploy on Cloudflare Pages / GitHub Pages without backend — zero server costs",
  "พร้อมปลดล็อก": "Ready to unlock",
  "พิมพ์ข้อความที่ต้องการปิด ระบบจะค้นทุกหน้าแล้วทำเครื่องหมางกล่องให้อัตโนมัติทุกจุดที่พบ": "Type text to redact. The system will search all pages and automatically mark matching occurrences.",
  "ภาพที่ถ่ายจะไม่ถูกส่งขึ้นเซิร์ฟเวอร์": "Captured photos are never uploaded to any server",
  "ภาพและ PDF ทั้งหมดประมวลผลในเบราว์เซอร์\n        ไม่มีการอัปโหลดขึ้นเซิร์ฟเวอร์": "All images and PDFs are processed in the browser\nNo files uploaded to server",
  "ภาษาข้อความ": "Text language",
  "ภาษาอังกฤษเท่านั้น": "English only",
  "ภาษาไทยเท่านั้น": "Thai only",
  "มีข้อความอยู่แล้ว": "Already contains text",
  "ยกเลิกภาพนี้": "Cancel this photo",
  "ย่อ": "Zoom out",
  "รหัสผ่านของไฟล์ PDF": "PDF file password",
  "รองรับไฟล์ PDF ประมวลผลในเครื่องของคุณ": "PDF only — processed right on your device",
  "ระบบจะลองรหัสนี้กับไฟล์ที่ยังไม่ได้กรอกรหัสเฉพาะของตัวเอง": "This password will be tried on files without an individual password",
  "รายการไฟล์ PDF": "PDF file list",
  "รีเซ็ตขอบ": "Reset crop",
  "ลากจุด 4 มุมให้ตรงขอบกระดาษ แล้วเลือกฟิลเตอร์": "Drag the 4 corner handles to align with document edges, then select a filter",
  "ลากบนหน้าเอกสารเพื่อสร้างกรอบใหม่ หรือลากมุม/ขอบของกรอบเพื่อปรับขนาด": "Drag on the page to create a new box, or drag handles to resize.",
  "ลากวงกลม ↻ ด้านบนเพื่อหมุน · ลากไฟล์รูปมาวางบนหน้ากระดาษก็ได้ (Shift ขณะลาก = ย่อขยายอิสระ / หมุนละ 15°)": "Drag the top ↻ handle to rotate. Drag images onto the page (Hold Shift = free aspect / 15° snap).",
  "ลายเซ็นในเอกสาร (": "Signatures in document (",
  "วางเอกสารให้อยู่ในกรอบ บนพื้นเรียบ แสงสม่ำเสมอ": "Place document inside the frame on a flat, well-lit surface",
  "สร้าง PDF จากภาพที่ถ่าย": "Create PDF from captured photos",
  "สร้าง Searchable PDF (ฝังข้อความลงไฟล์)": "Create Searchable PDF (embed text layer)",
  "ส่งออกข้อความที่เลือกได้เท่านั้น ไม่คงเลย์เอาต์เดิม ไฟล์สแกนภาพต้อง OCR ก่อน": "Exports selectable text only; original layout not preserved. Scanned PDFs require OCR first.",
  "หน้าที่": "Page",
  "หมุน": "Rotate",
  "อย่างน้อย 8 ตัวอักษร": "At least 8 characters",
  "เปิดกล้องหรือเลือกภาพจากเครื่องเพื่อเริ่มสแกน": "Open camera or choose image from device to start scanning",
  "เพิ่มได้หลายไฟล์พร้อมกัน · ใช้ข้อความจากหน้าแรก · ไฟล์ไม่ถูกอัปโหลด": "Add multiple files at once · Uses text from page 1 · Files never uploaded",
  "เริ่ม OCR": "Start OCR",
  "เลือกไฟล์ต้นแบบ ลากเลือกข้อความที่ต้องการใช้ตั้งชื่อ แล้วตรวจผลก่อนดาวน์โหลด ZIP — เอกสารประมวลผลในเบราว์เซอร์ของคุณ": "Choose a template file, drag to select renaming text, and review before downloading ZIP — processed on-device.",
  "เลือกไฟล์ที่ต้องการใช้เป็นต้นแบบ แล้วลากกรอบบนพรีวิว": "Choose template file, then drag a box on the preview",
  "แก้ไข PDF ออนไลน์ ฟรี — เพิ่มข้อความ รูปภาพ ไฮไลต์ และวาดลงบน PDF | krismekriss": "Edit PDF Online — Add Text, Images, Highlight & Draw | krismekriss",
  "แปลงไฟล์ PDF ที่": "Convert PDF files that",
  "และค้นหาข้อความได้": "and make text searchable",
  "โดยประมาณ 3–15 วินาที/หน้า ขึ้นกับความเร็วเครื่องและ DPI ที่เลือก": "Approx. 3–15 sec/page depending on device speed and chosen DPI",
  "ใช้ , คั่นหน้า และ - สำหรับช่วงหน้า เช่น 1,3,5-9": "Use commas for pages and dashes for ranges, e.g. 1,3,5-9",
  "ใช้เฉพาะกับไฟล์ที่คุณเป็นเจ้าของหรือได้รับอนุญาตอย่างถูกต้องตามกฎหมายเท่านั้น เครื่องมือนี้ต้องใช้รหัสผ่านที่ถูกต้องเพื่อถอดรหัส ไม่ใช่เครื่องมือเจาะรหัสผ่าน (Cracking) ผู้พัฒนาไม่รับผิดชอบต่อการนำไปใช้ในทางที่ผิดกฎหมาย": "For legally owned or authorized files only. Requires correct password for decryption; this is not a cracking tool. Developer bears no liability for misuse.",
  "ให้กลายเป็น": "into",
  "ไทย + อังกฤษ (แนะนำ)": "Thai + English (Recommended)",
  "— OCR ทั้งหมดทำงานบนเบราว์เซอร์ของคุณ": "— All OCR processing runs inside your browser",
  "— ข้อความใต้กล่องจะถูกลบออกจากไฟล์จริง\n      คัดลอก/ค้นหาไม่ได้อีก และเมทาดาตาของเอกสารถูกล้างทั้งหมด": "— Text under redacted boxes is permanently removed from the file.\nIt cannot be copied/searched again, and document metadata is completely scrubbed.",
  "ℹ️ คลิกบนหน้ากระดาษเพื่อวางวัตถุ · ลากเพื่อย้าย · ลากมุมขวาล่าง = ย่อ/ขยาย ·": "ℹ️ Click page to place object · Drag to move · Bottom-right corner = resize ·",
  "ℹ️ ต้องการเปลี่ยนลำดับไฟล์ ให้ลากการ์ดสลับตำแหน่งได้เลย หรือกดปุ่ม ‹ › ใต้การ์ด": "ℹ️ Drag cards to reorder files, or use ‹ › buttons under each card",
  "ℹ️ ลากการ์ดหน้าใดก็ได้เพื่อสลับตำแหน่ง · ชี้ที่การ์ดจะมีปุ่มหมุน / ทำสำเนา / ลบหน้า": "ℹ️ Drag any page card to reorder · Hover card for rotate / duplicate / delete buttons",
  "ℹ️ ลากไฟล์ PDF สองไฟล์วางในช่องซ้าย-ขวา (หรือกดเลือกไฟล์) ระบบจะประมวลผลทั้งหมดในเบราว์เซอร์ของคุณ ไม่มีการอัปโหลดไฟล์ขึ้นเซิร์ฟเวอร์": "ℹ️ Drop two PDF files into left & right panes. Processed entirely in browser, no server upload.",
  "ℹ️ ไฟล์ที่ขึ้นแม่กุญแจ 🔒 ให้กรอกรหัสผ่านในช่องใต้การ์ด แล้วกดปุ่มปลดล็อกได้เลย": "ℹ️ For files with 🔒 lock icon, enter password below card and click unlock",
  "ไฟล์ที่ขึ้นแม่กุญแจ": "For files showing a lock icon",
  "ให้กรอกรหัสผ่านในช่องใต้การ์ด แล้วกดปุ่มปลดล็อกได้เลย": "enter the password below the file card, then choose Unlock",
  "ต้องการเปลี่ยนลำดับไฟล์ ให้ลากการ์ดสลับตำแหน่งได้เลย หรือกดปุ่ม ‹ › ใต้การ์ด": "To reorder files, drag the cards or use the ‹ › buttons below them",
  "♾️ ฟรี ไม่จำกัดจำนวนไฟล์": "♾️ Free, unlimited files",
  "⚠️ การเปรียบเทียบจะจับคู่ไฟล์ทีละหน้า (หน้าที่ 1 กับ 1, 2 กับ 2, …) เหมาะกับเอกสารที่มีโครงสร้างหน้าใกล้เคียงกัน เช่น ใบแจ้งยอด สัญญา หรือรายงานฉบับแก้ไข": "⚠️ Compares files page-by-page (1 to 1, 2 to 2, …). Best for documents with similar layouts like statements, contracts, or drafts.",
  "🇹🇭 รองรับภาษาไทย + อังกฤษ": "🇹🇭 Supports Thai + English",
  "🔍 เปิดไฟล์ผลลัพธ์เพื่อตรวจสอบ": "🔍 Open result file to inspect",
  "🔐 ไฟล์นี้ถูกป้องกันด้วยรหัสผ่าน — กรอกรหัสผ่านเพื่อถอดรหัส": "🔐 This file is password protected — enter password to decrypt",
  "🔒 ตรวจทานว่าปิดครบทุกจุดก่อนส่งเอกสารที่มีข้อมูลส่วนบุคคล": "🔒 Double-check all sensitive areas before sharing personal documents",
  "🔒 ประมวลผลในเบราว์เซอร์ 100%": "🔒 100% On-device processing",
  "🔒 เอกสารของคุณไม่เคยออกจากเครื่อง": "🔒 Your documents never leave your device",
  "🔒 ไฟล์ของคุณไม่ถูกส่งขึ้นเซิร์ฟเวอร์ใด ๆ — ประมวลผลทั้งหมดในเครื่องคุณ": "🔒 Files never sent to any server — processed 100% on your device",
  "🔓 รองรับไฟล์ที่มีรหัสผ่าน": "🔓 Supports password-protected files",
  "เครื่องมือ PDF": "PDF tool",
  "เช่น Invoice-": "e.g. Invoice-",
  "เครื่องมือจัดการ PDF": "PDF Management Tools",
  "เป็นส่วนตัว:": "Private:",
  "เข้าสู่ระบบ": "Log In",
  "สมัครสมาชิก": "Sign Up",
  "หรือลากไฟล์ PDF มาวางที่นี่": "or drop PDF files here",
  "สแกนหรือเป็นรูปภาพ": "Scanned or image-based",
  "หน้าที่ถูกปิด": "Redacted pages",
  "เช่น เลขบัญชี 421-197698-3 หรือชื่อ-นามสกุล": "e.g. Account number 421-197698-3 or Full Name",
  "สีที่ใช้ปิด": "Redaction color",
  "หน้าที่มีกล่องจะถูกแปลงเป็นภาพความละเอียดสูง (ข้อความส่วนที่เหลือจะคัดลอกไม่ได้ —\n        เพื่อความปลอดภัย) ส่วนหน้าที่ไม่มีกล่องจะถูกคงไว้เดิม 100%": "Pages with redactions are rasterized to high-res images (remaining text non-selectable for security). Pages without redactions remain 100% original.",
  "หน้าที่สแกนแล้ว": "Scanned pages",
  "เป็นส่วนตัว 100%:": "100% Private:",
  "หรือ": "or",
  "เทา": "Gray",
  "เปิดกล้อง วางกระดาษในกรอบ ระบบตรวจจับขอบเอง ปรับขอบได้ เพิ่มฟิลเตอร์ขาวดำ แล้วรวมทุกหน้าเป็น PDF —\n        ทำงานในเครื่อง 100%": "Open camera, place paper in frame, auto-detect edges, adjust crop, add B&W filter, and combine into PDF — 100% on-device",
  "เช่น 1,3,5-9,12": "e.g. 1,3,5-9,12"
};

  Object.assign(EN, {
    "🔑 สร้างรหัสผ่าน (Gen Pass)": "🔑 Password Generator",
    "สร้างรหัสผ่าน (Gen Pass)": "Password Generator",
    "🔒 รองรับไฟล์ที่มีรหัสผ่าน": "🔒 Supports password-protected files",
    "🔒 เอกสารของคุณไม่เคยออกจากเครื่อง — All OCR processing runs inside your browser": "🔒 Your documents never leave your device — all OCR processing runs inside your browser",
    "เอกสารของคุณไม่เคยออกจากเครื่อง": "Your documents never leave your device",
    "คลิกบนหน้ากระดาษเพื่อวางวัตถุ · ลากเพื่อย้าย · ลากมุมขวาล่าง = ย่อ/ขยาย ·": "Click the page to place an object · Drag to move · Drag the bottom-right corner to resize ·",
    "ตรวจทานว่าปิดครบทุกจุดก่อนส่งเอกสารที่มีข้อมูลส่วนบุคคล": "Double-check that every sensitive area is redacted before sharing the document",
    "สร้าง QR Code ในเบราว์เซอร์ ไม่มีการอัปโหลด": "QR codes are created in your browser. Nothing is uploaded.",
    "เครื่องมือเสริม": "Extras",
    "ประมวลผลในเบราว์เซอร์ 100%": "100% processed in your browser",
    "ฟรี ไม่จำกัดจำนวนไฟล์": "Free, unlimited files",
    "รองรับไฟล์ที่มีรหัสผ่าน": "Supports password-protected files",
    "📖 วิธีใช้งาน ตั้งชื่อ PDF อัตโนมัติจากเนื้อหา": "📖 How to automatically name PDFs from their contents",
    "เลือกหรือลากไฟล์ PDF หลายไฟล์มาวางในพื้นที่ทำงาน": "Select or drag multiple PDF files into the workspace",
    "ระบบจะใช้เทคโนโลยีอ่านข้อความในหน้าแรกของแต่ละไฟล์เพื่อค้นหาชื่อเอกสารหรือหัวเรื่อง": "The tool reads each file's first page to identify its document name or title",
    "ตรวจสอบชื่อไฟล์ใหม่ที่ระบบแนะนำ และปรับแต่งรูปแบบได้ตามต้องการ": "Review the suggested filenames and customize the format as needed",
    "กดดาวน์โหลดไฟล์ทั้งหมดที่มีชื่อใหม่อย่างเป็นระเบียบรวมเป็นไฟล์ ZIP": "Download all renamed files together in an organized ZIP archive",
    "ความเป็นส่วนตัว 100% ประมวลผลในเครื่อง": "100% private — processed on your device",
    "ประหยัดเวลาในการจัดการเอกสารจำนวนมาก ด้วยการตั้งชื่อไฟล์ PDF หลายไฟล์พร้อมกันโดยอัตโนมัติจากข้อความหรือหัวเรื่องที่อยู่ในเอกสาร เช่น ใบแจ้งหนี้ ใบเสร็จ หรือรายงาน": "Save time managing large document collections by automatically naming multiple PDFs from text or headings in the documents, such as invoices, receipts, and reports.",
    "เอกสารทั้งหมดของคุณจะถูกประมวลผลผ่าน WebAssembly ภายในหน่วยความจำของเว็บเบราว์เซอร์เท่านั้น ปราศจากการส่งข้อมูลขึ้นสู่เซิร์ฟเวอร์ภายนอก มั่นใจได้ในความปลอดภัยของข้อมูลความลับสูงสุด": "Your documents are processed with WebAssembly only in your browser's memory. Nothing is sent to external servers, helping keep confidential information secure.",
    "❓ คำถามที่พบบ่อย (FAQ)": "❓ Frequently asked questions (FAQ)",
    "ระบบตั้งชื่อไฟล์จากส่วนใดของเอกสาร?": "Which part of a document is used to name the file?",
    "ระบบจะวิเคราะห์ข้อความสำคัญในหน้าแรก เช่น หัวข้อเอกสาร หมายเลขใบเสร็จ หรือวันที่ เพื่อตั้งเป็นชื่อไฟล์ที่เข้าใจง่าย": "The tool analyzes key text on the first page, such as the document title, receipt number, or date, to create a clear filename.",
    "รองรับการประมวลผลไฟล์พร้อมกันหลายไฟล์หรือไม่?": "Can I process multiple files at once?",
    "รองรับการประมวลผลแบบ Batch processing หลายไฟล์พร้อมกันได้อย่างรวดเร็วในเครื่องของคุณ": "Yes. Batch-process multiple files quickly on your own device.",
    "สามารถดาวน์โหลดไฟล์ทั้งหมดได้อย่างไร?": "How do I download all the files?",
    "ระบบจะรวมไฟล์ทั้งหมดที่มีชื่อใหม่เข้าเป็นไฟล์ ZIP ให้คุณดาวน์โหลดได้ในคลิกเดียว": "All renamed files are bundled into a ZIP archive that you can download with one click.",
    "ลากไฟล์ PDF สองไฟล์วางในช่องซ้าย-ขวา (หรือกดเลือกไฟล์) ระบบจะประมวลผลทั้งหมดในเบราว์เซอร์ของคุณ ไม่มีการอัปโหลดไฟล์ขึ้นเซิร์ฟเวอร์": "Drop two PDF files into the left and right panels, or choose them with the file pickers. Everything is processed in your browser; no files are uploaded.",
    "การเปรียบเทียบจะจับคู่ไฟล์ทีละหน้า (หน้าที่ 1 กับ 1, 2 กับ 2, …) เหมาะกับเอกสารที่มีโครงสร้างหน้าใกล้เคียงกัน เช่น ใบแจ้งยอด สัญญา หรือรายงานฉบับแก้ไข": "The comparison matches pages by position (page 1 with 1, 2 with 2, and so on). It works best for documents with similar page structures, such as statements, contracts, or revised reports.",
    "📖 วิธีใช้งาน เปรียบเทียบเอกสาร PDF": "📖 How to compare PDF documents",
    "เลือกไฟล์ PDF ไฟล์ที่ 1 (เอกสารต้นฉบับ)": "Choose PDF 1 (original document)",
    "เลือกไฟล์ PDF ไฟล์ที่ 2 (เอกสารฉบับแก้ไข)": "Choose PDF 2 (revised document)",
    "ระบบจะทำการตรวจจับและไฮไลต์จุดที่แตกต่างระหว่างสองไฟล์": "The tool detects and highlights differences between the two files",
    "ตรวจสอบจุดแก้ไข ข้อความที่ถูกตัดออก หรือเนื้อหาที่เพิ่มเข้ามา": "Review edits, removed text, and added content",
    "ตรวจสอบความแตกต่างระหว่างร่างเอกสาร สัญญา หรือไฟล์แก้ไขสองเวอร์ชัน เพื่อค้นหาจุดเปลี่ยนแปลงได้อย่างแม่นยำ ไม่พลาดทุกรายละเอียดสำคัญ": "Compare document drafts, contracts, or two file versions to find changes accurately without missing important details.",
    "ระบบตรวจจับความแตกต่างประเภทใดบ้าง?": "What kinds of differences can it detect?",
    "สามารถตรวจจับความเปลี่ยนแปลงของตัวอักษร ข้อความ โครงสร้าง และองค์ประกอบภาพในแต่ละหน้า": "It can detect changes to characters, text, page structure, and visual elements.",
    "เหมาะสำหรับการตรวจสอบเอกสารประเภทใด?": "What types of documents is it suited for?",
    "เหมาะอย่างยิ่งสำหรับร่างสัญญา ข้อตกลงทางกฎหมาย เอกสารราชการ และงานวิจัย": "It is especially useful for contract drafts, legal agreements, official documents, and research.",
    "เอกสารทั้งสองไฟล์ปลอดภัยหรือไม่?": "Are both files kept private?",
    "การเปรียบเทียบทำงานบนหน่วยความจำของเบราว์เซอร์ ปลอดภัยและเป็นความลับ 100%": "The comparison runs in your browser's memory. Your files stay private on your device.",
    "📖 วิธีใช้งาน บีบอัดลดขนาด PDF และรูปภาพ": "📖 How to compress PDFs and images",
    "เลือกไฟล์ PDF หรือไฟล์รูปภาพ (JPG, PNG, WebP) ที่ต้องการย่อขนาด": "Choose a PDF or image (JPG, PNG, or WebP) to compress",
    "เลือกระดับการบีบอัดตามต้องการ (บีบอัดสูง คุณภาพสมดุล หรือคุณภาพสูง)": "Choose a compression level: smaller file, balanced, or higher quality",
    "กดปุ่มประมวลผล ระบบจะลดขนาดไฟล์ลงทันทีในเครื่องของคุณ": "Start processing to reduce the file size on your device",
    "ตรวจสอบขนาดไฟล์ที่ลดลงและกดปุ่มดาวน์โหลดไฟล์": "Check the reduced file size, then download the file",
    "ลดขนาดไฟล์ PDF ให้เล็กลงเพื่อความสะดวกในการส่งอีเมลหรืออัปโหลดเข้าระบบ โดยยังคงรักษาความคมชัดของข้อความและรูปภาพไว้อย่างเหมาะสม": "Reduce PDF file sizes for easier emailing or uploading while preserving clear text and images.",
    "ขนาดไฟล์ลดลงได้มากน้อยเพียงใด?": "How much smaller will my file be?",
    "โดยทั่วไปสามารถลดขนาดได้ตั้งแต่ 30% ถึงกว่า 80% ขึ้นอยู่กับโครงสร้างและภาพในไฟล์ต้นฉบับ": "Files can often be reduced by 30% to over 80%, depending on the original content and images.",
    "ตัวหนังสือในเอกสารจะยังอ่านชัดเจนหรือไม่?": "Will the text remain clear?",
    "ตัวหนังสือที่เป็นข้อความดิจิทัลจะยังคงคมชัดสมบูรณ์แบบ เพราะการบีบอัดเน้นจัดการพื้นที่รูปภาพและข้อมูลซ้ำซ้อน": "Digitally encoded text remains crisp; compression focuses on image data and redundant content.",
    "รองรับการบีบอัดรูปภาพด้วยหรือไม่?": "Can I compress images too?",
    "รองรับทั้งไฟล์เอกสาร PDF และไฟล์รูปภาพทั่วไป เช่น JPG, PNG และ WebP": "Yes. It supports PDFs and common image formats such as JPG, PNG, and WebP.",
    "นำเข้ารูปภาพ → เลือกหน้าที่จะครอบ": "Import photos → choose pages to crop",
    "ถ่ายรูปมาแล้วติดฉากหลัง? เลือกรูปที่ต้องการ ติ๊กหน้าที่จะครอบ": "Have photos with unwanted backgrounds? Choose images and select the pages to crop.",
    "ครอบให้สวยงาม แล้วเลือกดาวน์โหลด PDF หรือไปเซ็นต่อได้เลย": "Crop the images, then download a PDF or continue to sign it.",
    "เลือกรูปภาพ": "Choose images",
    "รูปภาพ → ครอบ → PDF": "Image → Crop → PDF",
    "ขั้นตอนที่ 1: เลือกหน้าที่จะครอบ": "Step 1: Choose pages to crop",
    "ติ๊กถูก \"เลือกครอบ\" บนรูปที่ต้องการตัดขอบ แล้วกดปุ่มด้านล่างเพื่อไปครอบทีละหน้า": "Check “Select to crop” on each image, then use the button below to crop the selected pages one by one.",
    "ติ๊กถูก": "Check",
    "\"เลือกครอบ\"": "\"Select to crop\"",
    "บนรูปที่ต้องการตัดขอบ แล้วกดปุ่มด้านล่างเพื่อไปครอบทีละหน้า": "on each image you want to crop, then use the button below to crop the selected pages one by one.",
    "ไปครอบหน้าที่เลือก (0)": "Crop selected pages (0)",
    "ขนาดหน้า PDF": "PDF page size",
    "สร้าง PDF เพื่อเลือกขั้นตอนถัดไป ➜": "Create PDF and continue ➜",
    "📖 วิธีใช้งาน แปลงรูปภาพเป็น PDF": "📖 How to convert images to PDF",
    "เลือกไฟล์รูปภาพที่ต้องการแปลง เช่น JPG, PNG, WebP หรือ BMP": "Choose images to convert, such as JPG, PNG, WebP, or BMP",
    "จัดเรียงลำดับรูปภาพ ปรับขนาดหน้ากระดาษ (A4, Letter) และระยะขอบ": "Arrange the images, choose a page size (A4 or Letter), and set the margins",
    "กดปุ่ม \"แปลงเป็น PDF\" เพื่อรวมรูปภาพเข้าเป็นเล่มเอกสาร": "Select “Convert to PDF” to combine the images into a document",
    "ดาวน์โหลดเอกสาร PDF พร้อมใช้งานได้ทันที": "Download your PDF, ready to use",
    "เปลี่ยนไฟล์รูปภาพใบเสร็จ เอกสารสแกน หรือรูปถ่ายให้เป็นไฟล์เอกสาร PDF มาตรฐาน สะดวกต่อการนำไปพิมพ์หรือส่งต่อทางราชการและธุรกิจ": "Turn receipt images, scans, or photos into standard PDFs that are easy to print or share for business and official use.",
    "สามารถรวมภาพหลายรูปเข้าเป็นไฟล์ PDF ไฟล์เดียวได้หรือไม่?": "Can I combine multiple images into one PDF?",
    "ได้ คุณสามารถเลือกภาพหลายภาพพร้อมกันและจัดเรียงหน้าตามต้องการก่อนแปลงไฟล์ได้": "Yes. Select multiple images and arrange their page order before converting.",
    "ปรับขนาดกระดาษเป็น A4 ได้หรือไม่?": "Can I set the page size to A4?",
    "สามารถเลือกขนาดหน้ากระดาษเป็น A4 แนวตั้งหรือแนวนอน พร้อมปรับขนาดรูปให้พอดีหน้าได้อัตโนมัติ": "Yes. Choose portrait or landscape A4, and the images will be fitted to the page automatically.",
    "ไฟล์รูปภาพจะถูกส่งไปที่ไหนหรือไม่?": "Are my images uploaded anywhere?",
    "รูปภาพประมวลผลในเครื่องของคุณเท่านั้น ไม่มีการส่งรูปภาพขึ้นคลาวด์หรือเซิร์ฟเวอร์ภายนอก": "Images are processed only on your device and are never uploaded to a cloud service or external server.",
    "📖 วิธีใช้งาน แก้ไขและเพิ่มข้อความใน PDF": "📖 How to edit PDFs and add text",
    "เลือกไฟล์ PDF ที่ต้องการแก้ไขหรือกรอกข้อมูล": "Choose the PDF you want to edit or fill in",
    "ใช้เครื่องมือพิมพ์ข้อความ วาดเส้น หรือใส่รูปภาพในตำแหน่งที่ต้องการ": "Use the tools to add text, draw, or place images where needed",
    "ปรับแต่งขนาดตัวอักษร สี และรูปแบบให้เข้ากับเอกสารเดิม": "Adjust the font size, color, and style to match the document",
    "กดปุ่มบันทึกและดาวน์โหลดไฟล์ PDF ที่แก้ไขแล้ว": "Save and download the edited PDF",
    "แก้ไขเอกสาร PDF ได้สะดวกรวดเร็ว ทั้งการกรอกแบบฟอร์ม พิมพ์ข้อความเพิ่มเติม หรือแทรกหมายเหตุ โดยไม่ต้องติดตั้งโปรแกรมแก้ไขเอกสารราคาแพง": "Quickly edit PDFs by filling forms, adding text, or inserting notes—without installing expensive editing software.",
    "สามารถพิมพ์ภาษาไทยในเอกสารได้หรือไม่?": "Can I type Thai text in a document?",
    "รองรับฟอนต์ภาษาไทยและภาษาอังกฤษอย่างสมบูรณ์ พิมพ์สระและวรรณยุกต์ได้ถูกต้อง": "Yes. Thai and English fonts are supported, including Thai vowels and tone marks.",
    "สามารถเปลี่ยนสีและขนาดตัวอักษรได้หรือไม่?": "Can I change text color and size?",
    "คุณสามารถปรับแต่งขนาดฟอนต์ สีตัวอักษร และระยะจัดวางได้อย่างอิสระ": "You can freely adjust the font size, text color, and placement.",
    "ไฟล์ที่แก้ไขแล้วจะรองรับมาตรฐาน PDF สากลหรือไม่?": "Will the edited file use the standard PDF format?",
    "ไฟล์ผลลัพธ์เป็นมาตรฐาน PDF สากล เปิดดูและพิมพ์ได้บนทุกโปรแกรม เช่น Adobe Acrobat หรือ Browser": "The output is a standard PDF that can be viewed and printed in applications such as Adobe Acrobat and web browsers.",
    "📖 วิธีใช้งาน รวมไฟล์ PDF ออนไลน์": "📖 How to merge PDF files online",
    "คลิก \"เลือกไฟล์ PDF\" หรือลากไฟล์เอกสาร PDF หลายไฟล์มาวางในพื้นที่ทำงาน": "Select “Choose PDF files” or drag multiple PDFs into the workspace",
    "จัดเรียงลำดับไฟล์ตามที่ต้องการโดยการลากการ์ดหรือกดปุ่มเรียงลำดับ": "Arrange the files by dragging their cards or using the reorder buttons",
    "กดปุ่ม \"รวมไฟล์ PDF\" เพื่อประมวลผลทันทีในหน่วยความจำของเบราว์เซอร์": "Select “Merge PDFs” to process the files in your browser's memory",
    "กดปุ่มดาวน์โหลดเพื่อรับไฟล์ PDF รวมเล่มเดียวสมบูรณ์แบบ": "Download the combined PDF",
    "การรวมไฟล์ PDF ทำงานผ่านเทคโนโลยี WebAssembly บนเบราว์เซอร์ของคุณโดยตรง ไม่มีการส่งไฟล์ขึ้นสู่เซิร์ฟเวอร์ภายนอก ช่วยรักษาความลับของเอกสารและรวดเร็วทันใจ": "PDFs are merged directly in your browser using WebAssembly. Files are never sent to an external server, keeping documents private and the process fast.",
    "รวมไฟล์ PDF จำกัดจำนวนไฟล์หรือไม่?": "Is there a limit on the number of PDFs I can merge?",
    "ไม่มีการจำกัดจำนวนไฟล์ คุณสามารถรวมเอกสารกี่ไฟล์ก็ได้ขึ้นอยู่กับหน่วยความจำของอุปกรณ์": "There is no fixed file limit. You can merge as many documents as your device's memory allows.",
    "คุณภาพของเอกสารที่รวมแล้วจะลดลงหรือไม่?": "Will merging reduce document quality?",
    "คุณภาพตัวอักษร เวกเตอร์ และรูปภาพจะคงเดิมเหมือนต้นฉบับ 100% ไม่มีการลดทอนความละเอียด": "Text, vector graphics, and images retain their original quality without resolution loss.",
    "รองรับบนสมาร์ตโฟนและแท็บเล็ตหรือไม่?": "Does it work on phones and tablets?",
    "ใช้งานได้ทันทีบนทุกเบราว์เซอร์ทั้ง iPhone, iPad, Android, Mac และ Windows โดยไม่ต้องลงโปรแกรม": "Yes. Use it in any browser on iPhone, iPad, Android, Mac, or Windows without installing software.",
    "📖 วิธีใช้งาน OCR อ่านข้อความจาก PDF และรูปภาพ": "📖 How to extract text from PDFs and images with OCR",
    "เลือกไฟล์ PDF สแกนหรือไฟล์รูปภาพเอกสารที่ต้องการอ่านข้อความ": "Choose a scanned PDF or document image to extract text from",
    "เลือกระบบภาษาของเอกสาร (รองรับทั้งภาษาไทยและภาษาอังกฤษ)": "Choose the document language (Thai and English are supported)",
    "กดเริ่มกระบวนการ OCR ระบบจะสแกนตัวอักษรด้วยเทคโนโลยีปัญญาประดิษฐ์ในเครื่อง": "Start OCR to recognize the text on your device",
    "คัดลอกข้อความที่ถอดความได้ หรือดาวน์โหลดเป็นไฟล์ข้อความ (.txt) ทันที": "Copy the extracted text or download it as a text file (.txt)",
    "แปลงเอกสารสแกน ภาพถ่ายเอกสาร หรือ PDF ที่เป็นรูปภาพให้กลายเป็นข้อความดิจิทัลที่สามารถค้นหา คัดลอก และแก้ไขได้ โดยประมวลผลผ่าน Tesseract.js ภายในเครื่องของคุณ": "Convert scans, document photos, or image-based PDFs into searchable, copyable, editable text using Tesseract.js on your device.",
    "รองรับการอ่านเอกสารภาษาไทยหรือไม่?": "Can it recognize Thai documents?",
    "รองรับภาษาไทยและภาษาอังกฤษอย่างแม่นยำ ด้วยโมเดลการเรียนรู้เชิงลึกของ Tesseract OCR": "Yes. Tesseract OCR supports Thai and English recognition.",
    "ต้องเชื่อมต่ออินเทอร์เน็ตตลอดเวลาหรือไม่ขณะ OCR?": "Do I need to stay online while OCR runs?",
    "เมื่อโหลดโมเดลภาษาในครั้งแรกแล้ว การประมวลผลข้อความทั้งหมดจะทำงานในเครื่องของคุณโดยตรง": "After the language model is downloaded the first time, text processing runs directly on your device.",
    "รองรับเอกสารที่ถ่ายจากกล้องมือถือหรือไม่?": "Can I use photos taken with a phone camera?",
    "รองรับทั้งไฟล์ PDF สแกนและรูปภาพจากกล้องถ่ายรูปทั่วไป แนะนำให้ถ่ายภาพในที่ที่มีแสงสว่างชัดเจน": "Yes. Scanned PDFs and ordinary camera images are supported. For best results, take photos in good lighting.",
    "info ลากการ์ดหน้าใดก็ได้เพื่อสลับตำแหน่ง · ชี้ที่การ์ดจะมีปุ่มหมุน / ทำสำเนา / ลบหน้า": "Drag any page card to reorder it. Hover over a card to reveal rotate, duplicate, and delete buttons.",
    "ลากการ์ดหน้าใดก็ได้เพื่อสลับตำแหน่ง · ชี้ที่การ์ดจะมีปุ่มหมุน / ทำสำเนา / ลบหน้า": "Drag any page card to reorder it. Hover over a card to reveal rotate, duplicate, and delete buttons.",
    "📖 วิธีใช้งาน จัดเรียงและสลับหน้า PDF": "📖 How to organize and reorder PDF pages",
    "เลือกไฟล์ PDF ที่ต้องการจัดระเบียบหน้าเอกสาร": "Choose the PDF whose pages you want to organize",
    "ดูภาพตัวอย่างของแต่ละหน้า และลากสลับตำแหน่งเพื่อเปลี่ยนลำดับหน้าใหม่": "Preview each page and drag it to change the page order",
    "หมุนหน้า หรือลบหน้าที่ไม่ต้องการออกได้ตามต้องการ": "Rotate pages or remove any pages you don't need",
    "กดบันทึกและดาวน์โหลดไฟล์ PDF ที่จัดเรียงใหม่เรียบร้อย": "Save and download the reordered PDF",
    "จัดการโครงสร้างหน้าของเอกสาร PDF ได้อย่างอิสระ สลับลำดับหน้า หมุนหน้าเอกสารที่กลับหัว และคัดแยกหน้าที่ไม่จำเป็นออกได้อย่างง่ายดายผ่านหน้าจอแสดงภาพตัวอย่าง": "Easily manage PDF page order, rotate upside-down pages, and remove unnecessary pages using the visual preview.",
    "สามารถดูตัวอย่างเนื้อหาของแต่ละหน้าก่อนสลับได้หรือไม่?": "Can I preview each page before reordering?",
    "ระบบจะแสดง Thumbnail ภาพตัวอย่างของทุกหน้าให้คุณตรวจสอบได้อย่างชัดเจนก่อนจัดลำดับ": "A thumbnail preview of every page is shown so you can review them before rearranging.",
    "สามารถสลับหน้าเอกสารจำนวนมากได้หรือไม่?": "Can I reorder a document with many pages?",
    "รองรับเอกสารที่มีหลายหน้าได้อย่างลื่นไหล รวดเร็ว และไม่ต้องรออัปโหลด": "Yes. Reorder multipage documents smoothly without waiting for uploads.",
    "ลิงก์และสารบัญในเอกสารจะยังคงอยู่หรือไม่?": "Will document links and contents be preserved?",
    "โครงสร้างภายในและองค์ประกอบเวกเตอร์ของหน้าเอกสารจะถูกรักษาไว้อย่างสมบูรณ์": "The document structure and vector elements on the pages are preserved.",
    "เลือกสี": "Choose color",
    "ดูดสี": "Eyedropper",
    "📖 วิธีใช้งาน ปิดข้อมูลลับใน PDF (ถมดำถาวร)": "📖 How to permanently redact sensitive information in a PDF",
    "เลือกไฟล์ PDF ที่มีข้อมูลส่วนบุคคลหรือข้อความลับที่ต้องการเซนเซอร์": "Choose a PDF containing personal or confidential information to redact",
    "ลากเมาส์ครอบพื้นที่ข้อความ ตัวเลขบัตรประชาชน หรือรูปภาพที่ต้องการถมดำ": "Drag to cover the text, ID numbers, or images you want to redact",
    "ตรวจสอบจุดที่ต้องการเซนเซอร์ข้อมูลทั้งหมด": "Review all areas marked for redaction",
    "กดปุ่มบันทึกเพื่อตัดข้อมูลส่วนนั้นออกจากไฟล์อย่างถาวรและดาวน์โหลดเอกสาร": "Save to permanently remove the marked information, then download the document",
    "ถมดำและตัดข้อมูลส่วนตัว ข้อมูลความลับทางการค้า หรือข้อมูลอ่อนไหวออกจากไฟล์ PDF อย่างแท้จริง โดยข้อความที่ถูกถมดำจะไม่สามารถค้นหาหรือไฮไลต์เพื่อคัดลอกได้อีกต่อไป": "Permanently remove personal, commercially confidential, or sensitive information from a PDF. Redacted text can no longer be searched or copied.",
    "การถมดำนี้ปลอดภัยกว่าการวาดกล่องดำทับข้อความอย่างไร?": "How is redaction safer than placing a black box over text?",
    "การวาดกล่องดำทั่วไปข้อความข้างใต้ยังคงอยู่และสามารถถูกคัดลอกได้ แต่เครื่องมือนี้จะทำการลบข้อมูลชั้นล่างออกอย่างถาวร": "Text under a drawn black box can still be copied. This tool permanently removes the underlying content.",
    "สามารถใช้เซนเซอร์ข้อมูลเพื่อส่งเอกสารตามกฎหมาย PDPA ได้หรือไม่?": "Can I redact documents to comply with PDPA?",
    "เหมาะอย่างยิ่งสำหรับการปฏิบัติตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA) ในการปกปิดข้อมูลก่อนเผยแพร่": "It can help you conceal personal information before sharing documents under Thailand's Personal Data Protection Act (PDPA).",
    "สามารถยกเลิกการถมดำหลังจากบันทึกไฟล์ได้หรือไม่?": "Can I undo a redaction after saving?",
    "ข้อมูลที่ถูกตัดออกจะไม่สามารถกู้คืนได้ แนะนำให้เก็บไฟล์ต้นฉบับสำรองไว้เสมอ": "Removed information cannot be recovered. Keep a backup of the original file.",
    "📖 วิธีใช้งาน สแกนเอกสารด้วยกล้องเป็น PDF": "📖 How to scan documents to PDF with your camera",
    "เปิดกล้องบนสมาร์ตโฟน แท็บเล็ต หรือเว็บแคมของคอมพิวเตอร์": "Open the camera on your phone, tablet, or computer webcam",
    "ถ่ายภาพเอกสาร ใบเสร็จ หรือสัญญาที่ต้องการสแกนทีละหน้า": "Capture each page of the document, receipt, or contract",
    "ปรับแต่งความสว่าง ปรับภาพขาวดำ หรือครอบตัดขอบกระดาษให้คมชัด": "Adjust brightness, apply black and white, or crop the page edges",
    "กดสร้างไฟล์ PDF และดาวน์โหลดเอกสารรวมเล่มพร้อมใช้งานทันที": "Create and download your complete PDF",
    "เปลี่ยนกล้องมือถือหรือเว็บแคมให้เป็นเครื่องสแกนเนอร์พกพา ถ่ายรูปเอกสารกระดาษและรวมเป็นไฟล์ PDF มาตรฐานได้ทันทีโดยไม่ต้องลงแอปเพิ่ม": "Turn your phone camera or webcam into a portable scanner. Capture paper documents and combine them into a standard PDF without installing an app.",
    "สามารถสแกนหลายหน้าต่อหนึ่งเอกสารได้หรือไม่?": "Can I scan multiple pages into one document?",
    "คุณสามารถกดถ่ายเอกสารทีละหน้าได้ต่อเนื่อง และระบบจะรวมทุกรูปเข้าเป็นไฟล์ PDF ฉบับเดียว": "Yes. Capture pages one at a time and combine them into a single PDF.",
    "คุณภาพของภาพสแกนคมชัดหรือไม่?": "Will the scanned images be clear?",
    "ขึ้นอยู่กับความละเอียดของกล้องที่คุณใช้ แนะนำให้วางเอกสารบนพื้นผิวเรียบที่มีแสงสว่างเพียงพอ": "Image quality depends on your camera. Place documents on a flat surface with plenty of light for best results.",
    "ภาพถ่ายจากกล้องจะถูกบันทึกไว้ที่ใดหรือไม่?": "Are camera photos stored anywhere?",
    "ภาพถ่ายจะถูกประมวลผลและสร้างเป็น PDF ในเบราว์เซอร์ของคุณโดยตรง ไม่มีการส่งภาพขึ้นเซิร์ฟเวอร์": "Photos are processed and converted to PDF directly in your browser. They are never uploaded to a server.",
    "📖 วิธีใช้งาน เซ็นเอกสาร PDF ออนไลน์": "📖 How to sign a PDF online",
    "เลือกไฟล์ PDF หรือแบบฟอร์มสัญญาที่ต้องการลงลายมือชื่อ": "Choose the PDF or contract form you want to sign",
    "สร้างลายเซ็นโดยการวาดด้วยเมาส์/นิ้วมือ หรือพิมพ์ชื่อ": "Create a signature by drawing with a mouse or finger, or by typing your name",
    "ลากลายเซ็นไปวางในตำแหน่งที่ต้องการในเอกสาร และปรับขนาดให้พอเหมาะ": "Drag the signature to the right place in the document and resize it as needed",
    "กดปุ่มบันทึกและดาวน์โหลดเอกสาร PDF ที่มีลายเซ็นเรียบร้อย": "Save and download the signed PDF",
    "เซ็นสัญญา แบบฟอร์มอนุมัติ หรือใบเสร็จได้สะดวก รวดเร็ว รองรับการวาดลายมือชื่อด้วยนิ้วมือบนสมาร์ตโฟนหรือแท็บเล็ต ช่วยลดการใช้กระดาษและประหยัดเวลา": "Sign contracts, approval forms, or receipts quickly. Draw your signature with a finger on a phone or tablet to save paper and time.",
    "สามารถเซ็นบนหน้าจอมือถือหรือ iPad ได้หรือไม่?": "Can I sign on a phone or iPad?",
    "รองรับการวาดลายมือชื่อด้วยระบบสัมผัส (Touchscreen) และปากกาสไตลัสได้อย่างลื่นไหล": "Yes. Draw smoothly using a touchscreen or stylus.",
    "สามารถบันทึกลายเซ็นไว้ใช้ซ้ำได้หรือไม่?": "Can I save a signature to reuse?",
    "คุณสามารถนำภาพลายเซ็นเดิมมาใช้ หรือวาดลายเซ็นใหม่ได้สะดวกทุกเมื่อ": "You can reuse an existing signature image or draw a new one whenever you need.",
    "เอกสารที่เซ็นจะถูกส่งไปที่อื่นหรือไม่?": "Are signed documents sent anywhere?",
    "เอกสารและลายเซ็นของคุณจะถูกรวมเข้าด้วยกันในเบราว์เซอร์เท่านั้น ไม่มีการจัดเก็บบนเซิร์ฟเวอร์": "Your document and signature are combined only in your browser and are not stored on a server.",
    "📖 วิธีใช้งาน แยกไฟล์ PDF ออนไลน์": "📖 How to split a PDF online",
    "เลือกไฟล์ PDF ที่ต้องการแยกหน้าเอกสาร": "Choose the PDF you want to split",
    "เลือกโหมดการแยก เช่น กำหนดช่วงหน้า (Range) หรือแยกทุกหน้าเป็นไฟล์เดี่ยว (Pages)": "Choose a split mode, such as a page range or one PDF per page",
    "กดปุ่ม \"Split PDF\" เพื่อเริ่มการตัดแยกเอกสาร": "Select “Split PDF” to split the document",
    "ดาวน์โหลดไฟล์ที่แยกแล้วเป็นไฟล์ PDF หรือไฟล์ ZIP ที่รวมทุกหน้า": "Download the split PDFs individually or together in a ZIP file",
    "แยกหน้าเอกสาร PDF ได้อย่างแม่นยำ เลือกดึงเฉพาะหน้าที่ต้องการหรือตัดแบ่งเอกสารเป็นชุดๆ ได้ทันทีโดยไม่ต้องส่งไฟล์ออกจากเครื่องของคุณ": "Split PDF pages precisely, extract selected pages, or divide a document into sections without your files leaving your device.",
    "สามารถเลือกแยกเฉพาะบางหน้าได้หรือไม่?": "Can I split out only selected pages?",
    "ได้ คุณสามารถระบุหมายเลขหน้า เช่น 1, 3, 5-9 เพื่อดึงเฉพาะหน้าที่ต้องการได้ทันที": "Yes. Enter page numbers such as 1, 3, or 5-9 to extract only the pages you need.",
    "ไฟล์ที่ดาวน์โหลดมาจะเป็นรูปแบบใด?": "What format are the downloads?",
    "หากแยกหลายไฟล์ ระบบจะรวมเป็นไฟล์ ZIP ให้คุณดาวน์โหลดครั้งเดียวอย่างสะดวกสบาย": "When there are multiple files, they are bundled into one ZIP download.",
    "มีความปลอดภัยในการประมวลผลเอกสารลับหรือไม่?": "Is it safe to process confidential documents?",
    "ปลอดภัย 100% เพราะทุกกระบวนการคำนวณและตัดแยกไฟล์ทำงานในเบราว์เซอร์ของคุณเท่านั้น": "Yes. All processing and splitting happens in your browser; your files are never uploaded.",
    "📖 วิธีใช้งาน ปลดล็อกรหัสผ่าน PDF": "📖 How to unlock a PDF",
    "เลือกไฟล์ PDF ที่ติดรหัสผ่านหรือติดข้อจำกัดในการพิมพ์/แก้ไข": "Choose a PDF protected by a password or printing/editing restrictions",
    "กรอกรหัสผ่านที่ถูกต้องของเอกสารเพื่อปลดล็อกสิทธิ์ถาวร": "Enter the document's correct password to remove its restrictions",
    "ระบบจะลบระบบความปลอดภัยของรหัสผ่านออกจากไฟล์ให้ทันที": "The password protection will be removed from the file",
    "ดาวน์โหลดไฟล์ PDF ที่เปิดอ่าน พิมพ์ และแก้ไขได้อิสระโดยไม่ต้องพิมพ์รหัสซ้ำ": "Download a PDF you can view, print, and edit without entering the password again",
    "ปลดล็อกข้อจำกัดของไฟล์ PDF ที่คุณเป็นเจ้าของ ให้สามารถเปิดอ่านได้ทันทีโดยไม่ต้องคอยพิมพ์รหัสผ่านทุกครั้ง สะดวกสำหรับการพิมพ์และจัดเก็บเอกสาร": "Remove restrictions from PDFs you own so you can view, print, and store them without entering the password each time.",
    "เครื่องมือนี้ใช้เจาะรหัสผ่านโดยไม่รู้รหัสได้หรือไม่?": "Can this tool crack a password I don't know?",
    "ไม่ได้ เครื่องมือนี้มีไว้เพื่ออำนวยความสะดวกในการลบรหัสผ่านของเอกสารที่คุณทราบรหัสหรือมีสิทธิ์โดยชอบธรรมเท่านั้น": "No. It removes protection only when you know the password or are otherwise authorized to access the document.",
    "หลังจากปลดล็อกแล้ว ไฟล์จะยังเปิดได้ปกติหรือไม่?": "Will the unlocked file still open normally?",
    "เปิดได้ตามปกติบนทุกอุปกรณ์และทุกโปรแกรมอ่าน PDF โดยจะไม่ถามรหัสผ่านอีกต่อไป": "Yes. It will open in PDF readers on any device without asking for the password again.",
    "รหัสผ่านที่กรอกจะถูกบันทึกหรือไม่?": "Is the password I enter saved?",
    "ไม่มีการบันทึกรหัสผ่านหรือส่งออกไปภายนอก ทุกอย่างทำงานในหน้าเบราว์เซอร์ของคุณอย่างเป็นส่วนตัว": "No. Passwords are not saved or sent elsewhere; everything runs privately in your browser.",
    "📖 วิธีใช้งาน แปลง PDF เป็นรูปภาพ (JPG / PNG)": "📖 How to convert PDF pages to images (JPG / PNG)",
    "เลือกไฟล์ PDF ที่ต้องการแยกหน้าเอกสารออกมาเป็นรูปภาพ": "Choose the PDF whose pages you want to export as images",
    "เลือกฟอร์แมตของภาพที่ต้องการ เช่น JPG หรือ PNG คุณภาพสูง": "Choose an image format, such as high-quality JPG or PNG",
    "กดปุ่มแปลงไฟล์ ระบบจะเรนเดอร์แต่ละหน้าเอกสารให้เป็นรูปภาพ": "Convert the file to render each document page as an image",
    "ดาวน์โหลดรูปภาพแต่ละหน้า หรือดาวน์โหลดเป็นไฟล์ ZIP รวมทุกรูป": "Download images individually or together in a ZIP archive",
    "แปลงเอกสาร PDF แต่ละหน้าให้ออกมาเป็นไฟล์รูปภาพความคมชัดสูง สะดวกต่อการนำไปโพสต์บนโซเชียลมีเดีย นำเสนอในสไลด์ หรือส่งต่อในแอปแชต": "Export each PDF page as a high-resolution image for social media, presentations, or messaging apps.",
    "รูปภาพที่ได้มีความละเอียดและคมชัดระดับใด?": "How sharp are the exported images?",
    "ระบบเรนเดอร์รูปภาพด้วยความละเอียดสูง ทำให้ตัวหนังสือและภาพกราฟิกคมชัดสวยงาม": "Images are rendered at high resolution to keep text and graphics clear.",
    "เลือกระหว่าง JPG และ PNG อย่างไร?": "Should I choose JPG or PNG?",
    "แนะนำเลือก JPG สำหรับเอกสารทั่วไปเพื่อขนาดไฟล์ที่กะทัดรัด หรือเลือก PNG สำหรับงานที่ต้องการความคมชัดสูงสุด": "Choose JPG for smaller files or PNG when you need maximum image clarity.",
    "สามารถแปลงเอกสารที่มีหลายหน้าพร้อมกันได้หรือไม่?": "Can I convert all pages at once?",
    "สามารถแปลงได้ทุกหน้าในคราวเดียว และดาวน์โหลดรวมเป็นไฟล์ ZIP ได้อย่างง่ายดาย": "Yes. Convert every page at once and download them together in a ZIP file.",
    "📖 วิธีใช้งาน แปลง PDF เป็น Word และ Excel": "📖 How to convert PDF to Word or Excel",
    "เลือกไฟล์ PDF ที่ต้องการแปลงเป็นเอกสาร Microsoft Office": "Choose the PDF you want to convert to a Microsoft Office document",
    "เลือกประเภทผลลัพธ์ที่ต้องการ เช่น Word (.docx) หรือ Excel (.xlsx)": "Choose an output format, such as Word (.docx) or Excel (.xlsx)",
    "ระบบจะทำการวิเคราะห์โครงสร้างตารางและข้อความในเอกสาร": "The tool analyzes the document's tables and text",
    "ดาวน์โหลดไฟล์เอกสารที่สามารถแก้ไขได้ใน Word หรือ Excel ทันที": "Download an editable Word or Excel document",
    "แปลงเนื้อหาจากไฟล์ PDF กลับมาเป็นไฟล์เอกสารที่แก้ไขได้ เช่น Word หรือสเปรดชีต Excel โดยคงโครงสร้างข้อความและตารางไว้อย่างเหมาะสม": "Convert PDF content into editable Word documents or Excel spreadsheets while retaining text and table structure where possible.",
    "ไฟล์ Word ที่แปลงแล้วสามารถแก้ไขข้อความได้หรือไม่?": "Can I edit text in the converted Word file?",
    "สามารถเปิดแก้ไขข้อความ จัดย่อหน้า และปรับรูปแบบใน Microsoft Word หรือ Google Docs ได้ทันที": "Yes. Edit text, paragraphs, and formatting in Microsoft Word or Google Docs.",
    "ตารางข้อมูลใน PDF จะแปลงเป็นตารางใน Excel ได้หรือไม่?": "Can PDF tables be converted to Excel?",
    "ระบบจะพยายามแยกโครงสร้างเซลล์และแถวให้ออกมาเป็นตารางสเปรดชีตที่สะดวกต่อการคำนวณ": "The tool attempts to extract rows and cells into a spreadsheet for calculations.",
    "ปลอดภัยต่อข้อมูลธุรกิจและงบการเงินหรือไม่?": "Is it safe for business and financial documents?",
    "ปลอดภัยสูงสุดเพราะไม่มีการส่งไฟล์เอกสารออกไปยังระบบภายนอก": "Yes. Your files are processed on your device and are never sent to external services.",
    "📖 วิธีใช้งาน แปลง PDF เป็น PowerPoint (PPTX)": "📖 How to convert PDF to PowerPoint (PPTX)",
    "เลือกไฟล์ PDF สไลด์การนำเสนอที่ต้องการแปลง": "Choose the presentation PDF you want to convert",
    "ระบบจะประมวลผลแต่ละหน้าเอกสารให้กลายเป็นสไลด์ใน Microsoft PowerPoint": "Each document page is converted into a Microsoft PowerPoint slide",
    "ตรวจสอบความถูกต้องของจำนวนสไลด์และการจัดวาง": "Check that the slide count and layout are correct",
    "ดาวน์โหลดไฟล์นำเสนอ .pptx เพื่อนำไปเปิดและแก้ไขใน PowerPoint หรือ Keynote": "Download the .pptx presentation to open or edit in PowerPoint or Keynote",
    "แปลงเอกสารการบรรยาย เอกสารฝึกอบรม หรือสไลด์ PDF ให้กลับมาเป็นไฟล์นำเสนอ PowerPoint (.pptx) ที่สามารถนำไปฉายและแก้ไขเพิ่มเติมได้ทันที": "Turn lecture notes, training materials, or PDF slides into a PowerPoint (.pptx) presentation for presenting and further editing.",
    "ไฟล์ PPTX ที่ได้สามารถเปิดในโปรแกรมใดได้บ้าง?": "Which apps can open the PPTX file?",
    "เปิดได้ใน Microsoft PowerPoint, Google Slides, Apple Keynote และ LibreOffice Impress": "It works with Microsoft PowerPoint, Google Slides, Apple Keynote, and LibreOffice Impress.",
    "แต่ละหน้าใน PDF จะกลายเป็นหนึ่งสไลด์ใช่หรือไม่?": "Does each PDF page become one slide?",
    "ใช่ ทุกหน้าของเอกสาร PDF จะถูกแปลงเป็นหนึ่งสไลด์ตามลำดับอย่างแม่นยำ": "Yes. Each PDF page becomes one slide in the same order.",
    "เหมาะสำหรับการนำเสนอแบบใด?": "What kinds of presentations is this suited for?",
    "เหมาะสำหรับสไลด์บรรยาย สรุปผลงาน และเอกสารประกอบการประชุมที่ต้องการนำไปใช้นำเสนอต่อ": "It is useful for lectures, project summaries, and meeting materials you want to present.",
    "📖 วิธีใช้งาน ตั้งรหัสผ่านและเข้ารหัส PDF": "📖 How to password-protect and encrypt a PDF",
    "เลือกไฟล์ PDF ที่ต้องการปกป้องความปลอดภัย": "Choose the PDF you want to protect",
    "กำหนดรหัสผ่านสำหรับการเปิดอ่านเอกสาร": "Set a password required to open the document",
    "กดปุ่มเข้ารหัสไฟล์เพื่อปกป้องเอกสารด้วยระบบรักษาความปลอดภัยมาตรฐานสูง": "Select the encrypt button to protect the document with strong security",
    "ดาวน์โหลดไฟล์ PDF ที่ได้รับการเข้ารหัสเรียบร้อย": "Download the encrypted PDF",
    "ปกป้องเอกสารสำคัญ งบการเงิน หรือข้อมูลส่วนบุคคลจากการเปิดอ่านโดยไม่ได้รับอนุญาต ด้วยการเข้ารหัสเอกสารมาตรฐานสากล": "Protect important documents, financial statements, and personal information from unauthorized access with standard PDF encryption.",
    "การเข้ารหัสนี้ใช้มาตรฐานใด?": "Which encryption standard is used?",
    "ใช้มาตรฐานการเข้ารหัส PDF มาตรฐานสากล ซึ่งเข้ากันได้กับโปรแกรมอ่านเอกสารมาตรฐานทุกชนิด": "It uses a widely supported PDF encryption standard compatible with common PDF readers.",
    "หากลืมรหัสผ่านสามารถกู้คืนได้หรือไม่?": "Can I recover a forgotten password?",
    "เนื่องจากระบบเข้ารหัสทำงานในเครื่องของคุณโดยไม่มีการเก็บรหัสผ่านไว้ กรุณาจำรหัสผ่านให้ถูกต้อง": "Encryption runs on your device and passwords are not stored, so be sure to remember your password.",
    "สามารถเปิดไฟล์ที่เข้ารหัสบนมือถือได้หรือไม่?": "Can I open an encrypted PDF on a phone?",
    "เปิดได้ตามปกติบนทุกแอปพลิเคชันและอุปกรณ์ เพียงกรอกรหัสผ่านที่ตั้งไว้": "Yes. Open it in any compatible app or device and enter the password you set.",
    "📖 วิธีใช้งาน ซ่อมแซมไฟล์ PDF ที่ชำรุด": "📖 How to repair a damaged PDF",
    "เลือกไฟล์ PDF ที่เปิดไม่ได้ ไฟล์เสียหาย หรือเกิดข้อผิดพลาดในการโหลด": "Choose a PDF that won't open, appears damaged, or fails to load",
    "ระบบจะทำการวิเคราะห์โครงสร้างข้อมูลและสร้างดัชนีเอกสารขึ้นมาใหม่": "The tool analyzes the file structure and rebuilds the document index",
    "ตรวจสอบผลการกู้คืนหน้าเอกสารและองค์ประกอบที่ซ่อมแซมได้": "Review the recovered pages and repaired elements",
    "ดาวน์โหลดไฟล์ PDF ที่ได้รับการกู้คืนโครงสร้างเรียบร้อย": "Download the repaired PDF",
    "กู้คืนและซ่อมแซมไฟล์ PDF ที่เกิดความเสียหายจากการดาวน์โหลดไม่สมบูรณ์ หรือโครงสร้างไฟล์ขัดข้อง เพื่อให้สามารถเปิดอ่านและใช้งานได้ใหม่อีกครั้ง": "Recover PDFs damaged by incomplete downloads or file-structure errors so they can be opened and used again.",
    "สามารถซ่อมแซมไฟล์ PDF ได้ทุกกรณีหรือไม่?": "Can every damaged PDF be repaired?",
    "ขึ้นอยู่กับระดับความเสียหายของไฟล์ หากข้อมูลเนื้อหายังคงอยู่ ระบบจะสามารถสร้างโครงสร้างเอกสารใหม่เพื่อเปิดอ่านได้": "It depends on the extent of the damage. If the content is still present, the document structure may be rebuilt.",
    "มีโอกาสกู้คืนข้อความและรูปภาพได้มากน้อยเพียงใด?": "How much text and image content can be recovered?",
    "ระบบจะพยายามกู้คืนทุกหน้าและทุกองค์ประกอบที่สามารถอ่านได้จากไบนารีของไฟล์ต้นฉบับ": "The tool attempts to recover every page and element that can still be read from the original file.",
    "ข้อมูลในไฟล์ที่ซ่อมจะปลอดภัยหรือไม่?": "Are files processed securely?",
    "การซ่อมแซมทำงานในเครื่องของคุณทั้งหมด ปลอดภัยและไม่มีการส่งไฟล์ออกไปภายนอก": "Repair runs entirely on your device. Files are not sent elsewhere.",
    "📖 วิธีใช้งาน หมุนหน้า PDF ออนไลน์": "📖 How to rotate PDF pages online",
    "เลือกไฟล์ PDF ที่มีหน้าเอกสารกลับหัวหรือวางแนวนอนไม่ถูกต้อง": "Choose a PDF with pages that are upside down or incorrectly oriented",
    "เลือกหน้าที่ต้องการหมุน หรือเลือกหมุนทุกหน้าในเอกสาร": "Select the pages to rotate, or rotate every page",
    "กดปุ่มหมุนตามเข็มนาฬิกา (90°) หมุนกลับหัว (180°) หรือหมุนทวนเข็มนาฬิกา": "Rotate clockwise (90°), upside down (180°), or counterclockwise (90°)",
    "กดบันทึกและดาวน์โหลดไฟล์ PDF ในทิศทางที่ถูกต้องสมบูรณ์": "Save and download the correctly oriented PDF",
    "แก้ไขทิศทางการวางหน้าของเอกสาร PDF ได้สะดวกรวดเร็ว หมุนหน้าเอกสารสแกนที่เอียงหรือกลับหัวให้ตรงตำแหน่งพร้อมอ่านและพิมพ์": "Quickly correct PDF page orientation, including scanned pages that are tilted or upside down, for easier reading and printing.",
    "สามารถเลือกหมุนเฉพาะบางหน้าที่กลับหัวได้หรือไม่?": "Can I rotate only selected pages?",
    "ได้ คุณสามารถเลือกเฉพาะหน้าที่ต้องการหมุน หรือเลือกหมุนทุกหน้าพร้อมกันได้ตามสะดวก": "Yes. Rotate only the pages you choose or rotate all pages at once.",
    "หลังจากหมุนแล้ว ขนาดไฟล์จะเพิ่มขึ้นหรือไม่?": "Will rotating increase the file size?",
    "ขนาดไฟล์จะใกล้เคียงเดิม เพราะเป็นการปรับเปลี่ยนเมตริกซ์การแสดงผลของหน้าเอกสารโดยตรง": "The file size should remain similar because rotation changes the page display orientation.",
    "ทิศทางการหมุนจะถูกบันทึกถาวรหรือไม่?": "Is the new orientation saved permanently?",
    "เมื่อดาวน์โหลดไฟล์ใหม่ ทิศทางของหน้าเอกสารจะถูกบันทึกอย่างถาวร เปิดดูบนอุปกรณ์ใดก็ถูกต้อง": "Yes. The downloaded PDF keeps the new orientation on any device.",
    "📖 วิธีใช้งาน ใส่ลายน้ำบน PDF": "📖 How to add a watermark to a PDF",
    "เลือกไฟล์ PDF ที่ต้องการใส่ลายน้ำแสดงความเป็นเจ้าของ": "Choose the PDF you want to watermark",
    "พิมพ์ข้อความลายน้ำ (เช่น สำเนาถูกต้อง, CONFIDENTIAL, ร่าง) หรือเลือกรูปภาพ": "Enter watermark text (such as “Certified Copy,” “CONFIDENTIAL,” or “DRAFT”) or choose an image",
    "ปรับแต่งความโปร่งใส ขนาดตัวอักษร มุมเอียง และตำแหน่งการวาง": "Adjust opacity, font size, rotation, and placement",
    "กดปุ่มประมวลผลและดาวน์โหลดไฟล์ PDF ที่มีลายน้ำเรียบร้อย": "Process and download the watermarked PDF",
    "ใส่ลายน้ำข้อความหรือโลโก้ลงบนเอกสาร PDF เพื่อระบุสิทธิ์ ป้องกันการคัดลอก หรือระบุวัตถุประสงค์การใช้งานเอกสารได้อย่างสวยงาม": "Add a text or image watermark to identify ownership, discourage copying, or indicate how a PDF may be used.",
    "สามารถใส่ลายน้ำภาษาไทยได้หรือไม่?": "Can I add a Thai-language watermark?",
    "รองรับข้อความภาษาไทยและภาษาอังกฤษ เช่น \"ใช้สำหรับสมัครงานเท่านั้น\" หรือ \"เอกสารลับ\"": "Yes. Thai and English text are supported, such as “For job applications only” or “Confidential.”",
    "สามารถปรับความจางหรือความโปร่งใสของลายน้ำได้หรือไม่?": "Can I adjust the watermark opacity?",
    "ปรับค่าความโปร่งใส (Opacity) ได้อย่างอิสระ เพื่อไม่ให้บดบังเนื้อหาสำคัญของเอกสาร": "Yes. Adjust the opacity so the watermark does not obscure important content.",
    "ลายน้ำจะปรากฏบนทุกหน้าของเอกสารหรือไม่?": "Will the watermark appear on every page?",
    "ลายน้ำจะถูกประทับลงในทุกหน้าของไฟล์ PDF ในตำแหน่งที่กำหนดอย่างสม่ำเสมอ": "Yes. The watermark is placed consistently on every page of the PDF.",
    "📖 วิธีใช้งาน ลบหน้า PDF ที่ไม่ต้องการ": "📖 How to delete unwanted PDF pages",
    "เลือกไฟล์ PDF ที่ต้องการตัดหน้าที่ไม่ใช้ออก": "Choose the PDF you want to remove pages from",
    "ดูภาพตัวอย่างของแต่ละหน้า และคลิกเลือกหน้าที่ต้องการลบ": "Preview each page and select the pages to delete",
    "ตรวจสอบจำนวนหน้าที่เหลืออยู่ในเอกสาร": "Check how many pages will remain",
    "กดปุ่มลบหน้าและดาวน์โหลดไฟล์ PDF ฉบับปรับปรุงใหม่": "Delete the selected pages and download the updated PDF",
    "ตัดหน้าที่ซ้ำซ้อน หน้าว่าง หรือหน้าที่ไม่ต้องการออกจากเอกสาร PDF ได้อย่างง่ายดาย ทำให้เอกสารของคุณกระชับ เป็นระเบียบ และมีขนาดไฟล์เล็กลง": "Easily remove duplicate, blank, or unwanted pages to make your PDF shorter, tidier, and smaller.",
    "สามารถลบหลายหน้าพร้อมกันในครั้งเดียวได้หรือไม่?": "Can I delete several pages at once?",
    "คุณสามารถคลิกเลือกหน้าที่ต้องการลบกี่หน้าก็ได้ตามต้องการก่อนกดบันทึก": "Yes. Select any number of pages before saving.",
    "จะรู้ได้อย่างไรว่าลบถูกหน้า?": "How can I make sure I selected the right pages?",
    "ระบบมีภาพ Thumbnail แสดงตัวอย่างเนื้อหาของทุกหน้าให้คุณตรวจสอบได้อย่างมั่นใจ": "Thumbnails show every page so you can check your selection before deleting.",
    "การลบหน้าจะทำให้ลำดับหน้าเอกสารที่เหลือเสียหรือไม่?": "Will deleting pages disrupt the order of the remaining pages?",
    "หน้าเอกสารที่เหลือจะถูกจัดเรียงต่อเนื่องกันใหม่อย่างสมบูรณ์แบบ": "No. The remaining pages are arranged in sequence automatically.",
    "หน้า ๑ / ๑๐ (Thai digits)": "Page 1 / 10 (Thai digits)",
    "๑ / ๑๐ (Thai digits)": "1 / 10 (Thai digits)",
    "๑ (Thai digits)": "1 (Thai digits)",
    "📖 วิธีใช้งาน ใส่เลขหน้า PDF": "📖 How to add page numbers to a PDF",
    "เลือกไฟล์ PDF ที่ต้องการรันหมายเลขหน้า": "Choose the PDF you want to number",
    "เลือกตำแหน่งที่ต้องการใส่เลขหน้า เช่น มุมล่างขวา กึ่งกลางล่าง หรือมุมบน": "Choose where to place page numbers, such as bottom-right, bottom-center, or the top of the page",
    "กำหนดรูปแบบเลขหน้า (เช่น 1, หน้า 1 จาก 10, Page 1 of N) และหน้าเริ่มต้น": "Choose a numbering format (such as 1, Page 1 of 10, or Page 1 of N) and a starting page",
    "กดบันทึกและดาวน์โหลดไฟล์ PDF ที่มีเลขหน้าสวยงามเป็นระเบียบ": "Save and download the neatly numbered PDF",
    "ใส่หมายเลขหน้าให้กับเอกสาร PDF รายงาน หรือหนังสือคู่มือได้อย่างถูกต้องแม่นยำ เลือกรูปแบบและตำแหน่งการวางได้ตามต้องการ": "Add page numbers to PDFs, reports, or manuals and choose the format and placement you prefer.",
    "สามารถเว้นหน้าปกไม่ให้แสดงเลขหน้าได้หรือไม่?": "Can I leave the cover page unnumbered?",
    "สามารถกำหนดให้เริ่มนับเลขหน้าจากหน้าที่ต้องการได้ เช่น เริ่มแสดงตั้งแต่หน้าที่ 2 เป็นต้นไป": "Yes. Set a starting page, for example, to begin numbering on page 2.",
    "มีรูปแบบเลขหน้าแบบใดให้เลือกบ้าง?": "Which numbering formats are available?",
    "มีทั้งแบบตัวเลขเดี่ยว (1, 2, 3) และแบบแสดงจำนวนหน้ารวม (1/10 หรือ หน้า 1 จาก 10)": "Choose simple numbers (1, 2, 3) or include the total page count (1/10 or Page 1 of 10).",
    "ปรับขนาดและฟอนต์ของเลขหน้าได้หรือไม่?": "Can I change the page-number font and size?",
    "สามารถเลือกขนาดตัวอักษรและระยะขอบได้ เพื่อความสวยงามและเข้ากับดีไซน์ของเอกสาร": "Yes. Adjust the text size and margins to suit the document's design.",
    "สร้างรหัสผ่านแบบสุ่มที่ปลอดภัยสูง ปรับความยาวและตัวอักษรได้ทันทีในเบราว์เซอร์": "Generate a strong random password and customize its length and characters right in your browser.",
    "📖 วิธีใช้งาน สร้าง QR Code": "📖 How to create a QR code",
    "⚠️ ไฟล์นี้ใหญ่เมื่อเทียบกับหน่วยความจำเครื่อง": "⚠️ This file is large for this device's memory",
    "🚫 เสี่ยงสูงที่แท็บจะค้างหรือปิดตัว": "🚫 High risk of the tab freezing or crashing",
    "คำแนะนำ: แยกทำทีละชุดด้วยเครื่องมือ แยกไฟล์ PDF เพื่อไม่ให้แท็บพัง": "Tip: split the work into smaller batches with the Split PDF tool so the tab doesn't crash.",
    "ระบบจะประมวลผลแบบแบ่งหน้าอัตโนมัติ อย่าปิดแท็บระหว่างทำงาน": "Pages are processed in chunks automatically. Keep this tab open while it runs.",
    "ปิดแท็บอื่นที่ไม่ใช้ หรือลองทำบนคอมพิวเตอร์ที่มี RAM มากกว่า": "Close other tabs, or try this on a computer with more RAM.",
    "ไปที่เครื่องมือแยกไฟล์ →": "Open Split PDF →",
    "เครื่องมือวาดรูปทรง": "Shape drawing tools",
    "เลือกรูปทรง": "Choose a shape",
    "รูปทรง": "Shapes",
    "วาดสี่เหลี่ยม": "Draw rectangle",
    "วาดวงรี": "Draw ellipse",
    "วาดลูกศร": "Draw arrow",
    "สีเส้น": "Stroke color",
    "สีน้ำเงิน": "Blue",
    "สีเขียว": "Green",
    "สีแดง": "Red",
    "สีดำ": "Black",
    "เลือกสีอื่น": "Choose another color",
    "ลบ": "Delete",
    "เลือกรูปทรง แล้วลากบนเอกสารเพื่อวาด": "Choose a shape, then drag on the document to draw",
    "⤓ ดาวน์โหลด PDF ที่แก้ไขแล้ว ➜": "⤓ Download edited PDF ➜",
    "⤓ ดาวน์โหลด PDF ที่เซ็นแล้ว ➜": "⤓ Download signed PDF ➜",
    "กำลังฝังลายเซ็นและรูปทรงลงใน PDF...": "Embedding signatures and shapes into the PDF...",
    "กำลังดาวน์โหลดไฟล์...": "Preparing the download...",
    "รูปทรงในเอกสาร (": "Shapes on document (",
    "ยังไม่มีรูปทรงในเอกสารนี้": "No shapes on this document",
    "ลากบนเอกสารเพื่อวาดสี่เหลี่ยม · คลิกเครื่องมือซ้ำเพื่อหยุด": "Drag on the document to draw a rectangle · Click the tool again to stop",
    "ลากบนเอกสารเพื่อวาดวงรี · คลิกเครื่องมือซ้ำเพื่อหยุด": "Drag on the document to draw an ellipse · Click the tool again to stop",
    "ลากบนเอกสารเพื่อวาดลูกศร · คลิกเครื่องมือซ้ำเพื่อหยุด": "Drag on the document to draw an arrow · Click the tool again to stop",
  });

  const SKIP_SELECTOR = "script, style, input, textarea";
  const ATTRS = ["aria-label", "placeholder", "title", "alt"];
  const translated = new WeakMap();
  let lang = "th";
  let observer = null;

  function isEnglish() {
    return lang === "en";
  }

  function remember(el, key, value) {
    let map = translated.get(el);
    if (!map) translated.set(el, (map = {}));
    if (!(key in map)) map[key] = value;
    return map[key];
  }

  function translatePattern(text) {
    if (!text) return null;
    let m;
    m = text.match(/^(สี่เหลี่ยม|วงรี|ลูกศร)\s*·\s*หน้า\s*(\d+)$/);
    if (m) return `${{ "สี่เหลี่ยม": "Rectangle", "วงรี": "Ellipse", "ลูกศร": "Arrow" }[m[1]]} · Page ${m[2]}`;
    m = text.match(/^ลบ(สี่เหลี่ยม|วงรี|ลูกศร)\s*หน้า\s*(\d+)$/);
    if (m) return `Delete ${{ "สี่เหลี่ยม": "rectangle", "วงรี": "ellipse", "ลูกศร": "arrow" }[m[1]]} on page ${m[2]}`;
    m = text.match(/^✓\s*บันทึกการแก้ไขแล้ว:\s*(.+)$/);
    if (m) return "✓ Changes saved: " + m[1];
    m = text.match(/^เลือกแล้ว\s*(\d+)\s*หน้า$/);
    if (m) return `${m[1]} ${m[1] === "1" ? "page" : "pages"} selected`;
    m = text.match(/^([↻⟳↺])\s+หมุน\s+(\d+)°$/);
    if (m) return `${m[1]} Rotate ${m[2]}°`;
    m = text.match(/^([↻⟳↺])\s+(\d+)°\s+·\s+ยังไม่ได้เลือกหน้า$/);
    if (m) return `${m[1]} ${m[2]}° · No pages selected`;
    m = text.match(/^([↻⟳↺])\s+(\d+)°\s+·\s+(\d+)\s+หน้า$/);
    if (m) return `${m[1]} ${m[2]}° · ${m[3]} ${m[3] === "1" ? "page" : "pages"}`;
    m = text.match(/^หน้า\s*(\d+)\s*จาก\s*(\d+)\s*·\s*เลือกแล้ว\s*(\d+)\s*หน้า\s*—\s*หน้าที่ยังไม่เลือกจะไม่หมุน$/);
    if (m) return `Page ${m[1]} of ${m[2]} · ${m[3]} ${m[3] === "1" ? "page" : "pages"} selected — unselected pages will not rotate`;
    m = text.match(/^พรีวิวการหมุน\s*(\d+)°\s*—\s*หน้าที่ยังไม่เลือกจะคงเดิม$/);
    if (m) return `Rotation preview ${m[1]}° — unselected pages will remain unchanged`;
    m = text.match(/^หน้า\s*(\d+)\s*\/\s*(\d+)$/);
    if (m) return "Page " + m[1] + " / " + m[2];
    m = text.match(/^หน้า\s*(\d+)$/);
    if (m) return "Page " + m[1];
    m = text.match(/^(\d+)\s*หน้า$/);
    if (m) return `${m[1]} ${m[1] === "1" ? "page" : "pages"}`;
    m = text.match(/^(\d+)\s*ไฟล์$/);
    if (m) return `${m[1]} ${m[1] === "1" ? "file" : "files"}`;
    m = text.match(/^กำลังรวม\s*(\d+\/\d+)\s*:\s*(.*)$/);
    if (m) return "Merging " + m[1] + ": " + m[2];
    m = text.match(/^กำลังบีบอัดหน้า\s*(\d+\/\d+)\s*…$/);
    if (m) return "Compressing page " + m[1] + "…";
    m = text.match(/^กำลังบีบอัด\s+(.*)$/);
    if (m) return "Compressing " + m[1];
    m = text.match(/^กำลังแปลงรูปภาพ\s*(\d+\/\d+)\s*…$/);
    if (m) return "Converting image " + m[1] + "…";
    m = text.match(/^ดาวน์โหลด\s+(.+)$/);
    if (m) return "Download " + m[1];
    m = text.match(/^พบ\s*(\d+)\s*เครื่องมือ$/);
    if (m) return m[1] + " tools found";
    return null;
  }

  function textNodes(root) {
    if (!root) return [];
    if (root.nodeType === 3) {
      const parent = root.parentElement;
      if (!parent || parent.closest(SKIP_SELECTOR) || parent.closest('.lang-switch')) return [];
      return root.nodeValue.trim() ? [root] : [];
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent || parent.closest(SKIP_SELECTOR) || parent.closest('.lang-switch'))
          return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    const list = [];
    while (walker.nextNode()) list.push(walker.currentNode);
    return list;
  }

  function translateRegion(root) {
    if (!root) return;
    textNodes(root).forEach((node) => {
      const original = remember(node, "text", node.nodeValue);
      if (isEnglish()) {
        const key = original.trim();
        const en = EN[key] || translatePattern(key);
        if (en) {
          const nextVal = original.replace(key, en);
          if (node.nodeValue !== nextVal) node.nodeValue = nextVal;
        }
      } else {
        if (node.nodeValue !== original) node.nodeValue = original;
      }
    });

    const targets = [];
    if (root.nodeType === 1) {
      targets.push(root);
      if (root.querySelectorAll) {
        root.querySelectorAll("*").forEach(el => targets.push(el));
      }
    } else if (root.querySelectorAll) {
      root.querySelectorAll("*").forEach(el => targets.push(el));
    }

    targets.forEach((el) => {
      if (el.closest && el.closest('.lang-switch')) return;
      ATTRS.forEach((attr) => {
        const value = el.getAttribute(attr);
        if (!value) return;
        const original = remember(el, attr, value);
        if (isEnglish()) {
          const key = original.trim();
          const en = EN[key] || translatePattern(key);
          if (en) el.setAttribute(attr, en);
        } else {
          el.setAttribute(attr, original);
        }
      });
    });
  }

  function langSwitch() {
    const wrap = document.createElement("div");
    wrap.className = "lang-switch";
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", isEnglish() ? "Choose language" : "เลือกภาษา");
    wrap.innerHTML = `
      <button type="button" data-lang-switch="th" lang="th" title="ภาษาไทย">ไทย</button>
      <button type="button" data-lang-switch="en" lang="en" title="English">EN</button>`;
    return wrap;
  }

  function attachObserver() {
    if (observer || typeof MutationObserver === "undefined") return;
    observer = new MutationObserver((mutations) => {
      if (!isEnglish()) return;
      for (const m of mutations) {
        if (m.type === "childList") {
          m.addedNodes.forEach((node) => {
            if (node.nodeType === 1 || node.nodeType === 3) translateRegion(node);
          });
        } else if (m.type === "characterData") {
          translateRegion(m.target);
        }
      }
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  }

  function init() {
    const api = window.PDFi18n;
    if (!api) return;
    lang = api.lang;

    // Ensure language switcher in .top
    const top = document.querySelector(".top");
    if (top && !top.querySelector(".lang-switch")) {
      const staleNav = top.querySelector("nav.nav");
      if (staleNav) staleNav.remove();
      const btn = langSwitch();
      const menuBtn = top.querySelector(".menubtn");
      if (menuBtn) top.insertBefore(btn, menuBtn);
      else top.appendChild(btn);
    }

    const hasEnVersion = !!document.querySelector(".terms-en");

    if (!hasEnVersion) {
      translateRegion(document.querySelector("main") || document.body);
      attachObserver();
    }
    api.bootstrapSwitchButtons();

    api.onChange((next) => {
      lang = next;
      if (hasEnVersion) {
        const en = document.querySelector(".terms-en");
        const th = document.querySelector(".terms-th");
        if (en) en.hidden = !isEnglish();
        if (th) th.hidden = isEnglish();
        api.bootstrapSwitchButtons();
        return;
      }
      const root = document.querySelector("main") || document.body;
      document.documentElement.classList.toggle("is-en", isEnglish());
      if (root.classList) root.classList.toggle("is-en", isEnglish());
      translateRegion(root);
      api.bootstrapSwitchButtons();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
