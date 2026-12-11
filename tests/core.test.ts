import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { estimateMemory } from "../src/shared/memory-guard";
import { correctThaiGlyphs, toThaiDigits } from "../src/shared/thai-font-utils";
import { normalizeHtmlPath } from "../src/sw/service-worker";
import { buildOutputFilename, escapeXml, formatBytes } from "../src/tools/tool-helpers";

test("correctThaiGlyphs shapes tall consonants, lower consonants, and tone marks", () => {
  // ปิ -> ป + shifted left upper vowel \uF710
  assert.equal(correctThaiGlyphs("ปิ"), "ป\uF710");
  // น้ำ -> น + \uF70B (low tone mark) + ำ
  assert.equal(correctThaiGlyphs("น้ำ"), "น\uF70B\u0E33");
  // ปี่ -> ป + \uF711 + \uF705 (top tone mark above upper vowel)
  assert.equal(correctThaiGlyphs("ปี่"), "ป\uF711\uF705");
  // ญุ -> \uF719 + ุ
  assert.equal(correctThaiGlyphs("ญุ"), "\uF719\u0E38");
  assert.equal(correctThaiGlyphs(""), "");
});

test("toThaiDigits converts Arabic digits to Thai digits", () => {
  assert.equal(toThaiDigits("หน้า 1 / 10"), "หน้า ๑ / ๑๐");
  assert.equal(toThaiDigits(2569), "๒๕๖๙");
  assert.equal(toThaiDigits(null), "");
  assert.equal(toThaiDigits(undefined), "");
});

test("estimateMemory classifies small vs huge files and bounds batchPages", () => {
  const small = estimateMemory(2 * 1024 * 1024, { pageCount: 5, tool: "rotate" });
  assert.equal(small.level, "ok");
  assert.ok(small.batchPages >= 2 && small.batchPages <= 20);

  const huge = estimateMemory(900 * 1024 * 1024, {
    pageCount: 500,
    tool: "pdf-to-image",
  });
  assert.equal(huge.level, "danger");
});

test("normalizeHtmlPath supports clean URLs and .html extensions", () => {
  assert.equal(normalizeHtmlPath("/"), "/index.html");
  assert.equal(normalizeHtmlPath("/index"), "/index.html");
  assert.equal(normalizeHtmlPath("/index.html"), "/index.html");
  assert.equal(normalizeHtmlPath("/choose/merge"), "/choose/merge.html");
  assert.equal(normalizeHtmlPath("/choose/merge.html"), "/choose/merge.html");
});

test("tool helpers escape XML and format output filenames/bytes safely", () => {
  assert.equal(escapeXml(`<a & "b">'c'`), "&lt;a &amp; &quot;b&quot;&gt;&apos;c&apos;");
  assert.equal(buildOutputFilename("report.PDF", "watermarked", "pdf"), "report-watermarked.pdf");
  assert.equal(formatBytes(512), "512 B");
  assert.equal(formatBytes(2048), "2.0 KB");
  assert.equal(formatBytes(5 * 1024 * 1024), "5.00 MB");
});

test("no hardcoded CDN pdf.worker.min.js remains in choose/*.html", () => {
  const chooseDir = path.join(process.cwd(), "choose");
  const htmlFiles = fs.readdirSync(chooseDir).filter((f) => f.endsWith(".html"));
  assert.ok(htmlFiles.length >= 25);
  for (const file of htmlFiles) {
    const content = fs.readFileSync(path.join(chooseDir, file), "utf8");
    assert.equal(
      content.includes("cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"),
      false,
      `Found hardcoded CDN workerSrc in ${file}`
    );
  }
});
