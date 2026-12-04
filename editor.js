/* helleroid space · control panel
   opens only at helleroid.space/?edit. visitors never load this file.
   move and resize everything on the stage, tune the fluid, colours, motion and sound,
   and save it all to the live site (data/settings.js) with a github key kept on this device. */
(() => {
const HS = window.HS; if (!HS) return;
const {CFG, SHAPE, PLACE, DATA} = HS;
const REPO = 'helleroid/helleroid.space', API = 'https://api.github.com/repos/' + REPO;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const r4 = v => Math.round(v * 10000) / 10000;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {get: k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, set: (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) {} }};

const AUDIO = Object.assign({}, HS.SET.audio || {});   // portal id -> track path on the site
const pending = {};                                     // portal id -> file waiting for the next save
let changed = false;

/* ---------- look of the panel ---------- */
document.head.insertAdjacentHTML('beforeend', `<style>
#hsp{position:fixed;top:12px;right:12px;z-index:30;width:318px;max-height:calc(100vh - 24px);overflow:auto;overscroll-behavior:contain;
  background:rgba(9,8,12,.9);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:1px solid rgba(205,184,232,.28);border-radius:14px;
  font:12px/1.45 "Courier New",Courier,monospace;color:#efe6dc;padding:10px 12px 12px;box-shadow:0 10px 40px rgba(0,0,0,.5)}
#hsp *{box-sizing:border-box}
#hsp header{display:flex;align-items:center;gap:8px;margin-bottom:8px}
#hsp header b{font:400 20px/1 "Jacquard 24",serif;color:#e7f584;letter-spacing:.02em;flex:1}
#hsp button,#hsp select,#hsp input[type=text],#hsp input[type=password],#hsp input[type=number]{font:12px "Courier New",monospace;color:#efe6dc;background:rgba(255,255,255,.06);border:1px solid rgba(205,184,232,.3);border-radius:8px;padding:6px 8px;min-height:32px}
#hsp button{cursor:pointer}
#hsp button:hover{border-color:#e7f584}
#hsp button[aria-pressed=true]{background:#e7f584;color:#09080c;border-color:#e7f584}
#hsp .row{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
#hsp details{border-top:1px solid rgba(205,184,232,.18);padding:6px 0 2px}
#hsp summary{cursor:pointer;color:#cdb8e8;padding:4px 0;list-style:none}
#hsp summary::before{content:"+ ";color:#e7f584}
#hsp details[open] summary::before{content:"– "}
#hsp label.sl{display:grid;grid-template-columns:96px 1fr 44px;align-items:center;gap:6px;margin:3px 0}
#hsp label.sl span{color:#a99c99;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#hsp label.sl output{text-align:right;color:#efe6dc}
#hsp input[type=range]{width:100%;accent-color:#e7f584;height:22px}
#hsp .cols{display:flex;gap:6px;align-items:center;margin:6px 0}
#hsp input[type=color]{width:40px;height:30px;border:1px solid rgba(205,184,232,.3);border-radius:8px;background:none;padding:1px;cursor:pointer}
#hsp .hint{color:#a99c99;margin:4px 0}
#hsp .sel{border:1px dashed rgba(231,245,132,.5);border-radius:10px;padding:6px 8px;margin:6px 0}
#hsp .st{margin-top:6px;color:#e7f584;min-height:1.4em}
#hsp .st.err{color:#ff8f7a}
#hsp .trk{display:flex;justify-content:space-between;gap:6px;align-items:center;margin:3px 0}
#hsp.min>*:not(header){display:none}
#hsp.min{width:auto}
#hsp a{color:#cdb8e8}
.editmove #stage .portal,.editmove #title,.editmove #freq,.editmove #resonance,.editmove #corner{cursor:move;touch-action:none;pointer-events:auto}
.editmove #stage .lab{pointer-events:none}
.editmove .portal .float{animation-play-state:paused}
.hs-sel{outline:1px dashed #e7f584;outline-offset:5px}
.hs-phone #stage{width:min(430px,100vw)!important;margin-left:auto;margin-right:auto}
@media(max-width:700px){#hsp{left:8px;right:8px;top:auto;bottom:8px;width:auto;max-height:52vh}}
</style>`);

/* ---------- controls ---------- */
const SL = {
  fluid: [['fluid.speed','speed',0,4,.01],['fluid.scale','detail',.4,5,.01],['fluid.warp','warp',0,8,.01],['fluid.bright','brightness',.2,2.5,.01],
          ['fluid.ambient','glow everywhere',0,.6,.005],['fluid.glaze','ceramic glaze',0,1,.01],['fluid.veins','veins',0,.6,.005],['fluid.swirl','pointer swirl',0,2,.01]],
  motion: [['look.boil','wobble loop (s)',.15,2,.01],['look.drift','drift',0,4,.01],['look.grain','grain',0,.3,.005],
           ['currents.opacity','currents',0,1,.01],['currents.speed','pulse loop (s)',2,30,.1]],
  sound: [['sound.volume','volume',0,1.5,.01],['sound.speed','speed',.25,2,.01],['sound.drive','drive',0,1,.01],['sound.freq','filter',0,1,.001,'log'],
          ['sound.q','resonance',.1,20,.1],['sound.delay','delay time',.01,1.5,.01],['sound.feedback','feedback',0,.95,.01],['sound.dmix','delay mix',0,1,.01],
          ['sound.size','reverb size',.2,8,.1],['sound.rmix','reverb mix',0,1,.01],['sound.react','fluid follows',0,4,.01]]
};
const PRESETS = {
  'as built':['#050406','#331233','#1a7570','#e68f9e','#f5e6cc'],
  'red & uv':['#030305','#110b45','#a52670','#b6362b','#f2b8b0'],
  'uv':['#020208','#110b45','#3b2683','#3340d2','#c9b8ff'],
  'ember':['#060304','#1f1012','#6b1f20','#b25321','#f1c27a'],
  'thermal':['#05030a','#2a0f6b','#1f9e6a','#e7f584','#ff3b2f'],
  'acid':['#040505','#1d2a12','#4d3ea3','#e7f584','#f7f7f6']
};
const get = p => p.split('.').reduce((o, k) => o[k], CFG);
const put = (p, v) => { const ks = p.split('.'), last = ks.pop(); ks.reduce((o, k) => o[k], CFG)[last] = v; };
const LOG = {to: f => Math.log(f / 20) / Math.log(1000), from: x => 20 * Math.pow(1000, x)};
const fmt = (p, v) => p === 'sound.freq' ? (v >= 1000 ? (v / 1000).toFixed(1) + 'k' : Math.round(v)) : (Math.abs(v) >= 10 ? (+v).toFixed(0) : (+v).toFixed(2));
const slider = ([p, label, min, max, step, kind]) => {
  const v = get(p), x = kind === 'log' ? LOG.to(v) : v;
  return `<label class="sl"><span>${label}</span><input type="range" data-p="${p}" ${kind ? 'data-log="1"' : ''} min="${min}" max="${max}" step="${step}" value="${x}"><output>${fmt(p, v)}</output></label>`;
};
const portalOpts = () => DATA.portals.map(p => `<option value="${esc(p.id)}">${esc(p.title)}</option>`).join('');

const panel = document.createElement('aside');
panel.id = 'hsp'; panel.setAttribute('aria-label', 'control panel');
panel.innerHTML = `
<header><b>control panel</b><button data-a="undo" title="undo">undo</button><button data-a="min" title="fold the panel">–</button></header>
<div class="row"><button data-a="move" aria-pressed="false">move objects</button><button data-a="phone">phone layout</button></div>
<div class="sel" id="hs-sel"><div class="hint">turn on "move objects", then drag a portal, the title, the filter or the corner links. tap one to resize it.</div></div>
<details open><summary>fluid &amp; colour</summary>
  ${SL.fluid.map(slider).join('')}
  <div class="cols">${CFG.fluid.colors.map((c, i) => `<input type="color" data-c="${i}" value="${c}" title="${['deep','shadow','middle','light','highlight'][i]}">`).join('')}</div>
  <div class="row">${Object.keys(PRESETS).map(k => `<button data-preset="${k}">${k}</button>`).join('')}</div>
</details>
<details><summary>motion &amp; currents</summary>
  ${SL.motion.map(slider).join('')}
  <div class="cols"><span class="hint">hover glow</span><input type="color" data-k="look.glow" value="${CFG.look.glow}">
    <span class="hint">lines</span><input type="color" data-k="currents.color" value="${CFG.currents.color}">
    <span class="hint">pulse</span><input type="color" data-k="currents.flow" value="${CFG.currents.flow}"></div>
  <label class="cols"><input type="checkbox" data-k="currents.show" ${CFG.currents.show ? 'checked' : ''}> show the currents</label>
</details>
<details><summary>sound</summary>
  <div class="hint">effects work on your own tracks (files on the site or from this device). soundcloud and bandcamp stay as they are.</div>
  <div class="row"><label><button data-a="pick">test a track from this device</button><input type="file" id="hs-test" accept="audio/*" hidden></label><button data-a="pp">play / pause</button></div>
  <div class="row"><select id="hs-for">${portalOpts()}</select><button data-a="attach">give it a track</button><input type="file" id="hs-file" accept="audio/*" hidden></div>
  <div id="hs-trk"></div>
  <label class="sl"><span>filter type</span><select data-k="sound.ftype">${['lowpass','highpass','bandpass','peaking','notch'].map(t => `<option ${CFG.sound.ftype === t ? 'selected' : ''}>${t}</option>`).join('')}</select><output></output></label>
  ${SL.sound.map(slider).join('')}
  <label class="cols"><input type="checkbox" data-k="sound.tape" ${CFG.sound.tape ? 'checked' : ''}> pitch follows speed (tape)</label>
</details>
<details id="hs-save"><summary>save to the live site</summary>
  <div class="hint">needs a github key with write access to helleroid.space, kept only on this device. <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">make a key</a>: only the helleroid.space repository, permission "contents: read and write", an end date of 90 days at most. press forget when you are done on a shared device.</div>
  <div class="row"><input type="password" id="hs-key" placeholder="github key" autocomplete="off" style="flex:1"><button data-a="forget">forget</button></div>
  <div class="row"><button data-a="save">save to site</button><button data-a="export">download settings</button><button data-a="discard">discard</button></div>
  <div class="st" id="hs-st"></div>
</details>`;
document.body.appendChild(panel);
$('#hs-key').value = store.get('hs_gh_key');

/* ---------- undo ---------- */
const hist = []; let lastPush = 0, lastKey = '';
const snap = () => JSON.stringify({shape: Object.fromEntries(Object.keys(SHAPE).map(s => [s, {land: SHAPE[s].land, port: SHAPE[s].port}])),
  place: Object.fromEntries(Object.keys(PLACE).map(k => [k, {land: PLACE[k].land, port: PLACE[k].port}])), cfg: CFG});
/* one undo step per gesture: a slider dragged in one go is one step, a different control starts a new one */
function remember(key){ const now = Date.now(); if (key !== lastKey || now - lastPush > 700){ hist.push(snap()); if (hist.length > 60) hist.shift(); } lastPush = now; lastKey = key || ''; changed = true; status(''); }
function restore(js){
  const o = JSON.parse(js);
  for (const s in o.shape){ SHAPE[s].land = o.shape[s].land; SHAPE[s].port = o.shape[s].port; }
  for (const k in o.place){ PLACE[k].land = o.place[k].land; PLACE[k].port = o.place[k].port; }
  for (const k in o.cfg) Object.assign(CFG[k], o.cfg[k]);
  refresh();
}
function refresh(){
  HS.layout(); HS.applyCfg(); HS.applySound && HS.applySound();
  $$('input[type=range][data-p]', panel).forEach(i => { const v = get(i.dataset.p); i.value = i.dataset.log ? LOG.to(v) : v; i.nextElementSibling.textContent = fmt(i.dataset.p, v); });
  $$('input[data-c]', panel).forEach(i => i.value = CFG.fluid.colors[+i.dataset.c]);
  $$('[data-k]', panel).forEach(i => { if (i.type === 'checkbox') i.checked = !!get(i.dataset.k); else if (i.type !== 'range') i.value = get(i.dataset.k); });
  showSel();
}

/* ---------- sliders, colours, presets ---------- */
panel.addEventListener('input', e => {
  const i = e.target;
  if (i.matches('input[type=range][data-p]')){
    remember(i.dataset.p); const p = i.dataset.p, v = i.dataset.log ? LOG.from(+i.value) : +i.value;
    put(p, v); i.nextElementSibling.textContent = fmt(p, v);
    p.startsWith('sound') ? HS.applySound() : HS.applyCfg();
  } else if (i.matches('input[data-c]')){ remember('c' + i.dataset.c); CFG.fluid.colors[+i.dataset.c] = i.value; HS.applyCfg(); }
  else if (i.matches('[data-k]') && i.type !== 'checkbox'){ remember(i.dataset.k); put(i.dataset.k, i.value); i.dataset.k.startsWith('sound') ? HS.applySound() : HS.applyCfg(); }
  else if (i.matches('.sel input[type=range]')) resizeSel(+i.value);
});
panel.addEventListener('change', e => {
  const i = e.target;
  if (i.type === 'checkbox' && i.dataset.k){ remember('x' + i.dataset.k); put(i.dataset.k, i.checked); i.dataset.k.startsWith('sound') ? HS.applySound() : HS.applyCfg(); }
  if (i.id === 'hs-test' && i.files[0]){ HS.playAudio(URL.createObjectURL(i.files[0]), i.files[0].name); i.value = ''; }
  if (i.id === 'hs-file' && i.files[0]) attach($('#hs-for').value, i.files[0]);
  if (i.id === 'hs-key') store.set('hs_gh_key', i.value.trim());
  if (i.matches('.sel select')) labelSide(i.value);
});

/* ---------- buttons ---------- */
panel.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.preset){ remember('preset' + Date.now()); CFG.fluid.colors = PRESETS[b.dataset.preset].slice(); refresh(); return; }
  const a = b.dataset.a;
  if (a === 'min') panel.classList.toggle('min');
  if (a === 'move'){ const on = !document.body.classList.contains('editmove'); document.body.classList.toggle('editmove', on); b.setAttribute('aria-pressed', on); if (!on) select(null); }
  if (a === 'phone'){ const want = HS.mode() === 'port' ? 'land' : 'port'; const nat = innerWidth / innerHeight < .9 ? 'port' : 'land';
    HS.force = want === nat ? null : want; document.body.classList.toggle('hs-phone', HS.force === 'port'); HS.layout(); select(null); phoneLabel(); }
  if (a === 'undo' && hist.length) restore(hist.pop());
  if (a === 'pick') $('#hs-test').click();
  if (a === 'attach') $('#hs-file').click();
  if (a === 'pp') $('#pp').click();
  if (a === 'forget'){ $('#hs-key').value = ''; store.set('hs_gh_key', ''); status('key forgotten on this device'); }
  if (a === 'save') save();
  if (a === 'export'){ const u = URL.createObjectURL(new Blob([settingsText()], {type: 'text/javascript'})); const l = document.createElement('a'); l.href = u; l.download = 'settings.js'; l.click(); }
  if (a === 'discard' && confirmDiscard()){ changed = false; for (const k in pending) delete pending[k]; location.reload(); }
  if (b.dataset.drop){ delete pending[b.dataset.drop]; AUDIO[b.dataset.drop] = null; const p = DATA.portals.find(x => x.id === b.dataset.drop); if (p) delete p.audio; changed = true; tracks(); }
  if (b.dataset.play){ const p = DATA.portals.find(x => x.id === b.dataset.play); if (p && p.audio) HS.playAudio(p.audio, p.title); }
});
const confirmDiscard = () => !changed || window.confirm('throw away the changes since the last save?');
function phoneLabel(){ $('[data-a=phone]', panel).textContent = HS.mode() === 'port' ? 'desktop layout' : 'phone layout'; }
phoneLabel();

