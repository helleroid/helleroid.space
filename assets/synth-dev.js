/* helleroid.space · developer view for the synthesizers
   open any synth with ?dev (for example helleroid.space/elementa/?dev) and this panel lies over the instrument.
   it stays on for that browser until ?dev=0. it reads, it never changes the instrument.
   what it shows, line by line:
     app        name, build (when it was made, from which artifact version), installed as an app or in a browser tab
     offline    whether the offline helper (service worker) runs, and how many files it keeps
     screen     css pixels × pixel ratio, touch or mouse
     picture    frames per second now, the slowest frame of the last second, the graphics chip
     sound      audio state, sample rate, latency, how the sound engine runs (worklet = smooth, script = fallback)
     memory     how much the page uses (chrome only) or the device's memory class
     errors     how many went wrong, and the last one
   it starts as one line (fps · sound · errors); "more" opens every line.
   "copy report" puts all of it as text on the clipboard, to paste into the feedback form or a message. */
(function () {
  var box = document.createElement('div'); box.id = 'dev'; box.setAttribute('role', 'status');
  box.innerHTML = '<style>#dev{position:fixed;left:max(8px,env(safe-area-inset-left));top:calc(112px + env(safe-area-inset-top));z-index:50;width:min(330px,calc(100% - 16px));max-height:60%;overflow:auto;padding:10px 12px;background:rgba(0,0,0,.78);border:1px solid rgba(255,255,255,.28);color:#e9f5e1;font:12px/1.45 Menlo,Consolas,monospace;-webkit-user-select:text;user-select:text;pointer-events:auto}'
    + '#dev b{color:#9dff9a;font-weight:400;display:inline-block;width:68px}#dev .r{display:flex;gap:6px;margin-top:8px}#dev button{flex:1;height:34px;padding:0 6px;font:12px Menlo,monospace;color:#e9f5e1;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.3);box-shadow:none}#dev.min #dl,#dev #ds{display:none}#dev.min #ds{display:block}#dev .bad{color:#ff8a80}</style>'
    + '<div id="ds"></div><div id="dl"></div><div class="r"><button id="dcopy">copy report</button><button id="dmin">more</button><button id="dx">close</button></div>';
  box.className = 'min';   // starts as one line, "more" opens every line
  var errs = [], last = '';
  addEventListener('error', function (e) { errs.push(e.message || String(e)); last = e.message || ''; });
  addEventListener('unhandledrejection', function (e) { var m = e.reason && (e.reason.message || String(e.reason)); errs.push(m); last = m; });

  var gpu = '';
  try { var c = document.createElement('canvas'), g = c.getContext('webgl'), x = g && g.getExtension('WEBGL_debug_renderer_info'); gpu = g ? (x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : g.getParameter(g.RENDERER)) : 'no webgl'; } catch (e) { gpu = '?'; }
  var frames = [], lastT = 0;
  (function tick(t) { if (lastT) frames.push(t - lastT); lastT = t; while (frames.length > 90) frames.shift(); requestAnimationFrame(tick); })(0);

  var files = '…';
  function cacheCount() {
    if (!window.caches) { files = 'no cache in this browser'; return; }
    var pre = location.pathname.split('/').filter(Boolean)[0] + '-';
    caches.keys().then(function (ks) {
      var mine = ks.filter(function (k) { return k.indexOf(pre) === 0; });
      if (!mine.length) { files = 'nothing kept yet'; return; }
      return caches.open(mine[0]).then(function (c) { return c.keys(); }).then(function (r) { files = r.length + ' files in ' + mine[0]; });
    }).catch(function () { files = '?'; });
  }
  cacheCount(); setInterval(cacheCount, 5000);

  function info() {
    var S = window.__strata || {}, A = S.A || {}, C = A.ctx || {};
    var sec = frames.slice(-60), sum = sec.reduce(function (a, b) { return a + b; }, 0), fps = sec.length ? Math.round(1000 * sec.length / sum) : 0, worst = sec.length ? Math.round(Math.max.apply(null, sec)) : 0;
    var app = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone === true;
    var sw = !('serviceWorker' in navigator) ? 'not in this browser' : navigator.serviceWorker.controller ? 'on' : location.protocol !== 'https:' ? 'off (needs https)' : 'starting (reload once)';
    var mem = performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) + ' mb used' : navigator.deviceMemory ? 'device class ' + navigator.deviceMemory + ' gb' : '?';
    var lat = C.baseLatency != null ? Math.round(C.baseLatency * 1000) + (C.outputLatency ? ' + ' + Math.round(C.outputLatency * 1000) : '') + ' ms' : '?';
    return [
      ['app', (document.title.split(' ')[0] || '?') + ' · ' + (window.HS_BUILD || 'no build stamp') + ' · ' + (app ? 'installed app' : 'browser tab') + (window.HS_INAPP ? ' · inside ' + window.HS_INAPP : '')],
      ['offline', sw + ' · ' + files],
      ['screen', innerWidth + '×' + innerHeight + ' × ' + (devicePixelRatio || 1) + ' · ' + (matchMedia('(pointer:coarse)').matches ? 'touch' : 'mouse')],
      ['picture', fps + ' fps · slowest ' + worst + ' ms · ' + String(gpu).slice(0, 70), fps && fps < 30],
      ['sound', (C.state || 'not started') + (C.sampleRate ? ' · ' + C.sampleRate + ' hz · ' + lat : '') + (A.way ? ' · engine ' + A.way : ''), C.state && C.state !== 'running'],
      ['memory', mem],
      ['language', (window.HELLEROID_LANG && window.HELLEROID_LANG.lang) || document.documentElement.lang],
      ['errors', errs.length ? errs.length + ' · ' + last : 'none', errs.length > 0],
      ['browser', navigator.userAgent]
    ];
  }
  function draw() {
    var d = document.getElementById('dl'); if (!d) return;
    var I = info(), S = window.__strata || {}, C = (S.A || {}).ctx || {};
    var sm = document.getElementById('ds'), bad = I[3][2] || I[4][2] || I[7][2];
    sm.className = bad ? 'bad' : ''; sm.textContent = 'dev · ' + I[3][1].split(' · ')[0] + ' · sound ' + (C.state || 'not started') + ' · ' + (I[7][1] === 'none' ? 'no errors' : I[7][1].split(' · ')[0] + ' errors');
    d.innerHTML = '';
    I.forEach(function (r) { var p = document.createElement('div'); if (r[2]) p.className = 'bad'; var b = document.createElement('b'); b.textContent = r[0]; p.appendChild(b); p.appendChild(document.createTextNode(r[1])); d.appendChild(p); });
  }
  function report() { return info().map(function (r) { return r[0] + ': ' + r[1]; }).join('\n') + '\npage: ' + location.href + '\ntime: ' + new Date().toISOString(); }
  window.HELLEROID_DEV = {report: report};
  function mount() {
    document.body.appendChild(box); draw(); setInterval(draw, 1000);
    document.getElementById('dcopy').onclick = function () {
      var t = report(), b = this;
      var ok = function () { b.textContent = 'copied'; setTimeout(function () { b.textContent = 'copy report'; }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, function () { prompt('copy this', t); });
      else prompt('copy this', t);
    };
    document.getElementById('dmin').onclick = function () { box.classList.toggle('min'); this.textContent = box.classList.contains('min') ? 'more' : 'less'; };
    document.getElementById('dx').onclick = function () { box.remove(); };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
