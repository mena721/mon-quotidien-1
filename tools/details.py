#!/usr/bin/env python3
"""Corrigés détaillés : tools/sigma-details/*.txt -> revisions/{sigma,mirage}/d/detail.js
Format : « @séance.numéro » puis des lignes. « # » titre, « > » explication, « ! » piège, « - » liste, « | » tableau, ~~~ code ~~~, $$ maths $$ sur leurs propres lignes, `code`, **gras**."""
import re,json,html,sys,pathlib
R=pathlib.Path(__file__).resolve().parent.parent
INS='\u00a0'
U=r'(?=(?:kN·m|kN/m|kN|N|mm²|mm⁴|cm⁴|mm|cm|km|m|MPa|GPa|€|%|°C)(?![\w’]))'
def inl(t):
    # un nombre ne se coupe pas en fin de ligne, ni ne quitte son unité
    t=re.sub(r'(?<=[\d$]) '+U,INS,t);t=re.sub(r'(?<=\d) (?=\d{3}(?!\d))',INS,t)
    P=re.split(r'(`[^`]+`|\$[^$]+\$)',t);o=''
    for i,x in enumerate(P):
        if i%2: o+= x if x[0]=='$' else '<code>'+html.escape(x[1:-1],quote=False)+'</code>'
        else: o+=re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',html.escape(x,quote=False))
    return o
def bloc(t):
    o=[];L=t.strip('\n').split('\n');i=0
    while i<len(L):
        l=L[i]
        if l.startswith('~~~'):
            j=i+1
            while not L[j].startswith('~~~'):j+=1
            o.append('<pre tabindex="0">'+'\n'.join(L[i+1:j]).replace('&','&amp;').replace('<','&lt;')+'</pre>');i=j+1;continue
        if l.startswith('$$'):
            j=i
            while not(L[j].rstrip().endswith('$$') and (j>i or len(l.strip())>2)):j+=1
            o.append('\n'.join(L[i:j+1]).strip());i=j+1;continue
        if l.startswith('- '):
            u=[]
            while i<len(L) and L[i].startswith('- '):u.append('<li>'+inl(L[i][2:])+'</li>');i+=1
            o.append('<ul>'+''.join(u)+'</ul>');continue
        if l.startswith('| '):
            u=[]
            while i<len(L) and L[i].startswith('| '):u.append([inl(c.strip()) for c in L[i].strip()[1:].rstrip('|').split('|')]);i+=1
            o.append('<table><tr>'+''.join(f'<th>{c}</th>' for c in u[0])+'</tr>'+''.join('<tr>'+''.join(f'<td>{c}</td>' for c in r)+'</tr>' for r in u[1:])+'</table>');continue
        if l.startswith('# '):o.append('<h4>'+inl(l[2:])+'</h4>')
        elif l.startswith('> '):o.append('<p class="pq">'+inl(l[2:])+'</p>')
        elif l.startswith('! '):o.append('<p class="pg"><b>Le piège.</b> '+inl(l[2:])+'</p>')
        elif l.strip():o.append('<p>'+inl(l)+'</p>')
        i+=1
    return ''.join(o)
D={}
for f in sorted((R/'tools/sigma-details').glob('*.txt')):
    for b in re.split(r'^@',f.read_text(),flags=re.M)[1:]:
        k,t=b.split('\n',1);k=k.strip();assert k not in D,k;D[k]=bloc(t)
s='/* Généré par tools/details.py. Clé : séance.numéro de l’exercice (0 = le premier). */\nwindow.DETAIL='+json.dumps(D,ensure_ascii=False,separators=(',',':')).replace('</script','<\\/script')+';\n'
for v in sys.argv[1:] or ['sigma','mirage']:(R/f'revisions/{v}/d/detail.js').write_text(s)
print(len(D),'corrigés,',len(s)//1000,'ko')
