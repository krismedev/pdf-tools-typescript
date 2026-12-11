/// <reference lib="webworker" />

const CACHE_NAME = "pdf-tools-runtime-v4";
const CORE_CACHE = "pdf-tools-core-v10";
const FONT_CACHE = "pdf-tools-fonts-v1";

const TOOL_PAGES = [
  "/choose/Image-Color-Extractor.html",
  "/choose/auto-rename-pdf.html",
  "/choose/compare.html",
  "/choose/compress.html",
  "/choose/convert-pictopdf-2.html",
  "/choose/convert-pictopdf.html",
  "/choose/crop.html",
  "/choose/delete-pages.html",
  "/choose/diff-text.html",
  "/choose/edit.html",
  "/choose/merge.html",
  "/choose/ocr.html",
  "/choose/organize.html",
  "/choose/page-numbers.html",
  "/choose/password-generator.html",
  "/choose/pdf-to-image.html",
  "/choose/pdf-to-office.html",
  "/choose/pdf-to-powerpoint.html",
  "/choose/protect.html",
  "/choose/qrcode.html",
  "/choose/redact.html",
  "/choose/repair.html",
  "/choose/rotate.html",
  "/choose/scan.html",
  "/choose/sign.html",
  "/choose/split.html",
  "/choose/terms.html",
  "/choose/unlock.html",
  "/choose/watermark.html",
] as const;

const CORE_URLS = [
  "/",
  "/index.html",
  "/about.html",
  "/contact.html",
  "/privacy.html",
  "/review.html",
  "/offline.html",
  "/site.webmanifest",
  "/i18n.js",
  "/ads-config.js",
  "/ads.js",
  "/cookie-consent.js",
  "/choose/menu.js",
  "/choose/tool-page.js",
  "/choose/tool-i18n.js",
  "/choose/memory-guard.js",
  "/choose/pdf-render-utils.js",
  "/choose/thai-font-utils.js",
  "/choose/ui.css",
  "/choose/tool.css",
  "/choose/compress.css",
  "/vendor/pdf.min.js",
  "/vendor/pdf-lib.min.js",
  "/vendor/pdf.worker.min.js",
  "/vendor/qrcode.min.js",
  "/icon-192.png",
  "/icon-512.png",
  "/apple-touch-icon.png",
  "/favicon-16x16.png",
  "/favicon-32x32.png",
  "/favicon.svg",
  "/favicon.ico",
] as const;

const PRECACHE_URLS: readonly string[] = [...CORE_URLS, ...TOOL_PAGES];
const PRECACHE_SET = new Set<string>(PRECACHE_URLS);

const FONT_ORIGINS = [
  "https://fonts.googleapis.com",
  "https://fonts.gstatic.com",
];

const CDN_ORIGINS = [
  "https://cdn.jsdelivr.net",
  "https://cdnjs.cloudflare.com",
];

export function normalizeHtmlPath(pathname: string): string {
  if (pathname === "/" || pathname === "/index" || pathname === "/index.html") {
    return "/index.html";
  }
  return pathname.endsWith(".html")
    ? pathname
    : `${pathname.replace(/\/$/, "")}.html`;
}

function ensureNonRedirected(response: Response): Response {
  if (!response.redirected) return response;
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: new Headers(response.headers),
  });
}

