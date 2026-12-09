/* helleroid.space · rest
   the world pages (world, darkness, feld) share this file. it keeps the phone cool and the visit short.
   · tab hidden or phone locked: nothing renders, the page's own sound sleeps.
   · no touch for DROWSY seconds: the picture slows to ~10 frames a second.
   · no touch for IDLE seconds: the world pauses until someone taps "come back".
   · a day has a soft limit: a note at NOTE minutes, the world rests at LIMIT minutes,
     "EXTRA more minutes" can be taken once a day. counted per device, per berlin day, in localStorage 'hs_time'.
   a page tells this file what it is doing:
     HS_REST.enter()        the visitor went in (time starts counting)
     HS_REST.audio(ctx)     an AudioContext to put to sleep and wake again
     HS_REST.keep = fn      returns 2 while something moves on its own (a ride, a climb): no slowing, no pausing
                            returns 1 while music plays: slowing is fine, no pausing
     HS_REST.frame(now)     call at the top of each animation frame; false means skip drawing this frame
   the picture: window.HS_QUALITY is 'light', 'auto' or 'full' (chosen on the enter screen, kept in localStorage 'hs_quality',
   or ?q=light / ?q=full for one visit). light draws at most 30 frames a second without glow; full keeps every light and the sharpest picture.
   ?rest=off on any address switches the limit and the pausing off on this device (for building and filming),
   ?rest=on switches it back, ?rest=test runs everything in seconds. */
