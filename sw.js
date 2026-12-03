// Service worker: makes the app installable and lets it run offline.
//
// IMPORTANT: when you change any file, bump the version below (v2, v3, …).
// When you add or rename a file, update APP_FILES too (it must match the
// <script> tags in index.html).
const CACHE = 'my-list-v4';

const APP_FILES = [
  './',
  'index.html',
  'styles.css',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
  'js/config.js',
  'js/dom.js',
  'js/uid.js',
  'js/node.js',
  'js/load.js',
  'js/state.js',
  'js/save.js',
  'js/esc.js',
  'js/pathTo.js',
  'js/atLimitFor.js',
  'js/isDone.js',
  'js/countAll.js',
  'js/current.js',
  'js/setFilter.js',
  'js/render.js',
  'js/route.js',
  'js/go.js',
  'js/finishEdit.js',
  'js/showEquipmentBox.js',
  'js/setMode.js',
  'js/showStart.js',
  'js/registerSW.js',
  'js/handlers/onAddSubmit.js',
  'js/handlers/onListClick.js',
  'js/handlers/onEditKeydown.js',
  'js/handlers/onEditFocusout.js',
  'js/handlers/onCrumbsClick.js',
  'js/handlers/onBackClick.js',
  'js/handlers/onFilterClick.js',
  'js/handlers/onClearClick.js',
  'js/handlers/onUndoClick.js',
  'js/handlers/onModeClick.js',
  'js/handlers/onSwitchClick.js',
  'js/handlers/onInstallClick.js',
  'js/main.js'
];

// Download every app file into the cache when the service worker is installed.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(APP_FILES)).then(() => self.skipWaiting()));
});

// Delete caches left over from older versions.
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Stale-while-revalidate: answer from the cache straight away, and refresh the
// cached copy from the network in the background. Also caches Google Fonts on
// first use so they work offline afterwards.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith('http')) return;

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req, {ignoreSearch: req.mode === 'navigate'});
    const network = fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
      return res;
    }).catch(() => null);

    if (cached) { e.waitUntil(network); return cached; }
    const res = await network;
    if (res) return res;
    // offline and not cached: for a page load, fall back to the app itself
    if (req.mode === 'navigate') return (await cache.match('index.html')) || Response.error();
    return Response.error();
  })());
});
