#!/usr/bin/env python3
"""Vignettes du carnet : un carré autour du sommet, posé sur le ciel de l'heure, à toutes les heures. usage : carnet.py <id>…"""
import json, sys, pathlib
from PIL import Image
R = pathlib.Path(__file__).resolve().parents[2] / 'revisions'
if not R.exists(): R = pathlib.Path('/home/user/mon-quotidien-1/revisions')
D = R / 'decor/sommets'; s = (R / 'sigma/sommets.js').read_text(); S = json.loads(s[s.index('['):s.rindex(']') + 1])
W, H, C, T = 5200, 2483, 1960, 1320
for m in S:
    if m['id'] not in sys.argv[1:]: continue
    xs = [p[0] for p in m['ch']]; cx = (m['sx'] * 1.6 + (min(xs) + max(xs)) / 2 * .4) / 2
    x = int(min(max(cx * W - C / 2, 0), W - C)); y = int(min(max(m['sy'] * H - C * .36, 0), H - C))
    for k in ('aube', 'matin', 'midi', 'gouter', 'soir', 'veille', 'nuit'):
        c = Image.open(R / f'sigma/mo/{k}/ciel4.webp').convert('RGB'); a, b = c.size; q = min(b, a) * .8; o = ((a - q) * .55, 0)
        f = c.resize((T, T), Image.LANCZOS, box=(o[0], o[1], o[0] + q, o[1] + q)).convert('RGBA')
        i = Image.open(D / m['id'] / f'{k}2.webp').convert('RGBa').crop((x, y, x + C, y + C)).resize((T, T), Image.LANCZOS).convert('RGBA')
        f.alpha_composite(i); f.convert('RGB').save(D / m['id'] / f'c-{k}2.webp', quality=84, method=5)
    print(m['id'], round(x / W, 4), round(y / H, 4), flush=True)
