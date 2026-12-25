#!/usr/bin/env python3
"""Oméga (revisions/omega/) : version écrite de zéro, isolée des autres.
  python3 -B tools/omega.py publie "note"    numéro de build, liste hors ligne, commit et push de la oméga SEULE
Le numéro (DV.v dans version.js) ne change que si on le modifie à la main. Aucun fichier des autres versions n'est écrit ici."""
import datetime, json, pathlib, re, subprocess, sys
R = pathlib.Path(__file__).resolve().parent.parent / 'revisions'
G = R / 'omega'
def prepare():
    b = datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%d%H%M%S')
    p = G / 'version.js'
    t = re.sub(r"b:'[^']*'", f"b:'{b}'", p.read_text(), count=1); p.write_text(t)
    v = re.search(r"v:'([^']+)'", t).group(1)
    (G / 'version.json').write_text(json.dumps({'v': v, 'b': b}) + '\n')
    f = ['./'] + sorted(str(x.relative_to(G)) for x in G.rglob('*') if x.is_file() and x.name not in ('sw.js', 'version.json', 'widget.js', 'widget.json') and x.parent.name not in ('son', 'mb') and not x.name.startswith('LICENCE'))
    f += ['../lib/katex/katex.min.js', '../lib/katex/katex.min.css'] + sorted('../lib/katex/fonts/' + x.name for x in (R / 'lib/katex/fonts').glob('*.woff2'))
    s = (G / 'sw.js').read_text()
    s = re.sub(r"const C='[^']*'", f"const C='revo-{b}'", s, count=1)
    s = re.sub(r'const F=\[.*?\];', lambda m: 'const F=' + json.dumps(f) + ';', s, count=1, flags=re.S)
    (G / 'sw.js').write_text(s)
    return v, b
def publie(notes):
    v, b = prepare(); root = R.parent
    git = lambda *a: subprocess.run(['git', '-C', root, *a], check=True)
    git('add', 'revisions/omega', 'tools/omega.py', 'tools/gravure', 'tools/massif')
    git('-c', 'user.name=mena721', '-c', 'user.email=mena721@users.noreply.github.com', 'commit', '-qm', f"Oméga {v} : " + ' ; '.join(notes) +
        "\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_019Qgs71R53UaqvGEUKDDZWB", '--', 'revisions/omega', 'tools/omega.py', 'tools/gravure', 'tools/massif')
    git('push', '-q', 'origin', 'main'); print('publié oméga', v, b)
if __name__ == '__main__':
    c = sys.argv[1] if len(sys.argv) > 1 else ''
    if c == 'prepare': print(prepare())
    elif c == 'publie': publie(sys.argv[2:] or ['Améliorations'])
    else: print(__doc__)
