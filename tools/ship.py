#!/usr/bin/env python3
"""Publie la bêta : nouveau numéro de build + note "Nouveautés", commit et push.
Usage : python3 tools/ship.py [--normal] "Ce qui a changé" ["autre changement" ...]
  --alpha : publie l'alpha (bêta + tools/alpha/alpha.js ; numéro dans tools/alpha/version.txt,
            qui ne change JAMAIS tout seul : c'est l'utilisateur qui décide quand)
  --normal : publie la version normale (revisions/) au lieu de la bêta (revisions/beta/)
Les téléphones qui ont la bêta ouverte se mettent à jour tout seuls (~1 min après le push)."""
import json, re, subprocess, sys, datetime, pathlib
args = sys.argv[1:]
normal = '--normal' in args
alpha = '--alpha' in args
args = [a for a in args if a not in ('--normal', '--alpha')]
B = pathlib.Path(__file__).resolve().parent.parent / 'revisions'
if not normal:
    B = B / 'beta'
notes = args or ['Petites améliorations']
build = datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%d%H%M%S')
sys.dont_write_bytecode = True
import alpha_pages
if alpha:
    B = B.parent / 'alpha'
    alpha_pages.build(build)
t = (B / 'theme.js').read_text()
v = re.search(r"REV_VERSION='([^']+)'", t).group(1)
t = re.sub(r"REV_BUILD='[^']*'", f"REV_BUILD='{build}'", t)
(B / 'theme.js').write_text(t)
vf = B / 'version.json'
old = json.loads(vf.read_text()) if vf.exists() else {}
j = {'v': v, 'build': build, 'notes': ([{'b': build, 'v': v, 't': n} for n in notes] + old.get('notes', []))[:40]}
vf.write_text(json.dumps(j, ensure_ascii=False, indent=1) + '\n')
root = pathlib.Path(__file__).resolve().parent.parent
# historique des versions affiché dans les Réglages
hf = root / 'revisions' / 'versions.js'
if hf.exists():
    txt = hf.read_text()
    head, body = txt.split('window.REV_VERSIONS=', 1)
    H = json.loads(body.strip().rstrip(';'))
    lst = H.setdefault('normal' if normal else 'alpha' if alpha else 'beta', [])
    e = next((x for x in lst if x['v'] == v), None)
    if not e:
        e = {'v': v, 'd': datetime.date.today().isoformat(), 'n': []}
        lst.insert(0, e)
    for n in notes:
        if n not in e['n']:
            e['n'].append(n)
    hf.write_text(head + 'window.REV_VERSIONS=' + json.dumps(H, ensure_ascii=False, indent=1) + ';\n')
if not alpha:   # publier l'alpha ne touche aucun fichier de la bêta
    import beta_pages
    beta_pages.build()
    beta_pages.worker(build)
alpha_pages.build(build)   # l'alpha suit toujours la dernière bêta
# la bêta lit aussi les cours de la version actuelle : son cache est refait à chaque publication
msg = ("Révisions " if normal else "Alpha " if alpha else "Bêta ") + f"{v} : " + ' ; '.join(notes) + "\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_019Qgs71R53UaqvGEUKDDZWB"
subprocess.run(['git', '-C', root, 'add', '-A'], check=True)
subprocess.run(['git', '-C', root, '-c', 'user.name=mena721', '-c', 'user.email=mena721@users.noreply.github.com', 'commit', '-qm', msg], check=True)
subprocess.run(['git', '-C', root, 'push', '-q', 'origin', 'main'], check=True)
print('publié', v, build)
