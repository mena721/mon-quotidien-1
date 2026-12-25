#!/usr/bin/env python3
"""Fabrique les pages Cours, Partiels, Sport et Objectifs de la bêta à partir de la version actuelle, et la liste de fichiers du mode hors ligne.
Les contenus (fiches, exercices, planning…) ne sont PAS copiés : les pages lisent les fichiers de ../ ; les deux versions ont donc toujours les mêmes données.
Lancé tout seul par ship.py. Ne pas modifier à la main les fichiers générés (beta/matieres, beta/partiels, beta/sport, beta/objectifs, beta/jdays.js)."""
import json, pathlib, re, subprocess
R = pathlib.Path(__file__).resolve().parent.parent / 'revisions'
B = R / 'beta'
# Page Partiels : les énoncés d'une séance fermée (et leurs formules) ne sont fabriqués qu'à l'ouverture, sinon la page met plus d'une seconde à s'afficher
LAZY = """/* bêta : contenu d'une séance fermée fabriqué à l'ouverture */
const lz=new Map();let vu=new Set();
function exo(x,ok,c){const E=window.EXOS?.[x.id],s=jS[x.id];if(!E&&!s)return'';
  /* une séance déjà ouverte plus haut (« À rattraper », « Aujourd'hui ») reste fermée dans le planning */
  if(!vu.size)queueMicrotask(()=>vu=new Set());const dbl=vu.has(x.id);vu.add(x.id);
  if(!dbl&&(xo.get(x.id)??(!ok&&(E||x.ex)&&x.date<=TODAY)))return exo0(x,ok,c);
  lz.set(x.id,[x,ok,c]);return `<details class="exo" style="--c:${c}" data-xo="${x.id}" data-lz><summary>${E?'Énoncé et corrigé':`Énoncés et corrigés · ${s.ex.length} exercice${s.ex.length>1?'s':''}`}</summary></details>`}
document.addEventListener('toggle',e=>{const d=e.target,a=lz.get(d.dataset?.xo);if(!a||!d.open||!d.hasAttribute('data-lz'))return;d.removeAttribute('data-lz');
  xo.set(d.dataset.xo,true);const t=document.createElement('template');t.innerHTML=exo0(...a);d.innerHTML=t.content.firstElementChild.innerHTML},true);
"""
# corrigés fermés : même principe, dans les deux pages
LC = """/* bêta : corrigés fabriqués à l'ouverture */
const lcF=[];const later=f=>`<i data-lc="${lcF.push(f)-1}"></i>`;
document.addEventListener('toggle',e=>{if(e.target.open)e.target.querySelectorAll(':scope>div>[data-lc]').forEach(i=>{const t=document.createElement('template');t.innerHTML=lcF[i.dataset.lc]();i.replaceWith(t.content)})},true);
"""
def swap(s, a, b):
    if s.count(a) != 1:
        raise SystemExit('page partiels changée, revoir tools/beta_pages.py : ' + a)
    return s.replace(a, b)
def lazy_jour(s):
    s = swap(s, 'const corr=h=>', LC + 'const corr=h=>')
    return swap(s, 'M(x.e)+corr(M(x.c))', 'M(x.e)+corr(later(()=>M(x.c)))')
def lazy(s):
    s = swap(s, 'const xo=new Map();', 'const xo=new Map();\n' + LC)
    s = swap(s, "'Corrigé',jM(e.c),'cr')", "'Corrigé',xo.get(k+n+'c')?jM(e.c):later(()=>jM(e.c)),'cr')")
    s = swap(s, "'Corrigé',xt(r),'cr')", "'Corrigé',xo.get(k+n+'c')?xt(r):later(()=>xt(r)),'cr')")
    a = 'function exo(x,ok,c){'
    b = "document.addEventListener('toggle',e=>{const k=e.target.dataset?.xo;"
    if s.count(a) != 1 or s.count(b) != 1:
        raise SystemExit('partiels/index.html a changé : revoir lazy() dans tools/beta_pages.py')
    return s.replace(a, 'function exo0(x,ok,c){').replace(b, LAZY + b)
