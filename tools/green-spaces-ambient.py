# green spaces · abstract: the same original loop, slower (64 bpm), without kick or clicks, then blurred in the spectrum until only the colour stays.
# green spaces · an original ambient dub loop made from nothing but oscillators and noise (no samples of anyone's track)
# 16 bars at 85 bpm, seamless: every tail (pads, echoes, the church) wraps around into the start
import numpy as np, scipy.io.wavfile as w
from scipy.signal import butter, sosfilt, fftconvolve
sr = 44100; bpm = 64; beat = 60 / bpm; bars = 12; N = int(round(bars * 4 * beat * sr)); rng = np.random.default_rng(11)
S = lambda kind, f, o=2: butter(o, f, kind, fs=sr, output='sos')
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def put(buf, x, at):   # add x into the loop at sample 'at', wrapping round the end
    at %= N; k = min(len(x), N - at); buf[at:at + k] += x[:k]; rest = x[k:]
    while len(rest): k = min(len(rest), N); buf[:k] += rest[:k]; rest = rest[k:]
def circ(x, ir):
    y = fftconvolve(x, ir); out = y[:N].copy(); r = y[N:]
    while len(r): k = min(len(r), N); out[:k] += r[:k]; r = r[k:]
    return out
chords = [[50, 57, 60, 64, 65], [46, 53, 57, 62, 69], [53, 57, 60, 64, 67], [55, 58, 62, 65, 69]]   # dm9 · bbmaj7(add9) · fmaj9 · gm9
roots = [38, 34, 41, 43]
span = int(3 * 4 * beat * sr)   # each chord holds three bars
pad = np.zeros((N, 2)); bass = np.zeros(N); stab = np.zeros(N); kick = np.zeros(N); rim = np.zeros(N)
for ci, ch in enumerate(chords):
    L = span + int(5 * sr); t = np.arange(L) / sr
    env = np.minimum(1, t / 5) * np.clip((L / sr - t) / 5.0, 0, 1)
    for side in (0, 1):
        v = np.zeros(L)
        for m in ch:
            for det in (-7, 0, 6):
                f = hz(m) * 2 ** ((det + (side * 2 - 1) * 2) / 1200); ph = (f * t + rng.random()) % 1
                v += (2 * ph - 1) * .5 + np.sin(2 * np.pi * f * t) * .5
        dark = sosfilt(S('lowpass', 380, 2), v); bright = sosfilt(S('lowpass', 1000, 2), v)
        lfo = .5 + .5 * np.sin(2 * np.pi * t / (11 + side * 2) + ci)
        put(pad[:, side], (dark * (1 - lfo) + bright * lfo) * env * (1 + .12 * np.sin(2 * np.pi * t * .23 + side)), ci * span)
    # the bass: a round dub line under each chord
    r = hz(roots[ci]); five = r * 1.5
    for b in range(3):
        for (pos, f, d) in [(0, r, 3.6)]:
            L2 = int(d * beat * sr); tt = np.arange(L2) / sr; e = np.minimum(1, tt / .5) * np.minimum(1, (L2 / sr - tt) / .9)
            put(bass, (np.sin(2 * np.pi * f * tt) + .1 * np.sin(4 * np.pi * f * tt)) * e, int((ci * 12 + b * 4 + pos) * beat * sr))
    # off-beat stabs (the skank), sparse: beats 2 and 4 of the second and fourth bar of each chord
    for b in (1, 2):
        for pos in (1,):
            L3 = int(2.6 * sr); tt = np.arange(L3) / sr; e = np.minimum(1, tt / .6) * np.exp(-tt / .9); v = np.zeros(L3)
            for m in ch[1:4]:
                f = hz(m + 12); v += 2 * ((f * tt) % 1) - 1
            put(stab, v * e, int((ci * 12 + b * 4 + pos) * beat * sr))
for b in range(0):   # no kick and no rim in the abstract version
    for pos in (0, 2):
        L4 = int(.5 * sr); tt = np.arange(L4) / sr; f = 48 + 42 * np.exp(-tt / .04)
        put(kick, np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-tt / .22), int((b * 4 + pos) * beat * sr))
    if b % 2 == 1:
        L5 = int(.06 * sr); put(rim, rng.standard_normal(L5) * np.exp(-np.arange(L5) / sr / .012), int((b * 4 + 3) * beat * sr))
