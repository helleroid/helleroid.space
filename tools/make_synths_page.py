#!/usr/bin/env python3
"""make_synths_page.py: writes synths/index.html, the test space for the sound space lab, existenza and elementa.

    python3 tools/make_synths_page.py

the page is the link helleroid sends to testers: helleroid.space/synths/ (add ?lang=de, ?lang=ua, ?lang=zh… for a language).
it borrows the waiting list's letters (nyra), the two pixel names and its film, so the fonts and logos live in one place:
they are read from list/index.html each time this runs. every text on the page is english here;
the other seven languages come from assets/synth-lang.js, matched phrase by phrase.
feedback goes to her mailbox through web3forms (the key in data/contact.js), like the waiting list.
her address is not written in this page: it is read from data/contact.js when the page runs.
"""
import re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
L = (ROOT / 'list' / 'index.html').read_text()
FONTS = ''.join(re.findall(r"@font-face\{[^}]*\}\n?", L))
NAMES = re.search(r'<div class="names" role="img" aria-label="existenza and elementa">[\s\S]*?</div>', L).group(0)
BOX = re.search(r'<svg viewBox="-20 -20 416 415" aria-hidden="true">[\s\S]*?</svg>', L).group(0)


def pick(name, value, label, kind='checkbox'):
    return f'<label class="pick"><input type="{kind}" name="{name}" value="{value}">{BOX}<span>{label}</span></label>'


