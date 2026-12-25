#!/usr/bin/env python3
"""Gamma (revisions/gamma/) : version écrite de zéro, isolée des autres.
  python3 -B tools/gamma.py donnees          recopie les données d'étude (cours, exercices…) dans gamma/d/
  python3 -B tools/gamma.py publie "note"    numéro de build, liste hors ligne, commit et push de la gamma SEULE
Le numéro (GV.v dans version.js) ne change que si on le modifie à la main. Aucun fichier des autres versions n'est écrit ici."""
import datetime, json, pathlib, re, shutil, subprocess, sys
R = pathlib.Path(__file__).resolve().parent.parent / 'revisions'
G, D = R / 'gamma', R / 'gamma' / 'd'
SRC = {'data.js': 'partiels/data.js', 'plan.js': 'partiels/plan.js', 'exos.js': 'partiels/exos.js', 'jours.js': 'partiels/jours.js',
       'vacances.js': 'partiels/vacances.js', 'py.js': 'partiels/py.js', 'map.js': 'beta/cours/map.js', 'cours.js': 'beta/cours/data.js',
       'fiches.js': 'matieres/fiches.js', 'mat.js': 'matieres/mat.js', 'anglais.js': 'beta/anglais/data.js', 'obj.js': 'objectifs/obj.js',
       'sport.js': 'sport/sport.js', 'sync.js': 'beta/sync.js', 'ia.js': 'beta/ia.js', 'store.js': 'beta/store.js', 'sync-config.js': 'beta/sync-config.js'}
def donnees():
    D.mkdir(exist_ok=True)
    for a, b in SRC.items():
        t = (R / b).read_text()
        if a == 'py.js':
            assert t.count("new URL('../py/'") == 1
            t = t.replace("new URL('../py/'", "new URL('../../py/'")
        (D / a).write_text(t)
    # d/anglais-cours.js et d/calcul.js ont été extraits une fois de la bêta : ils appartiennent à la gamma
    shutil.copytree(R / 'sport/img', D / 'sport', dirs_exist_ok=True)
def prepare():
    b = datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%d%H%M%S')
    p = G / 'version.js'
    t = re.sub(r"b:'[^']*'", f"b:'{b}'", p.read_text(), count=1); p.write_text(t)
    v = re.search(r"v:'([^']+)'", t).group(1)
    (G / 'version.json').write_text(json.dumps({'v': v, 'b': b}) + '\n')
    f = ['./'] + sorted(str(x.relative_to(G)) for x in G.rglob('*') if x.is_file() and x.name not in ('sw.js', 'version.json', 'LICENCES.txt'))
    f += ['../lib/katex/katex.min.js', '../lib/katex/katex.min.css'] + sorted('../lib/katex/fonts/' + x.name for x in (R / 'lib/katex/fonts').glob('*.woff2'))
    s = (G / 'sw.js').read_text()
    s = re.sub(r"const C='[^']*'", f"const C='revg-{b}'", s, count=1)
    s = re.sub(r'const F=\[.*?\];', lambda m: 'const F=' + json.dumps(f) + ';', s, count=1, flags=re.S)
    (G / 'sw.js').write_text(s)
    return v, b
def publie(notes):
    v, b = prepare(); root = R.parent
    git = lambda *a: subprocess.run(['git', '-C', root, *a], check=True)
    git('add', 'revisions/gamma', 'tools/gamma.py')
    git('-c', 'user.name=mena721', '-c', 'user.email=mena721@users.noreply.github.com', 'commit', '-qm', f"Gamma {v} : " + ' ; '.join(notes) +
        "\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_019Qgs71R53UaqvGEUKDDZWB", '--', 'revisions/gamma', 'tools/gamma.py')
    git('push', '-q', 'origin', 'main'); print('publié gamma', v, b)
if __name__ == '__main__':
    c = sys.argv[1] if len(sys.argv) > 1 else ''
    if c == 'donnees': donnees()
    elif c == 'prepare': print(prepare())
    elif c == 'publie': publie(sys.argv[2:] or ['Améliorations'])
    else: print(__doc__)
