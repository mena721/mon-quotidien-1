/* Python interactif dans les séances : un éditeur sous chaque exercice, exécuté pour de vrai dans la page (Pyodide, dossier ../py/).
   Rien n'est envoyé : le code tourne sur l'appareil, dans un « worker » qu'on peut arrêter (boucle infinie). Le code écrit est gardé ici.
   Chargé par vacances.js, qui pose un <div class="pyb" data-py="séance.numéro"> à la fin de chaque énoncé de Python. */
(function(){
const DIR=new URL('../../py/',document.currentScript.src).href,LIB=new URL('../../pylib/',document.currentScript.src).href,K='rev-py:',E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
/* d : code de départ, t : vérifications [expression, valeur attendue], f : fichiers fournis, i : valeurs pour input() */
const SETS='python = {"Alice", "Bob", "Chloé", "David", "Emma"}\nweb = {"Bob", "Emma", "Farid", "Gaëlle"}\ndata = {"Alice", "Emma", "Gaëlle", "Hugo"}\n\n';
const DF='import pandas as pd, numpy as np\ndf = pd.DataFrame({\n    "nom": ["Ana", "Bob", "Chloé", "Dan", "Eva"],\n    "grp": ["A", "B", "A", "B", "A"],\n    "py":  [15, 9, 12, 14, 7],\n    "ma":  [11, 13, np.nan, 8, 16]})\n\n';
const CB=`class CompteBancaire:
    cb_count = 0

    def __init__(self, nomClient, iban, solde=0):
        self.nomClient = nomClient
        self.solde = solde
        self.iban = iban
        CompteBancaire.cb_count += 1

    def __eq__(self, autrecompte):
        return self.iban == autrecompte.iban

    def __str__(self):
        return f"Compte appartenant à {self.nomClient} IBAN : {self.iban} solde : {self.solde}"

    # ajoute deposer et retirer ici


c1 = CompteBancaire("Dupont", "FR20029999", 1000)
c2 = CompteBancaire("Martin", "FR20020123", 100)
c3 = CompteBancaire("Martin", "FR20020123")
print(c1 == c2, c2 == c3, c1.cb_count)
`;
const X={
'y1.0':{d:'temps = 6.892\ndistance = 19.7\n# 1. la vitesse\n\n\n# 2. le maximum de a et b, dans m\na, b = 4, 9\n\n\n# 3. pair ou impair\nx = int(input())\n',i:'-5',t:[['m','9'],['"2.86" in _sortie','True'],['"impair" in _sortie','True']]},
'y1.1':{d:'def mafonction(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(0, n-i-1):\n            if arr[j] > arr[j+1]:\n                arr[j], arr[j+1] = arr[j+1], arr[j]\n                print(i, j, arr)\n\nl = [3, 1, 2]\nprint(mafonction(l))\nprint(l)\n'},
'y1.2':{d:'start = 3\n\n\nmy_list = [0, 1, 2, 3, 4]\n',t:[['"3 2 1 GO!" in _sortie','True'],['l1','[0, 1, 2, 3, 4, 4, 3, 2, 1, 0]'],['l2','[0, 1, 2, 0, 1, 2, 0, 1, 2]'],['l3','[0, 3]']]},
'y1.3':{d:'# 1. crée my_dict\n\n\n# 2.\nmot = input()\n',i:'nombre',t:[['my_dict["hello"]','"world"'],['my_dict["nombre"]','"0"'],['"pi" in my_dict','False'],['len(s2)','8'],['len(s3)','5'],['s4 == set(range(5, 16))','True']]},
'y2.0':{d:'def volBoite(x1=None, x2=None, x3=None):\n    pass\n\n\nserie = [9, 3, 6, 1, 7, 5, 4, 8, 2]\n# écris eleMax(liste, debut, fin) : debut et fin sont facultatifs\n',t:[['volBoite()','-1'],['volBoite(2)','8'],['volBoite(2, 5)','20'],['volBoite(2, 3, 4)','24'],['eleMax([9, 3, 6, 1, 7, 5, 4, 8, 2])','9','eleMax(serie)'],['eleMax([9, 3, 6, 1, 7, 5, 4, 8, 2], 2, 5)','7','eleMax(serie, 2, 5)'],['eleMax([9, 3, 6, 1, 7, 5, 4, 8, 2], 2)','8','eleMax(serie, 2)'],['eleMax([9, 3, 6, 1, 7, 5, 4, 8, 2], fin=3, debut=1)','6','eleMax(serie, fin=3, debut=1)']]},
'y2.1':{d:'def alterne(t1, t2):\n    pass\n\ndef inverse(s):\n    pass\n\nt1 = [31, 28, 31]\nt2 = ["Janvier", "Février", "Mars"]\nprint(alterne(t1, t2))\n\nmot = input()\n',i:'kayak',t:[['alterne([31, 28], ["Janvier", "Février"])','["Janvier", 31, "Février", 28]'],['inverse("zorglub")','"bulgroz"'],['"kayak is palindrome" in _sortie','True']]},
'y2.2':{d:'phrase = "Train grande vitesse"\n# 1. mets le résultat dans acronyme\n\n\nchaine, c = "Hi people", "e"\n# 2.\n\n\ndef vowel_count(s):\n    pass\n',t:[['acronyme','"TGV"'],['"2 fois" in _sortie','True'],['vowel_count("Bonjour Yanis")','6'],['vowel_count("xyz")','1']]},
'y3.0':{d:'mois = {"janvier": 31, "février": 28}   # complète\n\n\ndef est_bissextile(annee):\n    pass\n',t:[['len(mois)','12'],['est_bissextile(1900)','False'],['est_bissextile(2000)','True'],['est_bissextile(2024)','True'],['len(Semestre1 | Semestre2)','10']]},
'y3.1':{d:SETS+'# 1. au moins une option, les trois, Python sans Web, une seule des deux\n\n\ndef est_pangramme(phrase):\n    pass\n',t:[['est_pangramme("Le vif zéphyr jubile sur les kumquats du clown gracieux")','True'],['est_pangramme("Bonjour")','False']]},
'y3.2':{d:'# tableau.dat et reels.txt existent déjà ici (petits exemples)\nwith open("tableau.dat", encoding="utf-8") as f:\n    print(f.read())\n',f:{'tableau.dat':'12\n5\n8\n5\n20\n1\n12\n','reels.txt':'14.896\n7894.6\n\nabc\n123.278\n'},t:[['open("tableau_trie.dat").read().split()','["1", "5", "5", "8", "12", "12", "20"]'],['open("entiers.txt").read().split()','["15", "7895", "123"]']]},
'y4.0':{d:CB,t:[['c1 == 42','False'],['(c1.deposer(50), c1.solde)[1]','1050','c1.deposer(50), puis c1.solde'],['(c1.retirer(1000), c1.solde)[1]','50','c1.retirer(1000), puis c1.solde'],['_leve(lambda: c1.retirer(99999))','"ValueError"']]},
'y4.1':{d:'import math\n\nclass Point3D:\n    def __init__(self, x, y, z):\n        pass\n\n\nu, v = Point3D(1, 2, 3), Point3D(4, 5, 6)\n',t:[['str(Point3D(1, 2, 3) + Point3D(4, 5, 6))','"Point3D(5, 7, 9)"'],['str(Point3D(4, 5, 6) - Point3D(1, 2, 3))','"Point3D(3, 3, 3)"'],['str(Point3D(1, 2, 3) * 2)','"Point3D(2, 4, 6)"'],['str(2 * Point3D(1, 2, 3))','"Point3D(2, 4, 6)"'],['Point3D(1, 2, 3) @ Point3D(4, 5, 6)','32'],['str(Point3D(1, 2, 3) ^ Point3D(4, 5, 6))','"Point3D(-3, 6, -3)"'],['abs(Point3D(3, 4, 0))','5.0'],['Point3D(1, 2, 3) == Point3D(1, 2, 3)','True'],['Point3D(1, 2, 3)[2]','3'],['_leve(lambda: Point3D(1, 2, 3)[3])','"IndexError"']]},
'y4.2':{d:'# colle d’abord ta classe Point3D ici, puis écris Mass3D\n\n\nclass Mass3D(Point3D):\n    pass\n\n\ndef centre_de_masse(masses):\n    pass\n',t:[['_leve(lambda: Mass3D(0, 0, 0, -1))','"ValueError"'],['Mass3D(1, 2, 3, 5).m','5'],['Mass3D(0, 0, 0, 2).force(Mass3D(4, 0, 0, 6)) * 1e11','5.0055'],['str(centre_de_masse([Mass3D(0, 0, 0, 2), Mass3D(4, 0, 0, 6)]))','"Point3D(3.0, 0.0, 0.0)"']]},
'y4.3':{d:'def conflict(p1, p2):\n    pass\n\ndef fitness(val):\n    pass\n',t:[['conflict([0, 1], [1, 2])','True'],['conflict([0, 0], [1, 4])','False'],['fitness([0, 4, 7, 5, 2, 6, 1, 3])','0'],['fitness([0] * 8)','28']]},
'y5.0':{d:DF+'print(df)\n'},
'y5.1':{d:DF,t:[['round(float(df.loc[df["nom"] == "Chloé", "ma"].iloc[0]), 2)','12.0'],['list(df["nom"])[:3]','["Ana", "Chloé", "Eva"]'],['set(df["res"])','{"admis"}']]},
'y5.2':{d:DF},
'y6a.0':{d:'import numpy as np\nimport matplotlib.pyplot as plt\n\n'},
'y6a.1':{d:'import numpy as np\n# pas de fichier TP4_2.data ici : des données au hasard à la place\nrng = np.random.default_rng(0)\ndata = rng.normal(size=(50, 3)) @ np.array([[2, 1, 0], [0, 1, 0.5], [0, 0, 0.3]])\n\n\ndef normalisation(data):\n    pass\n',t:[['bool(np.allclose(normalisation(data).mean(axis=0), 0))','True'],['bool(np.allclose(normalisation(data).std(axis=0), 1))','True']]}
};
/* côté Python : exécute, garde ce qui est affiché, explique l'erreur en français, puis vérifie */
const PY=`
import sys, io, json, traceback, os, math
import warnings; warnings.filterwarnings("ignore", message=".*non-interactive.*")
AIDE = {
 "SyntaxError": "Python n'arrive pas à lire cette ligne : regarde les deux-points, les parenthèses et les guillemets.",
 "IndentationError": "Le décalage de la ligne n'est pas bon : après un « : », la ligne suivante est décalée de 4 espaces.",
 "NameError": "Ce nom n'existe pas encore : faute de frappe, ou variable pas créée.",
 "TypeError": "Une opération entre deux types qui ne vont pas ensemble, ou un mauvais nombre d'arguments.",
 "IndexError": "Indice trop grand : le dernier élément est à len(liste) - 1.",
 "KeyError": "Cette clé n'est pas dans le dictionnaire.",
 "ValueError": "Le type est bon, mais pas la valeur.",
 "AttributeError": "Cet objet n'a pas cet attribut ou cette méthode.",
 "ZeroDivisionError": "Division par zéro.",
 "EOFError": "input() attend une valeur : écris-la dans la case « Pour input() », une par ligne.",
 "ModuleNotFoundError": "Cette bibliothèque n'est pas disponible ici.",
 "FileNotFoundError": "Ce fichier n'existe pas ici.",
 "RecursionError": "La fonction s'appelle elle-même sans jamais s'arrêter.",
}
def _leve(f):
    try:
        f()
    except Exception as e:
        return type(e).__name__
    return "aucune erreur"
def _egal(a, b):
    if isinstance(a, bool) or isinstance(b, bool):
        return type(a) is type(b) and a == b
    if isinstance(a, (int, float)) and isinstance(b, (int, float)):
        return math.isclose(a, b, rel_tol=1e-6, abs_tol=1e-9)
    return type(a) is type(b) and a == b
def _erreur(e):
    n = type(e).__name__
    l = e.lineno if isinstance(e, SyntaxError) else next((t.lineno for t in reversed(traceback.extract_tb(e.__traceback__)) if t.filename == "exercice.py"), None)
    return {"n": n, "m": (e.msg if isinstance(e, SyntaxError) else str(e)), "l": l, "a": next((AIDE[c.__name__] for c in type(e).__mro__ if c.__name__ in AIDE), "")}
def _lance(code, entrees, tests, fichiers):
    import ast
    for n, t in json.loads(fichiers).items():
        with open(n, "w", encoding="utf-8") as f: f.write(t)
    class S(io.TextIOBase):
        def __init__(self): self.b = []; self.n = 0; self.t = ""
        def writable(self): return True
        def write(self, s):
            if self.n < 20000:
                self.b.append(s); self.n += len(s); self.t += s; js_sortie(s)
                if self.n >= 20000: js_sortie("\\n… (trop de texte, la suite est coupée)\\n")
            return len(s)
    out, old = S(), (sys.stdout, sys.stderr, sys.stdin)
    lignes = iter(entrees.split("\\n") if entrees else [])
    def _input(p=""):
        try: v = next(lignes)
        except StopIteration: raise EOFError("plus de valeur") from None
        print(f"{p}{v}")
        return v
    ns = {"__name__": "__main__", "input": _input}
    r = {"e": None, "t": [], "im": []}
    sys.stdout = sys.stderr = out
    try:
        try:
            arbre = ast.parse(code, "exercice.py")
            fin = arbre.body.pop() if arbre.body and isinstance(arbre.body[-1], ast.Expr) else None
            exec(compile(arbre, "exercice.py", "exec"), ns)
            if fin is not None:
                v = eval(compile(ast.Expression(fin.value), "exercice.py", "eval"), ns)
                if v is not None: print(repr(v))
        except SystemExit: pass
        except BaseException as e: r["e"] = _erreur(e)
        if "matplotlib.pyplot" in sys.modules:
            import base64
            plt = sys.modules["matplotlib.pyplot"]
            for i in plt.get_fignums():
                b = io.BytesIO()
                import warnings
                with warnings.catch_warnings(): warnings.simplefilter("ignore"); plt.figure(i).savefig(b, format="png", dpi=110, bbox_inches="tight")
                r["im"].append(base64.b64encode(b.getvalue()).decode())
            plt.close("all")
        if not r["e"]:
            ns["_sortie"] = " ".join(out.t.split()); ns["_leve"] = _leve
            sys.stdout = sys.stderr = io.StringIO()
            for x, attendu in (t[:2] for t in json.loads(tests)):
                try:
                    v, w = eval(x, ns), eval(attendu, ns)
                    r["t"].append([x, _egal(v, w), repr(w)[:160], repr(v)[:160], ""])
                except Exception as e: r["t"].append([x, False, attendu, "", type(e).__name__ + " : " + str(e)[:160]])
    finally: sys.stdout, sys.stderr, sys.stdin = old
    return json.dumps(r)

class _Fin(BaseException): pass
def _voir(v):
    try:
        if type(v).__module__ == "__main__" and type(v).__repr__ is object.__repr__:
            t = type(v).__name__ + "(" + ", ".join(f"{k}={x!r}" for k, x in vars(v).items()) + ")"
        elif isinstance(v, (list, tuple, set, dict)) and len(v) > 200: t = f"{type(v).__name__} de {len(v)} éléments"
        else: t = repr(v)
    except Exception: t = "…"
    t = " ".join(t.split())
    return t if len(t) < 120 else t[:117] + "…"
def _pas(code, entrees, fichiers, maxi=500):
    import types
    for n, t in json.loads(fichiers).items():
        with open(n, "w", encoding="utf-8") as f: f.write(t)
    out, old, P = io.StringIO(), (sys.stdout, sys.stderr), []
    lignes = iter(entrees.split("\\n") if entrees else [])
    def _input(p=""):
        try: v = next(lignes)
        except StopIteration: raise EOFError("plus de valeur") from None
        print(f"{p}{v}")
        return v
    ns = {"__name__": "__main__", "input": _input}
    def cadre(f):
        L = [[k, _voir(v)] for k, v in list(f.f_locals.items()) if not k.startswith("_") and k != "input" and not isinstance(v, (types.ModuleType, types.FunctionType, types.BuiltinFunctionType, type))]
        return ["" if f.f_code.co_name == "<module>" else f.f_code.co_name, L[:24]]
    def trace(f, ev, arg):
        c = f.f_code
        if c.co_filename != "exercice.py" or (c.co_name[0] == "<" and c.co_name != "<module>"): return None
        if ev == "line" or ev == "return":
            F, g = [], f
            while g is not None and len(F) < 12:
                if g.f_code.co_filename == "exercice.py" and (g.f_code.co_name[0] != "<" or g.f_code.co_name == "<module>"): F.append(cadre(g))
                g = g.f_back
            P.append({"l": f.f_lineno, "k": "r" if ev == "return" else "l", "r": _voir(arg) if ev == "return" else "", "f": F, "o": len(out.getvalue())})
            if len(P) >= maxi: raise _Fin
        return trace
    r = {"e": None, "t": [], "im": [], "p": P, "c": False}
    sys.stdout = sys.stderr = out
    try:
        c = compile(code, "exercice.py", "exec")
        sys.settrace(trace)
        exec(c, ns)
    except _Fin: r["c"] = True
    except SystemExit: pass
    except BaseException as e:
        sys.settrace(None)
        r["e"] = _erreur(e)
        while P and P[-1]["k"] == "r": P.pop()
    finally:
        sys.settrace(None)
        sys.stdout, sys.stderr = old
    r["s"] = out.getvalue()[:20000]
    return json.dumps(r)
`;
const WK=`import {loadPyodide} from ${JSON.stringify(DIR+'pyodide.mjs')};
let p=null;const pret=(async()=>{p=await loadPyodide({indexURL:${JSON.stringify(DIR)},packageBaseUrl:${JSON.stringify(LIB)},env:{MPLBACKEND:'AGG',HOME:'/home/pyodide'}});p.globals.set('js_sortie',s=>postMessage({k:'o',s}));p.runPython(${JSON.stringify(PY)});postMessage({k:'pret'})})().catch(e=>postMessage({k:'ko',m:String(e&&e.message||e)}));
onmessage=async e=>{await pret;if(!p)return;const d=e.data;try{if(/\\b(numpy|pandas|matplotlib|bs4)\\b/.test(d.code)){postMessage({k:'lib'});await p.loadPackagesFromImports(d.code,{messageCallback(){}});if(/\\bpandas\\b/.test(d.code)&&/\\.(plot|hist|boxplot)\\b/.test(d.code))await p.loadPackage(['matplotlib'],{messageCallback(){}});for(const [m,q] of [['numpy','numpy'],['pandas','pandas'],['matplotlib','matplotlib'],['bs4','beautifulsoup4']])if(new RegExp('^\\\\s*(import|from)[^\\\\n]*\\\\b'+m,'m').test(d.code)&&!p.loadedPackages[q]){postMessage({k:'fin',r:{e:{n:'Internet',m:m+' doit être téléchargé une première fois',l:null,a:'Vérifie ta connexion, puis relance.'},t:[],im:[]}});return}}
postMessage({k:'go'});const f=p.globals.get(d.p?'_pas':'_lance');const r=d.p?f(d.code,d.i,d.f):f(d.code,d.i,d.t,d.f);f.destroy?.();postMessage({k:'fin',r:JSON.parse(r)})}catch(x){postMessage({k:'fin',r:{e:{n:'Erreur',m:String(x&&x.message||x).slice(-300),l:null,a:''},t:[],im:[]}})}};`;
let W=null,ready=false,job=null;const OUT=new Map();
function worker(){if(W)return;ready=false;const u=URL.createObjectURL(new Blob([WK],{type:'text/javascript'}));W=new Worker(u,{type:'module'});
  W.onerror=e=>{e.preventDefault?.();const j=job;W=null;job=null;if(j)fini(j,{e:{n:'Python ne démarre pas',m:'',l:null,a:'Il faut internet la première fois. Vérifie ta connexion, puis relance.'},t:[],im:[]})};
  W.onmessage=e=>{const m=e.data;if(m.k==='pret'){ready=true;if(job)etat(job.id,'Python tourne…')}
    else if(m.k==='ko'){W.terminate();W.onerror({})}
    else if(!job)return;else if(m.k==='lib')etat(job.id,'Préparation des bibliothèques, un peu long la première fois…');else if(m.k==='go')etat(job.id,'Python tourne…');
    else if(m.k==='o'){job.s+=m.s;const o=OUT.get(job.id);o.s=job.s;if(!job.r)job.r=requestAnimationFrame(()=>{if(job){job.r=0;montre(job.id)}})}
    else if(m.k==='fin'){const j=job;job=null;fini(j,m.r)}}}
const els=id=>[...document.querySelectorAll(`.pyb[data-on][data-py="${id}"]`)];
function etat(id,t){const o=OUT.get(id);if(o){o.w=t;montre(id)}}
function fini(j,r){const o=OUT.get(j.id);r.t.forEach((t,i)=>t[5]=X[j.id].t[i][2]);o.w='';o.r=r;o.v=j.v;montre(j.id);if(j.v&&!r.e&&r.t.length&&r.t.every(t=>t[1]))document.dispatchEvent(new CustomEvent('pyok',{detail:j.id}))}
function lance(id,v,b=els(id)[0],p){const x=X[id];if(!b)return;for(const o of els(id))finPas(o);const code=b.querySelector('textarea').value.replace(/[“”„]/g,'"').replace(/\u00a0/g,' ');
  if(job)stop(true);worker();job={id,v,s:'',r:0};OUT.set(id,{s:'',w:ready?'Python tourne…':'Python se prépare. La première fois, compte quelques secondes…',r:null,v});montre(id);
  W.postMessage({code,i:b.querySelector('.pyi input')?.value.replace(/\s*;\s*/g,'\n')||'',t:JSON.stringify(v?x.t||[]:[]),f:JSON.stringify(x.f||{}),p:!!p})}
function stop(mute){if(!job)return;const j=job;job=null;W?.terminate();W=null;fini(j,{e:mute?null:{n:'Arrêté',m:'',l:null,a:'Tu as arrêté le programme. Si c’était une boucle sans fin, vérifie sa condition.'},t:[],im:[]})}
function montre(id){const o=OUT.get(id);for(const b of els(id)){const z=b.querySelector('.pyo'),go=!!(o&&o.w);b.classList.toggle('go',go);if(!o){z.innerHTML='';continue}
  const r=o.r;if(r?.p?.length){pas(b,r,z);continue}z.onclick=null;const ok=r&&r.t.length&&r.t.every(t=>t[1]);
  z.innerHTML=(go?`<p class="pyw"><i></i>${E(o.w)}</p>`:'')+(o.s?`<pre class="pys">${E(o.s)}</pre>`:'')+(r?(r.im||[]).map(i=>`<img alt="Graphique" src="data:image/png;base64,${i}">`).join('')
    +(r.e?`<div class="pye"><b>${E(r.e.n)}${r.e.l?`, ligne ${r.e.l}`:''}</b>${r.e.m?`<code>${E(r.e.m)}</code>`:''}${r.e.a?`<p>${E(r.e.a)}</p>`:''}</div>`:'')
    +(!r.e&&!o.s&&!r.im.length&&!r.t.length?'<p class="pyw">Exécuté, sans rien afficher. Utilise print() pour voir un résultat.</p>':'')
    +(r.t.length?`<div class="pyt"><b>${ok?'Tout est juste, bravo.':r.t.filter(t=>t[1]).length+' sur '+r.t.length+' : continue.'}</b><ul>${r.t.map(t=>`<li class="${t[1]?'ok':'ko'}"><span aria-label="${t[1]?'juste':'faux'}">${t[1]?'✓':'✕'}</span><div><code>${E(t[5]||nom(t[0]))}</code>${t[1]?'':`<small>attendu : ${E(t[2])}${t[4]?`<br>${E(t[4])}`:t[3]?`<br>obtenu : ${E(t[3])}`:''}</small>`}</div></li>`).join('')}</ul></div>`:''):'')}}
/* le pas à pas : r.p = une photo du programme avant chaque ligne, {l ligne, k l|r, r valeur renvoyée, f [[fonction, [[nom, valeur]]]], o longueur affichée} */
function pas(b,r,z){const P=r.p,n=P.length,c=b.querySelector('.pyc');
  z.innerHTML=`<div class="pp"><div class="ppb"><button type="button" data-p="-1" aria-label="Étape précédente">←</button><input type="range" min="0" max="${n-1}" value="0" aria-label="Étape du programme"><button type="button" class="p" data-p="1">Avancer</button></div><p class="ppt"></p><div class="ppv"></div><pre class="pys" hidden></pre><button type="button" data-y="fp">Fermer le pas à pas</button></div>`;
  const R=z.querySelector('input'),t=z.querySelector('.ppt'),V=z.querySelector('.ppv'),s=z.querySelector('.pys');let h=c.querySelector('.ppl');if(!h){h=document.createElement('i');h.className='ppl';c.append(h)}
  const va=i=>{i=Math.max(0,Math.min(n-1,i));R.value=i;const p=P[i],a=P[i-1],der=i===n-1;b.pasI=i;
    const f=p.f[0][0],av={};for(const [nf,L] of a?.f||[])for(const [k,v] of L)av[nf+'.'+k]=v;
    t.innerHTML=`<b>${i+1} sur ${n}</b> ${der&&r.e?`Ligne ${p.l} : le programme s’arrête sur une erreur.`:der&&r.c?`Je m’arrête là, après ${n} étapes.`:p.k==='r'?f?`<code>${E(f)}</code> renvoie <code>${E(p.r)}</code>.`:'Le programme est fini.':`Ligne ${p.l}, elle va s’exécuter.`}`;
    V.innerHTML=p.f.map(([nf,L])=>L.length||nf?`<div><small>${nf?'Dans '+E(nf):'Dans le programme'}</small>${L.map(([k,v])=>`<p${a&&av[nf+'.'+k]!==v?' class="ch"':''}><code>${E(k)}</code><span>${E(v)}</span></p>`).join('')||'<p><span>rien pour l’instant</span></p>'}</div>`:'').join('')+(der&&r.e?`<div class="pye"><b>${E(r.e.n)}</b><code>${E(r.e.m)}</code>${r.e.a?`<p>${E(r.e.a)}</p>`:''}</div>`:'');
    s.textContent=r.s.slice(0,der?undefined:p.o);s.hidden=!s.textContent;
    const y=10+(p.l-1)*24;h.style.transform=`translateY(${y}px)`;h.hidden=!f&&p.k==='r'&&!r.e;if(y<c.scrollTop+24||y>c.scrollTop+c.clientHeight-60)c.scrollTop=Math.max(0,y-c.clientHeight/2);
    z.querySelector('[data-p="-1"]').disabled=!i;z.querySelector('[data-p="1"]').disabled=der};
  R.oninput=()=>va(+R.value);z.onclick=e=>{const q=e.target.closest('[data-p]');if(q)va(+R.value+ +q.dataset.p)};if(b.contains(document.activeElement))document.activeElement.blur();b.classList.add('pas');va(Math.min(b.pasI||0,n-1));const q=b.getBoundingClientRect();if(q.top<60||q.bottom>innerHeight-80)b.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
function finPas(b){if(!b.classList.contains('pas'))return;b.classList.remove('pas');b.querySelector('.ppl')?.remove();b.pasI=0;OUT.delete(b.dataset.py);montre(b.dataset.py)}
/* les vérifications, dites simplement */
function nom(x){let m;if((m=/^"(.*)" in _sortie$/.exec(x)))return 'affiche « '+m[1]+' »';if((m=/^_leve\(lambda: (.*)\)$/.exec(x)))return m[1]+' lève une erreur';return x.replace(/^bool\((.*)\)$/,'$1')}
const st=document.createElement('style');st.textContent=`.pyb{margin:14px 0 6px;border:1px solid var(--line,#8883);border-radius:14px;overflow:hidden;background:light-dark(#fff,#12151c);color:light-dark(#1b1f24,#e8eaee);white-space:normal}
.pyb .pyh{display:flex;align-items:center;gap:8px;padding:9px 12px;font-size:13.5px;font-weight:650}.pyb .pyh button{margin-left:auto}
.pyb .pyc{display:grid;grid-template-columns:auto 1fr;max-height:62vh;overflow:auto;background:light-dark(#f6f7f9,#0b0d12);border-block:1px solid var(--line,#8883)}
.pyb .pyn,.pyb textarea{font:16px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;tab-size:4;margin:0;padding:10px 0}
.pyb .pyn{white-space:pre;text-align:right;padding-inline:10px 8px;color:light-dark(#707782,#8b93a1);user-select:none;-webkit-user-select:none}
.pyb textarea{display:block;width:100%;min-width:0;border:0;border-radius:0;background:none;color:inherit;resize:none;overflow-x:auto;overflow-y:hidden;white-space:pre;padding-right:10px;outline:0}.pyb .pyc:focus-within{box-shadow:inset 3px 0 0 var(--c,#2f7d32)}
.pyb button{min-height:38px;padding:0 14px;border:0;border-radius:10px;background:light-dark(#eceef1,#232833);color:inherit;font:650 14px/1 inherit;font-family:inherit;cursor:pointer}.pyb button.p{background:light-dark(#2f7d32,#7ccb80);color:light-dark(#fff,#0b1a0c)}.pyb button:focus-visible,.pyb input:focus-visible{outline:3px solid light-dark(#2f7d32,#7ccb80);outline-offset:2px}
.pyb .pyk{display:none;gap:6px;overflow-x:auto;padding:8px 10px 0;scrollbar-width:none}.pyb .pyk button{flex:none;min-width:42px;padding:0 10px;font:600 16px/1 ui-monospace,Menlo,monospace}@media(pointer:coarse){.pyb:has(textarea:focus) .pyk{display:flex}}
.pyb .pyi{display:flex;align-items:center;gap:10px;padding:10px 12px 0;font-size:13.5px}.pyb .pyi[hidden]{display:none}.pyb .pyi input{flex:1;min-width:0;min-height:38px;padding:0 10px;border:1px solid var(--line,#8885);border-radius:10px;background:none;color:inherit;font:16px ui-monospace,Menlo,monospace}
.pyb .pya{display:flex;flex-wrap:wrap;gap:8px;padding:10px 12px}.pyb .st{display:none}.pyb.go .st{display:block}
.pyb .pyo:not(:empty){padding:2px 12px 12px}.pyb .pyo pre.pys{margin:0 0 8px;padding:10px 12px;border-radius:10px;background:light-dark(#15181e,#05070a);color:#e8eaee;font:14px/1.5 ui-monospace,Menlo,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;max-height:320px;overflow:auto}
.pyb .pyo img{display:block;max-width:100%;border-radius:10px;margin:0 0 8px;background:#fff}.pyb .pyw{display:flex;align-items:center;gap:9px;margin:4px 0 8px;font-size:13.5px}.pyb .pyw i{width:14px;height:14px;flex:none;border-radius:50%;border:2.5px solid currentColor;border-right-color:transparent;animation:pyr .8s linear infinite}@keyframes pyr{to{transform:rotate(1turn)}}
.pyb .pye{padding:10px 12px;border-radius:10px;background:light-dark(#fdecea,#3a1a18);color:light-dark(#8c1d18,#ffb4ab);font-size:14px}.pyb .pye code{display:block;margin-top:4px;background:none;padding:0;color:inherit;overflow-wrap:anywhere}.pyb .pye p{margin:6px 0 0;color:light-dark(#1b1f24,#e8eaee)}
.pyb .pyc{position:relative;isolation:isolate}.pyb .ppl{z-index:-1;position:absolute;left:0;right:0;top:0;height:24px;background:light-dark(#ffcf3366,#ffcf3340);border-left:4px solid #e0a800;pointer-events:none;transition:transform .16s cubic-bezier(.2,.8,.2,1)}.pyb .ppl[hidden]{display:none}.pyb.pas .pya,.pyb.pas .pyh,.pyb.pas .pyi{display:none}.pyb.pas .pyo{padding-top:12px}.pyb{scroll-margin:76px 0 90px}@media(max-width:760px){.pyb.pas .pyc{max-height:34vh}}
.pyb .ppb{display:flex;align-items:center;gap:10px}.pyb .ppb input{flex:1;min-width:0;height:38px;accent-color:light-dark(#2f7d32,#7ccb80)}.pyb .ppb button:disabled{opacity:.4}.pyb .ppt{margin:8px 0;font-size:14.5px}.pyb .ppt b{margin-right:6px}.pyb .ppt code{background:none;padding:0;font-weight:650}
.pyb .ppv{display:grid;gap:10px;margin:0 0 10px}.pyb .ppv small{display:block;font-size:13px;font-weight:650;margin:0 0 3px}.pyb .ppv p{display:flex;gap:12px;margin:0;padding:5px 8px;border-radius:8px;font:14px/1.45 ui-monospace,Menlo,Consolas,monospace}.pyb .ppv p code{flex:none;min-width:3.5em;background:none;padding:0;font:inherit;font-weight:700}.pyb .ppv p span{min-width:0;overflow-wrap:anywhere}.pyb .ppv .ch{background:light-dark(#fff0bd,#4a3d10)}
.pyb .pyt{font-size:14px}.pyb .pyt ul{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:8px}.pyb .pyt li{display:flex;gap:9px;margin:0}.pyb .pyt li>span{flex:none;width:20px;font-weight:800}.pyb .pyt .ok>span{color:light-dark(#1c7a2c,#7ccb80)}.pyb .pyt .ko>span{color:light-dark(#b3261e,#ffb4ab)}.pyb .pyt code{background:none;padding:0;overflow-wrap:anywhere}.pyb .pyt small{display:block;font-size:13px;opacity:.85;overflow-wrap:anywhere}`;document.head.append(st);
function garde(id,v){try{v===X[id].d?localStorage.removeItem(K+id):localStorage.setItem(K+id,v)}catch(e){}}
function pose(b){const id=b.dataset.py,x=X[id];b.dataset.on=1;if(!x){b.remove();return}let c=null;try{c=localStorage.getItem(K+id)}catch(e){}
  b.innerHTML=`<div class="pyh"><span>À toi de coder</span><button type="button" data-y="re">Recommencer</button></div><div class="pyc"><div class="pyn" aria-hidden="true"></div><textarea aria-label="Ton code Python" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off" wrap="off" rows="4"></textarea></div>
  <div class="pyk">${['⇥',':','(',')','[',']','"','=','_','{','}','#'].map(k=>`<button type="button" tabindex="-1" data-t="${E(k)}">${E(k)}</button>`).join('')}</div>
  <label class="pyi" hidden>Pour input() <input value="${E(x.i||'')}" autocapitalize="off" autocorrect="off" spellcheck="false"></label>
  <div class="pya"><button type="button" class="p" data-y="go">Exécuter</button>${x.t?'<button type="button" data-y="ve">Vérifier</button>':''}<button type="button" data-y="pa">Pas à pas</button><button type="button" class="st" data-y="st">Arrêter</button></div><div class="pyo" aria-live="polite"></div>`;
  const t=b.querySelector('textarea'),n=b.querySelector('.pyn'),I=b.querySelector('.pyi');t.value=c??x.d;
  const maj=()=>{const l=t.value.split('\n').length;t.rows=Math.max(5,l);n.textContent=Array.from({length:Math.max(5,l)},(_,i)=>i+1).join('\n');I.hidden=!/\binput\s*\(/.test(t.value)};maj();
  const met=s=>{t.focus();if(!document.execCommand?.('insertText',false,s)){t.setRangeText(s,t.selectionStart,t.selectionEnd,'end');t.dispatchEvent(new Event('input',{bubbles:true}))}};
  b.addEventListener('keydown',e=>{if(e.target.type==='range')e.stopPropagation()});t.addEventListener('input',e=>{e.stopPropagation();finPas(b);maj();garde(id,t.value);for(const o of els(id))if(o!==b){o.querySelector('textarea').value=t.value;o.maj()}});b.maj=maj;t.addEventListener('focus',worker,{once:true});
  t.addEventListener('keydown',e=>{e.stopPropagation();const p=t.value.slice(0,t.selectionStart),l=p.slice(p.lastIndexOf('\n')+1);
    if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();lance(id,false,b)}
    else if(e.key==='Enter'&&!e.isComposing){e.preventDefault();met('\n'+/^ */.exec(l)[0]+(/:\s*(#.*)?$/.test(l)?'    ':''))}
    else if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();met('    ')}
    else if(e.key==='Tab'){const m=/^ {1,4}/.exec(l);if(m){e.preventDefault();const s=t.selectionStart,d=s-l.length;t.setRangeText('',d,d+m[0].length,'preserve');t.dispatchEvent(new Event('input'))}}
    else if(e.key==='Backspace'&&t.selectionStart===t.selectionEnd&&l.length&&/^ +$/.test(l)&&l.length%4===0){e.preventDefault();t.setSelectionRange(t.selectionStart-4,t.selectionStart);met('')||0;if(t.selectionStart!==t.selectionEnd){t.setRangeText('');t.dispatchEvent(new Event('input'))}}
    else if(e.key==='Escape')t.blur()});
  b.querySelector('.pyk').addEventListener('pointerdown',e=>{const k=e.target.closest('[data-t]');if(k){e.preventDefault();met(k.dataset.t==='⇥'?'    ':k.dataset.t)}});
  b.querySelector('.pya').addEventListener('mousedown',e=>e.preventDefault());   /* garde le curseur : sinon la barre de touches bouge et l'appui se perd */
  b.addEventListener('click',e=>{const y=e.target.closest('[data-y]')?.dataset.y;if(!y)return;e.stopPropagation();e.preventDefault();
    if(y==='go'||y==='ve')lance(id,y==='ve',b);else if(y==='pa')lance(id,false,b,1);else if(y==='fp')finPas(b);else if(y==='st')stop();else if(t.value!==x.d&&confirm('Effacer ton code et repartir du début ?')){t.value=x.d;t.dispatchEvent(new Event('input'));OUT.delete(id);montre(id)}});
  montre(id)}
const scan=()=>document.querySelectorAll('.pyb:not([data-on])').forEach(pose);
let q=0;const go=()=>{scan();new MutationObserver(()=>{if(!q){q=1;queueMicrotask(()=>{q=0;scan()})}}).observe(document.body,{childList:true,subtree:true})};
document.body?go():document.addEventListener('DOMContentLoaded',go);
Object.assign(X,window.PY6||{});/* rangés d'avance sur l'appareil par paysage.js : Python marche alors sans internet, même à la première utilisation */
const fichiers=[...['pyodide.mjs','pyodide.asm.mjs','pyodide.asm.wasm','pyodide-lock.json','python_stdlib.zip'].map(f=>'../py/'+f),...['beautifulsoup4-4.14.3-py3-none-any.whl','contourpy-1.3.3-cp314-cp314-pyemscripten_2026_0_wasm32.whl','cycler-0.12.1-py3-none-any.whl','fonttools-4.62.1-py3-none-any.whl','kiwisolver-1.5.0-cp314-cp314-pyemscripten_2026_0_wasm32.whl','matplotlib-3.10.8-cp314-cp314-pyemscripten_2026_0_wasm32.whl','numpy-2.4.6-cp314-cp314-pyemscripten_2026_0_wasm32.whl','packaging-26.1-py3-none-any.whl','pandas-3.0.2-cp314-cp314-pyemscripten_2026_0_wasm32.whl','pillow-12.2.0-cp314-cp314-pyemscripten_2026_0_wasm32.whl','pyparsing-3.3.2-py3-none-any.whl','python_dateutil-2.9.0.post0-py2.py3-none-any.whl','pytz-2026.1.post1-py2.py3-none-any.whl','six-1.17.0-py2.py3-none-any.whl','soupsieve-2.8.3-py3-none-any.whl','typing_extensions-4.15.0-py3-none-any.whl'].map(f=>'../pylib/'+f)];
window.REVPY={X,lance,stop,fichiers};
})();
