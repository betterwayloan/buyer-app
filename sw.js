// App shell cache so the buyer app opens instantly and works on weak open-home signal.
const CACHE = 'buyer-app-v8';
const SHELL = ['./Lead%20Gen%20App.dc.html?app=buyer', './support.js', './services.js', './i18n.js', './allloans.js', './vendor/react-18.3.1.production.min.js', './vendor/react-dom-18.3.1.production.min.js', './icon-512.png', './manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
// drop older app-shell caches so phones don't keep stale copies
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  // never cache API answers (lead products, config): only the app shell
  if (e.request.method !== 'GET' || e.request.url.includes('/api/')) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
// TODO (developer): push notifications for "report ready" / "offer from broker" via self.addEventListener('push', ...)
