// Service worker – díky němu hra funguje i bez internetu a dá se přidat na plochu.
// Při každé nové verzi stačí změnit číslo verze, aby si telefony stáhly novinky.
const CACHE = 'santas-fire-brigade-v1.1';
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './en/',
  './en/index.html',
  './en/manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

// Hudba se ukládá zvlášť – kdyby se nestáhla, hra funguje dál s 8bitovou melodií
const EXTRA = ["./music/holiday.mp3", "./music/frost.mp3", "./music/victory.mp3"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(CORE).then(() => Promise.all(EXTRA.map((u) => c.add(u).catch(() => null)))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('santas-fire-brigade-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // hudbu (MP3) prohlížeč načítá po kouscích – posíláme ji celou z mezipaměti
  if (url.pathname.endsWith('.mp3')) {
    event.respondWith((async () => {
      const c = await caches.open(CACHE);
      const hit = await c.match(url.pathname.replace(/^.*\/music\//, './music/'));
      if (!hit) return fetch(req);
      const range = req.headers.get('range');
      if (!range) return hit;
      // Safari chce hudbu po kouscích (206 Partial Content)
      const buf = await hit.arrayBuffer();
      const m = /bytes=(\d*)-(\d*)/.exec(range);
      const start = m && m[1] ? +m[1] : 0, end = m && m[2] ? Math.min(+m[2], buf.byteLength - 1) : buf.byteLength - 1;
      return new Response(buf.slice(start, end + 1), { status: 206, headers: {
        'Content-Type': 'audio/mpeg', 'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`,
        'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
    })());
    return;
  }
  // nejdřív z mezipaměti (rychlé a offline), na pozadí se stáhne čerstvá verze
  event.respondWith(
    caches.open(CACHE).then((cache) =>
      cache.match(req).then((cached) => {
        const fresh = fetch(req).then((res) => {
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        }).catch(() => cached);
        return cached || fresh;
      })
    )
  );
});
