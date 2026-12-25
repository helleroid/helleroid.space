# step 2 of the twin. needs the makehuman plugin data (cc0): git clone --depth 1 https://github.com/makehumancommunity/mpfb2 /home/claude/work/mh/mpfb2
# and noglasses.jpg from tools/build_twin_portrait.py (her portrait with the glasses painted out) in the working folder.
# her twin: the makehuman base mesh (cc0) shaped female, with the game skeleton and weights,
# eye and mouth morphs, and her helleroid portrait baked into the body texture.
import numpy as np, gzip, json, cv2, os, struct
D = '/home/claude/work/mh/mpfb2/src/mpfb/data/'
OUT = '/home/claude/helleroid.space/studio/twin/'
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(9)

# ---------- mesh ----------
V, VT, F, grp = [], [], [], None
for line in open(D + '3dobjs/base.obj'):
    if line.startswith('v '): V.append([float(t) for t in line.split()[1:4]])
    elif line.startswith('vt '): VT.append([float(t) for t in line.split()[1:3]])
    elif line.startswith('g '): grp = line.split()[1].strip()
    elif line.startswith('f '):
        idx = []
        for p in line.split()[1:]:
            a = p.split('/'); idx.append((int(a[0]) - 1, int(a[1]) - 1 if len(a) > 1 and a[1] else -1))
        F.append((grp, idx))
V = np.array(V); VT = np.array(VT)
groups = json.load(open(D + 'mesh_metadata/basemesh_vertex_groups.json'))
def gverts(name): return np.concatenate([np.arange(a, b + 1) for a, b in groups[name]])
def load_target(name):
    d = {}
    for l in gzip.open(D + 'targets/' + name + '.target.gz', 'rt'):
        l = l.strip()
        if not l or l[0] == '#': continue
        p = l.split(); d[int(p[0])] = np.array([float(x) for x in p[1:4]])
    return d
def apply(name, w):
    for i, dv in load_target(name).items(): V[i] += w * dv
apply('macrodetails/universal-female-young-averagemuscle-averageweight', .55)
apply('macrodetails/universal-female-young-averagemuscle-minweight', .45)
apply('breast/female-young-averagemuscle-averageweight-mincup-averagefirmness', 1.0)
apply('breast/nipple-point-decr', 1.0); apply('breast/nipple-size-decr', 1.0); apply('breast/breast-point-decr', 1.0)   # flatter, more androgynous, as she sees herself
apply('macrodetails/caucasian-female-young', .7); apply('macrodetails/african-female-young', .15); apply('macrodetails/asian-female-young', .15)
MORPHS = {'eyeL': load_target('expression/units/caucasian/eye-left-closure'), 'eyeR': load_target('expression/units/caucasian/eye-right-closure'), 'mouth': load_target('expression/units/caucasian/mouth-open')}
S = .1                                     # decimetres to metres
V *= S
for m in MORPHS.values():
    for k in m: m[k] = m[k] * S
ground = V[gverts('joint-ground')].mean(0); V[:, 1] -= ground[1]; V[:, 0] -= ground[0]; V[:, 2] -= ground[2]
def joint(name): return V[gverts(name)].mean(0)
# smooth the chest so nothing shows through the latex (the base mesh carries nipple shapes)
body_idx = gverts('body'); nb = [set() for _ in range(len(V))]
for g, idx in F:
    if g == 'body':
        ids = [a for a, _ in idx]
        for k in range(len(ids)): nb[ids[k]].add(ids[k - 1]); nb[ids[k - 1]].add(ids[k])
