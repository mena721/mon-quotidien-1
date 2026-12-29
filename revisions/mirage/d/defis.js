/* Révisions γ : défis Python, inventés par l'appli à partir des notions du cours (pas des annales).
   k clé · n nom · g niveau 1 à 3 · th thème · q énoncé · d code de départ · t vérifications [expression, attendu] · i indice · s solution · c explication
   Chaque solution est exécutée avec un vrai Python contre ses vérifications avant publication. */
(function(){
const R=String.raw,L=[];const d=(k,g,th,n,q,dep,t,i,s,c)=>L.push({k,g,th,n,q,d:dep,t,i,s,c});

d('pairs',1,'Boucles','Compter les pairs',R`Écris <code>nb_pairs(l)</code>, qui renvoie combien de nombres de la liste sont pairs.`,
`def nb_pairs(l):
    pass


print(nb_pairs([1, 2, 3, 4]))`,
[['nb_pairs([1, 2, 3, 4])','2'],['nb_pairs([])','0'],['nb_pairs([7, 9])','0'],['nb_pairs([0, -2, 5])','2']],
R`Un compteur à 0, une boucle, et <code>x % 2 == 0</code>.`,
`def nb_pairs(l):
    n = 0
    for x in l:
        if x % 2 == 0:
            n += 1
    return n`,R`En une ligne : <code>sum(1 for x in l if x % 2 == 0)</code>.`);

d('maxi',1,'Boucles','Le maximum, sans max',R`Écris <code>maxi(l)</code>, qui renvoie le plus grand nombre d’une liste non vide. Sans utiliser <code>max</code>.`,
`def maxi(l):
    pass


print(maxi([3, 9, 2]))`,
[['maxi([3, 9, 2])','9'],['maxi([5])','5'],['maxi([-4, -1, -7])','-1']],
R`Pars du premier élément, pas de 0 : la liste peut être toute négative.`,
`def maxi(l):
    m = l[0]
    for x in l:
        if x > m:
            m = x
    return m`,R`Partir de <code>m = 0</code> est l’erreur classique : avec des nombres négatifs, on renverrait 0.`);

d('moy',1,'Fonctions','Moyenne avec une valeur par défaut',R`Écris <code>moyenne(notes, vide=0)</code>. Elle renvoie la moyenne, ou <code>vide</code> si la liste est vide.`,
`def moyenne(notes, vide=0):
    pass


print(moyenne([12, 16]))`,
[['moyenne([12, 16])','14.0'],['moyenne([])','0'],['moyenne([], vide=None)','None'],['moyenne([10])','10.0']],
R`Une liste vide est fausse : <code>if not notes</code>.`,
`def moyenne(notes, vide=0):
    if not notes:
        return vide
    return sum(notes) / len(notes)`,R`Sans le test, on diviserait par 0.`);

d('inv',1,'Chaînes','Palindrome',R`Écris <code>palindrome(s)</code>, vrai si le mot se lit pareil dans les deux sens, sans tenir compte des majuscules.`,
`def palindrome(s):
    pass


print(palindrome("Kayak"))`,
[['palindrome("Kayak")','True'],['palindrome("python")','False'],['palindrome("")','True'],['palindrome("Ressasser")','True']],
R`<code>s.lower()</code>, puis <code>s[::-1]</code>.`,
`def palindrome(s):
    s = s.lower()
    return s == s[::-1]`,R`<code>return a == b</code> suffit : pas besoin de <code>if … return True</code>.`);

d('voy',1,'Chaînes','Compter les voyelles',R`Écris <code>voyelles(s)</code>, le nombre de voyelles (a, e, i, o, u, y), majuscules comprises.`,
`def voyelles(s):
    pass


print(voyelles("Fourier"))`,
[['voyelles("Fourier")','4'],['voyelles("AEIOUY")','6'],['voyelles("bcd")','0']],
R`<code>c in "aeiouy"</code> marche sur une chaîne.`,
`def voyelles(s):
    return sum(1 for c in s.lower() if c in "aeiouy")`,R`<code>sum(c in "aeiouy" for c in s.lower())</code> marche aussi : True compte pour 1.`);

d('carres',1,'Compréhensions','Carrés des impairs',R`Écris <code>carres_impairs(n)</code>, la liste des carrés des nombres impairs de 1 à n compris. Avec une compréhension.`,
`def carres_impairs(n):
    pass


print(carres_impairs(7))`,
[['carres_impairs(7)','[1, 9, 25, 49]'],['carres_impairs(0)','[]'],['carres_impairs(2)','[1]']],
R`<code>range(1, n + 1)</code>, car la fin est exclue.`,
`def carres_impairs(n):
    return [x**2 for x in range(1, n + 1) if x % 2 == 1]`,R`Ou <code>range(1, n + 1, 2)</code>, sans le <code>if</code>.`);

d('freq',1,'Dictionnaires','Compter les lettres',R`Écris <code>frequences(mot)</code>, un dictionnaire qui donne le nombre de fois où chaque lettre apparaît.`,
`def frequences(mot):
    pass


print(frequences("papa"))`,
[['frequences("papa")','{"p": 2, "a": 2}'],['frequences("")','{}'],['frequences("abca")["a"]','2']],
R`<code>d[c] = d.get(c, 0) + 1</code>`,
`def frequences(mot):
    d = {}
    for c in mot:
        d[c] = d.get(c, 0) + 1
    return d`,R`<code>get</code> évite de tester si la clé existe déjà.`);

d('uniq',1,'Ensembles','Sans doublon, dans l’ordre',R`Écris <code>uniques(l)</code>, la liste sans doublon, en gardant l’ordre d’apparition.`,
`def uniques(l):
    pass


print(uniques([3, 1, 3, 2, 1]))`,
[['uniques([3, 1, 3, 2, 1])','[3, 1, 2]'],['uniques([])','[]'],['uniques(["b", "a", "b"])','["b", "a"]']],
R`Un ensemble <code>vus</code> pour ce qu’on a déjà rencontré, et une liste pour le résultat.`,
`def uniques(l):
    vus, r = set(), []
    for x in l:
        if x not in vus:
            vus.add(x)
            r.append(x)
    return r`,R`<code>list(set(l))</code> enlève les doublons, mais ne garantit pas l’ordre.`);

d('fizz',1,'Boucles','FizzBuzz',R`Écris <code>fizz(n)</code>, la liste de 1 à n où les multiples de 3 deviennent <code>"Fizz"</code>, ceux de 5 <code>"Buzz"</code>, et ceux des deux <code>"FizzBuzz"</code>.`,
`def fizz(n):
    pass


print(fizz(15))`,
[['fizz(5)','[1, 2, "Fizz", 4, "Buzz"]'],['fizz(15)[-1]','"FizzBuzz"'],['fizz(0)','[]']],
R`Teste d’abord le cas « multiple de 15 ».`,
`def fizz(n):
    r = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            r.append("FizzBuzz")
        elif i % 3 == 0:
            r.append("Fizz")
        elif i % 5 == 0:
            r.append("Buzz")
        else:
            r.append(i)
    return r`,R`Si on teste 3 avant 15, on n’affiche jamais FizzBuzz : l’ordre des tests compte.`);

d('trimat',2,'Tri','Classer les étudiants',R`<code>notes</code> est un dictionnaire nom → note. Écris <code>classement(notes)</code>, la liste des noms de la meilleure note à la moins bonne. En cas d’égalité, par ordre alphabétique.`,
`def classement(notes):
    pass


print(classement({"Ana": 12, "Bob": 17, "Eva": 12}))`,
[['classement({"Ana": 12, "Bob": 17, "Eva": 12})','["Bob", "Ana", "Eva"]'],['classement({"Zoé": 9, "Ali": 9})','["Ali", "Zoé"]'],['classement({})','[]']],
R`<code>key</code> peut renvoyer un couple : d’abord moins la note, puis le nom.`,
`def classement(notes):
    return sorted(notes, key=lambda nom: (-notes[nom], nom))`,R`Les couples se comparent élément par élément. Le signe moins met les grandes notes devant.`);

d('aplat',2,'Compréhensions','Aplatir une matrice',R`Écris <code>aplatir(m)</code>, qui met tous les éléments d’une liste de listes dans une seule liste, puis <code>transposee(m)</code>, qui échange lignes et colonnes.`,
`def aplatir(m):
    pass


def transposee(m):
    pass


print(aplatir([[1, 2], [3, 4]]))`,
[['aplatir([[1, 2], [3, 4]])','[1, 2, 3, 4]'],['aplatir([])','[]'],['transposee([[1, 2, 3], [4, 5, 6]])','[[1, 4], [2, 5], [3, 6]]']],
R`Pour aplatir : <code>[x for ligne in m for x in ligne]</code>. Pour transposer : une colonne par indice j.`,
`def aplatir(m):
    return [x for ligne in m for x in ligne]


def transposee(m):
    return [[ligne[j] for ligne in m] for j in range(len(m[0]))]`,R`Dans une double compréhension, les <code>for</code> se lisent de gauche à droite, comme des boucles imbriquées.`);

d('invd',2,'Dictionnaires','Retourner un dictionnaire',R`Écris <code>inverse(d)</code>. Chaque valeur devient une clé, avec la liste des anciennes clés. <code>{"a": 1, "b": 1}</code> donne <code>{1: ["a", "b"]}</code>.`,
`def inverse(d):
    pass


print(inverse({"a": 1, "b": 2, "c": 1}))`,
[['inverse({"a": 1, "b": 2, "c": 1})','{1: ["a", "c"], 2: ["b"]}'],['inverse({})','{}']],
R`<code>r.setdefault(v, [])</code> crée la liste si elle manque, et la renvoie.`,
`def inverse(d):
    r = {}
    for k, v in d.items():
        r.setdefault(v, []).append(k)
    return r`,R`Plusieurs clés peuvent avoir la même valeur, d’où les listes.`);

d('fact',2,'Récursivité','Factorielle et Fibonacci',R`Écris <code>fact(n)</code> et <code>fibo(n)</code> de façon récursive, avec <code>fibo(0) = 0</code> et <code>fibo(1) = 1</code>.`,
`def fact(n):
    pass


def fibo(n):
    pass


print(fact(5), fibo(10))`,
[['fact(5)','120'],['fact(0)','1'],['fibo(10)','55'],['fibo(1)','1'],['fibo(0)','0']],
R`Écris le cas d’arrêt en premier.`,
`def fact(n):
    if n <= 1:
        return 1
    return n * fact(n - 1)


def fibo(n):
    if n < 2:
        return n
    return fibo(n - 1) + fibo(n - 2)`,R`Sans cas d’arrêt : <code>RecursionError</code>. Cette version de <code>fibo</code> recalcule beaucoup : elle est lente dès n = 35.`);

d('prem',2,'Boucles','Nombres premiers',R`Écris <code>premier(n)</code>, puis <code>premiers(n)</code>, la liste des nombres premiers jusqu’à n compris.`,
`def premier(n):
    pass


def premiers(n):
    pass


print(premiers(20))`,
[['premier(1)','False'],['premier(2)','True'],['premier(49)','False'],['premier(97)','True'],['premiers(20)','[2, 3, 5, 7, 11, 13, 17, 19]']],
R`Il suffit d’essayer les diviseurs jusqu’à la racine de n.`,
`def premier(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True


def premiers(n):
    return [x for x in range(2, n + 1) if premier(x)]`,R`<code>d * d &lt;= n</code>, avec le égal : sinon 49 passe pour premier.`);

d('dicho',2,'Algorithmes','Recherche dichotomique',R`<code>l</code> est triée. Écris <code>cherche(l, x)</code>, qui renvoie l’indice de x, ou −1 s’il n’y est pas. À chaque tour, on coupe la zone en deux.`,
`def cherche(l, x):
    pass


print(cherche([1, 4, 6, 9, 12], 9))`,
[['cherche([1, 4, 6, 9, 12], 9)','3'],['cherche([1, 4, 6, 9, 12], 1)','0'],['cherche([1, 4, 6, 9, 12], 5)','-1'],['cherche([], 3)','-1'],['cherche(list(range(0, 1000, 2)), 998)','499']],
R`Deux bornes <code>a</code> et <code>b</code>, le milieu <code>m = (a + b) // 2</code>, et on continue tant que <code>a &lt;= b</code>.`,
`def cherche(l, x):
    a, b = 0, len(l) - 1
    while a <= b:
        m = (a + b) // 2
        if l[m] == x:
            return m
        if l[m] < x:
            a = m + 1
        else:
            b = m - 1
    return -1`,R`Le <code>+ 1</code> et le <code>- 1</code> évitent la boucle sans fin.`);

d('tri',2,'Algorithmes','Tri à bulles',R`Écris <code>tri_bulles(l)</code>, qui renvoie une nouvelle liste triée. La liste de départ ne doit pas changer. Sans <code>sort</code> ni <code>sorted</code>.`,
`def tri_bulles(l):
    pass


print(tri_bulles([3, 1, 2]))`,
[['tri_bulles([3, 1, 2])','[1, 2, 3]'],['tri_bulles([])','[]'],['(lambda a: (tri_bulles(a), a)[1])([2, 1])','[2, 1]','la liste de départ ne change pas'],['tri_bulles([5, 5, 1])','[1, 5, 5]']],
R`Commence par une copie : <code>l = l[:]</code>. Puis on échange deux voisins mal rangés.`,
`def tri_bulles(l):
    l = l[:]
    n = len(l)
    for i in range(n):
        for j in range(n - i - 1):
            if l[j] > l[j + 1]:
                l[j], l[j + 1] = l[j + 1], l[j]
    return l`,R`Après i passages, les i plus grands sont déjà à leur place, d’où <code>n - i - 1</code>.`);

d('gen',2,'Générateurs','Un générateur de paquets',R`Écris le générateur <code>paquets(l, n)</code>, qui donne la liste par morceaux de n éléments. Le dernier peut être plus court.`,
`def paquets(l, n):
    pass


print(list(paquets([1, 2, 3, 4, 5], 2)))`,
[['list(paquets([1, 2, 3, 4, 5], 2))','[[1, 2], [3, 4], [5]]'],['next(paquets("abcd", 3))','"abc"'],['list(paquets([], 2))','[]'],['type(paquets([1], 1)).__name__','"generator"']],
R`<code>range(0, len(l), n)</code> donne les débuts, et une tranche peut dépasser la fin sans erreur.`,
`def paquets(l, n):
    for i in range(0, len(l), n):
        yield l[i:i + n]`,R`<code>yield</code> suffit à en faire un générateur : rien n’est calculé avant qu’on le demande.`);

d('exc',2,'Exceptions','Lire des nombres sans planter',R`Écris <code>nombres(textes)</code>, la liste des valeurs converties en <code>float</code>. Ce qui n’est pas un nombre est ignoré. Une virgule compte comme un point.`,
`def nombres(textes):
    pass


print(nombres(["12", "abc", "3,5"]))`,
[['nombres(["12", "abc", "3,5"])','[12.0, 3.5]'],['nombres(["", "7"])','[7.0]'],['nombres([])','[]']],
R`<code>float("abc")</code> lève <code>ValueError</code>. Le <code>try</code> va dans la boucle.`,
`def nombres(textes):
    r = []
    for t in textes:
        try:
            r.append(float(t.replace(",", ".")))
        except ValueError:
            pass
    return r`,R`Si le <code>try</code> entoure toute la boucle, on s’arrête à la première erreur.`);

d('cesar',2,'Chaînes','Code de César',R`Écris <code>cesar(s, n)</code>, qui décale chaque lettre minuscule de n places dans l’alphabet. Après z, on revient à a. Le reste ne change pas.`,
`def cesar(s, n):
    pass


print(cesar("abc xyz", 3))`,
[['cesar("abc xyz", 3)','"def abc"'],['cesar("python!", 0)','"python!"'],['cesar(cesar("fourier", 5), -5)','"fourier"']],
R`<code>ord("a")</code> donne le code de la lettre, <code>chr</code> fait l’inverse, et <code>% 26</code> fait le tour.`,
`def cesar(s, n):
    r = ""
    for c in s:
        if "a" <= c <= "z":
            r += chr((ord(c) - ord("a") + n) % 26 + ord("a"))
        else:
            r += c
    return r`,R`En Python, <code>-2 % 26</code> vaut 24 : le décalage négatif marche tout seul.`);

d('compte',2,'Classes','Une classe Compte',R`Écris la classe <code>Compte</code>, avec <code>solde</code> (0 au départ), <code>deposer(x)</code> et <code>retirer(x)</code>. Un retrait trop grand lève <code>ValueError</code>. <code>print(c)</code> affiche <code>Solde : 50</code>.`,
`class Compte:
    pass


c = Compte()`,
[['(lambda c: (c.deposer(80), c.retirer(30), c.solde)[2])(Compte())','50','dépôt de 80, retrait de 30'],['_leve(lambda: Compte().retirer(1))','"ValueError"'],['(lambda c: (c.deposer(50), str(c))[1])(Compte())','"Solde : 50"','str(c)'],['(lambda a, b: (a.deposer(5), b.solde)[1])(Compte(), Compte())','0','deux comptes sont indépendants']],
R`<code>__init__</code> crée <code>self.solde</code>, et <code>__str__</code> renvoie le texte (sans l’afficher).`,
`class Compte:
    def __init__(self):
        self.solde = 0

    def deposer(self, x):
        self.solde += x

    def retirer(self, x):
        if x > self.solde:
            raise ValueError("solde insuffisant")
        self.solde -= x

    def __str__(self):
        return f"Solde : {self.solde}"


c = Compte()`,R`<code>solde</code> va dans <code>__init__</code>, avec <code>self</code> : c’est une variable propre à chaque compte.`);

d('newton',2,'Maths','La méthode de Newton',R`Écris <code>newton(f, df, x, eps=1e-10)</code>. On répète <code>x = x - f(x) / df(x)</code> jusqu’à ce que deux valeurs de suite soient à moins de <code>eps</code>.`,
`def newton(f, df, x, eps=1e-10):
    pass


print(newton(lambda x: x**2 - 2, lambda x: 2 * x, 1))`,
[['abs(newton(lambda x: x**2 - 2, lambda x: 2 * x, 1) - 2**0.5) < 1e-9','True','racine de 2'],['abs(newton(lambda x: x**3 - 27, lambda x: 3 * x**2, 5) - 3) < 1e-9','True','racine cubique de 27'],['abs(newton(lambda x: x**2 - 2, lambda x: 2 * x, -1) + 2**0.5) < 1e-9','True','en partant de -1']],
R`Garde l’ancienne valeur, calcule la nouvelle, compare avec <code>abs</code>.`,
`def newton(f, df, x, eps=1e-10):
    while True:
        y = x - f(x) / df(x)
        if abs(y - x) < eps:
            return y
        x = y`,R`C’est exactement le chapitre 1 de méthodes numériques.`);

d('euler',2,'Maths','La méthode d’Euler',R`Écris <code>euler(f, y0, a, b, n)</code>, la liste des n + 1 valeurs approchées de la solution de y’ = f(t, y) entre a et b.`,
`def euler(f, y0, a, b, n):
    pass


print(euler(lambda t, y: y, 1, 0, 1, 4))`,
[['euler(lambda t, y: y, 1, 0, 1, 2)','[1, 1.5, 2.25]'],['len(euler(lambda t, y: -y, 1, 0, 2, 10))','11'],['euler(lambda t, y: 2 * t, 0, 0, 1, 2)','[0, 0.0, 0.5]']],
R`<code>h = (b - a) / n</code>, puis <code>y + h * f(t, y)</code>. Pense à faire avancer t.`,
`def euler(f, y0, a, b, n):
    h = (b - a) / n
    t, y = a, y0
    r = [y0]
    for i in range(n):
        y = y + h * f(t, y)
        t = t + h
        r.append(y)
    return r`,R`On calcule y avec l’ancien t. Si t avance avant, le résultat est faux dès que f dépend de t.`);

d('trap',2,'Maths','Trapèzes',R`Écris <code>trapezes(f, a, b, n)</code>, l’intégrale approchée de f entre a et b avec n intervalles.`,
`def trapezes(f, a, b, n):
    pass


print(trapezes(lambda x: x**2, 0, 1, 100))`,
[['trapezes(lambda x: 3 * x + 1, 0, 2, 1)','8.0'],['trapezes(lambda x: x**2, 0, 2, 2)','3.0'],['abs(trapezes(lambda x: x**2, 0, 1, 1000) - 1/3) < 1e-6','True','proche de 1/3 avec n = 1000']],
R`Les extrémités comptent pour moitié, les points du milieu en entier.`,
`def trapezes(f, a, b, n):
    h = (b - a) / n
    s = (f(a) + f(b)) / 2
    for i in range(1, n):
        s += f(a + i * h)
    return h * s`,R`Exact pour une droite, même avec un seul intervalle : son degré de précision est 1.`);

d('dec',3,'Fonctions','Un décorateur qui compte',R`Écris le décorateur <code>compte</code>. La fonction décorée garde son résultat, et <code>f.appels</code> donne le nombre d’appels.`,
`def compte(f):
    pass


@compte
def carre(x):
    return x**2


carre(2)
carre(3)
print(carre.appels)`,
[['carre(4)','16'],['(lambda g: (g(1), g(2), g.appels)[2])(compte(lambda x: x))','2','deux appels'],['compte(lambda a, b=1: a + b)(2, b=5)','7','arguments nommés']],
R`Une fonction dans la fonction, qui prend <code>*args, **kwargs</code>. On peut ranger un attribut sur une fonction.`,
`def compte(f):
    def g(*args, **kwargs):
        g.appels += 1
        return f(*args, **kwargs)
    g.appels = 0
    return g


@compte
def carre(x):
    return x**2


carre(2)
carre(3)
print(carre.appels)`,R`<code>@compte</code> revient à écrire <code>carre = compte(carre)</code>.`);

d('point',3,'Classes','Additionner des vecteurs',R`Écris la classe <code>Vecteur(x, y)</code> avec <code>+</code>, <code>*</code> par un nombre, <code>==</code>, et <code>abs(v)</code> pour la norme.`,
`class Vecteur:
    def __init__(self, x, y):
        self.x = x
        self.y = y


print(Vecteur(1, 2).x)`,
[['Vecteur(1, 2) + Vecteur(3, 4) == Vecteur(4, 6)','True'],['Vecteur(1, 2) * 3 == Vecteur(3, 6)','True'],['abs(Vecteur(3, 4))','5.0'],['Vecteur(1, 2) == Vecteur(2, 1)','False']],
R`Les méthodes <code>__add__</code>, <code>__mul__</code>, <code>__eq__</code> et <code>__abs__</code>. Les deux premières renvoient un nouveau Vecteur.`,
`class Vecteur:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, v):
        return Vecteur(self.x + v.x, self.y + v.y)

    def __mul__(self, k):
        return Vecteur(self.x * k, self.y * k)

    def __eq__(self, v):
        return self.x == v.x and self.y == v.y

    def __abs__(self):
        return (self.x**2 + self.y**2) ** 0.5`,R`Sans <code>__eq__</code>, <code>==</code> compare l’identité des objets : deux vecteurs égaux seraient différents.`);

d('herit',3,'Classes','Héritage et super()',R`<code>Forme</code> est donnée. Écris <code>Rectangle(l, h)</code>, puis <code>Carre(c)</code> qui hérite de Rectangle. <code>aire()</code> n’est écrite qu’une fois.`,
`class Forme:
    def __init__(self, nom):
        self.nom = nom

    def aire(self):
        return 0

    def __str__(self):
        return f"{self.nom} d'aire {self.aire()}"


# à toi : Rectangle, puis Carre`,
[['str(Rectangle(2, 3))','"Rectangle d\'aire 6"'],['str(Carre(4))','"Carré d\'aire 16"'],['isinstance(Carre(1), Rectangle)','True'],['"aire" in vars(Carre)','False','aire() n’est pas réécrite dans Carre']],
R`<code>super().__init__("Rectangle")</code>. Pour le carré : appelle l’init de Rectangle avec c deux fois, puis change le nom.`,
`class Forme:
    def __init__(self, nom):
        self.nom = nom

    def aire(self):
        return 0

    def __str__(self):
        return f"{self.nom} d'aire {self.aire()}"


class Rectangle(Forme):
    def __init__(self, l, h):
        super().__init__("Rectangle")
        self.l = l
        self.h = h

    def aire(self):
        return self.l * self.h


class Carre(Rectangle):
    def __init__(self, c):
        super().__init__(c, c)
        self.nom = "Carré"`,R`<code>__str__</code> de Forme appelle la bonne méthode <code>aire</code> : celle de l’objet réel.`);

d('fus',3,'Algorithmes','Tri fusion',R`Écris <code>fusion(a, b)</code>, qui réunit deux listes triées, puis <code>tri_fusion(l)</code>, récursif. Sans <code>sort</code> ni <code>sorted</code>.`,
`def fusion(a, b):
    pass


def tri_fusion(l):
    pass


print(tri_fusion([5, 2, 9, 1]))`,
[['fusion([1, 4], [2, 3, 7])','[1, 2, 3, 4, 7]'],['fusion([], [1])','[1]'],['tri_fusion([5, 2, 9, 1])','[1, 2, 5, 9]'],['tri_fusion([])','[]'],['tri_fusion([3, 3, 1])','[1, 3, 3]']],
R`Deux indices i et j avancent dans a et b. À la fin, on ajoute ce qui reste : <code>a[i:] + b[j:]</code>.`,
`def fusion(a, b):
    r, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            r.append(a[i])
            i += 1
        else:
            r.append(b[j])
            j += 1
    return r + a[i:] + b[j:]


def tri_fusion(l):
    if len(l) <= 1:
        return l[:]
    m = len(l) // 2
    return fusion(tri_fusion(l[:m]), tri_fusion(l[m:]))`,R`Bien plus rapide que le tri à bulles sur une grande liste : n log n au lieu de n².`);

d('json',3,'Fichiers','Résumer un JSON',R`<code>ventes.json</code> contient une liste de ventes. Écris <code>totaux(nom)</code>, qui lit le fichier et renvoie le total de <code>prix × qte</code> par produit.`,
`import json

with open("ventes.json", encoding="utf-8") as f:
    print(f.read())


def totaux(nom):
    pass


print(totaux("ventes.json"))`,
[['totaux("ventes.json")','{"stylo": 9, "cahier": 8}'],['_leve(lambda: totaux("absent.json"))','"FileNotFoundError"']],
R`<code>json.load(f)</code> donne une liste de dictionnaires.`,
`import json


def totaux(nom):
    with open(nom, encoding="utf-8") as f:
        ventes = json.load(f)
    r = {}
    for v in ventes:
        r[v["produit"]] = r.get(v["produit"], 0) + v["prix"] * v["qte"]
    return r`,R`<code>with</code> ferme le fichier même en cas d’erreur. Un fichier absent lève <code>FileNotFoundError</code> : inutile de le cacher.`);
L.at(-1).f={'ventes.json':'[{"produit": "stylo", "prix": 2, "qte": 3},\n {"produit": "cahier", "prix": 4, "qte": 2},\n {"produit": "stylo", "prix": 3, "qte": 1}]'};

d('cycle',3,'Algorithmes','Trouver un cycle',R`<code>g</code> donne pour chaque transaction celle qu’elle attend : <code>{"T1": "T2", "T2": "T1"}</code>. Écris <code>interblocage(g)</code>, vrai s’il y a un cycle.`,
`def interblocage(g):
    pass


print(interblocage({"T1": "T2", "T2": "T1"}))`,
[['interblocage({"T1": "T2", "T2": "T1"})','True'],['interblocage({"T1": "T2", "T2": "T3"})','False'],['interblocage({"T1": "T2", "T2": "T3", "T3": "T2"})','True'],['interblocage({})','False']],
R`Depuis chaque sommet, on suit les flèches en notant ce qu’on a vu. Si on retombe sur un sommet déjà vu, c’est un cycle.`,
`def interblocage(g):
    for depart in g:
        vus, x = set(), depart
        while x in g:
            if x in vus:
                return True
            vus.add(x)
            x = g[x]
    return False`,R`C’est le graphe d’attente du cours de bases de données.`);

d('memo',3,'Dictionnaires','Fibonacci rapide',R`Écris <code>fibo(n)</code> qui garde les résultats déjà calculés. <code>fibo(200)</code> doit répondre tout de suite.`,
`def fibo(n):
    pass


print(fibo(50))`,
[['fibo(10)','55'],['fibo(50)','12586269025'],['fibo(200)','280571172992510140037611932413038677189525'],['fibo(0)','0']],
R`Un dictionnaire <code>memo</code>, ou simplement deux variables qui avancent dans une boucle.`,
`def fibo(n):
    a, b = 0, 1
    for i in range(n):
        a, b = b, a + b
    return a`,R`Les deux affectations se font en même temps : pas besoin de variable temporaire. Avec <code>@functools.lru_cache</code>, la version récursive devient rapide aussi.`);

window.DEFIS=L;
})();
