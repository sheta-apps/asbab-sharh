const CACHE = 'asbab-v1-45564260';
const FILES = ["./", "./002-1.mp3", "./002-2.mp3", "./002-3.mp3", "./093.mp3", "./108.mp3", "./b0.bin", "./b1.bin", "./b2.bin", "./b3.bin", "./b4.bin", "./b5.bin", "./b6.bin", "./b7.bin", "./idx.json", "icon-192.png", "icon-512.png", "index.html", "manifest.json", "sw.js"];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => {
    if (r) return r;
    return fetch(e.request).catch(() => e.request.mode === 'navigate' ? caches.match('index.html') : Response.error());
  }));
});
