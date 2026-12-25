#!/usr/bin/env python3
"""Fabrique l'alpha : la dernière bêta, plus la couche d'animations de tools/alpha/alpha.js. Lancé tout seul par ship.py.
revisions/alpha est entièrement généré : ne rien y modifier à la main."""
import json, pathlib, re, shutil, subprocess
T = pathlib.Path(__file__).resolve().parent
R = T.parent / 'revisions'
B, A = R / 'beta', R / 'alpha'
VER = lambda: (T / 'alpha' / 'version.txt').read_text().strip()
def swap(s, a, b, n=1):
    if s.count(a) != n:
        raise SystemExit(f'la bêta a changé, revoir tools/alpha_pages.py ({s.count(a)} fois) : ' + a)
    return s.replace(a, b)
def build(build_id):
    keep = (A / 'version.json').read_text() if (A / 'version.json').exists() else None
    want = set()
    for f in sorted(B.rglob('*')):
        r = f.relative_to(B)
        if not f.is_file() or 'src' in r.parts or r.name == 'version.json':
            continue
        want.add(r); d = A / r; d.parent.mkdir(parents=True, exist_ok=True)
        if f.suffix == '.html':
            s = f.read_text()
            s, n = re.subn(r'<script src="((?:\.\./)?)desk\.js"( defer)?></script>', r'<script src="\1alpha.js"\2></script>\n\g<0>', s)
            if n != 1:
                raise SystemExit(f'{r} : desk.js introuvable')
            s = s.replace('(bêta)', '(alpha)').replace('Révisions β', 'Révisions α').replace('</span> bêta</p>', '</span> alpha</p>')
            if r.as_posix() == 'index.html':
                s = swap(s, "!sessionStorage.getItem('dk-spl')&&", "")
                s = swap(s, '<script src="alpha.js"></script>', '<script src="son.js"></script>\n<script src="mois.js"></script>\n<script src="gadget.js"></script>\n<script src="intro.js"></script>\n<script src="plonge.js"></script>\n<script src="alpha.js"></script>')
            if r.as_posix() == 'reglages.html':
                s = swap(s, '  <h2 id="stockage">Stockage</h2>', '  <div id="wdg" hidden><h2 id="widget">Widget iPhone</h2>\n  <div class="card" id="wd"></div></div>\n\n  <h2 id="stockage">Stockage</h2>')
                s = swap(s, "/* clé Gemini */", "{const W=window.REVFRAME&&parent.REVWID;if(W){$('#wdg').hidden=false;W.ui($('#wd'))}}\n/* clé Gemini */")
                s = swap(s, '.fl{display:grid;', '.wdl{margin:12px 0;padding-left:22px;display:grid;gap:14px;line-height:1.45}\n.fl{display:grid;')
            d.write_text(s)
        elif r.name in ('desk.js', 'desk.css', 'cursor.js', 'verre.js', 'nuit.js', 'sync.js', 'theme.js', 'manifest.json', 'sw.js') and len(r.parts) == 1:
            s = f.read_text()
            if r.name == 'desk.js':
                s = swap(s, 'function enter(v,wait=0){', 'function enter(v,wait=0){if(window.REVA?.enter(v,wait,fill,mv,!!fcur)){seen.add(v.id);return}')
                s = swap(s, 'function splash(){', "function splash(){if(window.REVINTRO?.run({INTRO,anim})){root.classList.remove('dk-boot');return}")
                s = swap(s, "else if(!fcur&&k===h.cur())scrollTo({top:0,behavior:RM()?'auto':'smooth'});", "else if(!fcur&&k===h.cur()){if(scrollY>90||RM())scrollTo({top:0,behavior:RM()?'auto':'smooth'});else{scrollTo(0,0);REVA.replay(view(k),fill)}}")
                s = swap(s, 'const INTRO=MOB()?760:1080;', 'const INTRO=window.REVINTRO?MOB()?1150:1250:MOB()?760:1080;')
                # tant qu'aucune musique d'intro n'est choisie, la carte de l'accueil la propose
                s = swap(s, "const bn=$('#m-bn');bn.classList.toggle('ok',!!lu);", "const bn=$('#m-bn'),im=window.REVINTRO?.carte()||'';bn.classList.toggle('ok',!!lu&&!im);")
                s = swap(s, "html(bn,lu?", "html(bn,im?im:lu?")
                # une seule animation à l'ouverture d'une page (celle de alpha.js), pas deux l'une sur l'autre
                s = swap(s, "W=w.document;anim(W.body,[{opacity:.25},{opacity:1}],{duration:240,easing:'ease-out'});", "W=w.document;if(!w.REVA)anim(W.body,[{opacity:.25},{opacity:1}],{duration:240,easing:'ease-out'});")
                s = swap(s, "        W.querySelectorAll('header,main>*,.hero,", "        if(!w.REVA)W.querySelectorAll('header,main>*,.hero,")
                # 0.2 : la page suivante s'ouvre depuis la carte touchée, comme une caméra qui plonge dedans
                s = swap(s, "B=o.xy?bubble(x,o):null;", "B=window.REVZO||!o.xy?null:bubble(x,o);")
                s = swap(s, "    if(m==='bub'){T=0;", "    if(window.REVZO&&!RM()&&!ua){T=REVZO.in(f.e,old?.e,o)}\n    else if(m==='bub'){T=0;")
                s = swap(s, "const a=m==='pop'?anim(f.e,", "const a=window.REVZO&&!RM()&&!ua?REVZO.out(f.e):m==='pop'?anim(f.e,")
                s = swap(s, "window.REVDESK={fin,", "window.REVDESK={frameOf:u=>{const f=FR.get(keyOf(new URL(u,BASE)));return f?.ready?f.e:null},fin,")
                # l'intro se joue à chaque chargement, et commence quand l'appareil est disponible (REVA.intro)
                s = swap(s, "&&!sessionStorage.getItem('dk-spl');if(first)sessionStorage.setItem('dk-spl','1')", "")
                s = swap(s, "document.body.append(s);root.classList.remove('dk-boot');s.style.visibility='visible';", "s.className='wait';document.body.append(s);root.classList.remove('dk-boot');s.style.visibility='visible';REVA.intro(()=>{if(!s.isConnected)return;s.classList.remove('wait');window.REVSPL=performance.now();")
                s = swap(s, "setTimeout(end,INTRO+1000);s.addEventListener('pointerdown',end);\n}", "setTimeout(end,INTRO+1000);s.addEventListener('pointerdown',end)});\n}")
                # la matière de la première séance du jour est prête d'avance
                s = swap(s, "await f.ok;await new Promise(r=>setTimeout(r,200))}\n", "await f.ok;await new Promise(r=>setTimeout(r,200))}\n  await calm();const m=[...document.querySelectorAll('.dk a[href]')].find(a=>/matieres\\//.test(a.href)&&a.href.startsWith(BASE));if(m)frame(m.href);\n")
                # les autres pages se préparent après l'intro, et une fiche dès qu'on la survole
                s = swap(s, "addEventListener('load',()=>setTimeout(warm,first?2300:MOB()?500:900));", "addEventListener('load',()=>{const w=()=>window.REVA?.busy||$('#dkspl')?setTimeout(w,250):setTimeout(warm,300);setTimeout(w,first?1500:MOB()?500:900)});\nlet hvT;document.addEventListener('pointerover',e=>{if(e.pointerType==='touch'||!on)return;clearTimeout(hvT);const a=e.target.closest?.('.dk a[href]');if(a&&!a.dataset.go&&/(matieres|cours|partiels|anglais)\\//.test(a.href)&&a.href.startsWith(BASE))hvT=setTimeout(()=>frame(a.href),110)});")
                s = swap(s, "'dk-pause'", "'dk-alpha'", 2)
                s = swap(s, "'Bêta '+window.REV_VERSION", "'Alpha '+window.REV_VERSION")
                # « Mon mois » sur l'accueil, et la musique (menu « Plus » du téléphone, barre de l'ordinateur)
                s = swap(s, '<div class="mqk" id="m-qk"></div>', '<section class="dc" id="m-mo" data-in></section><div class="mqk" id="m-qk"></div>')
                s = swap(s, "moTx(v);if(h.timer().run)v.classList.add('tm');", "moTx(v);window.REVMOIS?.card();if(h.timer().run)v.classList.add('tm');")
                s = swap(s, "['files','Mes fichiers',I.file],['set'", "['files','Mes fichiers',I.file],['son','Musique',NOTE,REVSON.on?'En cours':'D’ambiance'],['set'")
                s = swap(s, "if(k==='ex'){h.examSheet();return}", "if(k==='ex'){h.examSheet();return}if(k==='son'){REVSON.open();return}")
                s = swap(s, 'const I={', '''const NOTE='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>';\nconst I={''')
                s = swap(s, '<button class="dki" data-a="theme"', '<button class="dki" data-a="son" aria-label="Musique d’ambiance">${NOTE}<span class="tip">Musique</span></button><button class="dki" data-a="theme"')
                s = swap(s, "    if(a==='plus'){more();return}", "    if(a==='son'){REVSON.open();return}\n    if(a==='plus'){more();return}")
                s = swap(s, 'Version bêta, en pause : les bugs ne sont pas corrigés pour le moment.', 'Version alpha : un essai, avec plus d’animations.')
                s = swap(s, 'Tu es sur la version bêta', 'Tu es sur la version alpha')
                s = swap(s, 'Elle est en pause : si un bug apparaît, il ne sera pas corrigé pour le moment. En cas de souci, passe sur la version actuelle, tes données suivent.', 'C’est la bêta avec plus d’animations, pour essayer. Touche « Accueil » quand tu y es déjà pour revoir l’écran se construire.')
            elif r.name == 'cursor.js':
                # les aperçus ne travaillent que s'ils sont à l'écran, et pas pendant l'ouverture de la page
                s = swap(s, "let lc=-1,L=0;\n  const f=t=>{if(!c.isConnected)return;requestAnimationFrame(f);if(!c.checkVisibility()||document.hidden)return;", "let lc=-1,L=0,go=0,rf=0;\n  new IntersectionObserver(l=>{const v=l[l.length-1].isIntersecting;clearTimeout(go);if(v)go=setTimeout(()=>{go=0;rf=rf||requestAnimationFrame(f)},380);else{cancelAnimationFrame(rf);rf=0}}).observe(c);\n  const f=t=>{rf=0;if(!c.isConnected)return;rf=requestAnimationFrame(f);if(document.hidden)return;")
                s = swap(s, "q.stroke(ARROW);q.restore()}};requestAnimationFrame(f)}", "q.stroke(ARROW);q.restore()}}}")
            elif r.name == 'sync.js':
                # un essai avait mis le son de l'intro dans la synchro : on l'en retire, les révisions d'abord
                s = swap(s, "if(f)remote[k]=J(f,null)}}", "if(f)remote[k]=J(f,null)}drop=!!d.fields?.zik_v1}")
                s = swap(s, "let remote={};", "let remote={},drop=false;")
                s = swap(s, "if(mask.length){fields.updatedAt", "if(drop)mask.push('zik_v1');\n      if(mask.length){fields.updatedAt")
            elif r.name == 'verre.js':
                # la déformation recalculée à chaque image derrière chaque carte coûtait trop cher sur ordinateur
                s = swap(s, 'if(v&&!mob())refr();else off()', 'off()')
            elif r.name == 'nuit.js':
                # page encore cachée : le bouton jour / nuit est dessiné tout de suite, pas au moment où la page s'ouvre
                s = swap(s, "g.uniform1f(B.u('W'),.553+sq*.03);g.drawArrays(g.TRIANGLES,0,3)}", "g.uniform1f(B.u('W'),.553+sq*.03);g.drawArrays(g.TRIANGLES,0,3);if(window.REVHID?.())g.flush()}")
            elif r.name == 'desk.css':
                s, n = re.subn(r'html\.dk-boot\{background:[^}]*\}', '', s)
                if n != 1:
                    raise SystemExit('desk.css : dk-boot a changé')
            elif r.name == 'theme.js':
                s = re.sub(r"REV_VERSION='[^']*'", f"REV_VERSION='{VER()}'", s, count=1)
                s = re.sub(r"REV_BUILD='[^']*'", f"REV_BUILD='{build_id}'", s, count=1)
                s = swap(s, 'window.REV_BETA=true;', 'window.REV_BETA=true;window.REV_ALPHA=true;')
                s = swap(s, "SEEN='rev-seen',POS='rev-pos'", "SEEN='rev-seen-a',POS='rev-pos-a'")
            elif r.name == 'manifest.json':
                s = s.replace('(bêta)', '(alpha)').replace('Révisions β', 'Révisions α')
            else:
                s = s.replace('/* Bêta 3.8', '/* Alpha, sur la base de la bêta 3.8')
                s = s.replace("'revb-", "'reva-")
                s = re.sub(r"const C='[^']*'", f"const C='reva-{build_id}'", s, count=1)
                s = swap(s, '"desk.js",', '"alpha.js", "son.js", "mois.js", "gadget.js", "intro.js", "plonge.js", "desk.js", "../beta/cours/map.js", "../beta/cours/data.js",')
                # musiques : cache à part (gardé d'une version à l'autre) ; un lecteur audio demande des morceaux de fichier, on les découpe
                s = swap(s, "  e.respondWith((async()=>{", "  if(u.pathname.includes('/alpha/son/')){e.respondWith(son(e.request));return}\n  e.respondWith((async()=>{")
                s += '''
async function son(q){const c=await caches.open('revson-1'),r=await c.match(q.url),g=q.headers.get('range');
  if(!r){const n=await fetch(q);if(!g&&n.status===200)await c.put(q.url,n.clone());return n}
  if(!g)return r;const b=await r.blob(),m=/bytes=(\\d*)-(\\d*)/.exec(g)||[],a=m[1]?+m[1]:Math.max(0,b.size-(+m[2]||0)),z=m[1]&&m[2]?Math.min(+m[2],b.size-1):b.size-1;
  return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':'audio/mp4','Accept-Ranges':'bytes','Content-Range':`bytes ${a}-${z}/${b.size}`,'Content-Length':String(z-a+1)}})}
'''
            d.write_text(s)
        else:
            shutil.copyfile(f, d)
    (A / 'son').mkdir(parents=True, exist_ok=True)
    for n in ['alpha.js', 'son.js', 'mois.js', 'gadget.js', 'widget.js', 'intro.js', 'plonge.js'] + ['son/' + f.name for f in sorted((T / 'alpha' / 'son').glob('*.m4a'))]:
        shutil.copyfile(T / 'alpha' / n, A / n); want.add(pathlib.Path(n))
    j = json.loads(keep) if keep else {'notes': []}
    (A / 'version.json').write_text(json.dumps({'v': VER(), 'build': build_id, 'notes': j['notes']}, ensure_ascii=False, indent=1) + '\n')
    want.add(pathlib.Path('version.json'))
    # widget iPhone : le planning en version courte et les dates des partiels, déjà publics dans plan.js et data.js
    js = '''const window=global;global.localStorage={getItem:()=>null,setItem(){}};for(const f of ['plan','data'])(0,eval)(require('fs').readFileSync(process.argv[1]+'/'+f+'.js','utf8'));
const P=window.PLAN2,D=window.PARTIELS,n=s=>(D.S.find(x=>x.id===s)||{}).n||s,days={};for(const d of P.days)days[d.d]={r:d.rest?1:0,l:P.shown({},d.d).map(x=>[n(x.sid),x.t.slice(0,60),x.min,0])};
const ex=D.S.flatMap(s=>((D.P[s.id]||{}).d||[]).filter(d=>d[4]).map(d=>[d[0],(d[1].split(', ')[1]||'').trim(),s.n])).sort((a,b)=>a[0].localeCompare(b[0])||parseInt(a[1])-parseInt(b[1]));console.log(JSON.stringify({days,ex}))'''
    out = subprocess.run(['node', '-e', js, str(R / 'partiels')], capture_output=True, text=True, check=True).stdout
    assert len(json.loads(out)['ex']) > 3
    (A / 'widget.json').write_text(out); want.add(pathlib.Path('widget.json'))
    for f in list(A.rglob('*')):   # fichiers que la bêta n'a plus
        if f.is_file() and f.relative_to(A) not in want:
            f.unlink()
if __name__ == '__main__':
    build('dev'); print('alpha', VER())