/* ---------- tracks for portals ---------- */
function attach(id, file){
  const p = DATA.portals.find(x => x.id === id); if (!p) return;
  if (file.size > 60e6){ status('that file is over 60 mb. export it as an mp3 (320 kbps is fine) and try again.', true); return; }
  pending[id] = file; p.audio = URL.createObjectURL(file); changed = true; tracks();
  HS.playAudio(p.audio, p.title);
  status('"' + file.name + '" is playing in ' + p.title + '. press save to put it on the site.');
}
function tracks(){
  const rows = DATA.portals.filter(p => pending[p.id] || AUDIO[p.id]).map(p => `<div class="trk"><span>${esc(p.title)} · ${esc(pending[p.id] ? pending[p.id].name + ' (not saved yet)' : AUDIO[p.id].split('/').pop())}</span><span><button data-play="${esc(p.id)}">▶</button> <button data-drop="${esc(p.id)}">remove</button></span></div>`);
  $('#hs-trk').innerHTML = rows.join('');
}
tracks();

/* ---------- moving objects on the stage ---------- */
let sel = null, drag = null;
const KEYS = {title: 'title', freq: 'freq', resonance: 'resonance', corner: 'corner'};
function target(el){
  const p = el.closest('.portal'); if (p) return {kind: 'shape', key: p.dataset.shape, el: p, name: p.querySelector('.lab b').textContent};
  const o = el.closest('#title,#freq,#resonance,#corner'); if (o) return {kind: 'place', key: KEYS[o.id], el: o, name: o.id === 'freq' ? 'filter' : o.id === 'corner' ? 'corner links' : o.id};
  return null;
}
const rec = t => t.kind === 'shape' ? SHAPE[t.key][HS.mode()] : PLACE[t.key][HS.mode()];
function select(t){
  $$('.hs-sel').forEach(e => e.classList.remove('hs-sel'));
  sel = t; if (t) t.el.classList.add('hs-sel'); showSel();
}
function showSel(){
  const box = $('#hs-sel');
  if (!sel){ box.innerHTML = '<div class="hint">' + (document.body.classList.contains('editmove') ? 'drag anything on the stage. tap it to resize it. arrow keys nudge.' : 'turn on "move objects", then drag a portal, the title, the filter or the corner links.') + '</div>'; return; }
  const r = rec(sel), w = r[2];
  box.innerHTML = `<div><b>${esc(sel.name)}</b> · ${HS.mode() === 'port' ? 'phone' : 'desktop'} layout · x ${(r[0] * 100).toFixed(1)}% y ${(r[1] * 100).toFixed(1)}%</div>` +
    (w !== undefined ? `<label class="sl"><span>size</span><input type="range" min=".03" max="1" step=".001" value="${w}"><output>${(w * 100).toFixed(1)}%</output></label>` : '') +
    (sel.kind === 'shape' ? `<label class="sl"><span>label</span><select>${['above','below','right','left'].map(s => `<option ${r[3] === s ? 'selected' : ''}>${s}</option>`).join('')}</select><output></output></label>` : '');
}
function resizeSel(v){ if (!sel) return; remember('size' + sel.key); rec(sel)[2] = r4(v); HS.layout(); const o = $('#hs-sel output'); if (o) o.textContent = (v * 100).toFixed(1) + '%'; }
function labelSide(v){ if (!sel || sel.kind !== 'shape') return; remember('lab' + sel.key + Date.now()); rec(sel)[3] = v; HS.layout(); }
function place(t, l, tp){
  const r = rec(t); r[0] = r4(l); r[1] = r4(tp);
  if (t.kind === 'shape' || t.key === 'title'){ t.el.style.setProperty('--l', r[0]); t.el.style.setProperty('--t', r[1]); }
  else { t.el.style.left = r[0] * 100 + '%'; t.el.style.top = r[1] * 100 + '%'; }
}
document.addEventListener('pointerdown', e => {
  if (!document.body.classList.contains('editmove') || e.target.closest('#hsp')) return;
  const t = target(e.target); if (!t) return;
  e.preventDefault(); e.stopPropagation();
  const st = $('#stage').getBoundingClientRect(), r = rec(t);
  drag = {t, x: e.clientX, y: e.clientY, l: r[0], tp: r[1], w: st.width, h: st.height, moved: false, id: e.pointerId};
  try { t.el.setPointerCapture(e.pointerId); } catch (err) {}
  select(t);
}, true);
document.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (!drag.moved && Math.hypot(dx, dy) < 3) return;
  if (!drag.moved){ remember('drag' + Date.now()); drag.moved = true; }
  place(drag.t, drag.l + dx / drag.w, drag.tp + dy / drag.h);
}, true);
document.addEventListener('pointerup', e => { if (!drag || e.pointerId !== drag.id) return; const m = drag.moved; drag = null; if (m){ HS.layout(); showSel(); } }, true);
/* in move mode nothing on the stage reacts to clicks: no rooms, no filter, no links */
document.addEventListener('click', e => { if (document.body.classList.contains('editmove') && e.target.closest('#stage')){ e.preventDefault(); e.stopPropagation(); } }, true);
addEventListener('keydown', e => {
  if (!sel || !document.body.classList.contains('editmove') || e.target.closest('input,select,textarea')) return;
  const k = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]}[e.key]; if (!k) return;
  e.preventDefault(); remember('nudge' + sel.key); const s = e.shiftKey ? .01 : .002, r = rec(sel);
  place(sel, r[0] + k[0] * s, r[1] + k[1] * s); showSel();
});
addEventListener('resize', () => { phoneLabel(); if (sel) showSel(); });

