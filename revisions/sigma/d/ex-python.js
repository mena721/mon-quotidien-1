/* Exercices des séances qui n'avaient que leur titre : Python. Voir ex-methodes.js pour le format.
   Les corrigés sont exécutés et vérifiés par tools/feuilles/verifie-python.py. */
if(window.JOURS_S){
const S=window.JOURS_S,R=String.raw,P=window.PYC,X=window.PY6||={},ed=k=>`<div class="pyb" data-py="${k}"></div>`;
const CR='Exercice créé par l’appli, sur le modèle de tes TD : aucun sujet d’examen de Python n’est dans ton dossier. Le code est exécuté et vérifié.';
const NC=R`<ul>
<li><b>Une classe</b> : <code>__init__(self, …)</code> range les données dans <code>self</code>.</li>
<li><b>Affichage</b> : <code>__str__</code> pour print, <code>__repr__</code> dans une liste. Les deux <b>renvoient</b> un texte.</li>
<li><b>Opérateurs</b> : <code>__add__</code> (+), <code>__sub__</code> (−), <code>__mul__</code> (*), <code>__rmul__</code> (nombre * objet), <code>__eq__</code> (==), <code>__lt__</code> (&lt;, et donc <code>sorted</code>), <code>__len__</code>, <code>__getitem__</code> ([ ]), <code>__call__</code> (objet appelé comme une fonction).</li>
<li><b>Hériter</b> : <code>class Fille(Mere):</code>, puis <code>super().__init__(…)</code>.</li>
<li><b>Refuser</b> : <code>raise ValueError("…")</code>.</li></ul>`;

S.y1b={id:'y1b',plus:1,src:'Exercices 8, 10 et 15 à 18 de ton TD1, que tu avais en bonus au premier jour. Le TD n’a pas de corrigé : le code est de moi, et je l’ai exécuté.',no:S.y1.no,
ex:[EXR('y1',2,{n:'TD1 : compte à rebours et tranches (exos 8 et 10)',min:12}),EXR('y1',3,{n:'TD1 : dictionnaires et ensembles (exos 15 à 18)',min:18})]};

S.y8a={id:'y8a',plus:1,src:CR,no:NC,
ex:[{n:'La classe Polynome',min:30,
e:`<p>Un polynôme est donné par la liste de ses coefficients, du degré 0 au plus haut : <code>Polynome([1, 0, 2])</code> représente 1 + 2x². Écrire la classe pour que ce code marche :</p>`+P(`
p, q = Polynome([1, 0, 2]), Polynome([3, 1])
print(p)                       # 1 + 2x^2
print(p.degre())               # 2
print(p(3))                    # 19
print(p + q)                   # 4 + x + 2x^2
print(p * q)                   # 3 + x + 6x^2 + 2x^3
print(p == Polynome([1, 0, 2, 0]))   # True
print(Polynome([0, 0]))        # 0`)+`<ol><li>Écrire <code>__init__</code>, qui enlève les zéros inutiles à la fin.</li><li>Écrire <code>degre</code>, <code>__call__</code> et <code>__eq__</code>.</li><li>Écrire <code>__add__</code> et <code>__mul__</code>.</li><li>Écrire <code>__str__</code>, sans afficher les termes nuls ni « 1x ». On suppose les coefficients positifs.</li></ol>`+ed('y8a.0'),
c:P(`
class Polynome:
    def __init__(self, coefs):
        self.c = list(coefs)                 # une copie
        while len(self.c) > 1 and self.c[-1] == 0:
            self.c.pop()

    def degre(self):
        return len(self.c) - 1

    def __call__(self, x):
        return sum(a * x ** k for k, a in enumerate(self.c))

    def __eq__(self, autre):
        return isinstance(autre, Polynome) and self.c == autre.c

    def __add__(self, autre):
        n = max(len(self.c), len(autre.c))
        a = self.c + [0] * (n - len(self.c))
        b = autre.c + [0] * (n - len(autre.c))
        return Polynome([u + v for u, v in zip(a, b)])

    def __mul__(self, autre):
        r = [0] * (len(self.c) + len(autre.c) - 1)
        for i, a in enumerate(self.c):
            for j, b in enumerate(autre.c):
                r[i + j] += a * b
        return Polynome(r)

    def __str__(self):
        morceaux = []
        for k, a in enumerate(self.c):
            if a == 0:
                continue
            x = "" if k == 0 else "x" if k == 1 else f"x^{k}"
            morceaux.append(x if a == 1 and k > 0 else f"{a}{x}")
        return " + ".join(morceaux) or "0"`)+`<ul><li><b>La copie.</b> Sans <code>list(coefs)</code>, <code>pop()</code> modifierait la liste donnée par l’utilisateur.</li><li><b>L’addition.</b> <code>zip</code> s’arrête à la plus courte liste : il faut d’abord compléter avec des zéros.</li><li><b>Le produit.</b> x<sup>i</sup> × x<sup>j</sup> = x<sup>i+j</sup>, d’où <code>r[i + j]</code>.</li><li><b>Le zéro.</b> Le texte vide est faux en Python, donc <code>"" or "0"</code> donne <code>"0"</code>.</li></ul><p><b>Le piège.</b> <code>__add__</code> et <code>__mul__</code> doivent <b>renvoyer</b> un nouveau Polynome, pas modifier <code>self</code>.</p>`}]};
X['y8a.0']={d:'class Polynome:\n    def __init__(self, coefs):\n        pass\n\n\np, q = Polynome([1, 0, 2]), Polynome([3, 1])\nprint(p)\n',t:[['str(Polynome([1, 0, 2]))','"1 + 2x^2"'],['Polynome([1, 0, 2]).degre()','2'],['Polynome([1, 0, 2])(3)','19'],['str(Polynome([1, 0, 2]) + Polynome([3, 1]))','"4 + x + 2x^2"'],['str(Polynome([1, 0, 2]) * Polynome([3, 1]))','"3 + x + 6x^2 + 2x^3"'],['Polynome([1, 0, 2]) == Polynome([1, 0, 2, 0])','True'],['str(Polynome([0, 0]))','"0"']]};

S.y8b={id:'y8b',plus:1,src:CR.replace('Exercice créé','Exercices créés'),no:NC+R`<ul><li><b>Fichier</b> : <code>with open(nom) as f:</code>, puis <code>for ligne in f:</code> et <code>ligne.strip().split(";")</code>.</li><li><b>Dictionnaire de listes</b> : <code>d.setdefault(cle, []).append(x)</code>.</li><li><b>NumPy</b> : <code>axis=0</code> calcule une valeur par colonne, <code>axis=1</code> une par ligne.</li></ul>`,
ex:[
{n:'Classes et héritage : un magasin',min:30,
e:`<ol><li>Écrire <code>Article(nom, prix, stock=0)</code>. Un prix négatif lève une <code>ValueError</code>. <code>print</code> affiche <code>stylo : 2.00 € (10 en stock)</code>.</li><li>Ajouter <code>vendre(n)</code>, qui diminue le stock et renvoie le montant. S’il n’y a pas assez de stock, lever une <code>ValueError</code> et ne rien changer.</li><li>Ajouter ce qu’il faut pour que <code>sorted(articles)</code> trie par prix.</li><li>Écrire <code>ArticleSolde</code>, qui hérite de <code>Article</code>, avec une remise en pourcentage. Son attribut <code>prix</code> est le prix après remise.</li><li>Écrire <code>valeur(articles)</code>, la valeur totale du stock.</li></ol>`+P(`
a = Article("stylo", 2, 10)
b = ArticleSolde("cahier", 5, 4, 20)
print(a)                    # stylo : 2.00 € (10 en stock)
print(b.prix)               # 4.0
print(a.vendre(3), a.stock) # 6 7
print(valeur([a, b]))       # 30.0`)+ed('y8b.0'),
c:P(`
class Article:
    def __init__(self, nom, prix, stock=0):
        if prix < 0:
            raise ValueError("prix négatif")
        self.nom = nom
        self.prix = prix
        self.stock = stock

    def __str__(self):
        return f"{self.nom} : {self.prix:.2f} € ({self.stock} en stock)"

    def __lt__(self, autre):
        return self.prix < autre.prix

    def vendre(self, n):
        if n > self.stock:
            raise ValueError("stock insuffisant")
        self.stock -= n
        return n * self.prix


class ArticleSolde(Article):
    def __init__(self, nom, prix, stock=0, remise=0):
        super().__init__(nom, prix * (100 - remise) / 100, stock)
        self.remise = remise


def valeur(articles):
    return sum(a.prix * a.stock for a in articles)`)+`<ul><li>On teste <b>avant</b> de modifier : si l’erreur est levée, le stock n’a pas bougé.</li><li><code>sorted</code> n’utilise que <code>&lt;</code> : <code>__lt__</code> suffit.</li><li><code>ArticleSolde</code> récupère <code>vendre</code>, <code>__str__</code> et <code>__lt__</code> sans rien réécrire.</li></ul>`},
{n:'Fichiers et dictionnaires : des notes',min:30,
e:`<p>Le fichier <code>notes.csv</code> contient :</p>`+P(`
nom;matiere;note
Ana;python;15
Bob;python;9
Ana;fourier;12
Bob;fourier;absent

Chloé;python;18`)+`<ol><li>Écrire <code>lire(nom)</code>, qui renvoie un dictionnaire : pour chaque élève, la liste de ses notes. Sauter la première ligne, les lignes vides et les notes qui ne sont pas des nombres.</li><li>Écrire <code>moyennes(d)</code>, un dictionnaire élève → moyenne arrondie à 2 décimales.</li><li>Écrire <code>classement(m)</code>, la liste des couples (élève, moyenne), de la meilleure à la moins bonne. À égalité, par ordre alphabétique.</li><li>Écrire le classement dans <code>resultats.txt</code>, une ligne par élève : <code>1. Chloé 18.0</code>.</li></ol>`+ed('y8b.1'),
c:P(`
def lire(nom):
    d = {}
    with open(nom, encoding="utf-8") as f:
        next(f)                              # la ligne de titres
        for ligne in f:
            ligne = ligne.strip()
            if not ligne:
                continue
            eleve, matiere, note = ligne.split(";")
            try:
                note = float(note)
            except ValueError:
                continue                     # « absent »
            d.setdefault(eleve, []).append(note)
    return d


def moyennes(d):
    return {e: round(sum(n) / len(n), 2) for e, n in d.items()}


def classement(m):
    return sorted(m.items(), key=lambda c: (-c[1], c[0]))


c = classement(moyennes(lire("notes.csv")))
with open("resultats.txt", "w", encoding="utf-8") as f:
    for i, (e, m) in enumerate(c, 1):
        f.write(f"{i}. {e} {m}\\n")`)+`<ul><li>La clé de tri <code>(-moyenne, nom)</code> donne l’ordre décroissant sur la moyenne, puis alphabétique.</li><li><code>try</code> n’entoure que <code>float(note)</code> : on ne cache pas d’autres erreurs.</li><li>Un élève sans aucune note valable n’apparaît pas : pas de division par zéro.</li></ul>`},
{n:'NumPy : un tableau de températures',min:30,
e:`<p><code>T</code> a une ligne par ville et une colonne par jour.</p>`+P(`
import numpy as np
villes = ["Paris", "Lyon", "Nice"]
T = np.array([[12., 15., 9., 11.],
              [14., 18., 13., 10.],
              [19., 21., 20., 22.]])`)+`<p>Répondre <b>sans aucune boucle</b> :</p><ol><li>Que valent <code>T.shape</code>, <code>T[1, 2]</code>, <code>T[:, 0]</code> et <code>T[0, ::2]</code> ?</li><li>Calculer <code>moy</code>, la moyenne de chaque ville.</li><li>Trouver <code>chaude</code>, le nom de la ville la plus chaude en moyenne.</li><li>Calculer <code>nb</code>, le nombre de valeurs au-dessus de 15 °C.</li><li>Calculer <code>ecart</code> : chaque température moins la moyenne de <b>sa</b> ville.</li><li>Calculer <code>F</code>, le tableau en degrés Fahrenheit (F = 1,8 C + 32).</li></ol>`+ed('y8b.2'),
c:`<p><b>1.</b> <code>(3, 4)</code> ; <code>13.0</code> ; <code>[12. 14. 19.]</code>, le premier jour ; <code>[12. 9.]</code>, une valeur sur deux.</p>`+P(`
import numpy as np
villes = ["Paris", "Lyon", "Nice"]
T = np.array([[12., 15., 9., 11.],
              [14., 18., 13., 10.],
              [19., 21., 20., 22.]])

moy = T.mean(axis=1)                         # [11.75 13.75 20.5]
chaude = villes[moy.argmax()]                # Nice
nb = int((T > 15).sum())                     # 5
ecart = T - T.mean(axis=1, keepdims=True)
F = 1.8 * T + 32`)+`<ul><li><code>axis=1</code> fait la moyenne <b>le long</b> des colonnes, donc une valeur par ligne.</li><li><code>T > 15</code> donne des vrais et des faux ; leur somme compte les vrais.</li><li><b>Le piège.</b> <code>T - moy</code> plante : (3, 4) et (3,) ne s’alignent pas. <code>keepdims=True</code> garde une colonne, (3, 1), que NumPy étend tout seul.</li></ul>`}]};
X['y8b.0']={d:'class Article:\n    pass\n',t:[['str(Article("stylo", 2, 10))','"stylo : 2.00 € (10 en stock)"'],['Article("stylo", 2, 10).vendre(3)','6'],['ArticleSolde("cahier", 5, 4, 20).prix','4.0'],['[a.nom for a in sorted([Article("b", 5), Article("a", 2)])]','["a", "b"]'],['valeur([Article("stylo", 2, 7), ArticleSolde("cahier", 5, 4, 20)])','30.0']]};
X['y8b.1']={d:'def lire(nom):\n    pass\n\n\nprint(lire("notes.csv"))\n',f:{'notes.csv':'nom;matiere;note\nAna;python;15\nBob;python;9\nAna;fourier;12\nBob;fourier;absent\n\nChloé;python;18\n'},t:[['lire("notes.csv")','{"Ana": [15.0, 12.0], "Bob": [9.0], "Chloé": [18.0]}'],['moyennes({"Ana": [15.0, 12.0], "Bob": [9.0]})','{"Ana": 13.5, "Bob": 9.0}'],['classement({"Zoé": 12, "Ana": 12, "Bob": 15})','[("Bob", 15), ("Ana", 12), ("Zoé", 12)]']]};
X['y8b.2']={d:'import numpy as np\nvilles = ["Paris", "Lyon", "Nice"]\nT = np.array([[12., 15., 9., 11.],\n              [14., 18., 13., 10.],\n              [19., 21., 20., 22.]])\n\n',t:[['moy.tolist()','[11.75, 13.75, 20.5]'],['chaude','"Nice"'],['nb','5'],['ecart[2].tolist()','[-1.5, 0.5, -0.5, 1.5]'],['round(float(F[0, 0]), 1)','53.6']]};

S.y9={id:'y9',plus:1,src:'Ton TD5_2 en entier (décorateurs et masse-ressort), puis la partie 2 du TP5 et un exercice de classes du TD2, déjà vus : ceux-là, fais-les en temps limité. Pas de corrigé dans ton dossier : le code est de moi, et je l’ai exécuté.',no:R`<ul>
<li><b>Décorateur</b> : une fonction qui reçoit une fonction et en renvoie une autre. <code>@deco</code> au-dessus de <code>def f</code> veut dire <code>f = deco(f)</code>.</li>
<li><b>Tout laisser passer</b> : <code>def inner(*a, **k): return fonction(*a, **k)</code>.</li>
<li><b>Masse-ressort</b> : $m\,\gamma=-c\,v-k\,\Delta L\,\dfrac{\vec{BA'}}{\|BA'\|}$, puis à chaque pas $v\leftarrow v+\gamma\,\Delta t$ et $x\leftarrow x+v\,\Delta t$ (Euler).</li></ul>`,
ex:[
{n:'TD5_2, partie 1 : les décorateurs',min:25,
e:P(`
def mon_decorateur(fonction):
    def inner(*param, **param2):
        print("Action avant")
        fonction(*param, **param2)
        print("Action après")
    return inner

@mon_decorateur
def Affichage(v):
    print("Execution des instructions", v)`)+`<ol><li>Qu’affiche <code>Affichage([1, 2, 3, 4])</code> ?</li><li>On décore une fonction qui renvoie un nombre avec <code>mon_decorateur</code>. Quel est le problème ?</li><li>Créer un décorateur <code>chrono</code> qui affiche le temps d’exécution de toute fonction décorée, et renvoie son résultat. Utiliser <code>time.time()</code>.</li><li>Créer un décorateur <code>compteur</code> qui compte les appels dans <code>f.appels</code>.</li></ol>`+ed('y9.0'),
c:`<p><b>1.</b> Trois lignes : <code>Action avant</code>, <code>Execution des instructions [1, 2, 3, 4]</code>, <code>Action après</code>.</p><p><b>2.</b> <code>inner</code> appelle la fonction, mais ne renvoie pas son résultat : on obtient toujours <code>None</code>.</p>`+P(`
import time

def chrono(fonction):
    def inner(*param, **param2):
        debut = time.time()
        resultat = fonction(*param, **param2)
        print(f"{fonction.__name__} : {time.time() - debut:.4f} s")
        return resultat
    return inner


def compteur(fonction):
    def inner(*param, **param2):
        inner.appels += 1
        return fonction(*param, **param2)
    inner.appels = 0
    return inner


@chrono
def somme(n):
    return sum(range(n))


@compteur
def double(x):
    return 2 * x`)+`<p>Pour aller plus loin : <code>time.perf_counter()</code> est plus précis que <code>time.time()</code>. Et <code>import cProfile</code> puis <code>cProfile.run("somme(10**6)")</code> donne le temps de chaque fonction.</p><p><b>Le piège.</b> <code>return inner</code>, sans parenthèses : on renvoie la fonction, on ne l’appelle pas.</p>`},
{n:'TD5_2, partie 2 : masse-ressort',min:35,
e:R`<p>Un ressort et un amortisseur relient $A=(0,0,0)$, fixe, à $B$, libre, au repos en $(0,-1,0)$. $B$ porte une masse $m$. On néglige la pesanteur. On tire $B$ jusqu’en $(0,-1{,}1,0)$, puis on le lâche.</p>`+P(`
import numpy as np
p0 = np.array([0., 0., 0.])     # extrémité fixe
p1 = np.array([0., -1., 0.])    # extrémité libre, au repos
m, k, amort = 1.0, 0.1, 0.1     # masse, raideur, amortissement
deltat, time_sim = 1.0, 50      # pas de temps, durée`)+R`<ol><li>Écrire <code>simule(m, k, amort, deltat, time_sim)</code>, qui renvoie la liste des temps et celle des allongements. À chaque pas : $m\vec\gamma=-c\,\vec v+\vec F$, où $\vec F$ est la force du ressort, qui ramène vers la longueur de repos.</li><li>Tracer l’allongement en fonction du temps.</li><li>Que change-t-on en prenant <code>deltat = 0.1</code> ? Et <code>amort = 0</code> avec <code>deltat = 1</code> ?</li></ol>`+ed('y9.1'),
c:P(`
import numpy as np

def simule(m=1.0, k=0.1, amort=0.1, deltat=1.0, time_sim=50):
    p0 = np.array([0., 0., 0.])
    repos = np.linalg.norm(np.array([0., -1., 0.]) - p0)
    p = np.array([0., -1.1, 0.])             # on a tiré de 0.1
    v = np.zeros(3)
    temps, allong = [0.0], [np.linalg.norm(p - p0) - repos]
    for i in range(1, int(round(time_sim / deltat)) + 1):
        d = p - p0
        L = np.linalg.norm(d)
        force = -k * (L - repos) * d / L     # le ressort ramène vers le repos
        gamma = (force - amort * v) / m
        v = v + gamma * deltat               # d'abord la vitesse…
        p = p + v * deltat                   # … puis la position
        temps.append(i * deltat)
        allong.append(np.linalg.norm(p - p0) - repos)
    return temps, allong


temps, allong = simule()`)+`<p>Pour tracer :</p>`+P(`
import matplotlib.pyplot as plt
plt.plot(temps, allong)
plt.xlabel("temps (s)")
plt.ylabel("allongement (m)")
plt.grid()
plt.show()`)+R`<p><b>Ce qu’on voit.</b> L’allongement part de 0,1 et oscille en diminuant : période $2\pi\sqrt{m/k}\approx20$ s, et amplitude en $e^{-\frac{c}{2m}t}$.</p>
<p><b>3.</b> Avec un pas de 0,1, la courbe est plus lisse et plus exacte. Sans amortissement, l’amplitude reste à peu près constante. C’est grâce à l’ordre du calcul : si on avançait la position avec l’<b>ancienne</b> vitesse (Euler explicite), l’amplitude grandirait à chaque tour, ce qui est faux.</p>
<p><b>Le piège.</b> Le signe : si $L>$ repos, la force doit ramener $B$ vers $A$, donc être opposée à $d$.</p>`},
EXR('y6a',1,{n:'TP5, partie 2, chronométré : normaliser et réduire des données',min:45}),
EXR('y4',0,{n:'TD2, exercice 4.1, chronométré : CompteBancaire',min:15})]};
X['y9.0']={d:'import time\n\ndef chrono(fonction):\n    pass\n\n\ndef compteur(fonction):\n    pass\n',t:[['chrono(lambda n: sum(range(n)))(5)','10'],['compteur(lambda x: 2 * x)(4)','8'],['compteur(abs).appels','0']]};
X['y9.1']={d:'import numpy as np\n\ndef simule(m=1.0, k=0.1, amort=0.1, deltat=1.0, time_sim=50):\n    pass\n\n\ntemps, allong = simule()\n',t:[['len(simule()[0])','51'],['round(float(simule()[1][0]), 3)','0.1'],['round(float(simule()[1][1]), 3)','0.09'],['bool(max(simule()[1][30:]) < 0.05)','True']]};

S.y12={id:'y12',plus:1,sans:1,src:'Exercice 4.2 de ton TD2, à refaire sans aide la veille de l’examen. Le code du corrigé est de moi, et je l’ai exécuté.',no:NC,ex:[EXR('y4',1,{n:'La classe Point3D, sans aide',min:30})]};
}