bass = sosfilt(S('lowpass', 230, 4), np.tanh(bass * 1.4)); kick = sosfilt(S('lowpass', 160, 2), kick)
stab = sosfilt(S('bandpass', [350, 1600], 2), stab); rim = sosfilt(S('bandpass', [1200, 3200], 2), rim + rng.standard_normal(N) * 1e-6)
# dub echo: dotted eighths, ping-pong, darker and quieter each time
d = int(round(.75 * beat * sr)); echo = np.zeros((N, 2)); x = stab * .8
for k in range(1, 10):
    x = sosfilt(S('lowpass', 2200 - k * 180), x) * .5; echo[:, k % 2] += np.roll(x, k * d)
# air: a breath of filtered noise, slowly rising and falling
air = sosfilt(S('bandpass', [1800, 6500], 2), rng.standard_normal(N)) * (.5 + .5 * np.sin(2 * np.pi * np.arange(N) / N * 4)) ** 2
air2 = sosfilt(S('bandpass', [1800, 6500], 2), rng.standard_normal(N)) * (.5 + .5 * np.cos(2 * np.pi * np.arange(N) / N * 4)) ** 2
# the church: pre-delay, long low-mid tail, quicker highs, no mud
Lr = int(7 * sr); tr = np.arange(Lr) / sr; ir = []
for ch_ in range(2):
    g = np.random.default_rng(40 + ch_)
    r_ = sosfilt(S('bandpass', [200, 1800], 4), g.standard_normal(Lr)) * np.exp(-6.9 * tr / 6.5) + sosfilt(S('bandpass', [1800, 6000], 4), g.standard_normal(Lr)) * np.exp(-6.9 * tr / 1.8) * .35
    r_ = np.concatenate([np.zeros(int(.045 * sr)), r_])[:Lr]; ir.append(r_ / np.sqrt((r_ ** 2).sum()))
def rms(v): return np.sqrt((v ** 2).mean()) + 1e-12
padN = pad / rms(pad); stabN = np.stack([stab, stab], 1) / rms(stab); echoN = echo / rms(echo)
send = padN * .7 + stabN * .25 + echoN * .35 + 0
hall = np.stack([circ(sosfilt(S('highpass', 260), sosfilt(S('lowpass', 5000), send[:, c])), ir[c]) for c in range(2)], 1)
mono = lambda v: np.stack([v, v], 1)
mix = (padN * .5 + mono(bass / rms(bass)) * .55 + 0 + stabN * .12 + echoN * .16
       + np.stack([air, air2], 1) / rms(air) * .035 + hall / rms(hall) * .55)
from scipy.signal import stft, istft
from scipy.ndimage import uniform_filter1d
def blur(x):
    n = 4096; hop = 1024; pad = 8 * n; xx = np.concatenate([x[-pad:], x, x[:pad]])
    f, t_, Z = stft(xx, sr, nperseg=n, noverlap=n - hop); M = uniform_filter1d(np.abs(Z), size=int(2.2 * sr / hop), axis=1, mode='wrap')
    ph = np.exp(1j * (np.angle(Z) * .25 + np.random.default_rng(5).uniform(0, 2 * np.pi, Z.shape)))
    _, y = istft(M * ph, sr, nperseg=n, noverlap=n - hop); out = y[pad:pad + N].copy(); X = int(.6 * sr); rmp = np.sin(np.linspace(0, np.pi / 2, X)) ** 2
    out[:X] = out[:X] * rmp + y[pad + N:pad + N + X] * (1 - rmp); return out   # the end flows into the start
bl = np.stack([blur(mix[:, c]) for c in range(2)], 1); bl = sosfilt(S('lowpass', 3800), bl, axis=0)
mix = mix / rms(mix) * .35 + bl / rms(bl) * .8
mix = np.tanh(mix / (np.abs(mix).max() * .9))
mix *= 10 ** (-17 / 20) / rms(mix); mix *= min(1, .89 / np.abs(mix).max())
w.write('green_spaces_abstract.wav', sr, (mix * 32767).astype(np.int16))
print('seconds', round(N / sr, 2), 'peak', round(float(np.abs(mix).max()), 3))