/* ---------- saving to the live site ---------- */
function settingsText(){
  const data = {
    shape: Object.fromEntries(Object.keys(SHAPE).map(s => [s, {land: SHAPE[s].land, port: SHAPE[s].port}])),
    place: Object.fromEntries(Object.keys(PLACE).map(k => [k, {land: PLACE[k].land, port: PLACE[k].port}])),
    cfg: CFG, audio: AUDIO
  };
  return '/* written by the control panel at helleroid.space/?edit · ' + new Date().toISOString().slice(0, 16).replace('T', ' ') + ' utc */\nwindow.HELLEROID_SETTINGS = ' + JSON.stringify(data, null, 1) + ';\n';
}
function status(t, err){ const s = $('#hs-st'); if (!s) return; s.textContent = t; s.classList.toggle('err', !!err); if (t) $('#hs-save').open = true; }
const slug = n => n.toLowerCase().replace(/\.[^.]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'track';
const b64 = f => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(f); });
let saving = false;
async function save(){
  if (saving) return;
  const key = $('#hs-key').value.trim();
  if (!key){ status('paste your github key first (see the link above).', true); return; }
  store.set('hs_gh_key', key); saving = true;
  const gh = async (path, opt = {}) => {
    const r = await fetch(API + path, Object.assign({}, opt, {headers: {Authorization: 'Bearer ' + key, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'Content-Type': 'application/json'}}));
    if (!r.ok){ const t = await r.text(); throw new Error(r.status === 401 ? 'github does not accept this key' : r.status === 403 || r.status === 404 ? 'this key cannot write to helleroid.space (check "contents: read and write")' : r.status + ' ' + t.slice(0, 120)); }
    return r.json();
  };
  try {
    status('saving…');
    const ref = await gh('/git/ref/heads/main'), head = ref.object.sha;
    const base = await gh('/git/commits/' + head);
    const tree = [], names = [];
    for (const id in pending){
      const f = pending[id], ext = (f.name.match(/\.[a-z0-9]+$/i) || ['.mp3'])[0].toLowerCase(), path = 'assets/audio/' + slug(f.name) + ext;
      status('uploading ' + f.name + '…');
      const blob = await gh('/git/blobs', {method: 'POST', body: JSON.stringify({content: await b64(f), encoding: 'base64'})});
      tree.push({path, mode: '100644', type: 'blob', sha: blob.sha}); AUDIO[id] = path; names.push(f.name);
    }
    const blob = await gh('/git/blobs', {method: 'POST', body: JSON.stringify({content: settingsText(), encoding: 'utf-8'})});
    tree.push({path: 'data/settings.js', mode: '100644', type: 'blob', sha: blob.sha});
    const t = await gh('/git/trees', {method: 'POST', body: JSON.stringify({base_tree: base.tree.sha, tree})});
    const c = await gh('/git/commits', {method: 'POST', body: JSON.stringify({message: 'control panel: new settings' + (names.length ? ' + ' + names.join(', ') : ''), tree: t.sha, parents: [head]})});
    await gh('/git/refs/heads/main', {method: 'PATCH', body: JSON.stringify({sha: c.sha})});
    for (const id in pending){ const p = DATA.portals.find(x => x.id === id); if (p) p.audio = AUDIO[id]; delete pending[id]; }
    changed = false; tracks();
    status('saved. live on helleroid.space in about a minute.');
  } catch (err){ status('not saved: ' + err.message, true); }
  saving = false;
}
addEventListener('beforeunload', e => { if (changed || Object.keys(pending).length){ e.preventDefault(); e.returnValue = ''; } });
})();
