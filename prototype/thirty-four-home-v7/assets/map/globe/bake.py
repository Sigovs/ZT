"""Bakes the night globe's textures for map-globe.js. Usage: python3 bake.py <folder with the NASA downloads> (see README.md for their URLs)."""
import sys, os
import numpy as np
from PIL import Image, ImageFilter
src, out = sys.argv[1], os.path.dirname(os.path.abspath(__file__))
load = lambda f: np.asarray(Image.open(os.path.join(src, f)).convert('RGB')).astype(np.float32) / 255
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
mix = lambda a, b, t: a + (b - a) * t
hexc = lambda h: np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], np.float32) / 255
img = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))
blur = lambda a, s: np.asarray(img(a).filter(ImageFilter.GaussianBlur(s))).astype(np.float32) / 255

def night(bm, day, s):
    """bm: Black Marble 2016 (the lights). day: Blue Marble (only its relief and coast are used). The ground is the page's neutral dark, not the source's violet."""
    r, g, b = day[..., 0], day[..., 1], day[..., 2]
    tot = r + g + b
    sea = ss(.02, .09, b - np.maximum(r, g * .92)) * (1 - ss(.55, .75, r))
    sea = np.maximum(blur(sea, .6 * s), (1 - ss(.10, .20, tot)))                       # the Great Lakes are near black in the source
    L = np.minimum(day @ np.array([.3, .59, .11], np.float32), .55)
    relief = L - blur(L, 14 * s)
    tone = .138 + .05 * ss(.05, .45, blur(L, 6 * s)) + relief * .42
    land = np.clip(tone, .09, .27)[..., None] * np.array([.99, 1.0, 1.0], np.float32)
    d = blur(g * .7 + b * .3, 9 * s)
    water = mix(hexc('0f1113'), hexc('191c1e'), ss(.02, .40, d)[..., None])                 # close to the page's --ink-2, so the foot of the section dissolves without a dip
    ground = mix(land, water, np.clip(sea, 0, 1)[..., None])
    lum = bm[..., 0] * .55 + bm[..., 1] * .45                                           # the moonlit ground is blue-violet, the lights are warm: red and green carry them
    lit = np.clip((lum - .20) / .80, 0, 1)
    lit = .62 * lit ** 1.5 + .38 * blur(lit, 1.6 * s)                                   # the source clips its cities to flat white: the towns sink back and a city keeps a core and an edge
    glow = blur(lit, 4.5 * s)
    col = mix(hexc('c78f52'), hexc('ffe8c8'), ss(.10, .85, lit)[..., None])
    return 1 - (1 - ground) * (1 - col * (lit * .86)[..., None]) * (1 - hexc('c99a63') * np.clip(glow * .42, 0, .3)[..., None])

save = lambda a, f, q: img(a).save(os.path.join(out, f), quality=q, method=6)
pair = lambda a, b: np.concatenate([load(a), load(b)], 1)
save(night(pair('na.png', 'nb.png'), pair('ba.jpg', 'bb.jpg'), 2), 'america-night.webp', 74)   # lon -128..-60, lat 8..58, 60 px a degree
save(night(load('nw.png'), load('w.jpg'), .4), 'world-night.webp', 70)                          # the whole earth, under and around it