nY = joint('joint-neck')[1]
for sgn in (-1, 1):
    cand = body_idx[(V[body_idx, 1] > nY - .3) & (V[body_idx, 1] < nY - .08) & (V[body_idx, 0] * sgn > .03) & (V[body_idx, 0] * sgn < .16)]
    tip = V[cand[np.argmax(V[cand, 2])]].copy()
    near = body_idx[np.linalg.norm(V[body_idx] - tip, axis=1) < .09]
    wgt = np.clip(1.4 - np.linalg.norm(V[near] - tip, axis=1) / .09 * 1.4, 0, 1)
    for _ in range(3):                                   # blur the surface in space (keeps the triangles even)
        P0 = V[body_idx]; new = V[near].copy()
        for j, i in enumerate(near):
            d = np.linalg.norm(P0 - V[i], axis=1); m = d < .05; g = np.exp(-(d[m] / .02) ** 2); new[j] = (P0[m] * g[:, None]).sum(0) / g.sum()
        V[near] += (new - V[near]) * wgt[:, None]
    print('smoothed', len(near), 'vertices around', tip.round(3))
print('height', round(V[gverts('body')][:, 1].max(), 3))

# ---------- skeleton ----------
rig = json.load(open(D + 'rigs/standard/rig.game_engine.json'))
order, seen = [], set()
def visit(b):
    if b in seen: return
    p = rig[b]['parent']
    if p: visit(p)
    seen.add(b); order.append(b)
for b in rig: visit(b)
bi = {b: i for i, b in enumerate(order)}
def endpoint(e):
    return joint(e['cube_name']) if e['strategy'] == 'CUBE' else V[e['vertex_indices']].mean(0)
bones = [{'name': b, 'parent': bi[rig[b]['parent']] if rig[b]['parent'] else -1, 'head': endpoint(rig[b]['head']).round(5).tolist(), 'tail': endpoint(rig[b]['tail']).round(5).tolist()} for b in order]
W = json.load(open(D + 'rigs/standard/weights.game_engine.json'))['weights']
vw = [[] for _ in range(len(V))]
for b, lst in W.items():
    for i, w in lst: vw[i].append((w, bi[b]))
skinI = np.zeros((len(V), 4), np.uint8); skinW = np.zeros((len(V), 4), np.float32); dom = np.zeros(len(V), np.int32)
for i, l in enumerate(vw):
    l.sort(reverse=True); l = l[:4]
    if not l: l = [(1.0, bi['head'])]
    t = sum(w for w, _ in l)
    for k, (w, b) in enumerate(l): skinI[i, k] = b; skinW[i, k] = w / t
    dom[i] = l[0][1]
bname = lambda i: order[i]

# ---------- landmarks and the portrait projection ----------
eL, eR = V[gverts('helper-l-eye')].mean(0), V[gverts('helper-r-eye')].mean(0)     # l = her left = +x
md = np.array([np.linalg.norm(v) for v in MORPHS['mouth'].values()]); mk = np.array(list(MORPHS['mouth'].keys()))
moved = mk[md > md.max() * .5]; lipY = V[moved][:, 1].max()
eyeMid = (eL + eR) / 2
PE = np.array([487., 415.]); PD = 224.; PLIP = 659.
sx = PD / abs(eL[0] - eR[0]); sy = (PLIP - PE[1]) / (eyeMid[1] - lipY)
print('eye dist', round(abs(eL[0] - eR[0]), 4), 'sx', round(sx), 'sy', round(sy))
def photo_xy(P): return np.stack([PE[0] + sx * (P[..., 0] - eyeMid[0]), PE[1] - sy * (P[..., 1] - eyeMid[1])], -1)

# ---------- normals ----------
tris_all = []
for g, idx in F:
    if g == 'body':
        for k in range(1, len(idx) - 1): tris_all.append((idx[0][0], idx[k][0], idx[k + 1][0]))
tris_all = np.array(tris_all)
N = np.zeros_like(V)
fn = np.cross(V[tris_all[:, 1]] - V[tris_all[:, 0]], V[tris_all[:, 2]] - V[tris_all[:, 0]])
for k in range(3): np.add.at(N, tris_all[:, k], fn)
for g in ['helper-l-eye', 'helper-r-eye', 'helper-upper-teeth', 'helper-lower-teeth', 'helper-tongue', 'helper-hair']:
    tt = []
    for gg, idx in F:
        if gg == g:
            for k in range(1, len(idx) - 1): tt.append((idx[0][0], idx[k][0], idx[k + 1][0]))
    tt = np.array(tt)
    f2 = np.cross(V[tt[:, 1]] - V[tt[:, 0]], V[tt[:, 2]] - V[tt[:, 0]])
    for k in range(3): np.add.at(N, tt[:, k], f2)
