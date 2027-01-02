const CACHE_NAME = "meridian-magazine-v6";
const CACHE_PREFIX = "meridian-magazine-";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/info.css",
  "./images/founder.jpg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./images/football-academy-hero.jpg",
  "./images/football-coach-drills.jpg",
  "./images/football-dusk-pitch.jpg",
  "./images/architecture-cover.jpg",
  "./images/analog-cover.jpg",
  "./images/slowweb-cover.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Never intercept sitemap, robots, admin studio, raw post files, or live manifest data
  if (
    url.pathname.endsWith("/sitemap.xml") ||
    url.pathname.endsWith("/robots.txt") ||
    url.pathname.includes("/admin/") ||
    url.pathname.includes("/posts/") ||
    url.pathname.includes("/data/")
  ) {
    return;
  }

  // Network-first for HTML navigations so updates appear promptly while still working offline
  if (request.mode === "navigate" || request.headers.get("accept")?.includes("text/html")) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then((hit) => hit || caches.match("./index.html")))
    );
    return;
  }

  // Cache-first with background refresh for manifest and icons
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
