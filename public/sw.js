const STATIC_CACHE = "qrfree-pwa-static-v1";
const GENERATOR_CACHE = "qrfree-pwa-generator-v1";
const OFFLINE_URL = "/offline.html";
const GENERATOR_PATHS = new Set(["/generate", "/en/generate"]);
const PRECACHE_URLS = [
  OFFLINE_URL,
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
  "/icons/apple-touch-icon.png",
  "/makeqr.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(STATIC_CACHE);
    await cache.addAll(PRECACHE_URLS);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keep = new Set([STATIC_CACHE, GENERATOR_CACHE]);
    const names = await caches.keys();
    await Promise.all(
      names
        .filter((name) => name.startsWith("qrfree-pwa-") && !keep.has(name))
        .map((name) => caches.delete(name)),
    );
    await self.clients.claim();
  })());
});

function generatorPath(pathname) {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  return GENERATOR_PATHS.has(normalized) ? normalized : null;
}

async function cacheGeneratorResponse(pathname, response) {
  const finalPath = generatorPath(pathname);
  const contentType = response.headers.get("content-type") || "";
  if (!finalPath || !response.ok || !contentType.includes("text/html")) return;

  const cache = await caches.open(GENERATOR_CACHE);
  const key = new Request(new URL(finalPath, self.location.origin).href);
  await cache.put(key, response.clone());
}

async function warmGenerator(pathname) {
  const requestedPath = generatorPath(pathname);
  if (!requestedPath) return;

  try {
    const response = await fetch(new Request(new URL(requestedPath, self.location.origin), {
      credentials: "same-origin",
      cache: "no-store",
    }));
    if (!response.ok || !response.headers.get("content-type")?.includes("text/html")) return;

    const finalUrl = new URL(response.url || new URL(requestedPath, self.location.origin));
    const finalPath = generatorPath(finalUrl.pathname);
    if (!finalPath) return;

    const html = await response.clone().text();
    await cacheGeneratorResponse(finalPath, response);

    const assets = new Set();
    const assetPattern = /(?:src|href)=["']([^"']*\/_next\/static\/[^"']+)["']/g;
    for (const match of html.matchAll(assetPattern)) {
      const assetUrl = new URL(match[1].replace(/&amp;/g, "&"), self.location.origin);
      if (assetUrl.origin === self.location.origin && assetUrl.pathname.startsWith("/_next/static/")) {
        assets.add(assetUrl.href);
      }
    }

    const cache = await caches.open(STATIC_CACHE);
    await Promise.all([...assets].map(async (assetUrl) => {
      const request = new Request(assetUrl, { credentials: "same-origin" });
      try {
        const assetResponse = await fetch(request);
        if (assetResponse.ok) await cache.put(request, assetResponse);
      } catch {
        // Keep the already cached offline shell available if an optional chunk fails.
      }
    }));
  } catch {
    // The current page remains usable. The cache is warmed on the next online visit.
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(STATIC_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;

  const response = await fetch(request);
  if (response.ok && response.type === "basic") {
    await cache.put(request, response.clone());
  }
  return response;
}

async function handleNavigation(request) {
  const url = new URL(request.url);
  const requestedGeneratorPath = generatorPath(url.pathname);
  try {
    const response = await fetch(request);
    const finalUrl = new URL(response.url || request.url);
    const finalGeneratorPath = generatorPath(finalUrl.pathname);
    if (finalGeneratorPath) {
      await cacheGeneratorResponse(finalGeneratorPath, response);
    } else if (requestedGeneratorPath) {
      await cacheGeneratorResponse(requestedGeneratorPath, response);
    }
    return response;
  } catch {
    if (requestedGeneratorPath) {
      const generatorCache = await caches.open(GENERATOR_CACHE);
      const cached = await generatorCache.match(
        new Request(new URL(requestedGeneratorPath, self.location.origin).href),
      );
      if (cached) return cached;
    }

    const staticCache = await caches.open(STATIC_CACHE);
    return (await staticCache.match(OFFLINE_URL))
      || new Response("QRFree is offline.", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
  }
}

self.addEventListener("message", (event) => {
  if (event.data?.type === "CACHE_GENERATOR") {
    event.waitUntil(warmGenerator(event.data.path));
  }
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (
    url.pathname.startsWith("/api/")
    || url.pathname.startsWith("/_next/data/")
    || url.pathname.startsWith("/_next/image")
    || url.pathname.startsWith("/_vercel/")
  ) return;

  if (request.mode === "navigate") {
    event.respondWith(handleNavigation(request));
    return;
  }

  if (
    url.pathname.startsWith("/_next/static/")
    || url.pathname.startsWith("/icons/")
    || url.pathname === "/makeqr.png"
    || url.pathname === OFFLINE_URL
  ) {
    event.respondWith(cacheFirst(request));
  }
});
