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
   the picture adjusts itself, like a video player on a weak connection: it starts full (sharp, with glow) and steps down
   while the phone struggles (glow off, then a little less sharp), and back up when it runs easily again. a weak or data-saving
   connection starts light. HS_REST.picture({...}) gives each page its governor. ?q=light or ?q=full fixes one for a visit.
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
  put('hs_quality', null);   // the old hand choice is gone: the picture adjusts itself now
  var QQ = (Q.match(/[?&]q=(light|auto|full)\b/) || [])[1], NC = navigator.connection || {};
  var THIN = !!NC.saveData || /(^|-)2g$/.test(NC.effectiveType || '');
  window.HS_QUALITY = QQ || (THIN ? 'light' : 'auto');
  window.HS_THIN = THIN && !QQ;
  var uk = window.LANG === 'uk' || /[?&]lang=uk\b/.test(Q);
  var T = uk ? {
    rest: 'світ відпочиває', today: function (m) { return m + ' хвилин тут сьогодні.'; },
    again: 'він відкриється знову завтра. цю вкладку вже можна закрити.',
    more: function (m) { return 'ще ' + m + ' хвилин'; }, back: 'назад до порталів',
    paused: 'пауза', still: 'нічого не рухалось, тож світ зупинився, щоб берегти батарею.', wake: 'повернутись',
    note: function (a, b) { return a + ' хвилин тут сьогодні · світ відпочине на ' + b; }, ok: 'добре',
    pic: 'картинка', st: {full: 'повна · сама полегшає, якщо телефон утомиться', light: 'легка · сама стане повною, коли буде сили', thin: 'легка · інтернет сьогодні тонкий'}, down: 'легша картинка · телефон трохи захекався', up: 'знову повна картинка'
  } : {
    rest: 'the world rests', today: function (m) { return m + (m === 1 ? ' minute' : ' minutes') + ' here today.'; },
    again: 'it opens again tomorrow. you can close this tab now.',
    more: function (m) { return m + ' more minutes'; }, back: 'back to the portals',
    paused: 'paused', still: 'nothing moved for a while, so the world paused to save your battery.', wake: 'come back',
    note: function (a, b) { return a + ' minutes here today · the world rests at ' + b; }, ok: 'ok',
    pic: 'picture', st: {full: 'full · it lightens itself if your phone gets tired', light: 'light · it goes full when there is strength', thin: 'light · the connection is thin today'}, down: 'lighter picture · your phone was breathing hard', up: 'full picture again'
  };
  var R = window.HS_REST = { still: false, slow: false, entered: false, keep: null, off: OFF };
  var ctxs = [], slept = [], input = performance.now(), drawn = 0, mode = '';

  /* time, per berlin day */
  function day() { try { return new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Berlin' }); } catch (e) { return new Date().toDateString(); } }
  function rec() { var r = null; try { r = JSON.parse(get('hs_time') || 'null'); } catch (e) {} if (!r || r.d !== day()) r = { d: day(), s: 0, x: 0, n: 0 }; return r; }
  function save(r) { put('hs_time', JSON.stringify(r)); }
  function limit(r) { return (LIMIT + (r.x ? EXTRA : 0)) * 60; }

  /* sound */
  function sleep() { ctxs.forEach(function (c) { if (c.state === 'running' && slept.indexOf(c) < 0) { slept.push(c); try { c.suspend(); } catch (e) {} } }); }
  function wake() { if (R.still || document.hidden) return; slept.splice(0).forEach(function (c) { try { c.resume(); } catch (e) {} }); }
  R.audio = function (c) { if (c && ctxs.indexOf(c) < 0) ctxs.push(c); };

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
  css.textContent += '.hs-pic{margin:2px auto;font:italic 500 16px var(--serif,"Cormorant Garamond",Georgia,serif);color:rgba(236,230,244,.62);text-align:center}.hs-pic b{font:400 16px var(--bast,"Jacquarda Bastarda 9",serif);color:rgba(236,230,244,.85);margin-right:6px}';
  document.head.appendChild(css);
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
    else if (window.HS_QUALITY === 'light' && now - drawn < 28) return false;   // light: about 30 frames a second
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
  var picLine = null;
  function status(k) { if (picLine) picLine.innerHTML = '<b>' + T.pic + '</b>' + T.st[k]; }
  function chips() {   // a quiet line under the way in: what the picture is doing
    var en = document.getElementById('enter'); if (!en || en.querySelector('.hs-pic')) return;
    var row = en.querySelector('.row'); picLine = document.createElement('div'); picLine.className = 'hs-pic'; picLine.setAttribute('role', 'status');
    if (row && row.parentNode === en) en.insertBefore(picLine, row.nextSibling); else en.appendChild(picLine);
    status(window.HS_THIN ? 'thin' : window.HS_QUALITY === 'light' ? 'light' : 'full');
  }
  function toast(msg) {
    if (!note) { note = document.createElement('div'); note.id = 'hsNote'; note.setAttribute('role', 'status'); document.body.appendChild(note); }
    note.innerHTML = '<span>' + msg + '</span>'; note.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { note.classList.remove('on'); }, 4200);
  }
  /* the governor: o = {renderer, composer, base (pixel ratio), fx (glow on at start), setFx(bool), lock (no changes)} */
  R.picture = function (o) {
    var b = o.base, L = [{fx: o.fx, pr: b}, {fx: false, pr: b}, {fx: false, pr: Math.max(.8, b * .78)}, {fx: false, pr: Math.max(.75, b * .6)}];
    if (!o.fx) L.shift();
    var lv = 0, n = 0, t0 = 0, good = 0, ups = 0, warm = 0, told = false;
    function apply() { var l = L[lv]; o.setFx(l.fx); o.renderer.setPixelRatio(l.pr); if (o.composer){ o.composer.setPixelRatio(l.pr); o.composer.setSize(innerWidth, innerHeight); } }
    return { level: function () { return lv; }, sample: function () {   // measured in real time, so a very slow phone reacts as fast as a quick one
      var now = performance.now();
      if (o.lock || window.HS_QUALITY === 'light' || !R.entered || R.slow || R.still || document.hidden){ t0 = 0; return; }
      if (!warm) warm = now + 1500; if (now < warm){ t0 = 0; return; }
      if (!t0){ t0 = now; n = 0; return; }
      n++; var el = now - t0; if (el < 2000 || n < 6) return;
      var avg = el / n / 1000; t0 = 0;
      if (avg > 1 / 38 && lv < L.length - 1){ lv++; good = 0; apply(); warm = now + 1000; if (!told){ toast(T.down); told = true; } status('light'); }
      else if (avg < 1 / 56 && lv > 0 && ups < 2){ if (++good >= 3){ lv--; good = 0; ups++; apply(); warm = now + 1000; toast(T.up); if (lv === 0) status('full'); } }
      else good = 0;
    } };
  };
  function atLoad() { chips(); var r = rec(); if (!OFF && r.s >= limit(r)) rest('limit'); }   // the day's time is already used: rest before anything starts
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', atLoad); else atLoad();
  window.__rest = { rec: rec, rest: rest, up: up, add: function (s) { var r = rec(); r.s += s; save(r); return r; }, clear: function () { put('hs_time', null); } };
})();
