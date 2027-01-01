// 雨夜快遞 service worker: runtime cache only. Nothing is precached — the city assets are ~170 MB
// and download progressively in-game; they enter the cache as the player actually fetches them,
// so a second visit starts fast without a 170 MB up-front install.
// Bump VERSION whenever unhashed public assets change; old caches are deleted on activate.
const VERSION = 'rnc-v3'; // cut20a-fix: drop stale caches after baked district removal
const MAX_CACHE_BYTES = 30 * 1024 * 1024; // skip caching single huge files; quota is shared

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const key of await caches.keys()) if (key !== VERSION) await caches.delete(key);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // same-origin only
  if (request.headers.has('range')) return; // media range requests go straight to network

  // navigations: network first so a new deploy's index (with new hashed bundles) wins,
  // cache fallback keeps the game openable offline
  if (request.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const res = await fetch(request);
        const cache = await caches.open(VERSION);
        cache.put(self.registration.scope, res.clone()).catch(() => {});
        return res;
      } catch {
        return (await caches.match(self.registration.scope)) || Response.error();
      }
    })());
    return;
  }

  // everything else: cache-first, fill the cache on the way through
  e.respondWith((async () => {
    const hit = await caches.match(request);
    if (hit) return hit;
    const res = await fetch(request);
    const len = Number(res.headers.get('content-length') || 0);
    if (res.ok && len <= MAX_CACHE_BYTES) {
      const cache = await caches.open(VERSION);
      cache.put(request, res.clone()).catch(() => { /* quota full: play on without caching */ });
    }
    return res;
  })());
});
