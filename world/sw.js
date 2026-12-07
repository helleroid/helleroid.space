/* helleroid.space/world · keeps the world on your device after the first visit.
   the page itself always asks the network first, so new versions show at once;
   pictures, fonts and the 3d library come from the device and refresh quietly in the background.
   her tracks are never stored here: they stream when you walk near the bass room or play them on the decks. */
const CACHE = 'hs-world-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('hs-world-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || r.headers.has('range') || /\.(mp3|wav|m4a)$/.test(u.pathname)) return;
  const same = u.origin === location.origin, fonts = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!same && !fonts) return;
  if (r.mode === 'navigate' || (same && u.pathname.startsWith('/data/'))){   // the page and its data (what she is making now, the log): network first, the stored copy when offline
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(CACHE).then(ca => ca.put(r, c)); return res; }).catch(() => caches.match(r)));
    return; }
  e.respondWith(caches.open(CACHE).then(ca => ca.match(r).then(hit => {   // the rest: from the device, refreshed behind
    const net = fetch(r).then(res => { if (res && (res.ok || res.type === 'opaque')) ca.put(r, res.clone()); return res; }).catch(() => hit);
    return hit || net; })));
});
