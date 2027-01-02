#!/usr/bin/env python3
"""make_synth_app.py: turns a synth made as a claude artifact (one html file) into an app on helleroid.space.

    python3 tools/make_synth_app.py existenza path/to/existenza-artifact.html [artifact version]
    python3 tools/make_synth_app.py elementa  path/to/elementa-artifact.html  [artifact version]

it writes <name>/index.html and adds what an app on the site needs, the same way for both synths:
  - the head: manifest, theme colour, the apple lines, icons, title, description and the share card
  - safe-area padding for the notch and the home bar
  - under the intro: "← helleroid space" and "put it on your phone", with the how-to panel
  - the in-app browser note (../inapp.js), the visit counter (goatcounter, counts a moment, never who)
  - the service worker, so it opens from its own icon and works offline
  - rgba fallbacks where the artifact uses color-mix, so older ipads still see the panels
  - the eight languages (../assets/synth-lang.js), with a row of them on the intro and in the knobs panel
  - the developer view: add ?dev to the address (../assets/synth-dev.js), ?dev=0 turns it off
  - a build stamp (date and artifact version) that the developer view shows
  - in elementa: its recorder shown again (the artifact hides it), and named in the intro
the instrument itself (sound, picture, recording) is left exactly as the artifact has it.
manifest.webmanifest, sw.js and the icons live next to index.html and are written by hand once.
"""
import re, sys, pathlib, datetime

TEXT = {
    'existenza': dict(
        title='existenza · helleroid',
        desc='existenza by helleroid: a synthesizer you can see through. play the strings, shape the layers, slide the rhythm from cold wave to psytrance, and record a film of what you play.',
        og='a synthesizer you can see through. it plays in your browser.', theme='#070212'),
    'elementa': dict(
        title='elementa · helleroid',
        desc='elementa by helleroid: a synthesizer of the elements. fire, water, earth, air and aether, each with its own body, room and breath. play it, shape the creature, and record a film of what you play.',
        og='a synthesizer of the elements. it plays in your browser.', theme='#070202'),
}


def sub1(pattern, repl, s, what, flags=0):
    out, n = re.subn(pattern, repl, s, count=1, flags=flags)
    if n != 1:
        sys.exit('could not find: ' + what)
    return out