PAGE = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0a0414">
<title>three instruments to test · helleroid</title>
<meta name="description" content="the sound space lab, existenza and elementa by helleroid, in a test version. play them in your browser and tell her what happened.">
<meta property="og:title" content="three instruments to test · helleroid"><meta property="og:description" content="the sound space lab, existenza and elementa, in a test version. play them in your browser."><meta property="og:type" content="website"><meta property="og:url" content="https://helleroid.space/synths/"><meta property="og:image" content="https://helleroid.space/list/card.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="../existenza/icon-192.png">
<style>
/* the test space. the waiting list's film and letters, two doors, four steps, one form.
   written by tools/make_synths_page.py: change it there, not here. */
{FONTS}:root{{color-scheme:dark;--night:#0a0414;--ink:#f6f0fb;--dim:#c9bcd9;--lila:#d9a4f4;--ember:#ff8a5c;--line:rgba(230,210,255,.34);--sans:nyra,Menlo,monospace}}
*{{box-sizing:border-box;min-width:0}}
html{{height:100%;-webkit-text-size-adjust:100%;background:var(--night)}}
body{{position:relative;margin:0;min-height:100%;overflow-x:hidden;color:var(--ink);font:400 16px/1.45 var(--sans);font-synthesis:none}}
a{{color:var(--ink)}}
:focus-visible{{outline:2px solid var(--lila);outline-offset:3px}}
#film{{position:absolute;left:0;top:0;width:100%;height:100vh;height:100svh;object-fit:cover;object-position:50% 30%;background:var(--night) url(../list/film.webp) 50% 30%/cover}}
#veil{{position:absolute;left:0;top:0;width:100%;height:100vh;height:100svh;background:linear-gradient(rgba(10,4,20,.06),rgba(10,4,20,.3) 26%,rgba(10,4,20,.88) 52%,var(--night) 80%)}}
main{{position:relative;max-width:560px;margin:0 auto;padding:calc(30vh + env(safe-area-inset-top)) 20px calc(30px + env(safe-area-inset-bottom))}}
.langs{{position:absolute;top:calc(10px + env(safe-area-inset-top));right:12px;left:12px;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:0 2px;z-index:2}}
.langs button{{height:40px;padding:0 8px;border:0;background:rgba(10,4,20,.45);color:var(--dim);font:400 15px var(--sans);cursor:pointer}}
.langs button[aria-pressed=true]{{color:var(--ink);text-decoration:underline;text-underline-offset:5px}}
.names{{display:flex;align-items:center;justify-content:space-between;gap:22px;margin:0 0 16px}}
.names svg{{flex:1;height:auto;fill:#fff;shape-rendering:crispEdges;overflow:visible}}
.names svg:first-child{{filter:drop-shadow(0 0 6px rgba(96,80,255,1)) drop-shadow(0 0 16px rgba(96,80,255,.9))}}.names svg:last-child{{filter:drop-shadow(0 0 6px rgba(255,80,30,.95)) drop-shadow(0 0 16px rgba(255,80,30,.8))}}
h1,h2{{margin:0 0 10px;font:400 32px/1.1 'nyra scan',nyra,monospace}}
h2{{margin-top:34px;font-size:26px}}
p{{margin:0}}
.from,.test{{margin-top:8px;color:var(--dim)}}.test{{color:var(--lila)}}
.doors{{display:grid;gap:12px;margin-top:22px}}
.door{{display:grid;grid-template-columns:64px 1fr;gap:14px;align-items:center;padding:12px;border:1px solid var(--line);background:rgba(10,4,20,.62);text-decoration:none}}
.door img{{width:64px;height:64px;display:block}}
.door p{{color:var(--dim);font-size:15px;line-height:1.4}}
.door b{{display:block;margin-top:6px;font-weight:400;color:var(--lila)}}
.door.el b{{color:var(--ember)}}.door.lab b{{color:#e8f07a}}
.door:hover{{border-color:var(--lila)}}
ol{{margin:0;padding:0 0 0 1.6em;color:var(--dim)}}ol li{{margin:0 0 6px}}
.dev{{margin-top:16px;padding:10px 12px;border:1px dashed var(--line);color:var(--dim);font-size:15px}}
.dev b{{font-weight:400;color:var(--ink)}}.dev a{{color:var(--lila);display:inline-block;min-height:32px;line-height:32px;margin-right:10px}}.dev code{{font:13px Menlo,monospace}}
form{{margin-top:6px;display:grid;gap:14px}}
fieldset{{border:0;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}}
legend{{padding:0;margin:0 0 8px;color:var(--dim)}}
.pick{{position:relative;display:inline-flex;align-items:center;gap:9px;min-height:44px;padding:0 14px 0 12px;border:1px solid var(--line);background:rgba(10,4,20,.5);cursor:pointer}}
.pick input{{position:absolute;opacity:0;width:100%;height:100%;left:0;top:0;margin:0;cursor:pointer}}
.pick svg{{width:15px;height:15px;fill:none;stroke:var(--dim);stroke-width:26;shape-rendering:crispEdges}}
.pick:has(input:checked){{border-color:var(--lila);background:rgba(217,164,244,.18)}}.pick input:checked+svg{{fill:var(--lila);stroke:var(--lila)}}
.pick:has(input:focus-visible){{outline:2px solid var(--lila);outline-offset:3px}}
label.f{{display:grid;gap:6px;color:var(--dim)}}
input[type=email],input[type=text],textarea{{width:100%;padding:12px 14px;border:1px solid var(--line);border-radius:0;background:rgba(10,4,20,.66);color:var(--ink);font:400 16px var(--sans);-webkit-appearance:none;appearance:none}}
input[type=email],input[type=text]{{height:52px}}textarea{{min-height:110px;resize:vertical}}
button.send{{height:54px;border:0;border-radius:0;background:var(--lila);color:#1a0728;font:400 16px var(--sans);cursor:pointer;box-shadow:0 0 22px rgba(190,110,255,.45)}}
button[disabled]{{opacity:.55;cursor:default}}
#st{{min-height:1.45em;color:var(--lila)}}#st:empty{{display:none}}
#done{{margin-top:10px;border-top:1px solid var(--line);padding-top:16px}}
details{{margin-top:18px;font-size:15px;line-height:1.5;color:var(--dim)}}summary{{cursor:pointer;min-height:44px;display:flex;align-items:center;color:var(--ink);text-decoration:underline;text-underline-offset:3px;list-style:none}}summary::-webkit-details-marker{{display:none}}details p{{margin:0 0 10px}}
[hidden]{{display:none!important}}
.home{{margin-top:22px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 16px}}.home a{{display:inline-flex;align-items:center;min-height:44px;color:var(--dim)}}
@media(min-width:900px){{#film,#veil{{position:fixed;height:100%}}#film{{width:46%;object-position:50% 50%}}#veil{{background:linear-gradient(90deg,rgba(10,4,20,0) 30%,var(--night) 46%)}}main{{margin:0 0 0 50%;padding:64px 40px 40px 0;max-width:560px}}.langs{{left:50%}}}}
</style>
<!-- visits: a privacy-friendly counter (goatcounter): no cookies, nothing personal, only how many come and when -->
<script data-goatcounter="https://helleroid.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
</head>
<body>
<video id="film" src="../list/film.mp4" poster="../list/film.webp" muted loop playsinline autoplay aria-hidden="true" tabindex="-1"></video>
<div id="veil" aria-hidden="true"></div>
<div class="langs" role="group" aria-label="language"></div>
<main>
  {NAMES}
  <h1>three instruments to test</h1>
  <p>the sound space lab, existenza and elementa are still growing. play them, record something if you like, and tell me what happened. everything you notice helps, also what felt wrong.</p>
  <p class="from">from the inner internet sound space lab</p>
  <p class="test">a test version. things may break, and that is what it is for.</p>

  <div class="doors">
    <a class="door lab" href="../lab/"><img src="../lab/icon-192.png" alt="" width="64" height="64"><span><p>a space where you tap and draw sounds, and hear how architecture shapes them. made for phones for now.</p><b>open the sound space lab</b></span></a>
    <a class="door" href="../existenza/"><img src="../existenza/icon-192.png" alt="" width="64" height="64"><span><p>a synthesizer you can see through. the sound falls through five layers, and the rhythm slides from cold wave to psytrance.</p><b>open existenza</b></span></a>
    <a class="door el" href="../elementa/"><img src="../elementa/icon-192.png" alt="" width="64" height="64"><span><p>a synthesizer of the elements. fire, water, earth, air and aether, each with its own creature, room and breath.</p><b>open elementa</b></span></a>
  </div>

  <h2>how to test</h2>
  <ol>
    <li>put on headphones, or play through good speakers.</li>
    <li>open one and start the sound. in the synths, play the strings at the bottom; in the lab, tap and draw in the space.</li>
    <li>try the rhythm, the knobs, your own sound, and record.</li>
    <li>come back here and tell me how it was.</li>
  </ol>
  <div class="dev"><p><b>developer view</b></p><p>shows what the app is doing underneath: speed, sound, memory, version. if something breaks, a photo of it helps me a lot.</p>
    <p data-keep><a href="../existenza/?dev">existenza <code>?dev</code></a><a href="../elementa/?dev">elementa <code>?dev</code></a></p></div>

  <h2>tell me</h2>
  <form id="f">
    <fieldset><legend>what did you play?</legend>{pick('played', 'sound space lab', 'sound space lab')}{pick('played', 'existenza', 'existenza')}{pick('played', 'elementa', 'elementa')}</fieldset>
    <fieldset><legend>on what?</legend>{pick('on', 'phone', 'phone')}{pick('on', 'tablet', 'tablet')}{pick('on', 'computer', 'computer')}</fieldset>
    <label class="f"><span>which device and browser? (if you know)</span><input type="text" name="device" maxlength="120" autocomplete="off"></label>
    <label class="f"><span>what did you feel? what did you like?</span><textarea name="liked" maxlength="3000"></textarea></label>
    <label class="f"><span>what did not work, or felt wrong?</span><textarea name="broke" maxlength="3000"></textarea></label>
    <fieldset><legend>would you play it again?</legend>{pick('again', 'yes', 'yes', 'radio')}{pick('again', 'maybe', 'maybe', 'radio')}{pick('again', 'no', 'no', 'radio')}</fieldset>
    <label class="f"><span>your email, if i may answer you</span><input type="email" name="email" maxlength="120" autocomplete="email" inputmode="email" autocapitalize="none" spellcheck="false"></label>
    <label class="f"><span>your name (not needed)</span><input type="text" name="name" maxlength="80" autocomplete="name"></label>
    <input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" style="display:none">
    <button type="submit" class="send" id="go">send it to helleroid</button>
    <p id="st" role="status"></p>
  </form>
  <div id="done" hidden role="status"><h2>thank you. it arrived.</h2><p>i read everything myself. if you left your email, i may write back.</p></div>
  <details><summary>what happens with what you write</summary>
    <p>i am helleroid, an artist in berlin. i read what you write to make the synthesizers better. your name and email are not needed; if you give your email, i use it only to answer you, and nobody else gets it.</p>
    <p>with your words the form sends which browser and screen size you used, so i can find what broke.</p>
    <p>the form is sent to my mailbox by the service web3forms, which can also store technical details such as your ip address and browser. it keeps entries for up to three years. my mailbox is with google.</p>
    <p><span>to have what you sent deleted, write to</span> <a data-keep id="del" href="../list/">helleroid</a></p>
  </details>
  <p class="home"><a href="../">← helleroid space</a><a href="../list/">the waiting list</a></p>
</main>
<script src="../data/contact.js"></script>
<script src="../assets/synth-lang.js"></script>
<script>
{{
const $ = s => document.querySelector(s), C = window.HELLEROID_CONTACT || {{}}, f = $('#f'), st = $('#st'), v = $('#film');
const T = s => window.HELLEROID_LANG ? window.HELLEROID_LANG.t(s) : s;
const mail = (subject, text) => 'mailto:' + (C.email || '') + '?subject=' + encodeURIComponent(subject) + (text ? '&body=' + encodeURIComponent(text) : '');
if (C.email){{ $('#del').href = mail('please delete my test note'); $('#del').textContent = C.email; }}
const count = (p, t) => {{ try {{ if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({{path:p, title:t, event:true}}); }} catch (e) {{}} }};   // count a moment, never who
if (matchMedia('(prefers-reduced-motion: reduce)').matches){{ v.removeAttribute('autoplay'); v.pause(); }} else {{ const go = () => {{ const p = v.play(); if (p) p.catch(() => {{}}); }}; go(); addEventListener('pointerdown', go, {{once:true}}); }}
document.querySelectorAll('.door').forEach(a => a.addEventListener('click', () => count('synths-open-' + a.getAttribute('href').replace(/\\W/g, ''), 'test space: opened a synth')));
const tech = () => navigator.userAgent + ' · screen ' + screen.width + '×' + screen.height + ' · window ' + innerWidth + '×' + innerHeight + ' × ' + (devicePixelRatio || 1);
const body = d => 'played: ' + (d.getAll('played').join(', ') || 'not said') + '\\non: ' + (d.getAll('on').join(', ') || 'not said') + '\\ndevice: ' + (d.get('device') || '') + '\\n\\nliked:\\n' + (d.get('liked') || '') + '\\n\\nbroke:\\n' + (d.get('broke') || '') + '\\n\\nagain: ' + (d.get('again') || 'not said') + '\\n\\n' + tech();
f.onsubmit = async e => {{
  e.preventDefault(); const d = new FormData(f); if (d.get('botcheck')) return;
  if (!String(d.get('liked') || '').trim() && !String(d.get('broke') || '').trim()){{ st.textContent = 'write a few words in one of the two fields.'; return; }}
  $('#go').disabled = true; st.textContent = 'sending…';
  try {{
    const r = await fetch('https://api.web3forms.com/submit', {{method:'POST', headers:{{'Content-Type':'application/json', Accept:'application/json'}}, body:JSON.stringify({{
      access_key:C.web3forms_key, subject:'helleroid.space · synth test · ' + (d.getAll('played').join(', ') || 'a note'), from_name:(d.get('name') || 'a tester'),
      email:d.get('email') || undefined, played:d.getAll('played').join(', ') || 'not said', on:d.getAll('on').join(', ') || 'not said', device:d.get('device') || '',
      liked:d.get('liked') || '', broke:d.get('broke') || '', again:d.get('again') || 'not said', language:document.documentElement.lang,
      browser:tech(), when:new Date().toISOString(), page:location.href.split('#')[0]}})}});
    const j = await r.json(); if (!j.success) throw 0;
    st.textContent = ''; count('synths-feedback', 'test space: sent a note'); f.hidden = true; $('#done').hidden = false; $('#done').scrollIntoView({{block:'center'}});
  }} catch (x) {{
    st.textContent = T('it did not go through. try again in a moment, or') + ' ';
    const a = document.createElement('a'); a.href = mail('synth test', body(d)); a.textContent = T('send me an email'); st.append(a, '.');
  }}
  $('#go').disabled = false;
}};
}}
</script>
</body>
</html>
'''

out = ROOT / 'synths' / 'index.html'
out.parent.mkdir(exist_ok=True)
out.write_text(PAGE)
print(out, len(PAGE) // 1024, 'kb')
