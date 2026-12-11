import esbuild from "esbuild";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

const TS_ENTRIES = [
  { in: "src/shared/ads-config.ts", out: "ads-config.js" },
  { in: "src/shared/menu.ts", out: "choose/menu.js" },
  { in: "src/shared/memory-guard.ts", out: "choose/memory-guard.js" },
  { in: "src/shared/pdf-render-utils.ts", out: "choose/pdf-render-utils.js" },
  { in: "src/shared/thai-font-utils.ts", out: "choose/thai-font-utils.js" },
  { in: "src/tools/tool-page.ts", out: "choose/tool-page.js" },
  { in: "src/sw/service-worker.ts", out: "service-worker.js" },
];

await Promise.all(
  TS_ENTRIES.map((entry) =>
    esbuild.build({
      entryPoints: [path.join(ROOT, entry.in)],
      outfile: path.join(DIST, entry.out),
      bundle: true,
      minify: true,
      sourcemap: false,
      target: ["es2020"],
      format: "iife",
      charset: "utf8",
      legalComments: "none",
    })
  )
);

const STATIC_ROOT_FILES = [
  "index.html",
  "about.html",
  "contact.html",
  "privacy.html",
  "review.html",
  "offline.html",
  "i18n.js",
  "ads.js",
  "ads.txt",
  "cookie-consent.js",
  "site.webmanifest",
  "robots.txt",
  "sitemap.xml",
  "_headers",
  "apple-touch-icon.png",
  "favicon-16x16.png",
  "favicon-32x32.png",
  "favicon.ico",
  "favicon.svg",
  "icon-192.png",
  "icon-512.png",
  "og-image.png",
];

for (const file of STATIC_ROOT_FILES) {
  const src = path.join(ROOT, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(DIST, file));
  }
}

const chooseOut = path.join(DIST, "choose");
fs.mkdirSync(chooseOut, { recursive: true });
for (const entry of fs.readdirSync(path.join(ROOT, "choose"))) {
  if (
    entry.endsWith(".html") ||
    entry.endsWith(".css") ||
    entry === "tool-i18n.js"
  ) {
    fs.copyFileSync(
      path.join(ROOT, "choose", entry),
      path.join(chooseOut, entry)
    );
  }
}

const vendorSrc = path.join(ROOT, "vendor");
const vendorOut = path.join(DIST, "vendor");
if (fs.existsSync(vendorSrc)) {
  fs.mkdirSync(vendorOut, { recursive: true });
  for (const entry of fs.readdirSync(vendorSrc)) {
    fs.copyFileSync(path.join(vendorSrc, entry), path.join(vendorOut, entry));
  }
}

console.log(`Built ${TS_ENTRIES.length} TypeScript bundles and static assets into dist/`);
