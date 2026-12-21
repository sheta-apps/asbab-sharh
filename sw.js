const CACHE = 'asbab-v1-98153347';
const FILES = ["./", "./002-1.mp3", "./002-2.mp3", "./002-3.mp3", "./005.mp3", "./006.mp3", "./007.mp3", "./008.mp3", "./009.mp3", "./010.mp3", "./011.mp3", "./012.mp3", "./013.mp3", "./014.mp3", "./015.mp3", "./016.mp3", "./017.mp3", "./018.mp3", "./020.mp3", "./021.mp3", "./022.mp3", "./023.mp3", "./024.mp3", "./025.mp3", "./026.mp3", "./093.mp3", "./108.mp3", "./b0.bin", "./b1.bin", "./b2.bin", "./b3.bin", "./b4.bin", "./b5.bin", "./b6.bin", "./b7.bin", "./idx.json", "icon-192.png", "icon-512.png", "index.html", "manifest.json", "sw.js"];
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