N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)

# ---------- the portrait, prepared like an old game texture ----------
ph = cv2.imread('noglasses.jpg')
ph = cv2.edgePreservingFilter(ph, flags=1, sigma_s=20, sigma_r=0.22)
hsv = cv2.cvtColor(ph, cv2.COLOR_BGR2HSV).astype(np.float32); hsv[..., 1] *= 1.1
ph = cv2.cvtColor(np.clip(hsv, 0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR)

# ---------- body texture, painted pixel by pixel from the 3d surface ----------
T = 2048
skin_b = {'head', 'neck_01', 'lowerarm_l', 'lowerarm_r', 'hand_l', 'hand_r'} | {b for b in order if any(f in b for f in ('thumb', 'index', 'middle', 'ring', 'pinky'))}
latex_b = {'spine_01', 'spine_02', 'spine_03', 'clavicle_l', 'clavicle_r', 'upperarm_l', 'upperarm_r'}
pants_b = {'pelvis', 'thigh_l', 'thigh_r', 'calf_l', 'calf_r', 'Root'}
boots_b = {'foot_l', 'foot_r', 'ball_l', 'ball_r'}
head_b = {'head', 'neck_01'}
neckY = joint('joint-neck')[1]
grp_of = np.array([0 if b in skin_b else 1 if b in latex_b else 2 if b in pants_b else 3 if b in boots_b else 0 for b in order])
GW = np.zeros((len(V), 5), np.float32)                        # skin, latex, pants, boots, head-ness
for i in range(len(V)):
    for k in range(4):
        b, w = skinI[i, k], skinW[i, k]; GW[i, grp_of[b]] += w
        if order[b] in head_b: GW[i, 4] += w
A = np.concatenate([V, N, GW], 1).astype(np.float32)          # attributes rasterised into uv space
NA = A.shape[1]
img = np.zeros((T, T, NA), np.float32); cov = np.zeros((T, T), bool)
for g, idx in F:
    if g != 'body': continue
    for k in range(1, len(idx) - 1):
        tri = [idx[0], idx[k], idx[k + 1]]
        uv = np.array([[VT[t][0] * T - .5, (1 - VT[t][1]) * T - .5] for _, t in tri])
        x0, y0 = np.floor(uv.min(0)).astype(int) - 1; x1, y1 = np.ceil(uv.max(0)).astype(int) + 1
        x0, y0, x1, y1 = max(x0, 0), max(y0, 0), min(x1, T - 1), min(y1, T - 1)
        if x1 < x0 or y1 < y0: continue
        Mx = np.array([[uv[0, 0] - uv[2, 0], uv[1, 0] - uv[2, 0]], [uv[0, 1] - uv[2, 1], uv[1, 1] - uv[2, 1]]])
        det = np.linalg.det(Mx)
        if abs(det) < 1e-9: continue
        Mi = np.linalg.inv(Mx)
        ys, xs = np.mgrid[y0:y1 + 1, x0:x1 + 1]
        d = np.stack([xs - uv[2, 0], ys - uv[2, 1]], -1) @ Mi.T
        b = np.concatenate([d, 1 - d.sum(-1, keepdims=True)], -1)
        inside = (b >= -.02).all(-1)
        if not inside.any(): continue
        vals = b[inside] @ A[[t[0] for t in tri]]
        yy, xx = ys[inside], xs[inside]
        img[yy, xx] = vals; cov[yy, xx] = True
P3, N3, G = img[..., 0:3], img[..., 3:6], img[..., 6:11]
N3 = N3 / np.maximum(np.linalg.norm(N3, axis=-1, keepdims=True), 1e-6)
def noise_layer(scale, amp):
    n = rng.random((T // scale, T // scale)).astype(np.float32); n = cv2.resize(cv2.GaussianBlur(n, (0, 0), 1.2), (T, T)); return (n - .5) * amp
nz = noise_layer(16, 26)[..., None]
streak = np.zeros((T, T), np.float32)
for _ in range(900):
    x, y, l = rng.uniform(0, T), rng.uniform(0, T), rng.uniform(20, 120)
    cv2.line(streak, (int(x), int(y)), (int(x + rng.uniform(-8, 8)), int(y + l)), float(rng.uniform(.3, 1)), int(rng.uniform(2, 7)))
streak = cv2.GaussianBlur(streak, (0, 0), 5)[..., None]
hairs = np.zeros((T, T), np.float32)
for _ in range(5000):
    x, y, l = rng.uniform(0, T), rng.uniform(0, T), rng.uniform(15, 70)
    cv2.line(hairs, (int(x), int(y)), (int(x + rng.uniform(-6, 6)), int(y + l)), float(rng.uniform(-1, 1)), 1)
hairs = cv2.GaussianBlur(hairs, (0, 0), .8)[..., None]
SKIN = np.array([198, 190, 226], np.float32); LATEX = np.array([120, 36, 74], np.float32); PANTS = np.array([24, 18, 22], np.float32); BOOTS = np.array([16, 12, 14], np.float32); HAIR = np.array([222, 205, 214], np.float32)
layers = [SKIN + nz * .6, LATEX + nz * .8 + streak * np.array([70, 38, 58]), PANTS + nz * .5, BOOTS + nz * .3 + streak * 25]
gi = np.argmax(G[..., :4], -1)
tex = np.zeros((T, T, 3), np.float32)
for k in range(4): tex[gi == k] = layers[k][gi == k]
ss = lambda x, a, b: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))
headness = G[..., 4]
# hair on the scalp and down the back of the head
hairW = headness * np.maximum(ss(P3[..., 1], eyeMid[1] + .03, eyeMid[1] + .05), ss(-(P3[..., 2] - eyeMid[2]), .06, .09) * ss(P3[..., 1], eyeMid[1] - .1, eyeMid[1] - .07))
hc = np.array([0, eyeMid[1] + .01, eyeMid[2] - .085])
phi = np.arctan2(P3[..., 0] - hc[0], P3[..., 2] - hc[2])              # strands run along meridians from the crown down
strand = (np.sin(phi * 160 + 3 * np.sin(phi * 23)) * .55 + np.sin(phi * 97 + 1.3) * .3 + np.sin(phi * 311 + P3[..., 1] * 40) * .15)[..., None]
part = (1 - ss(np.abs(phi), .015, .05)) * ss(P3[..., 1], eyeMid[1] + .07, eyeMid[1] + .09)
hairCol = HAIR + strand * 34 + nz * .3 - part[..., None] * 60
tex = tex * (1 - hairW[..., None]) + hairCol * hairW[..., None]
# the portrait on the face, neck and the chest above the bust
pxy = photo_xy(P3)
inside = ss(pxy[..., 0], 10, 60) * ss(1090 - pxy[..., 0], 0, 50) * ss(pxy[..., 1], 10, 60) * ss(1430 - pxy[..., 1], 0, 80)
chest = (1 - headness) * ss(P3[..., 1], neckY - .2, neckY - .17) * ss(.15 - np.abs(P3[..., 0]), 0, .02) * (G[..., 1] > .5)
front = np.where(headness > .5, ss(N3[..., 2], .2, .4), ss(N3[..., 2], .25, .4))
aP = np.clip(inside * front * np.maximum(ss(headness, .4, .6), chest), 0, 1)
photo = cv2.remap(ph, pxy[..., 0].astype(np.float32), pxy[..., 1].astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
tex = tex * (1 - aP[..., None]) + photo * aP[..., None]
tex = np.clip(tex, 0, 255).astype(np.uint8); tex[~cov] = 0
painted = cov.astype(np.uint8) * 255
for _ in range(6):
    grown = cv2.dilate(tex, np.ones((5, 5), np.uint8)); pm = cv2.dilate(painted, np.ones((5, 5), np.uint8))
    new = (pm > 0) & (painted == 0); tex[new] = grown[new]; painted = pm
cv2.imwrite(OUT + 'hvl-twin-skin.jpg', tex, [cv2.IMWRITE_JPEG_QUALITY, 84])

# ---------- primitives ----------
PH = cv2.imread('/home/claude/helleroid.space/studio/img/hvl-skin.jpg')    # the padded portrait used for eyes and the hair cap
def photo_uv(P, clamp_back=False):
    xy = photo_xy(P)
    if clamp_back: xy[:, 1] = np.where(P[:, 2] < eyeMid[2] - .02, np.minimum(xy[:, 1], 140), xy[:, 1])
    return np.stack([(xy[:, 0] + 300) / 1700, 1 - xy[:, 1] / 1964], -1)
def prim(groupset, uvmode, morphs=()):
    key, pos, nor, uvs, si, sw, tri, src = {}, [], [], [], [], [], [], []
    for g, idx in F:
        if g not in groupset: continue
        ids = []
        for vi, ti in idx:
            k = (vi, ti if uvmode == 'mesh' else -1)
            if k not in key:
                key[k] = len(pos); pos.append(V[vi]); nor.append(N[vi]); si.append(skinI[vi]); sw.append(skinW[vi]); src.append(vi)
                uvs.append([VT[ti][0], VT[ti][1]] if uvmode == 'mesh' else [0, 0])
            ids.append(key[k])
        for k in range(1, len(ids) - 1): tri.append((ids[0], ids[k], ids[k + 1]))
    pos = np.array(pos, np.float32); src = np.array(src)
    if uvmode != 'mesh': uvs = photo_uv(pos, uvmode == 'cap')
    out = {'pos': pos, 'nor': np.array(nor, np.float32), 'uv': np.array(uvs, np.float32), 'si': np.array(si, np.uint8), 'sw': np.array(sw, np.float32), 'idx': np.array(tri, np.uint32).ravel(), 'morph': {}}
    for mn in morphs:
        m = MORPHS[mn]; sel = [j for j, vi in enumerate(src) if vi in m]
        out['morph'][mn] = (np.array(sel, np.uint32), np.array([m[src[j]] for j in sel], np.float32).reshape(-1))
    return out
P = {
    'body': prim({'body'}, 'mesh', ('eyeL', 'eyeR', 'mouth')),
    'eyes': prim({'helper-l-eye', 'helper-r-eye'}, 'photo', ()),
    'teeth': prim({'helper-upper-teeth', 'helper-lower-teeth'}, 'photo', ('mouth',)),
}
# ---------- write: a json header and one binary buffer ----------
buf, head = bytearray(), {'bones': bones, 'prims': {}, 'landmarks': {}}
def put(a):
    off = len(buf); buf.extend(a.tobytes()); pad = (-len(buf)) % 4; buf.extend(b'\0' * pad); return off
for name, p in P.items():
    h = {'count': len(p['pos']), 'index': [put(p['idx']), len(p['idx'])], 'pos': put(p['pos']), 'nor': put(p['nor']), 'uv': put(p['uv']), 'si': put(p['si']), 'sw': put(p['sw']), 'morph': {}}
    for mn, (ix, d) in p['morph'].items(): h['morph'][mn] = [put(ix), len(ix), put(d)]
    head['prims'][name] = h
nose = V[gverts('body')]; headv = nose[(nose[:, 1] > eyeMid[1] - .1)]
head['landmarks'] = {'eyeL': eL.round(5).tolist(), 'eyeR': eR.round(5).tolist(), 'lipY': round(float(lipY), 5), 'noseZ': round(float(headv[np.abs(headv[:, 0]) < .01][:, 2].max()), 5),
                     'headTop': round(float(headv[:, 1].max()), 5), 'headHalfW': round(float(np.abs(headv[np.abs(headv[:, 1] - eyeMid[1]) < .02][:, 0]).max()), 5), 'neckY': round(float(neckY), 5)}
open(OUT + 'hvl-twin.bin', 'wb').write(bytes(buf))
json.dump(head, open(OUT + 'hvl-twin.json', 'w'), separators=(',', ':'))
print({k: v['count'] for k, v in head['prims'].items()}, 'bin', len(buf) // 1024, 'kb', head['landmarks'])
