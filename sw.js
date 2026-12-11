const CACHE = 'richis-shell-v1.5.0-complete';
const ROOT = new URL('./', self.location);
const ASSETS = ['index.html', 'app.js', 'manifest.json', 'icon.png', 'icon-192.png', 'icon-512.png'];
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
