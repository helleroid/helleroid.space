#!/usr/bin/env python3
"""make_lab_lang.py: writes lab/lab-lang.js from tools/lab_lang_table.py.

    python3 tools/make_lab_lang.py

lab-lang.js gives the sound space lab six more languages (de, ru, es, it, zh, ko) on top of lang.js (english and ukrainian).
it loads before lang.js, which picks them up only on pages that carry them; the rest of the site stays english / ukrainian.
"""
import json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'tools'))
from lab_lang_table import ROWS

LANGS = ['de', 'ru', 'es', 'it', 'zh', 'ko']
seen = set()
out = {l: {} for l in LANGS}
for en, tr in ROWS:
    if en in seen: sys.exit('twice: ' + en)
    seen.add(en)
    if tr is None: continue
    if len(tr) != 6: sys.exit('needs six: ' + en)
    for l, t in zip(LANGS, tr): out[l][en] = t

# every english phrase of the lab in lang.js must have a row
lang = (ROOT / 'lang.js').read_text()
i = lang.find('/* ---------- sound space lab ---------- */'); j = lang.find('\n  };', i)
keys = re.findall(r"'((?:[^'\\]|\\.)*)'\s*:\s*['\"]", lang[i:j]) + re.findall(r'"((?:[^"\\]|\\.)*)"\s*:\s*[\'"]', lang[i:j])   # keys in single or double quotes
missing = [k for k in keys if k not in seen]
if missing: sys.exit('no row yet for: ' + ' | '.join(missing))
# and every text the lab keeps in its own tables or writes inline (ukrainian or english) must have a row too
lab = (ROOT / 'lab' / 'index.html').read_text()
own = []
for name in ['MAT', 'STORY', 'RHYSAY']:
    a_ = lab.find('const ' + name + ' = {'); b_ = lab.find('};', a_)
    own += [m for m in re.findall(r"\[\s*'((?:[^'\\]|\\.)*)'\s*,\s*'(?:[^'\\]|\\.)*'\s*\]", lab[a_:b_])]
g_ = lab.find('const GUIDE'); own += re.findall(r"en:'((?:[^'\\]|\\.)*)', uk:'", lab[g_:lab.find('];', g_)])
own += re.findall(r'"txt"\s*:\s*\[\s*"((?:[^"\\]|\\.)*)"\s*,', lab)
own += [en for en in re.findall(r"UKR\s*\?\s*'(?:[^'\\]|\\.)*'\s*:\s*tr\('((?:[^'\\]|\\.)*)'\)", lab)]
missing = [k for k in dict.fromkeys(own) if k not in seen]
if missing: sys.exit('no row yet for (lab tables): ' + ' | '.join(missing))

js = ('/* helleroid.space · the sound space lab in deutsch, русский, español, italiano, 中文 and 한국어.\n'
      '   written by tools/make_lab_lang.py from tools/lab_lang_table.py: change a translation there, then run it.\n'
      '   english and ukrainian stay in lang.js. native speakers, please check. */\n'
      'window.HS_MORE = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
(ROOT / 'lab' / 'lab-lang.js').write_text(js)
print('lab/lab-lang.js', len(js) // 1024, 'kb,', len(keys), 'lab phrases from lang.js,', len(set(own)), 'from the lab itself,', len(seen), 'rows')