PAGES = ['matieres/index.html', 'partiels/index.html', 'partiels/jour.html', 'sport/index.html', 'objectifs/index.html']
OWN = {'theme.js', 'sync.js', 'sync-config.js', 'ia.js', 'manifest.json', 'icon-180.png', 'icon-192.png', 'reglages.html', 'sw.js', ''}
HEAD = '''<link rel="stylesheet" href="../desk.css">
<script>REVSUB()</script>
</head>'''
NOTE = '<!-- Page générée par tools/beta_pages.py à partir de revisions/%s : ne pas modifier ici -->\n'
def build():
    for page in PAGES:
        d = page.split('/')[0]
        s = (R / page).read_text()
        def res(m):
            attr, u = m[1], m[2]
            if re.match(r'(https?:|#|data:|\$|<)', u):
                return m[0]
            if u.startswith('../'):
                rest = u[3:]
                if rest in OWN or re.split(r'[?#]', rest)[0] in ('', 'reglages.html') or attr.startswith('href') and re.match(r'(matieres|partiels|sport|objectifs)/', rest):
                    return m[0]
                return f'{attr}../../{rest}"'
            if attr.startswith('src'):
                return f'{attr}../../{d}/{u}"'
            return m[0]
        s = re.sub(r'((?:src|href)=")([^"]*)"', res, s)
        if page == 'partiels/index.html':
            s = lazy(s)
        if page == 'partiels/index.html':
            # téléphone : énoncés repliés, et seulement les prochains jours (le reste derrière un bouton)
            s = swap(s, "if(!dbl&&(xo.get(x.id)??(!ok&&(E||x.ex)&&x.date<=TODAY)))", "if(!dbl&&(xo.get(x.id)??(!MB()&&!ok&&(E||x.ex)&&x.date<=TODAY)))")
            s = swap(s, "/* bêta : contenu d'une séance fermée", "const MB=()=>document.documentElement.classList.contains('mob');let ALLD=false;\n/* bêta : contenu d'une séance fermée")
            s = swap(s, "  vac();\n  let h='',ph=null;", "  vac();let more=0;if(MB()&&!ALLD){const n=dates.filter(d=>d>TODAY).slice(0,3);more=dates.length-n.length;dates=n}\n  let h='',ph=null;")
            s = swap(s, "  $('#tl').innerHTML=h}", "  if(more>0)h+='<button class=\"mall\" id=\"mall\">Voir tout le planning</button>';\n  $('#tl').innerHTML=h;if(more>0)$('#mall').onclick=()=>{ALLD=true;const y=scrollY;plan();scrollTo(0,y)}}")
        if page == 'partiels/jour.html':
            s = lazy_jour(s)
            # cours condensé de chaque séance (beta/cours)
            s = swap(s, '<script src="../../partiels/data.js"></script>', '<script src="../cours/map.js"></script>\n<script src="../../partiels/data.js"></script>')
            s = swap(s, '<p class="src">${s.src}</p>', '<p class="src">${s.src}</p>${window.COURST?.[s.id]?`<a class="czl" href="../cours/index.html#t-${s.id}"><span>Relire le cours<small>L’essentiel, en version condensée</small></span>→</a>`:\'\'}')
        if page == 'partiels/index.html':
            # nouveau style : une phrase à la place des trois blocs de chiffres (l'ancien style garde les blocs)
            s = swap(s, '<div class="cd" id="cd"></div>', '<div class="cd" id="cd"></div><p class="cdp" id="cdp"></p>')
            s = swap(s, "  requestAnimationFrame(()=>$('#pb')", "  $('#cdp').innerHTML=`${j>0?`Premier examen dans <b>${j} jour${j>1?'s':''}</b>.`:j===0?'<b>Premier examen aujourd’hui</b>.':'Les examens sont en cours.'} Tu as fait <b>${k} séance${k>1?'s':''} sur ${TASKS.length}</b>.`;\n  requestAnimationFrame(()=>$('#pb')")
        if d == 'partiels':
            # cours et exercices côte à côte, sur ordinateur
            s = swap(s, '</body>', '<script src="../cote.js"></script>\n</body>')
        if page == 'partiels/index.html':
            # « Ouvrir le cours » de chaque séance : la version condensée du bon chapitre
            s = swap(s, '<script src="../../partiels/data.js"></script>', '<script src="../cours/map.js"></script>\n<script src="../../partiels/data.js"></script>')
            s = swap(s, "${P2.MAT[x.sid]&&M_OK(x.sid)?`<a class=\"co\" href=\"../matieres/?s=${P2.MAT[x.sid]}\">Ouvrir le cours →</a>`:''}", "${window.COURST?.[x.id]?`<a class=\"co\" href=\"../cours/index.html#t-${x.id}\">Relire le cours →</a>`:''}")
            s = swap(s, "hero();\nconst st0=", "/* bêta : la coquille change la matière demandée sans recharger */\naddEventListener('hashchange',()=>{const h=location.hash.slice(1);if(subj(h)){cur=h;$('#q').value='';tab('form')}});\nhero();\nconst st0=")
        if page == 'sport/index.html':
            # la carte choisie est amenée à l'écran sans faire défiler toute la page
            s = swap(s, "$('#goals [aria-pressed=true]')?.scrollIntoView({inline:'nearest',block:'nearest'})", "{const G=$('#goals'),b=$('#goals [aria-pressed=true]');if(b)G.scrollLeft=b.offsetLeft-G.offsetLeft-16}")
        if page == 'matieres/index.html':
            s = swap(s, '/* ---------- démarrage ---------- */', "addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h==='cartes'||h==='quiz')show(h);else if(h.startsWith('day-')){show('fiches');fiches()}});\n/* ---------- démarrage ---------- */")
        s = s.replace('<title>', '<title>(bêta) ', 1).replace('</head>', HEAD, 1)
        s = re.sub(r'(<body[^>]*>)', r'\1\n<script src="../desk.js"></script>', s, count=1)
        s = s.replace('<!DOCTYPE html>\n', '<!DOCTYPE html>\n' + NOTE % page, 1)
        (B / d).mkdir(exist_ok=True)
        (B / page).write_text(s)
    for page in PAGES:
        d = page.split('/')[0]
        for u in re.findall(r'(?:src|href)="(\.\./[^"?#$]*)', (B / page).read_text()):
            if "'" in u:
                continue
            t = (B / d / u).resolve()
            if not t.exists():
                raise SystemExit(f'{page} : lien cassé {u}')
    # jours du planning qui ont au moins une séance préparée (jours.js, vacances.js ou exos.js)
    P = {n: (R / f'partiels/{n}.js').read_text() for n in ('plan', 'jours', 'vacances', 'exos')}
    ready = set(re.findall(r"\bid:'(\w+)'", P['jours'] + P['vacances'])) | set(re.findall(r"^(\w+):\{t:'", P['exos'], re.M))
    days = sorted({m[1] for m in re.finditer(r"\{d:'([\d-]+)'(.*?)(?=\n\{d:'|\n\]\};)", P['plan'], re.S) if set(re.findall(r"\['(\w+)',", m[2])) & ready})   # les deux plannings (express et d'avant)
    (B / 'jdays.js').write_text('/* jours qui ont une page « exercices corrigés » (généré par tools/beta_pages.py) */\nwindow.JDAYS=' + json.dumps(days) + ';\n')
    return days
