#!/usr/bin/env python3
"""Met à jour revisions/partiels/data.js à partir du HTML du formulaire des partiels (artifact Claude).
Usage : python3 tools/partiels2app.py formulaire.html
Reprend tel quel le bloc des constantes R, S et P (de « const R=String.raw; » jusqu'à « const pad= »)."""
import re, sys, pathlib, subprocess
src = pathlib.Path(sys.argv[1]).read_text(encoding='utf-8')
a = src.index('const R=String.raw;'); b = src.index('const pad=', a)
block = src[a:b].rstrip() + '\n'
out = pathlib.Path(__file__).resolve().parent.parent / 'revisions/partiels/data.js'
cur = out.read_text(encoding='utf-8')
new = re.sub(r'/\* DEBUT \*/\n.*?/\* FIN \*/', lambda m: '/* DEBUT */\n' + block + '/* FIN */', cur, flags=re.S)
out.write_text(new, encoding='utf-8')
chk = subprocess.run(['node', '-e', "global.window={};require(process.argv[1]);const P=window.PARTIELS;console.log(P.S.length+' matières, '+Object.values(P.P).reduce((a,x)=>a+x.d.length,0)+' séances')", str(out)], capture_output=True, text=True)
print(chk.stdout.strip() or chk.stderr)