(function () {
  var Q = location.search, M = /[?&]rest=test\b/.test(Q);
  var NOTE = M ? 0.5 : 40, LIMIT = M ? 1 : 60, EXTRA = M ? 0.5 : 10;   // minutes
  var DROWSY = M ? 6 : 45, IDLE = M ? 15 : 240;                       // seconds
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }
  if (/[?&]rest=off\b/.test(Q)) put('hs_rest_off', '1');
  if (/[?&]rest=on\b/.test(Q)) put('hs_rest_off', null);
  var OFF = !!get('hs_rest_off') && !M;
  var QQ = (Q.match(/[?&]q=(light|auto|full)\b/) || [])[1], QL = QQ || get('hs_quality');
  window.HS_QUALITY = QL === 'light' || QL === 'full' ? QL : 'auto';
  var uk = window.LANG === 'uk' || /[?&]lang=uk\b/.test(Q);
  var T = uk ? {
    rest: 'світ відпочиває', today: function (m) { return m + ' хвилин тут сьогодні.'; },
    again: 'він відкриється знову завтра. цю вкладку вже можна закрити.',
    more: function (m) { return 'ще ' + m + ' хвилин'; }, back: 'назад до порталів',
    paused: 'пауза', still: 'нічого не рухалось, тож світ зупинився, щоб берегти батарею.', wake: 'повернутись',
    note: function (a, b) { return a + ' хвилин тут сьогодні · світ відпочине на ' + b; }, ok: 'добре',
    pic: 'картинка', q: {light: 'легка', auto: 'збалансована', full: 'повна'}
  } : {
    rest: 'the world rests', today: function (m) { return m + (m === 1 ? ' minute' : ' minutes') + ' here today.'; },
    again: 'it opens again tomorrow. you can close this tab now.',
    more: function (m) { return m + ' more minutes'; }, back: 'back to the portals',
    paused: 'paused', still: 'nothing moved for a while, so the world paused to save your battery.', wake: 'come back',
    note: function (a, b) { return a + ' minutes here today · the world rests at ' + b; }, ok: 'ok',
    pic: 'picture', q: {light: 'light', auto: 'balanced', full: 'full'}
  };
  var R = window.HS_REST = { still: false, slow: false, entered: false, keep: null, off: OFF };
  var PH = innerWidth < 700 || !!(window.matchMedia && matchMedia('(pointer:coarse)').matches);   // a phone or a tablet
  var ctxs = [], slept = [], input = performance.now(), drawn = 0, mode = '';

  /* time, per berlin day */
  function day() { try { return new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Berlin' }); } catch (e) { return new Date().toDateString(); } }
  function rec() { var r = null; try { r = JSON.parse(get('hs_time') || 'null'); } catch (e) {} if (!r || r.d !== day()) r = { d: day(), s: 0, x: 0, n: 0 }; return r; }
  function save(r) { put('hs_time', JSON.stringify(r)); }
  function limit(r) { return (LIMIT + (r.x ? EXTRA : 0)) * 60; }

  /* sound */
  // the sound fades before it sleeps or before a link takes you away (no sharp click), and fades back in when you return
  var masters = [], sleepT = 0;
  function hush(tc) { masters.forEach(function (m) { try { var n = m.c.currentTime; if (m.v === null) m.v = m.g.gain.value; m.g.gain.cancelScheduledValues(n); m.g.gain.setValueAtTime(m.g.gain.value, n); m.g.gain.setTargetAtTime(0, n, tc || .05); } catch (e) {} }); }
  function unhush() { masters.forEach(function (m) { if (m.v === null) return; try { var n = m.c.currentTime; m.g.gain.cancelScheduledValues(n); m.g.gain.setValueAtTime(m.g.gain.value, n); m.g.gain.setTargetAtTime(m.v, n, .3); } catch (e) {} m.v = null; }); }
  function sleep() { hush(.05); clearTimeout(sleepT); sleepT = setTimeout(function () { ctxs.forEach(function (c) { if (c.state === 'running' && slept.indexOf(c) < 0) { slept.push(c); try { c.suspend(); } catch (e) {} } }); }, 280); }
  function wake() { if (R.still || document.hidden) return; clearTimeout(sleepT); slept.splice(0).forEach(function (c) { try { c.resume(); } catch (e) {} }); unhush(); }
  R.audio = function (c, g) { if (c && ctxs.indexOf(c) < 0) ctxs.push(c); if (c && g) masters.push({c: c, g: g, v: null}); };
  R.hush = hush; R.unhush = unhush;
  document.addEventListener('click', function (e) { var a = e.target && e.target.closest && e.target.closest('a[href]'); if (!a) return; var h = a.getAttribute('href') || '';
    if (/^(mailto:|tel:)/i.test(h) || a.target === '_blank' || (a.origin && a.origin !== location.origin)) { hush(.04); setTimeout(function () { if (!document.hidden && document.hasFocus()) unhush(); }, 1500); } }, true);
  addEventListener('focus', function () { if (!document.hidden && !slept.length) unhush(); });

  /* the cover */
  var css = document.createElement('style');
  css.textContent = '#hsRest{position:fixed;inset:0;z-index:99990;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:28px;text-align:center;background:rgba(8,4,12,.9);color:#ece6f4;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}'
    + '#hsRest.on{display:flex}#hsRest h2{margin:0;font:400 clamp(34px,9vw,54px)/1 var(--bast,"Jacquarda Bastarda 9",serif);letter-spacing:.01em}'
    + '#hsRest p{margin:0;max-width:30em;font:italic 500 19px/1.45 var(--serif,"Cormorant Garamond",Georgia,serif);color:rgba(236,230,244,.82)}'
    + '#hsRest p.her{font-size:23px;color:#ece6f4;margin-bottom:6px}#hsRest .b{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:8px}'
    + '#hsRest button,#hsRest a{font:400 19px var(--bast,"Jacquarda Bastarda 9",serif);color:#ece6f4;background:none;border:1px solid rgba(220,214,240,.5);border-radius:999px;padding:10px 20px;min-height:46px;text-decoration:none;cursor:pointer}'
    + '#hsRest .go{background:#e8f27c;color:#120a18;border-color:#e8f27c}'
    + '#hsNote{position:fixed;left:50%;bottom:calc(18px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:99980;display:none;align-items:center;gap:12px;max-width:92vw;padding:10px 12px 10px 18px;border-radius:999px;background:rgba(18,10,26,.88);border:1px solid rgba(220,214,240,.32);color:#ece6f4;font:italic 500 17px/1.3 var(--serif,"Cormorant Garamond",Georgia,serif);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}'
    + '#hsNote.on{display:flex}#hsNote button{font:400 16px var(--bast,"Jacquarda Bastarda 9",serif);color:#120a18;background:#e8f27c;border:0;border-radius:999px;padding:6px 14px;min-height:36px;cursor:pointer}';
  css.textContent += '.hs-q{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px;margin:2px auto;font:italic 500 16px var(--serif,"Cormorant Garamond",Georgia,serif);color:rgba(236,230,244,.7)}'
    + '.hs-q span{margin-right:4px}.hs-q button{font:400 16px var(--bast,"Jacquarda Bastarda 9",serif);color:#ece6f4;background:rgba(14,8,20,.35);border:1px solid rgba(220,214,240,.34);border-radius:999px;padding:5px 13px;min-height:36px;cursor:pointer}'
    + '.hs-q button[aria-pressed=true]{background:#e8f27c;color:#120a18;border-color:#e8f27c}';
  // the way in appears whole: it stays hidden until its fonts are in and the picture choice is in place, so no button moves under a finger
  css.textContent += 'html.hs-wait #enter>*:not(.bgp){opacity:0;pointer-events:none}#enter>*:not(.bgp){transition:opacity .35s ease}';
  document.head.appendChild(css);
  var shownIn = false, waitT0 = Date.now();
  function showIn() { if (shownIn) return; shownIn = true; document.documentElement.classList.remove('hs-wait'); }
  document.documentElement.classList.add('hs-wait'); setTimeout(showIn, 1800);   // never longer than this, whatever happens
  function fontsIn() {   // her fonts are declared (the google sheet has arrived) and each of the gothic and serif families has a face loaded, or failed
    if (!document.fonts || !document.querySelector('link[rel=stylesheet][href*="fonts.googleapis"]')) return true;
    var want = {}, got = {}; document.fonts.forEach(function (f) { var n = f.family.replace(/["']/g, ''); if (/^(Jacquard 24|Cormorant Garamond|Jacquarda Bastarda 9)$/.test(n)) { want[n] = 1; if (f.status === 'loaded' || f.status === 'error') got[n] = 1; } });
    var names = Object.keys(want); return names.length > 0 && names.every(function (n) { return got[n]; }); }
  function waitIn() { if (shownIn) return; if (fontsIn()) requestAnimationFrame(function () { requestAnimationFrame(showIn); }); else setTimeout(waitIn, 90); }
  var box, note;
  function home() { var p = location.pathname, i = p.indexOf('/world/'); return i >= 0 ? p.slice(0, i + 1) : '/'; }
  function cover(html) {
    if (!box) { box = document.createElement('div'); box.id = 'hsRest'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); document.body.appendChild(box); }
    box.innerHTML = html; box.classList.add('on');
    var f = box.querySelector('button,a'); if (f) setTimeout(function () { try { f.focus({ preventScroll: true }); } catch (e) {} }, 60);
  }
  function rest(why) {
    if (R.still && mode === why) return;
    R.still = true; mode = why; sleep();
    if (why === 'limit') {
      var r = rec(), m = Math.round(r.s / 60);
      cover('<h2>' + T.rest + '</h2><p class="her">the time is so stretched, the thought goes so far.</p><p>' + T.today(m) + '</p><p>' + T.again + '</p><div class="b">'
        + (r.x ? '' : '<button type="button" class="go" data-more>' + T.more(EXTRA) + '</button>')
        + '<a href="' + home() + '">' + T.back + '</a></div>');
      var b = box.querySelector('[data-more]');
      if (b) b.onclick = function () { var r2 = rec(); r2.x = 1; save(r2); up(); };
    } else {
      cover('<h2>' + T.paused + '</h2><p>' + T.still + '</p><div class="b"><button type="button" class="go" data-wake>' + T.wake + '</button></div>');
      box.querySelector('[data-wake]').onclick = up;
    }
  }
  function up() { R.still = false; mode = ''; if (box) box.classList.remove('on'); poke(); wake(); }
  function poke() { input = performance.now(); if (R.slow) { R.slow = false; } }
  function noteShow(r) {
    if (!note) { note = document.createElement('div'); note.id = 'hsNote'; note.setAttribute('role', 'status'); document.body.appendChild(note); }
    note.innerHTML = '<span>' + T.note(NOTE, LIMIT + (r.x ? EXTRA : 0)) + '</span><button type="button">' + T.ok + '</button>';
    note.classList.add('on'); note.querySelector('button').onclick = function () { note.classList.remove('on'); };
    setTimeout(function () { note.classList.remove('on'); }, 14000);
  }

  /* listening for a living person */
  ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart', 'touchmove'].forEach(function (ev) { addEventListener(ev, poke, { passive: true, capture: true }); });
  addEventListener('scroll', poke, { passive: true, capture: true });
  document.addEventListener('visibilitychange', function () { if (document.hidden) sleep(); else { poke(); wake(); } });
  addEventListener('pagehide', sleep);

  R.enter = function () { R.entered = true; poke(); var r = rec(); if (!OFF && r.s >= limit(r)) rest('limit'); };
  R.frame = function (now) {
    now = now || performance.now();
    if (document.hidden || R.still) return false;
    var k = 0; try { k = R.keep ? +R.keep() || 0 : 0; } catch (e) {}
    var quiet = now - input;
    if (!OFF && k < 1 && quiet > IDLE * 1000) { rest('idle'); return false; }
    R.slow = !R.entered || (k < 2 && quiet > DROWSY * 1000);
    if (R.slow) { if (now - drawn < 96) return false; }
    else if ((window.HS_QUALITY === 'light' || (PH && window.HS_QUALITY !== 'full' && k < 2)) && now - drawn < 28) return false;   // light, and phones unless the picture is full: about 30 frames a second, cooler and longer battery
    drawn = now; return true;
  };

  /* the clock: counts time while the world is open, entered and on screen */
  var STEP = M ? 2 : 10;
  setInterval(function () {
    if (OFF || !R.entered || document.hidden || R.still) return;
    var r = rec(); r.s += STEP;
    if (r.s >= limit(r)) { save(r); rest('limit'); return; }
    if (r.s >= NOTE * 60 && !r.n) { r.n = 1; noteShow(r); }
    save(r);
  }, STEP * 1000);
  function chips() {   // the picture choice, under the way in
    var en = document.getElementById('enter'); if (!en || en.querySelector('.hs-q')) return;
    var row = en.querySelector('.row') || en.querySelector('#goRide') && en.querySelector('#goRide').parentNode, d = document.createElement('div');
    d.className = 'hs-q'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', T.pic);
    d.innerHTML = '<span>' + T.pic + '</span>' + ['light', 'auto', 'full'].map(function (k) { return '<button type="button" data-q="' + k + '" aria-pressed="' + (window.HS_QUALITY === k) + '">' + T.q[k] + '</button>'; }).join('');
    d.onclick = function (e) { var b = e.target.closest('[data-q]'); if (!b) return; var k = b.dataset.q; put('hs_quality', k === 'auto' ? null : k);
      if (k !== window.HS_QUALITY) location.replace(location.href.replace(/([?&])q=(light|auto|full)&?/, '$1').replace(/[?&]$/, '')); };   // the world is built once, so a new choice loads it again
    if (row && row.parentNode === en) en.insertBefore(d, row.nextSibling); else en.appendChild(d);
  }
  function atLoad() { chips(); waitIn(); var r = rec(); if (!OFF && r.s >= limit(r)) rest('limit'); }   // the day's time is already used: rest before anything starts
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', atLoad); else atLoad();
  window.__rest = { rec: rec, rest: rest, up: up, add: function (s) { var r = rec(); r.s += s; save(r); return r; }, clear: function () { put('hs_time', null); } };
})();
