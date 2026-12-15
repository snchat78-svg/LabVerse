const CACHE_PREFIX = "labverse-shell-";
const CACHE_NAME = "labverse-shell-development";
const PRECACHE_URLS = [];
self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      await cache.addAll(PRECACHE_URLS);
    } catch (error) {
      // A failed update must not leave an incomplete versioned cache behind.
      await caches.delete(CACHE_NAME);
      throw error;
    }
    // Do not skip waiting: existing tabs may still need lazy chunks from the
    // active worker's cache. The browser activates this worker after those
    // clients have gone away.
  })());
});
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((name) => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME).map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const scope = new URL(self.registration.scope);
  const url = new URL(request.url);
  if (url.origin !== scope.origin || !url.href.startsWith(scope.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    if (request.mode === "navigate") {
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(request, response.clone());
        return response;
      } catch {
        return (await cache.match(request)) || (await cache.match(new URL("./index.html", scope).href)) || Response.error();
      }
    }
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok && response.type === "basic") await cache.put(request, response.clone());
      return response;
    } catch {
      return new Response("This LabVerse resource is not available offline.", {status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
    }
  })());
});
