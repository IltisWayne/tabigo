// Erst Netz, sonst Zwischenspeicher: Updates kommen sofort an, offline läuft alles weiter.
const C = 'tabigo', F = ['./', 'index.html', 'vocab.js', 'app.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(C), hit = () => c.match(e.request, {ignoreSearch: true});
    const net = fetch(e.request, {cache: 'no-cache'}).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    const slow = new Promise(r => setTimeout(r, 3000)).then(hit); // schlechtes Netz: nach 3 s aus dem Speicher
    try { return (await Promise.race([net, slow])) || await net; } catch { return (await hit()) || Response.error(); }
  })());
});
