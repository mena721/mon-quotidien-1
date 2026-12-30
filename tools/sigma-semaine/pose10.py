"""Pose dans l'appli les images prêtes. python pose10.py <dossier de travail> : sapins sap6, nuages nu4, montagnes <moment>2, versions focus (fa, fb), puis sommets.js."""
import sys, pathlib, shutil, subprocess, os
import numpy as np
from PIL import Image
W = pathlib.Path(sys.argv[1]); R = pathlib.Path(__file__).resolve().parents[2]; V = ('sigma', 'mirage')
neuf = lambda a, b: a.exists() and (not b.exists() or b.stat().st_mtime < a.stat().st_mtime)
for m in 'aube matin midi gouter soir veille nuit'.split():
    s = W / 'v3/fin10' / m / 'sap6.webp'; n = W / 'v3/mo10' / m / 'nu.webp'; fait = []
    if neuf(s, R / 'revisions/sigma/mo' / m / 'sap6.webp'):
        for v in V: shutil.copy(s, R / 'revisions' / v / 'mo' / m / 'sap6.webp')
        fait.append('sap6')
    if neuf(n, R / 'revisions/sigma/mo' / m / 'nu4.webp'):
        g = dict(midi=.66, matin=.72, gouter=.80).get(m)   # de jour, un nuage est blanc, pas gris
        if g:
            a = np.asarray(Image.open(n).convert('RGBA')).astype('f4') / 255; a[..., :3] = np.power(a[..., :3], g); Image.fromarray((a * 255 + .5).astype('u1'), 'RGBA').save('/tmp/nu4.webp', quality=92, alpha_quality=95, method=5); n = pathlib.Path('/tmp/nu4.webp')
        for v in V: shutil.copy(n, R / 'revisions' / v / 'mo' / m / 'nu4.webp')
        fait.append('nu4')
    k = {'nuit': 'fa', 'soir': 'fb'}.get(m)
    if k:
        for x in fait:
            if x == 'nu4' and k == 'fa': continue
            for v in V: subprocess.run([sys.executable, '-B', str(R / 'tools/montagne/focus.py'), k, x], env={**os.environ, 'VERSION': v}, check=True)
    if fait: print(m, *fait, flush=True)
for d in sorted((W / 's10').glob('*/')):
    n = 0
    for f in d.glob('*.webp'):
        c = R / 'revisions/decor/sommets' / d.name / f'{f.stem}2.webp'; c.parent.mkdir(parents=True, exist_ok=True)
        if neuf(f, c): shutil.copy(f, c); n += 1
    if n: print(d.name, n)
subprocess.run([sys.executable, '-B', str(R / 'tools/sigma-semaine/sommets.py'), str(W / 'monts/dw')], check=True)
