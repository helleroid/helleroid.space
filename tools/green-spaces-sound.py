# green spaces · the site's sound: her own "after vinyl dream" loop, slowed to 0.8, blurred in the spectrum until it is only a colour, very quiet (-36 dB rms)
import sys, numpy as np, scipy.io.wavfile as w
from scipy.signal import stft, istft, resample_poly, butter, sosfilt
from scipy.ndimage import uniform_filter1d
sr, a = w.read(sys.argv[1]); a = a.astype(np.float32) / 32768
x = np.stack([resample_poly(a[:, c], 5, 4) for c in range(2)], 1)   # 0.8x: slower and lower, like tape
N = len(x)
def blur(v):
    n = 4096; hop = 1024; pad = 8 * n; vv = np.concatenate([v[-pad:], v, v[:pad]])
    f, t, Z = stft(vv, sr, nperseg=n, noverlap=n - hop); M = uniform_filter1d(np.abs(Z), size=int(2.5 * sr / hop), axis=1, mode='wrap')
    ph = np.exp(1j * (np.angle(Z) * .2 + np.random.default_rng(3).uniform(0, 2 * np.pi, Z.shape)))
    _, y = istft(M * ph, sr, nperseg=n, noverlap=n - hop); out = y[pad:pad + N].copy(); X = int(.7 * sr); r = np.sin(np.linspace(0, np.pi / 2, X)) ** 2
    out[:X] = out[:X] * r + y[pad + N:pad + N + X] * (1 - r); return out
b = np.stack([blur(x[:, c]) for c in range(2)], 1)
b = sosfilt(butter(2, 2800, 'lowpass', fs=sr, output='sos'), b, axis=0); b = sosfilt(butter(2, 45, 'highpass', fs=sr, output='sos'), b, axis=0)
b *= 10 ** (-36 / 20) / np.sqrt((b ** 2).mean())
w.write(sys.argv[2], sr, (b * 32767).astype(np.int16)); print('seconds', round(N / sr, 2), 'peak db', round(20 * np.log10(np.abs(b).max()), 1))
