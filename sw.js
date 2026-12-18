const CACHE = 'richis-shell-v4.1.0';
const ROOT = new URL('./', self.location);
const ASSETS = ["index.html", "analysis.js", "boot.js", "calendar.js", "catalog.js", "coach.js", "icon-192.png", "icon-512.png", "icon.png", "illustrations.js", "library.js", "manifest.json", "mobile.js", "navigation.js", "planner.js", "plans.js", "progress.js", "session.js", "settings.js", "storage.js", "trainer.css", "training.js"];
const assetURLs = ASSETS.map(file => new URL(file, ROOT).href);
const entry = assetURLs[0];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache =>
    cache.addAll(assetURLs.map(url => new Request(url, {cache:'reload'})))
  ));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('richis-shell-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (!url.href.startsWith(ROOT.href)) return;
  const cleanURL = new URL(url.pathname, url.origin).href;
  const key = event.request.mode === 'navigate' && (cleanURL === ROOT.href || cleanURL === entry)
    ? entry : assetURLs.includes(cleanURL) ? cleanURL : null;
  if (!key) return;
  event.respondWith(caches.open(CACHE).then(async cache => await cache.match(key) || fetch(event.request)));
});
