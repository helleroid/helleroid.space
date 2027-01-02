/* existenza: keeps the instrument on the phone, so it opens like an app and works offline.
   the page comes from the network first (so updates arrive), pictures from the cache first.
   every app on helleroid.space has its own prefix and only ever clears its own old caches. */
const P = 'existenza-', V = P + 'v2', CORE = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', '../inapp.js', '../assets/synth-lang.js', '../assets/synth-dev.js'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(CORE))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(P) && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  const kept = () => caches.open(V).then(c => c.match(r, {ignoreSearch: true}));
  if (/\.(png|jpg|webp)$/.test(u.pathname)){
    e.respondWith(kept().then(hit => hit || fetch(r).then(res => { if (res.ok){ const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; })));
    return;
  }
  e.respondWith(fetch(r).then(res => { if (res.ok){ const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; }).catch(() => kept()));
});
