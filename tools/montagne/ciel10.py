"""Ciels ciel4 : bleu d'altitude plus profond et plus propre, dégradé sans marches. python ciel10.py (depuis la racine du dépôt)"""
import numpy as np, pathlib
from PIL import Image
R = pathlib.Path(__file__).resolve().parents[2] / 'revisions'; S = dict(midi=1.42, matin=1.30, gouter=1.30, aube=1.10, soir=1.10, veille=1.08, nuit=1.0, fa=1.0, fb=1.0)
for k, s in S.items():
    p = R / 'sigma/mo' / k / 'ciel3.webp'; a = np.asarray(Image.open(p).convert('RGB')).astype('f4')
    if s != 1:
        l = (a @ np.array([.2126, .7152, .0722], 'f4'))[..., None]; h = np.linspace(1, 0, a.shape[0])[:, None, None]; g = 1 + (s - 1) * (.45 + .55 * h); a = l + (a - l) * g + np.random.default_rng(3).normal(0, .55, a.shape)
    for v in ('sigma', 'mirage'): Image.fromarray(np.clip(a + .5, 0, 255).astype('u1')).save(R / v / 'mo' / k / 'ciel4.webp', quality=97, method=6)
    print(k, a[a.shape[0] // 8].mean(0).round())
