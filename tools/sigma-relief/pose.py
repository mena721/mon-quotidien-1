import json,glob,shutil,os
S='/home/user/mon-quotidien-1/revisions/sigma/';o={}
for f in sorted(glob.glob('/tmp/claude-0/s/258348494683/scratchpad/r3/o/*.json')):
    n=os.path.basename(f)[:-5];d=json.load(open(f));o[n]={k:d[k] for k in('R','lo','hi','ch')}
    for x in('webp','bin'): shutil.copy(f[:-4]+x,S+f'mo/r/{n}.{x}')
V=json.load(open('/tmp/claude-0/s/258348494683/scratchpad/r3/vues.json')) if os.path.exists('/tmp/claude-0/s/258348494683/scratchpad/r3/vues.json') else {}
for n,v in V.items():
    if n in o:o[n].update(v)
open(S+'reliefs.js','w').write('/* Révisions Σ : les sommets de l’ascension en 3D. R demi-côté en m, lo et hi altitudes, ch chemin, v azimut du regard. Fait par tools/sigma-relief ; images et reliefs : mo/r/. Données IGN (LiDAR HD, BD ORTHO). */\nwindow.RELIEFS='+json.dumps(o,separators=(',',':'))+';\n');print(list(o))
