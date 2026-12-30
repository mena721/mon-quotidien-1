#!/usr/bin/env python3
"""Les deux ambiances du mode focus : mo/fa (nuit étoilée, d'après mo/nuit) et mo/fb (dernière lumière, d'après mo/soir).
  python3 -B tools/montagne/focus.py fa|fb ciel|nu4|mont5|sap6|vig ...
Les couches gardent la taille et le nom de celles d'origine. Une image refaite doit changer de nom (cache des appareils)."""
import os, sys, pathlib
import numpy as np
from scipy.ndimage import zoom, gaussian_filter
from PIL import Image
M = pathlib.Path(__file__).resolve().parents[2] / 'revisions' / os.environ.get('VERSION', 'sigma') / 'mo'
LUM = np.array([.3, .59, .11], 'f4')
def bruit(r, o, s0, W, H, ax=1):
    t = np.zeros((H, W), 'f4'); a = 1.
    for i in range(o):
        nx = s0 * 2**i; ny = max(2, int(nx * H / W * ax)); z = zoom(r.standard_normal((ny + 3, nx + 3)), ((H + 1) / (ny + 1), (W + 1) / (nx + 1)), order=3)[:H, :W].astype('f4'); t[:z.shape[0], :z.shape[1]] += a * z; a *= .55
    return (t - t.min()) / (t.max() - t.min())
def etoiles(im, r, n, poids, force=1.):
    H, W = im.shape[:2]; px = r.random(n) * W; py = r.random(n) * H; k = r.random(n) < poids[py.astype(int), px.astype(int)]; px, py = px[k], py[k]; n = len(px)
    m = np.minimum((1 - r.random(n))**(-1 / 1.45) * 30, 760) * force; T = r.random(n)
    for i in range(n):
        s = .60 + min(.62, m[i] / 900); R = int(4 * s) + 2; X, Y = int(px[i]), int(py[i])
        if X < R or Y < R or X >= W - R or Y >= H - R: continue
        yy, xx = np.mgrid[Y - R:Y + R + 1, X - R:X + R + 1]; c = (1, 1, 1) if T[i] < .6 else (.78, .87, 1) if T[i] < .85 else (1, .88, .72)
        im[Y - R:Y + R + 1, X - R:X + R + 1] += (m[i] * np.exp(-((xx - px[i])**2 + (yy - py[i])**2) / (2 * s * s)))[..., None] * np.array(c, 'f4')
def degrade(y, P):
    p = [q[0] for q in P]; return np.stack([np.interp(y, p, [int(q[1][i:i + 2], 16) for q in P]) for i in (1, 3, 5)], -1).astype('f4')
def ciel(k):
    """104 degrés de large sur 50 de haut ; l'horizon est à 78 % de la hauteur"""
    r = np.random.default_rng(7)
    if k == 'fa':
        W, H = 5200, 2500; y, x = np.mgrid[0:H, 0:W].astype('f4'); d = ((x - W * .615) * .78 + (y - H * .42) * .62) / H + .10 * (bruit(r, 3, 3, W, H) - .5)
        b = np.exp(-(d / .19)**2); pou = bruit(r, 7, 6, W, H); f = bruit(r, 6, 10, W, H); tr = np.clip((pou - .47) * 5, 0, 1) * np.exp(-((d + .02) / .10)**2)
        im = degrade(y[:, 0] / H, [(0, '#03050b'), (.35, '#050912'), (.62, '#0a1220'), (.80, '#152238'), (1, '#152238')])[:, None].repeat(W, 1); v = b * np.clip(f * 1.9 - .55, .04, 1.3) * (1 - .88 * tr)
        im += v[..., None] * np.array([46, 52, 66], 'f4') + (v * v)[..., None] * np.array([34, 31, 27], 'f4'); etoiles(im, r, 62000, (.30 + .70 * b * (1 - .7 * tr)) * np.interp(y, [0, H * .60, H * .80], [1, .8, .15]))
    else:
        W, H = 4160, 2000; y, x = np.mgrid[0:H, 0:W].astype('f4'); so = np.exp(-((x / W - .50) / .30)**2)
        u = y / H + (so - .5) * .035 + (bruit(r, 4, 3, W, H, .6) - .5) * .02
        im = degrade(u.ravel(), [(0, '#0a0b14'), (.22, '#14121f'), (.42, '#2b1b2a'), (.56, '#4c2829'), (.66, '#8a452a'), (.735, '#c06c36'), (.78, '#dc9350'), (1, '#dc9350')]).reshape(H, W, 3)
        etoiles(im, r, 2600, np.interp(y, [0, H * .30, H * .50], [.8, .35, 0]), .55)
    return Image.fromarray(np.clip(im + r.normal(0, .8, im.shape), 0, 255).astype('uint8'))
def couche(k, n):
    s = Image.open(M / ('nuit' if k == 'fa' else 'soir') / f'{n}.webp').convert('RGBA'); a = np.asarray(s); c = a[..., :3].astype('f4') / 255; l = (c @ LUM)[..., None]
    if k == 'fa':
        g, sa = (.80, .60) if n[:4] == 'mont' else (.66, .55); c = (l + (c - l) * sa) * g; c = c * (1 + .35 * (c @ LUM)[..., None])
    else:
        t = np.array
        if n[:2] == 'nu': q = np.clip(l, 0, 1)**1.3; e = t([.30, .15, .16]) * (1 - q) + t([1., .60, .36]) * q; c = c * .1 + e * .9
        elif n[:4] == 'mont': q = np.clip((l - .06) / .80, 0, 1); e = t([.040, .028, .034]) * (1 - q) + t([.70, .45, .34]) * q; h = q * q * (3 - 2 * q); c = (e * (.35 + .65 * h)) * .82 + c * t([.62, .44, .38]) * .18
        else: q = np.clip(l, 0, 1); c = t([.030, .021, .022]) + q * t([.50, .36, .31]) * .72
    return Image.fromarray(np.dstack([np.clip(c * 255 + .5, 0, 255).astype('uint8'), a[..., 3]]), 'RGBA')
def vignette(k):
    """ce qu'on voit dans les réglages : la même vue, en petit"""
    q = 26; W, H = 720, 480; x = int((134 - 78) * q - W * .42); ys = 250; o = Image.new('RGB', (W, H))
    def met(im, w, h, X, Y, m=1): im = im.resize((round(w * q), round(h * q)), Image.LANCZOS); o.paste(im, (round(X), round(Y)), im if m else None)
    met(Image.open(M / k / 'ciel4.webp').convert('RGB'), 104, 50, -x, ys - 39.2 * q, 0)
    if k == 'fb': met(Image.open(M / k / 'nu4.webp'), 104, 36, -x, ys - 29.2 * q)
    met(Image.open(M / k / 'mont5.webp'), 104, 48, -x, ys - 15.2 * q); return o
if __name__ == '__main__':
    k = sys.argv[1]; (M / k).mkdir(exist_ok=True)
    for n in sys.argv[2:]:
        if n == 'ciel': ciel(k).save(M / k / 'ciel4.webp', quality=93, method=4)
        elif n == 'vig': vignette(k).save(M / k / 'vig.webp', quality=88, method=6)
        else: couche(k, n).save(M / k / f'{n}.webp', quality=91, method=4, alpha_quality=95)
        print(k, n, flush=True)
