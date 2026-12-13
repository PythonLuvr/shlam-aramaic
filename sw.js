const CACHE_NAME = 'shlam-aramaic-v27';
const ASSETS = [
  './',
  './index.html',
  './styles.css?v=26',
  './app.js?v=27',
  './manifest.json',
  './data/journey_art.js?v=25',
  './data/strokes.js?v=16',
  './data/lessons.js?v=27',
  './data/prayers.js?v=27',
  './data/vocab.js?v=11',
  './data/script_guide.js?v=11'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.pathname.startsWith('/api/')) return;
  if (event.request.method !== 'GET') return;

  // Audio & era illustrations: cache-first for instant offline playback
  if (url.pathname.includes('/audio/') || url.pathname.includes('/images/')) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((resp) => {
          if (resp.ok) {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
          }
          return resp;
        });
      })
    );
    return;
  }

  // App shell (HTML/CSS/JS): network-first so updates show immediately, offline fallback to cache
  event.respondWith(
    fetch(event.request)
      .then((resp) => {
        if (resp.ok) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
        }
        return resp;
      })
      .catch(() => caches.match(event.request))
  );
});
