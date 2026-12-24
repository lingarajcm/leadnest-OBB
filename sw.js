const CACHE_NAME = 'leadnest-obb-v1';
const EXEC_URL = 'https://script.google.com/macros/s/AKfycbyuZPRuGY4y4qHVSgqKC6x4b549Lm7SWtiH6D3hdUn_AB9p3k4R4BQLB47JVOdPDLi47Q/exec';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './config.json',
  './Logo.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin === 'https://script.google.com' || req.url.startsWith(EXEC_URL)) {
    event.respondWith(fetch(req));
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.status === 200 && url.origin === self.location.origin) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      });
    })
  );
});
