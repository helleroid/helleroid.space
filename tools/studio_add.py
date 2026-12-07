#!/usr/bin/env python3
"""her studio pipeline: a recording in, a track for the world out.

  # a new piece (video or audio from her phone): pull the audio, soft edges, mp3, analyse
  python3 tools/studio_add.py IN.mp4 --id after-vinyl-dream [--bpm 140] [--gain -1.5]

  # a loop for the decks: whole bars at the smoothest seam, the seam crossfaded inside the file
  python3 tools/studio_add.py IN.mp4 --id name-loop --loop 16 [--bpm 140]

  # analyse a file that is already on the site (no re-encode)
  python3 tools/studio_add.py --analyse world/audio/tebe-nema.mp3

prints one json object: f (path from /world), dur, bpm, beat (first beat, seconds),
lufs (integrated loudness) and peaks (base64: per column one amplitude byte and one
brightness byte, so the decks can draw a two-colour waveform without decoding audio).
paste it into data/studio.js.
"""
import argparse, base64, json, os, re, subprocess, sys
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 22050


def decode(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-vn', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                         check=True, capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32)


def lufs(path):
    err = subprocess.run(['ffmpeg', '-hide_banner', '-i', path, '-vn', '-af', 'ebur128', '-f', 'null', '-'],
                         capture_output=True, text=True).stderr
    m = re.findall(r'I:\s+(-?[\d.]+) LUFS', err)
    return float(m[-1]) if m else None


def spec(x, n=1024, hop=256):
    frames = 1 + (len(x) - n) // hop
    idx = np.arange(n)[None, :] + hop * np.arange(frames)[:, None]
    win = np.hanning(n).astype(np.float32)
    S = np.abs(np.fft.rfft(x[idx] * win, axis=1))
    f = np.fft.rfftfreq(n, 1 / SR)
    return S, f, SR / hop


def tempo(S, f, fps, lo=85, hi=175):
    flux = np.maximum(0, np.diff(np.log1p(S * 20), axis=0)).sum(1)
    e = flux - flux.mean()
    ac = np.correlate(e, e, 'full')[len(e) - 1:]
    best = (-1e18, 120.0)
    for bpm in np.arange(lo, hi, .05):
        lag = fps * 60 / bpm
        v = 0
        for k in (1, 2, 4):   # the beat, the half bar and the bar agree on a true tempo
            L = lag * k
            i = int(L)
            if i + 1 >= len(ac):
                continue
            fr = L - i
            v += ac[i] * (1 - fr) + ac[i + 1] * fr
        if v > best[0]:
            best = (v, bpm)
    b = best[1]
    return round(b) if abs(b - round(b)) < .35 else round(b * 2) / 2


def kick_env(S, f):
    low = S[:, (f > 35) & (f < 160)].sum(1)
    return np.maximum(0, np.diff(low, prepend=low[0]))


def refine(S, f, fps, bpm, span=1.2):
    """a steady track made in a daw keeps one tempo: the right one folds every kick onto the same spot."""
    env = kick_env(S, f)
    t = np.arange(len(env))
    best = (-1, bpm)
    for b in np.arange(bpm - span, bpm + span, .01):
        P = fps * 60 / b
        ph = (t % P) / P
        h, _ = np.histogram(ph, bins=48, weights=env)
        v = (h + np.roll(h, 1)).max()
        if v > best[0]:
            best = (v, b)
    b = best[1]
    return round(b) if abs(b - round(b)) < .03 else round(b, 2)


def first_beat(S, f, fps, bpm):
    env = kick_env(S, f)
    P = fps * 60 / bpm
    best = (-1, 0)
    for ph in np.arange(0, P, .25):
        pos = ph + P * np.arange(int((len(env) - ph) / P))
        i = pos.astype(int)
        v = env[i].sum() + .5 * env[np.minimum(i + 1, len(env) - 1)].sum()
        if v > best[0]:
            best = (v, ph)
    return round(best[1] / fps, 4)


def peaks(S, f, fps, x, cols=600):
    n = len(S)
    amp, bri = [], []
    lowb, highb = (f > 20) & (f < 200), (f > 2000) & (f < 10000)
    for c in range(cols):
        a, b = int(c * n / cols), max(int((c + 1) * n / cols), int(c * n / cols) + 1)
        s0, s1 = int(a / fps * SR), int(b / fps * SR)
        seg = x[s0:s1] if s1 > s0 else x[s0:s0 + 1]
        amp.append(float(np.sqrt((seg ** 2).mean())) if len(seg) else 0)
        L, H = S[a:b, lowb].sum(), S[a:b, highb].sum() * 3
        bri.append(H / (L + H + 1e-9))
    amp = np.array(amp)
    amp = amp / (np.percentile(amp, 99.5) + 1e-9)
    out = bytearray()
    for a, b in zip(amp, bri):
        out += bytes([int(np.clip(a, 0, 1) * 255), int(np.clip(b, 0, 1) * 255)])
    return base64.b64encode(bytes(out)).decode()


def find_loop(x2, sr, bpm, beat, bars, fade=.03):
    """the start beat whose seam sounds most like the music simply going on; x2 is stereo float."""
    m = x2.mean(1); spb = 60 / bpm; dur = len(m) / sr; w = .35
    def spec_at(t):
        a = int(t * sr); seg = m[a:a + int(w * sr)]
        if len(seg) < int(w * sr): return None
        return np.log1p(np.abs(np.fft.rfft(seg * np.hanning(len(seg)))))
    while bars >= 2:
        L = bars * 4 * spb; best = None
        for k in range(0, 400):
            st = beat + k * spb; en = st + L
            if en > dur - w - .02: break
            if st < fade + .01: continue
            A, B = spec_at(st), spec_at(en)
            if A is None or B is None: continue
            d = float(np.abs(A - B).mean())
            if best is None or d < best[0]: best = (d, st, en)
        if best: return best[1], best[2], bars
        bars //= 2
    return None


def bake_seam(x2, sr, st, en, fade=.03):
    F = int(fade * sr); a, b = int(round(st * sr)), int(round(en * sr))
    t = np.linspace(0, 1, F)[:, None]
    x2[b - F:b] = x2[b - F:b] * np.cos(t * np.pi / 2) + x2[a - F:a] * np.sin(t * np.pi / 2)   # at the seam the end already sounds like the start
    return x2


def analyse(path, bpm=None):
    x = decode(path)
    S, f, fps = spec(x)
    b = bpm or refine(S, f, fps, tempo(S, f, fps))
    return {'f': os.path.relpath(path, os.path.join(ROOT, 'world')), 'dur': round(len(x) / SR, 2), 'bpm': b,
            'beat': first_beat(S, f, fps, b), 'lufs': lufs(path), 'peak': round(float(20 * np.log10(np.abs(x).max() + 1e-9)), 1), 'peaks': peaks(S, f, fps, x)}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src', nargs='?')
    ap.add_argument('--id')
    ap.add_argument('--bpm', type=float)
    ap.add_argument('--gain', type=float, default=-1.5, help='db, keeps the peaks under 0 after the phone')
    ap.add_argument('--fade-in', type=float, default=.25)
    ap.add_argument('--fade-out', type=float, default=1.6)
    ap.add_argument('--analyse')
    ap.add_argument('--loop', type=int, help='bars for a deck loop (16, 8, 4)')
    a = ap.parse_args()
    if a.analyse:
        print(json.dumps(analyse(os.path.abspath(a.analyse), a.bpm)))
        return
    if not (a.src and a.id):
        ap.error('give a file and an --id, or --analyse FILE')
    out = os.path.join(ROOT, 'world', 'audio', a.id + '.mp3')
    if a.loop:
        import tempfile, wave
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', a.src, '-vn', '-ac', '2', '-ar', '44100', '-f', 'f32le', '-'], check=True, capture_output=True).stdout
        x2 = np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).copy() * (10 ** (a.gain / 20))
        mono = x2.mean(1)
        sub = mono[::2].astype(np.float32)   # 22050 for the analysis
        S, f, fps = spec(sub)
        b = a.bpm or refine(S, f, fps, tempo(S, f, fps)); bt = first_beat(S, f, fps, b)
        lp = find_loop(x2, 44100, b, bt, a.loop)
        if not lp: sys.exit('too short for a loop')
        st, en, bars = lp
        x2 = np.clip(bake_seam(x2, 44100, st, en), -1, 1)
        tmp = tempfile.mktemp(suffix='.wav')
        with wave.open(tmp, 'wb') as wv:
            wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(44100); wv.writeframes((x2 * 32767).astype('<i2').tobytes())
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-c:a', 'libmp3lame', '-q:a', '2', '-map_metadata', '-1', out], check=True)
        os.remove(tmp)
        d = analyse(out, b); d['loop'] = [round(st, 5), round(en, 5)]; d['bars'] = bars
        print(json.dumps(d)); return
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', a.src],
                               check=True, capture_output=True, text=True).stdout)
    af = 'volume=%sdB,afade=t=in:d=%s,afade=t=out:st=%s:d=%s' % (a.gain, a.fade_in, max(0, dur - a.fade_out), a.fade_out)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a.src, '-vn', '-af', af, '-ar', '44100', '-c:a', 'libmp3lame', '-q:a', '2',
                    '-map_metadata', '-1', out], check=True)
    print(json.dumps(analyse(out, a.bpm)))


if __name__ == '__main__':
    main()