def build(name, src, version=''):
    t = TEXT[name]
    s = pathlib.Path(src).read_text()

    # 1 · head
    head = (
        '<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">\n'
        '<link rel="manifest" href="manifest.webmanifest">\n'
        f'<meta name="theme-color" content="{t["theme"]}">\n'
        '<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes">\n'
        f'<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="{name}">\n'
        '<link rel="apple-touch-icon" href="apple-touch-icon.png"><link rel="icon" type="image/png" href="icon-192.png">\n'
        f'<title>{t["title"]}</title>\n'
        f'<meta name="description" content="{t["desc"]}">\n'
        f'<meta property="og:title" content="{t["title"]}"><meta property="og:description" content="{t["og"]}"><meta property="og:type" content="website">'
        f'<meta property="og:url" content="https://helleroid.space/{name}/"><meta property="og:image" content="https://helleroid.space/{name}/share.jpg"><meta name="twitter:card" content="summary_large_image">'
    )
    s = sub1(r'<meta name="viewport"[^>]*>\s*<title>[^<]*</title>', head, s, 'viewport + title')
    s = re.sub(r'\s*<meta name="claude:[^"]*" content="[^"]*">', '', s)   # artifact-only search text

    # 2 · notch and home bar
    s = sub1(r'#app\{height:100%;display:grid;',
             '#app{height:100%;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);display:grid;',
             s, '#app rule')

    # 3 · older safari has no color-mix: give each rule an rgba line first, the browser keeps the last one it understands
    def fallback(m):
        prop, pct = m.group(1), int(m.group(2))
        return f'{prop}:rgba(7,2,18,{pct / 100:.2f});{m.group(0)}'
    s = re.sub(r'(background):color-mix\(in srgb,var\(--night\) (\d+)%,transparent\)(?=[;}])', fallback, s)
    s = s.replace('#intro{background:linear-gradient(color-mix(',
                  '#intro{background:linear-gradient(rgba(7,2,18,.1),rgba(7,2,18,.88) 60%);background:linear-gradient(color-mix(', 1)

    # 4 · the way back and the app how-to, under the intro
    css = ('<style>\n/* helleroid.space: the way back, and the app how-to */\n'
           '#intro .ways{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0 16px;margin-top:4px}'
           '.ways a,.ways button{color:var(--lila);text-decoration:none;height:44px;line-height:44px;padding:0;background:none;box-shadow:none}'
           '.ways a:focus-visible{outline:1px dashed var(--lila)}.ways button:active{background:none}'
           '#phone .step b{color:var(--lila);font-weight:400}#phone p{margin:0 0 10px}'
           '.langs{display:flex;flex-wrap:wrap;gap:0 4px;margin:2px 0 0}.langs button,.langs button:hover,.langs button[aria-pressed=true]{width:auto;height:40px;padding:0 7px;background:none;box-shadow:none;color:var(--dim)}'
           '.langs button[aria-pressed=true]{color:var(--lila);text-decoration:underline;text-underline-offset:5px}#knobs .langs{margin:0 0 10px}\n</style>\n')
    s = sub1(r'(<section class="panel" id="intro">)', css + r'\1', s, 'intro panel')
    s = sub1(r'(<p class="by">nyra · not yet remembered architecture</p>)',
             r'\1\n  <p class="by ways"><a href="../">← helleroid space</a><button id="appb">put it on your phone</button></p>\n  <p class="by langs" role="group" aria-label="language"></p>',
             s, 'nyra line in the intro')
    phone = ('<section class="panel" id="phone" hidden><div class="card"><h2>as an app</h2>'
             '<p class="step"><b>iphone and ipad</b> · open this page in safari, tap the share button, then "add to home screen".</p>'
             '<p class="step"><b>android</b> · open the browser menu, then "install app" or "add to home screen".</p>'
             '<p>it then opens from its own icon, full screen, and also works offline.</p>'
             '<div class="btns"><button class="main" id="inst" hidden>install now</button><button class="main" data-close>back</button></div></div></section>\n')
    s = sub1(r'(<section class="panel" id="knobs")', phone + r'\1', s, 'knobs panel')
    s = sub1(r'(<section class="panel" id="knobs" hidden><div class="card"><h2>knobs</h2>)', r'\1<div class="langs" role="group" aria-label="language"></div>', s, 'knobs heading')

    # 5 · in-app note and visit counter, at the end of the body
    stamp = datetime.date.today().strftime('%-d %b %Y').lower() + (' · artifact ' + version if version else '')
    tail = (f'<script>window.HS_BUILD = {stamp!r};</script>\n'
            '<script src="../inapp.js"></script>\n'
            '<script src="../assets/synth-lang.js"></script>\n'
            '<!-- developer view: ?dev turns it on for this browser, ?dev=0 off -->\n'
            "<script>(function(){var q=location.search,on=false;try{if(/[?&]dev=0/.test(q))localStorage.removeItem('helleroid-dev');else if(/[?&]dev(?![a-z])/.test(q))localStorage.setItem('helleroid-dev','1');on=!!localStorage.getItem('helleroid-dev')}catch(e){on=/[?&]dev(?![a-z])/.test(q)&&!/dev=0/.test(q)}if(on){var s=document.createElement('script');s.src='../assets/synth-dev.js';document.body.appendChild(s)}})();</script>\n"
            '<!-- visits: a privacy-friendly counter (goatcounter): no cookies, nothing personal, only how many come and when -->\n'
            '<script data-goatcounter="https://helleroid.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>\n')
    s = sub1(r'</body>', tail + '</body>', s, '</body>')

    # 6 · install, count, offline: just before the instrument starts drawing
    js = ("/* helleroid.space: the app parts */\n"
          "const standalone = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone === true; let offer = null;\n"
          "if (standalone) $('.ways').hidden = true, $('.ways').style.display = 'none';\n"
          "addEventListener('beforeinstallprompt', e => { e.preventDefault(); offer = e; $('#inst').hidden = false; });\n"
          "$('#appb').onclick = () => { $('#phone').hidden = false; };\n"
          "$('#inst').onclick = () => { if (offer){ offer.prompt(); offer = null; $('#inst').hidden = true; } };\n"
          "const gcount = (p, t) => { try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({path: p, title: t || p, event: true}); } catch (e){} };   // count a moment, never who\n"
          f"$('#go').addEventListener('click', () => gcount(standalone ? '{name}-start-app' : '{name}-start', '{name}'));\n"
          "if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));\n")
    s = sub1(r'\n(theme\(\); (?:wear\(true\); )?size\(\);)', lambda m: '\n' + js + m.group(1), s, 'start line')

    # 7 · elementa's artifact hides its recorder (one css line). recording matters most, so the test version shows it,
    #     and the intro names it. to hide it again, delete this block.
    if name == 'elementa':
        s = s.replace('#film{display:none!important}', '', 1)
        s = sub1(r'(<li><b>big round pixel</b> · every knob</li>)', r'\1<li><b>record</b> · a film of the creature, and the sound</li>', s, 'elementa intro list')

    out = pathlib.Path(__file__).resolve().parent.parent / name / 'index.html'
    out.parent.mkdir(exist_ok=True)
    out.write_text(s)
    print(out, len(s) // 1024, 'kb')


if __name__ == '__main__':
    if len(sys.argv) not in (3, 4) or sys.argv[1] not in TEXT:
        sys.exit(__doc__)
    build(*sys.argv[1:])
