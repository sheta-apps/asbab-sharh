const CACHE = 'asbab-v3-20261222120635';
const SHELL = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "fonts/Cairo-arabic.woff2", "fonts/Cairo-latin.woff2", "fonts/NotoKufiArabic-arabic.woff2", "fonts/NotoKufiArabic-latin.woff2"];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {}));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
function rangeFrom(buf, rng) {
  const parts = rng.replace('bytes=', '').split('-');
  const size = buf.byteLength;
  let a = parts[0] ? parseInt(parts[0]) : 0;
  let b = parts[1] ? parseInt(parts[1]) : size - 1;
  if (b >= size) b = size - 1;
  if (a > b) a = 0;
  const slice = buf.slice(a, b + 1);
  return new Response(slice, {status: 206, headers: {
    'Content-Type': 'audio/mpeg',
    'Content-Range': 'bytes ' + a + '-' + b + '/' + size,
    'Accept-Ranges': 'bytes',
    'Content-Length': String(slice.byteLength)
  }});
}
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  if (u.pathname.slice(-4) === '.mp3' || u.pathname.slice(-4) === '.ogg') {
    e.respondWith((async () => {
      let res = await caches.match(u.pathname, {ignoreSearch: true});
      if (!res) {
        res = await fetch(e.request);
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(u.pathname, copy)).catch(() => {});
        }
      }
      if (!res) return Response.error();
      const rng = e.request.headers.get('range');
      if (!rng) return res;
      return rangeFrom(await res.clone().arrayBuffer(), rng);
    })().catch(() => fetch(e.request)));
    return;
  }
  if (u.pathname.slice(-4) === '.bin' || u.pathname.slice(-5) === '.webp') return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put('index.html', copy)).catch(() => {});
      return r;
    }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => {
    if (r) return r;
    return fetch(e.request).then(resp => {
      if (resp && resp.status === 200) {
        const copy = resp.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      }
      return resp;
    }).catch(() => e.request.mode === 'navigate' ? caches.match('index.html') : Response.error());
  }));
});