if (typeof self !== "undefined" && "addEventListener" in self) {
  const sw = self as unknown as ServiceWorkerGlobalScope;

  sw.addEventListener("install", (event: ExtendableEvent) => {
    event.waitUntil(
      caches
        .open(CORE_CACHE)
        .then(async (cache) => {
          await Promise.allSettled(
            PRECACHE_URLS.map(async (url) => {
              try {
                const response = await fetch(url, { cache: "reload" });
                if (response.ok) {
                  await cache.put(url, ensureNonRedirected(response));
                }
              } catch {
                // ข้ามไฟล์ที่โหลดไม่สำเร็จชั่วคราว ไม่ให้ทั้ง SW install ล้มเหลว
              }
            })
          );
        })
        .then(() => sw.skipWaiting())
    );
  });

  sw.addEventListener("activate", (event: ExtendableEvent) => {
    event.waitUntil(
      caches
        .keys()
        .then((keys) =>
          Promise.all(
            keys
              .filter(
                (key) =>
                  key !== CACHE_NAME &&
                  key !== CORE_CACHE &&
                  key !== FONT_CACHE
              )
              .map((key) => caches.delete(key))
          )
        )
        .then(() => sw.clients.claim())
    );
  });

  sw.addEventListener("fetch", (event: FetchEvent) => {
    const { request } = event;
    if (request.method !== "GET") return;

    const url = new URL(request.url);

    if (
      url.hostname.includes("googlesyndication.com") ||
      url.hostname.includes("google-analytics.com") ||
      url.hostname.includes("googletagmanager.com") ||
      url.hostname.includes("doubleclick.net")
    ) {
      return;
    }

    const isSameOrigin = url.origin === sw.location.origin;
    const normalizedPath = isSameOrigin
      ? normalizeHtmlPath(url.pathname)
      : url.pathname;

    // 1. Precache core assets & tool pages -> Cache First
    if (
      isSameOrigin &&
      (PRECACHE_SET.has(url.pathname) || PRECACHE_SET.has(normalizedPath))
    ) {
      event.respondWith(
        (async () => {
          const cache = await caches.open(CORE_CACHE);
          const cached =
            (await cache.match(request, { ignoreSearch: true })) ||
            (await cache.match(normalizedPath, { ignoreSearch: true })) ||
            (await caches.match(request, { ignoreSearch: true }));
          if (cached) return ensureNonRedirected(cached);

          try {
            const response = await fetch(request);
            const clean = ensureNonRedirected(response);
            if (response.ok) {
              void cache.put(normalizedPath, clean.clone());
            }
            return clean;
          } catch {
            if (
              request.mode === "navigate" ||
              request.destination === "document" ||
              normalizedPath.endsWith(".html")
            ) {
              const offline = await cache.match("/offline.html");
              if (offline) return ensureNonRedirected(offline);
            }
            return Response.error();
          }
        })()
      );
      return;
    }

    // 2. /vendor/* -> Cache First
    if (isSameOrigin && url.pathname.startsWith("/vendor/")) {
      event.respondWith(
        caches.match(request, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          return fetch(request).then((response) => {
            if (response.ok) {
              const clone = response.clone();
              void caches.open(CORE_CACHE).then((cache) => cache.put(request, clone));
            }
            return response;
          });
        })
      );
      return;
    }

    // 3. Google Fonts -> Stale-While-Revalidate
    if (FONT_ORIGINS.includes(url.origin)) {
      event.respondWith(
        caches.open(FONT_CACHE).then((cache) =>
          cache.match(request).then((cached) => {
            const fetchPromise = fetch(request)
              .then((response) => {
                if (response.ok || response.type === "opaque") {
                  void cache.put(request, response.clone());
                }
                return response;
              })
              .catch(() => cached || Response.error());
            return cached || fetchPromise;
          })
        )
      );
      return;
    }

    // 4. CDN Libraries -> Stale-While-Revalidate
    if (CDN_ORIGINS.includes(url.origin)) {
      event.respondWith(
        caches.open(CACHE_NAME).then((cache) =>
          cache.match(request).then((cached) => {
            const fetchPromise = fetch(request)
              .then((response) => {
                if (response.ok || response.type === "opaque") {
                  void cache.put(request, response.clone());
                }
                return response;
              })
              .catch(() => cached || Response.error());
            return cached || fetchPromise;
          })
        )
      );
      return;
    }

    // 5. Fallback -> Network First with offline cache
    event.respondWith(
      fetch(request)
        .then((response) =>
          request.mode === "navigate" ? ensureNonRedirected(response) : response
        )
        .catch(async () => {
          const cached =
            (await caches.match(request, { ignoreSearch: true })) ||
            (isSameOrigin
              ? await caches.match(normalizedPath, { ignoreSearch: true })
              : undefined);
          if (cached) {
            return request.mode === "navigate"
              ? ensureNonRedirected(cached)
              : cached;
          }
          if (request.mode === "navigate" || request.destination === "document") {
            const offline = await caches.match("/offline.html");
            if (offline) return ensureNonRedirected(offline);
          }
          return Response.error();
        })
    );
  });
}