def files():
    """tout ce qu'il faut pour marcher sans internet"""
    skip = {'sw.js'}
    own = [f.relative_to(B).as_posix() for f in sorted(B.rglob('*')) if f.is_file() and f.name not in skip and 'src' not in f.parts and f.name != 'LICENCE.txt']
    off = ['side.js', 'histo.js', 'elan.js', 'halo.css', 'versions.js']
    for d in ('matieres', 'partiels', 'sport', 'objectifs', 'lib'):
        off += [f.relative_to(R).as_posix() for f in sorted((R / d).rglob('*')) if f.is_file() and f.suffix != '.html' and 'src' not in f.parts and f.suffix in ('.js', '.css', '.woff2', '.webp', '.glb')]
    dirs = ['./'] + [d + '/' for d in ('anglais', 'cours', 'matieres', 'partiels', 'sport', 'objectifs')]
    return dirs + own + ['../' + f for f in off]
def worker(build_id):
    p = B / 'sw.js'
    s = p.read_text()
    s = re.sub(r"const C='[^']*'", f"const C='revb-{build_id}'", s, count=1)
    s = re.sub(r'const F=\[.*?\];', lambda m: 'const F=' + json.dumps(files(), ensure_ascii=False) + ';', s, count=1, flags=re.S)
    p.write_text(s)
if __name__ == '__main__':
    print(build()); worker('dev'); print(len(files()), 'fichiers hors ligne')
