"""Bakes the drawn night earth of ?map=night. Usage: python3 bake-night.py <folder with the downloads> (README.md has their URLs).
ground-near / ground-far: one grey picture each, land and sea modelled by elevation, with coast, lakes, state lines and contours drawn in. lights: city lights alone. states: North Carolina (red) and Minnesota (green)."""
import sys, os, json
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
Image.MAX_IMAGE_PIXELS = None
src, out = sys.argv[1], os.path.dirname(os.path.abspath(__file__))
P = lambda f: os.path.join(src, f)
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
mix = lambda a, b, t: a + (b - a) * t
def blur(a, s):
    n = int(s * 3) + 1; k = np.exp(-np.arange(-n, n + 1) ** 2 / (2 * s * s)).astype(np.float32); k /= k.sum()
    for ax in (0, 1):
        pad = [(0, 0), (0, 0)]; pad[ax] = (n, n); b = np.pad(a, pad, 'edge'); o = np.zeros_like(a)
        for i, w in enumerate(k): o += w * (b[i:i + a.shape[0]] if ax == 0 else b[:, i:i + a.shape[1]])
        a = o
    return a
def save(a, f, q): Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).save(os.path.join(out, f), quality=q, method=6)
land, lakes, lines = (json.load(open(P(f'ne_10m_{n}.geojson')))['features'] for n in ('land', 'lakes', 'admin_1_states_provinces_lines'))
def polys(g): return g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]

def ground(box, size, dem, near):
    W, S, E, N = box; w, h = size; px = w / (E - W); Z = 2
    xy = lambda r: [((x - W) * px * Z, (N - y) * h * Z / (N - S)) for x, y in (p[:2] for p in r)]
    mask, shore, st = (Image.new('L', (w * Z, h * Z), 0) for _ in range(3)); dm, ds, dt = (ImageDraw.Draw(i) for i in (mask, shore, st))
    def fill(feats, v, o):
        for f in feats:
            if not f['geometry']: continue
            for p in polys(f['geometry']):
                r = xy(p[0])
                if len(r) < 3: continue
                xs, ys = zip(*r)
                if max(xs) < 0 or min(xs) > w * Z or max(ys) < 0 or min(ys) > h * Z: continue
                if (max(xs) - min(xs)) * (max(ys) - min(ys)) < (60 if v else 900): continue          # no specks
                dm.polygon(r, fill=v)
                for q in p[1:]: dm.polygon(xy(q), fill=o)
                ds.line(r + r[:1], fill=255, width=2)
    fill(land, 255, 0); fill(lakes, 0, 255)
    for f in lines:
        if f['geometry'] and f['properties'].get('adm0_a3', f['properties'].get('ADM0_A3')) in ('USA',):
            g = f['geometry']; 
            for l in (g['coordinates'] if g['type'] == 'MultiLineString' else [g['coordinates']]): dt.line(xy(l), fill=255, width=2)
    down = lambda i: np.asarray(i.resize((w, h), Image.LANCZOS)).astype(np.float32) / 255
    m, sh, sl = down(mask), down(shore), down(st)
    e = np.asarray(Image.open(P(dem))).astype(np.float32)
    el = np.maximum(e, 0); smooth = blur(el, 1.2 if near else 1)
    gy, gx = np.gradient(smooth); k = px / 80
    sl_ = (-gx * .7 + -gy * .7) * k                                                                # the light from the north-west, as on the v4 map
    shade = np.tanh(sl_ / 26)
    broad = np.tanh(((lambda g: -g[1] * .7 - g[0] * .7)(np.gradient(blur(el, 9 if near else 4)))) * k / 9)
    high = ss(0, 2200, smooth)
    L = .30 + .20 * shade + .10 * broad + .12 * high + .05 * ss(0, 500, smooth)
    deep = np.clip(-blur(np.minimum(e, 0), 2), 0, None)
    sea = mix(.115, .03, ss(0, 4200, deep) ** .6)
    near_shore = blur(m, 7 if near else 3)                                                            # a soft shelf of light in the water along the coast
    sea = sea + .05 * ss(.0, .55, near_shore) * (1 - ss(60, 900, deep))
    def iso(field, levels, width):
        g = np.hypot(*np.gradient(field)) + 1e-6; a = np.zeros_like(field)
        for v in levels: a = np.maximum(a, (1 - ss(width * .5, width * 1.25, np.abs(field - v) / g)) * ss(.02, .10, g / (abs(v) * .02 + 4)))
        return a
    if near:
        c = iso(blur(el, 3.2), [150, 300, 450, 600, 800, 1000, 1250, 1500, 2000, 2500, 3000, 3500], .8); L = L + .13 * c
    d = iso(blur(np.minimum(e, 0), 5 if near else 3), [-40, -120, -300, -800, -1500, -2300, -3100, -3900, -4600, -5200], .8); sea = sea + .075 * d
    a = mix(sea, L, m)
    a = a + .20 * sh * (1 if near else .8) + .075 * sl * m
    return a

NEAR, FAR = (-112, 22, -64, 54), (-170, -20, -20, 85)
n = ground(NEAR, (3840, 2560), 'near.tif', True); save(n, 'ground-near.webp', 70)
f = ground(FAR, (3000, 2100), 'far.tif', False); save(f, 'ground-far.webp', 62)
bm = np.concatenate([np.asarray(Image.open(P(f'bm{i}.png')).convert('RGB')) for i in (0, 1)], 1).astype(np.float32) / 255
lum = bm[..., 0] * .55 + bm[..., 1] * .45
lit = np.clip((lum - .24) / .76, 0, 1)
fine = np.clip(lit - .78 * blur(lit, 3.0), 0, 1) * 2.1 + .16 * lit ** 3                                    # the source's cities are burnt-out blots: only their grain is kept, so each is a cluster of points
lit = np.clip(fine, 0, 1) ** 1.35 * ss(.05, .16, fine)
save(lit, 'lights.webp', 72)
t = json.load(open(P('states.json'))); tr = t['transform']; arcs = []
for a in t['arcs']:
    x = y = 0; o = []
    for dx, dy in a: x += dx; y += dy; o.append((x * tr['scale'][0] + tr['translate'][0], y * tr['scale'][1] + tr['translate'][1]))
    arcs.append(o)
W, S, E, N = NEAR; im = [Image.new('L', (3840, 2560), 0) for _ in (0, 1)]
for g in t['objects']['states']['geometries']:
    i = {'37': 0, '27': 1}.get(str(g['id']).zfill(2))
    if i is None: continue
    for p in (g['arcs'] if g['type'] == 'MultiPolygon' else [g['arcs']]):
        r = []
        for k in p[0]: r += arcs[k] if k >= 0 else arcs[~k][::-1]
        ImageDraw.Draw(im[i]).polygon([((x - W) * 80, (N - y) * 80) for x, y in r], fill=255)
s = [i.resize((1920, 1280), Image.LANCZOS).filter(ImageFilter.GaussianBlur(.6)) for i in im]
Image.merge('RGB', s + [Image.new('L', (1920, 1280), 0)]).save(os.path.join(out, 'states.webp'), lossless=True, method=6)
