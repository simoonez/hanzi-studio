const CACHE_NAME = 'hanzi-studio-v3';
const STROKE_CACHE = 'hanzi-studio-strokes-v1';

const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.svg',
  './icons/icon-512.svg',
  './css/theme.css',
  './css/layout.css',
  './css/components.css',
  './css/print.css',
  './js/app.js',
  './js/i18n.js',
  './js/data/dictionary.js',
  './js/data/dictionaryExtra.js',
  './js/data/phrases.js',
  './js/data/radicals.js',
  './js/data/pinyin.js',
  './js/core/storage.js',
  './js/core/speech.js',
  './js/core/strokeLoader.js',
  './js/core/brushCanvas.js',
  './js/views/studioView.js',
  './js/views/libraryView.js',
  './js/views/reviewView.js',
  './js/views/phrasesView.js',
  './js/views/pinyinView.js',
  './js/views/radicalsView.js',
  './js/views/worksheetView.js',
  './js/views/readerView.js',
  './js/views/progressView.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== CACHE_NAME && k !== STROKE_CACHE)
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Cache Hanzi Writer library and character stroke JSONs aggressively for offline iPad use
  if (url.hostname.includes('cdn.jsdelivr.net') || url.hostname.includes('unpkg.com')) {
    event.respondWith(
      caches.open(STROKE_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        try {
          const response = await fetch(request);
          if (response.ok) cache.put(request, response.clone());
          return response;
        } catch (err) {
          return cached || Response.error();
        }
      })
    );
    return;
  }

  // Stale-while-revalidate for app shell
  event.respondWith(
    caches.match(request).then((cached) => {
      const fetchPromise = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok && url.origin === self.location.origin) {
            caches.open(CACHE_NAME).then((cache) => cache.put(request, networkResponse.clone()));
          }
          return networkResponse;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
