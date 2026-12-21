const CACHE = 'asbab-v2-20261221205909';
const FILES = ["./", "./002-1.mp3", "./002-2.mp3", "./002-3.mp3", "./002-4.mp3", "./003-1.mp3", "./003-2.mp3", "./004-1.mp3", "./004-2.mp3", "./005.mp3", "./006.mp3", "./007.mp3", "./008.mp3", "./009.mp3", "./010.mp3", "./011.mp3", "./012.mp3", "./013.mp3", "./014.mp3", "./015.mp3", "./016.mp3", "./017.mp3", "./018.mp3", "./019.mp3", "./020.mp3", "./021.mp3", "./022.mp3", "./023.mp3", "./024-1.mp3", "./024-2.mp3", "./025.mp3", "./026.mp3", "./028.mp3", "./029.mp3", "./030.mp3", "./031.mp3", "./032.mp3", "./033-1.mp3", "./033-2.mp3", "./034.mp3", "./035.mp3", "./036.mp3", "./037.mp3", "./038.mp3", "./039.mp3", "./040.mp3", "./041.mp3", "./042.mp3", "./043.mp3", "./044.mp3", "./045.mp3", "./046.mp3", "./047.mp3", "./048.mp3", "./049.mp3", "./050.mp3", "./051.mp3", "./052.mp3", "./053.mp3", "./054.mp3", "./055.mp3", "./056.mp3", "./057.mp3", "./058.mp3", "./059.mp3", "./060.mp3", "./061.mp3", "./062.mp3", "./063.mp3", "./064.mp3", "./065.mp3", "./066.mp3", "./068.mp3", "./069.mp3", "./070.mp3", "./072.mp3", "./073.mp3", "./074.mp3", "./075.mp3", "./076.mp3", "./077.mp3", "./078.mp3", "./079.mp3", "./080.mp3", "./081.mp3", "./082.mp3", "./083.mp3", "./086.mp3", "./087.mp3", "./088.mp3", "./089.mp3", "./092.mp3", "./093.mp3", "./094.mp3", "./095.mp3", "./096.mp3", "./097.mp3", "./099.mp3", "./100.mp3", "./102.mp3", "./104.mp3", "./106.mp3", "./107.mp3", "./108.mp3", "./109.mp3", "./110.mp3", "./111.mp3", "./112.mp3", "./113.mp3", "./114.mp3", "./b0.bin", "./b1.bin", "./b2.bin", "./b3.bin", "./b4.bin", "./b5.bin", "./b6.bin", "./b7.bin", "./idx.json", "icon-192.png", "icon-512.png", "index.html", "manifest.json", "sw.js"];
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
