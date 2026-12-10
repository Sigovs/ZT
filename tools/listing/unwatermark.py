"""Reverse the dealer's semi-transparent white watermark, bottom right of every listing frame.
Round 4 method (assets/stock/real/orig/unwatermark.py stayed on the Mac), re-implemented 10 Dec 2026:
 1. the mark is identical in every frame of a showroom: its shape and opacity are measured across the set's dark
    frames, where the surface under it is dark and smooth enough to be estimated from around it. The mark is white
    (it reads ~255 over black and over the light floor alike), so alpha = (O - B) / (255 - B);
 2. each frame is un-blended pixel by pixel:  B = (O - 255 a) / (1 - a);
 3. the antialiased stroke edges, where the reversal is least exact, are filled from the pixels beside them;
    saturated paint is never filled, only un-blended. The strokes' interior gets a light edge-keeping denoise,
    since the reversal multiplies the JPEG grain by 1 / (1 - a).
usage: unwatermark.py <src_dir> <dst_dir> <frames> <dark frames used to measure the shape> <core opacity> <mark colour>
Senna, 10 Dec 2026: dark 13,28,21,17,15; opacity 0.785 and colour 254.3 from a robust fit of the strokes' core over all 31 frames."""
import sys, os, cv2, numpy as np
src, dst = sys.argv[1], sys.argv[2]
frames = [int(x) for x in sys.argv[3].split(',')]
dark = [int(x) for x in sys.argv[4].split(',')]
Y0, Y1, X0, X1 = 1040, 1280, 1280, 1920
load = lambda n: cv2.imread(os.path.join(src, f'f{n}.jpg')).astype(np.float32)
D = np.median([load(n)[Y0:Y1, X0:X1].mean(2) for n in dark], axis=0)
mask = ((D - np.percentile(D, 35)) > 14).astype(np.uint8)
mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
foot = cv2.dilate(mask, np.ones((7, 7), np.uint8))
def under(img):
    return cv2.inpaint(np.clip(img, 0, 255).astype(np.uint8), foot, 9, cv2.INPAINT_TELEA).astype(np.float32)
As = []
for d in dark:
    Od = load(d)[Y0:Y1, X0:X1]; Bd = under(Od)
    As.append(np.where(foot[..., None] > 0, (Od - Bd) / np.maximum(255 - Bd, 40), 0).mean(2))
a = np.clip(np.median(np.stack(As), axis=0), 0, 0.92).astype(np.float32)
a = cv2.GaussianBlur(a, (3, 3), 0.5)
# the dark frames alone overstate the mark's colour; a regression of the strokes' core over dark and light floors
# (11 frames) gives the mark as colour C at opacity A_CORE: scale the measured shape to it
A_CORE, C = float(sys.argv[5]), float(sys.argv[6])
a = np.clip(a * (A_CORE / np.median(a[a > 0.5])), 0, 0.95).astype(np.float32)
om = (1 - a)[..., None]
CX = np.array([199.6, 202, 206, 209, 212, 215, 218, 221, 224, 227, 230, 233, 236, 239, 243, 245, 248, 251, 253, 255.0])
CY = np.array([0, 11, 29, 51, 73, 86, 92, 99, 110, 133, 148, 165, 179, 193, 210, 218, 226, 239, 248, 255.0])
edge = ((a > 0.04) & ((cv2.dilate(a, np.ones((3, 3))) - cv2.erode(a, np.ones((3, 3)))) > 0.25)).astype(np.uint8)
cv2.imwrite(os.path.join(dst, '_alpha.png'), (a * 255).astype(np.uint8))
for n in frames:
    img = load(n); O = img[Y0:Y1, X0:X1]
    B = np.clip(np.where(foot[..., None] > 0, (O - C * a[..., None]) / om, O), 0, 255)
    # the blend is not quite linear in the mid-tones (JPEG and the dealer's export): in the strokes' core the surface is read
    # from the curve measured over the whole set, O -> B (median of the floor around the mark per level of O)
    core = cv2.GaussianBlur(np.clip((a - 0.55) / 0.15, 0, 1), (3, 3), 0.7)[..., None]
    B = B * (1 - core) + np.interp(O, CX, CY) * core
    hsv = cv2.cvtColor(B.astype(np.uint8), cv2.COLOR_BGR2HSV)
    paint = (hsv[..., 1] > 110) & (hsv[..., 2] > 60)
    fill = ((edge > 0) & ~paint).astype(np.uint8)
    B8 = cv2.inpaint(B.astype(np.uint8), fill, 3, cv2.INPAINT_TELEA)
    den = cv2.bilateralFilter(B8, 7, 22, 4)
    m3 = cv2.GaussianBlur((a > 0.3).astype(np.float32), (5, 5), 1.2)[..., None]
    B8 = (den * m3 + B8 * (1 - m3)).astype(np.float32)
    # 4 · on a dark, plain surface (an interior in shadow) the reversal leaves the strokes' outline; there the surface is
    #     taken from around the mark instead, weighted by how dark and how plain the surroundings are
    Bi = under(O); g = Bi.mean(2); var = cv2.blur(g * g, (21, 21)) - cv2.blur(g, (21, 21)) ** 2
    w = np.clip((48 - g) / 24, 0, 1) * np.clip((60 - var) / 40, 0, 1)
    w = cv2.GaussianBlur(w * (foot > 0), (9, 9), 3)[..., None]
    B8 = np.clip(Bi * w + B8 * (1 - w), 0, 255).astype(np.uint8)
    out = img.astype(np.uint8); out[Y0:Y1, X0:X1] = B8
    cv2.imwrite(os.path.join(dst, f'f{n}.png'), out)
print('alpha max', round(float(a.max()), 3), 'median in strokes', round(float(np.median(a[a > 0.3])), 3), 'edge px', int(edge.sum()), 'mask px', int(mask.sum()))
