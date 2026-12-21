#!/usr/bin/env python3
"""Prépare la copie de l'appli à publier en page privée (panneau à droite de la discussion Claude).
Usage : python3 tools/panel.py DOSSIER_VIDE   puis publier tous les fichiers du dossier.
Artefact privé : 36c2f6a0-31cd-4e55-a99a-c88cb9994112 (à mettre à jour après chaque ship.py ; seuls les fichiers modifiés sont à renvoyer).
La copie a une barre « Actuelle | Bêta ». Hors ligne, IA et synchro n'y marchent pas (cadre isolé)."""
import json, pathlib, re, shutil, sys
SRC = pathlib.Path(__file__).resolve().parent.parent / 'revisions'
OUT = pathlib.Path(sys.argv[1])
if OUT.exists() and any(OUT.iterdir()):
    sys.exit('le dossier doit être vide')
APP = OUT / 'app'
SKIP = {'sw.js', 'side.js', 'manifest.json'}
shutil.copytree(SRC, APP, ignore=lambda d, n: [x for x in n if x in SKIP or x == 'src'])
# pas de service worker ni de confirm() dans ce cadre
SHIM = '<script>try{delete Navigator.prototype.serviceWorker}catch(e){}window.confirm=()=>true;window.alert=()=>{};</script>'
LINK = re.compile(r"""((?:href=|location\.replace\()["'])((?:\.\./|\./|[a-z]+/)+)(?=["'?#])""")
for f in [*APP.rglob('*.html'), *APP.rglob('*.js')]:
    if 'lib' in f.parts or f.name in ('sport3d.js', 'scene3d.js'):
        continue
    s = LINK.sub(r'\1\2index.html', f.read_text())
    if f.suffix == '.html':
        s = re.sub(r'<script src="(\.\./)?side\.js"></script>\n?', '', s)
        s = re.sub(r'<link rel="manifest"[^>]*>\n?', '', s)
        s = re.sub(r'(<head[^>]*>|<meta charset="[^"]*">)', lambda m: m[0] + SHIM, s, count=1)
    f.write_text(s)
v = lambda p: json.loads((SRC / p).read_text())['v']
(OUT / 'index.html').write_text(f'''<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>Mes révisions</title>
<meta name="claude:search" content="Appli de révisions en français avec cours, planning de partiels, sport et objectifs du jour. Deux boutons en haut passent de la version actuelle à la version bêta.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
:root{{color-scheme:light dark;--bg:light-dark(#fff,#14162a);--ink:light-dark(#121320,#f3f4fa);--soft:light-dark(#e9ebf4,#2a2e4a);--on:light-dark(#3548b8,#a9b5ff);--onink:light-dark(#fff,#14162a)}}
:root[data-theme=light]{{color-scheme:light}}:root[data-theme=dark]{{color-scheme:dark}}
*{{box-sizing:border-box}}html,body{{height:100%;margin:0}}
body{{display:flex;flex-direction:column;background:var(--bg);color:var(--ink);font:600 15px/1.2 -apple-system,system-ui,sans-serif}}
nav{{display:flex;gap:6px;justify-content:center;padding:6px 12px}}
button{{min-height:44px;padding:0 18px;border:0;border-radius:99px;background:var(--soft);color:inherit;font:inherit;cursor:pointer}}
button[aria-pressed=true]{{background:var(--on);color:var(--onink)}}
button:focus-visible{{outline:3px solid var(--on);outline-offset:2px}}
iframe{{flex:1;width:100%;border:0;min-height:0}}iframe[hidden]{{display:none}}
</style></head><body>
<nav aria-label="Version"><button id="actuelle" aria-pressed="true">Actuelle {v('version.json')}</button><button id="beta" aria-pressed="false">Bêta {v('beta/version.json')}</button></nav>
<iframe id="f-actuelle" title="Version actuelle" src="app/index.html"></iframe>
<iframe id="f-beta" title="Version bêta" hidden></iframe>
<script>{{
const ids=['actuelle','beta'],$=i=>document.getElementById(i);
const show=w=>{{for(const i of ids){{const on=i===w;$(i).setAttribute('aria-pressed',on);$('f-'+i).hidden=!on}}if(w==='beta'&&!$('f-beta').getAttribute('src'))$('f-beta').src='app/beta/index.html'}};
for(const i of ids)$(i).onclick=()=>{{show(i);history.replaceState(null,'','#'+i)}};
if(location.hash==='#beta')show('beta');
}}</script></body></html>
''')
print(sum(1 for x in OUT.rglob('*') if x.is_file()), 'fichiers')
