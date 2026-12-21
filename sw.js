const CACHE = 'asbab-v1-5601045';
const FILES = ["./", "./093-01.webp", "./093-02.webp", "./093-03.webp", "./093-04.webp", "./093.mp3", "./108-01.webp", "./108-02.webp", "./108-03.webp", "./108.mp3", "icon-192.png", "icon-512.png", "index.html", "manifest.json", "sw.js"];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request).catch(() => caches.match('index.html'))));
});
