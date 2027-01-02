/* sound space lab: keeps the lab and its sounds on the phone, so it opens like an app and works offline.
   pages and code come from the network first (so updates arrive), sounds and fonts from the cache first.
   it only clears its own old caches (ssl-): the world and existenza keep theirs on the same address. */
const V = 'ssl-v3';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(['./', 'manifest.webmanifest', 'icon-192.png', 'lab-lang.js', '../lang.js', '../inapp.js'])).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ssl-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url), font = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (u.origin !== location.origin && !font) return;
  if (/\/sounds\//.test(u.pathname) || /fonts\.gstatic\.com$/.test(u.hostname) || /\.(png|webp)$/.test(u.pathname)){
    e.respondWith(caches.open(V).then(c => c.match(r).then(hit => hit || fetch(r).then(res => { if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res; }))));
    return;
  }
  e.respondWith(fetch(r).then(res => { if (res.ok){ const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; }).catch(() => caches.match(r)));
});
