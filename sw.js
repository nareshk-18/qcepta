/**
 * Offline support for qcepta.
 * Precaches the hub, every module and the shared core on first visit, then serves
 * same-origin requests stale-while-revalidate: cached copy first, refreshed in the
 * background so the next load picks up new deploys. KaTeX fonts are cached on use.
 *
 * Bump CACHE_VERSION when PRECACHE changes (tests/offline.test.mjs checks the list).
 */
const CACHE_VERSION = 'v7';
const CACHE_NAME = `qcepta-${CACHE_VERSION}`;

const MODULE_DIRS = ['direction-cosines', 'vectors-3d', 'lines-and-planes', 'conic-sections', 'matrices', 'product-of-vectors', 'trigonometry-transformations', 'differentiation', 'straight-lines'];

const PRECACHE = [
  './',
  './index.html',
  './modules.js',
  './core/math.js',
  './core/matrix.js',
  './core/nav.js',
  './core/offline.js',
  './core/quiz.js',
  './core/scene3d.js',
  './core/shell.js',
  './core/storage.js',
  './core/styles.css',
  './core/viewer.js',
  './core/vendor/katex/katex.min.css',
  './core/vendor/katex/katex.min.js',
  './core/vendor/katex/auto-render.min.js',
  ...MODULE_DIRS.flatMap((dir) => [
    `./maths/${dir}/`,
    `./maths/${dir}/index.html`,
    `./maths/${dir}/data.js`
  ])
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith('qcepta-') && k !== CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(request, { ignoreSearch: request.mode === 'navigate' });
      const network = fetch(request)
        .then((response) => {
          if (response.ok) cache.put(request, response.clone());
          return response;
        })
        .catch(() => cached || Response.error());
      if (cached) {
        event.waitUntil(network);
        return cached;
      }
      return network;
    })
  );
});
