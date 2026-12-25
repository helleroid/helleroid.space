# step 1 of the twin: her helleroid portrait with the glasses painted out (noglasses.jpg), softened and padded into studio/img/hvl-skin.jpg.
# the glasses and cheek fill steps are in the 25 dec 2026 session notes in docs/architecture.md.
# her helleroid character, painted like a 2003 game texture, padded with purple latex for the body
import cv2, numpy as np
rng = np.random.default_rng(7)
im = cv2.imread('noglasses.jpg')
H0, W0 = im.shape[:2]                      # 1464 x 1100
PADX, PADB = 300, 500
W, H = W0 + 2 * PADX, H0 + PADB
# latex: deep violet with soft glossy streaks, painted
lat = np.zeros((H, W, 3), np.float32); lat[:] = (92, 40, 58)           # bgr  (58,40,92)
strokes = np.zeros((H, W), np.float32)
for _ in range(260):
    x = int(rng.uniform(0, W)); y = int(rng.uniform(H0 * .55, H)); l = int(rng.uniform(40, 260)); a = rng.uniform(-.6, .6)
    cv2.line(strokes, (x, y), (int(x + l * np.sin(a)), int(y + l * np.cos(a))), float(rng.uniform(.3, 1)), int(rng.uniform(3, 14)))
strokes = cv2.GaussianBlur(strokes, (0, 0), 9)
lat += strokes[..., None] * np.array([120, 70, 95], np.float32)
dark = cv2.GaussianBlur(rng.random((H // 16, W // 16)).astype(np.float32), (0, 0), 2); dark = cv2.resize(dark, (W, H))
lat *= (0.7 + 0.5 * dark)[..., None]
canvas = np.clip(lat, 0, 255)
# the portrait, feathered into the latex at its left, right and bottom edges
a = np.ones((H0, W0), np.float32)
ramp = np.linspace(0, 1, 90)
a[:, :90] *= ramp; a[:, -90:] *= ramp[::-1]; a[-140:, :] *= np.linspace(1, 0, 140)[:, None]
canvas[:H0, PADX:PADX + W0] = canvas[:H0, PADX:PADX + W0] * (1 - a[..., None]) + im.astype(np.float32) * a[..., None]
canvas = canvas.astype(np.uint8)
# painted look: half size, edge-preserving smoothing, a touch more colour
small = cv2.resize(canvas, (W // 2, H // 2), interpolation=cv2.INTER_AREA)
paint = cv2.edgePreservingFilter(small, flags=1, sigma_s=18, sigma_r=0.22)
hsv = cv2.cvtColor(paint, cv2.COLOR_BGR2HSV).astype(np.float32); hsv[..., 1] *= 1.12; hsv[..., 2] = np.clip((hsv[..., 2] - 128) * 1.06 + 128, 0, 255)
paint = cv2.cvtColor(np.clip(hsv, 0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR)
cv2.imwrite('hvl-skin.jpg', paint, [cv2.IMWRITE_JPEG_QUALITY, 86])
print(paint.shape, W, H)
