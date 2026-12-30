/* Suite de jours.js : version courte des vacances, du 24 décembre au 3 janvier (même format).
   py(…) = bloc de code ; poutre(…) = schéma de poutre. src dit toujours d'où vient l'exercice et le corrigé. */
{
const R=String.raw;
const py=s=>'<pre tabindex="0">'+s.replace(/^\n+|\s+$/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</pre>';
/* L = longueur ; o = {enc: encastrée à gauche, P:[[x,texte]] forces vers le bas, I:[[x,texte]] force à 45° vers le bas et la gauche, Q:[[x0,x1,texte]] charges réparties, M:[[x,texte]] moments, pts:[[x,nom]]} */
const poutre=(L,o)=>{const X=x=>24+x/L*250,y=84;let g='';
  const fl=(x,h)=>`<path d="M${X(x)} ${y-h}V${y-3}m-4 -7l4 7l4 -7" fill="none" stroke="var(--c,currentColor)" stroke-width="1.8"/>`;
  for(const[a,b,t]of o.Q||[]){const n=Math.max(3,Math.round((b-a)/L*14));g+=`<path d="M${X(a)} ${y-24}H${X(b)}" stroke="var(--c,currentColor)" stroke-width="1.8"/>`;for(let i=0;i<=n;i++)g+=fl(a+(b-a)*i/n,24);g+=`<text x="${(X(a)+X(b))/2}" y="${y-31}">${t}</text>`}
  /* charge en triangle, nulle en a et maximale en b ; J = force inclinée vers le bas et la droite */
  for(const[a,b,t]of o.TR||[]){g+=`<path d="M${X(a)} ${y-3}L${X(b)} ${y-34}" stroke="var(--c,currentColor)" stroke-width="1.8"/>`;for(let i=3;i<=12;i++)g+=fl(a+(b-a)*i/12,34*i/12);g+=`<text x="${X(b)}" y="${y-41}">${t}</text>`}
  for(const[x,t]of o.J||[])g+=`<path d="M${X(x)-26} ${y-40}L${X(x)-2} ${y-5}m1 -9l-1 9l-8 -4" fill="none" stroke="var(--c,currentColor)" stroke-width="1.8"/><text x="${X(x)-26}" y="${y-46}">${t}</text>`;
  for(const[x,t]of o.P||[])g+=fl(x,46)+`<text x="${X(x)}" y="${y-52}">${t}</text>`;
  for(const[x,t]of o.I||[])g+=`<path d="M${X(x)+36} ${y-39}L${X(x)+3} ${y-6}m1 -9l-1 9l9 -1" fill="none" stroke="var(--c,currentColor)" stroke-width="1.8"/><text x="${X(x)+34}" y="${y-46}">${t}</text>`;
  for(const[x,t]of o.M||[])g+=`<path d="M${X(x)+2} ${y-18}a18 18 0 0 1 0 36m7 -7l-7 7l8 3" fill="none" stroke="var(--c,currentColor)" stroke-width="1.8"/><text x="${X(x)+24}" y="${y+34}">${t}</text>`;
  g+=o.enc?`<path d="M${X(0)} ${y-24}V${y+24}M${X(0)} ${y-16}l-9 9m9 5l-9 9m9 5l-9 9" stroke="currentColor" stroke-width="1.6"/>`:(o.ap||[0,L]).map(x=>`<path d="M${X(x)} ${y+3}l-8 13h16z" fill="none" stroke="currentColor" stroke-width="1.6"/>`).join('');
  o.pts.forEach(([x,n],i)=>{g+=`<text x="${X(x)}" y="${y+48}" font-weight="700">${n}</text>`;if(i)g+=`<text x="${(X(x)+X(o.pts[i-1][0]))/2}" y="${y+48}" opacity=".7">${String(+(x-o.pts[i-1][0]).toFixed(2)).replace('.',',')} m</text>`});
  return`<svg viewBox="0 0 ${o.I?340:300} 140" role="img" aria-label="Schéma de la poutre"><path d="M${X(0)} ${y}H${X(L)}" stroke="currentColor" stroke-width="4"/><g fill="currentColor" font-size="11.5" text-anchor="middle" stroke="none">${g}</g></svg>`};
window.POUTRE=poutre;
/* diagrammes T et Mf de l'examen 2026, exercice 4 */
const DIAG=(()=>{const X=x=>30+x*62,T=v=>58-v*2.6,M=v=>126+v*5;let p='';for(let x=2;x<=4.001;x+=.1)p+=`L${X(x).toFixed(1)} ${M(-5*x*x+23.75*x-15).toFixed(1)}`;
  return`<svg viewBox="0 0 300 206" role="img" aria-label="Diagrammes de l’effort tranchant et du moment fléchissant"><g stroke="currentColor" opacity=".45"><path d="M30 58H284M30 126H284"/></g>
  <path d="M${X(0)} 58V${T(-8.75)}H${X(1)}V${T(-3.75)}H${X(2)}L${X(4)} ${T(16.25)}V58" fill="none" stroke="var(--c,currentColor)" stroke-width="2.2"/>
  <path d="M${X(0)} ${M(0)}L${X(1)} ${M(8.75)}${p}" fill="none" stroke="var(--c,currentColor)" stroke-width="2.2"/><path d="M${X(2.375)} 58V${M(13.2)}" stroke="currentColor" stroke-dasharray="3 3" opacity=".5"/>
  <g fill="currentColor" font-size="11"><text x="2" y="52">T</text><text x="0" y="122">Mf</text><text x="${X(0)+3}" y="${T(-8.75)+12}">−8,75</text><text x="${X(1)+3}" y="${T(-3.75)+13}">−3,75</text><text x="${X(4)-34}" y="${T(16.25)+4}">16,25</text><text x="${X(1)-24}" y="${M(8.75)+13}">8,75</text><text x="${X(2.375)-30}" y="${M(13.2)+13}">13,2 en x = 2,375</text></g></svg><p>Ici, $M_f$ est tracé vers le bas.</p>`})();

Object.assign(window.JOURS,{

'2026-12-24':{t:'Python : les bases, puis listes et chaînes',s:[
{id:'y1',src:'Exercices 1, 2, 7, 8, 10, 11 et 15 à 18 de ton TD1. Le TD n’a pas de corrigé : le code est de moi, et je l’ai exécuté.',
no:R`<h4>Variables et tests</h4>
<ul>
<li><b>Types</b> : <code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code>, <code>list</code>, <code>tuple</code>, <code>dict</code>, <code>set</code>. <code>input()</code> donne une <b>chaîne</b> : <code>int(input())</code> pour un entier.</li>
<li><b>Deux décimales</b> : <code>f"{v:.2f}"</code>.</li>
<li><b>Ternaire</b> : <code>x = A if condition else B</code>.</li>
<li><b>Division</b> : <code>/</code> donne un float, <code>//</code> le quotient, <code>%</code> le reste. Pair : <code>x % 2 == 0</code>.</li>
</ul>
<h4>Lire une fonction</h4>
<ul>
<li><code>a, b = b, a</code> échange deux valeurs.</li>
<li>Sans <code>return</code>, une fonction renvoie <code>None</code>.</li>
<li>Une liste, un dict ou un set se modifie <b>sur place</b>, même dans une fonction. Une chaîne ou un tuple, non.</li>
</ul>
<h4>Boucles et tranches</h4>
<ul>
<li><code>range(a, b, pas)</code> : b est <b>exclu</b>. Pour descendre, pas = −1.</li>
<li><code>print(x, end=" ")</code> n’ajoute pas de retour à la ligne.</li>
<li><code>l[i:j]</code> va de i à j exclu ; <code>l[::-1]</code> renverse ; <code>l[::k]</code> prend un élément sur k.</li>
<li><code>l1 + l2</code> colle deux listes ; <code>l * 3</code> répète la liste 3 fois.</li>
</ul>
<h4>Dictionnaires et ensembles</h4>
<ul>
<li><code>d = {"cle": valeur}</code> ; <code>d[k] = v</code> ajoute ou remplace ; <code>del d[k]</code> supprime.</li>
<li><code>k in d</code> teste les <b>clés</b>. Si la clé manque, <code>d[k]</code> plante et <code>d.get(k, 0)</code> renvoie 0.</li>
<li><code>{1, 2}</code> est un set ; <code>set(x)</code> en crée un à partir d’une liste, d’une chaîne ou d’un range. Pas de doublon, pas d’ordre. L’ensemble vide s’écrit <code>set()</code>.</li>
</ul>`,
ex:[
{n:'Variables et tests (exos 1, 2 et 11)',min:15,
e:`<ol><li>Affecter 6.892 à <code>temps</code> et 19.7 à <code>distance</code>. Afficher la vitesse, puis la même avec 2 décimales.</li>
<li>Calculer le maximum de deux nombres de trois façons : avec if/else, avec un if simple, avec un ternaire.</li>
<li>Lire un entier et afficher « pair » ou « impair ». Que se passe-t-il pour −5 ?</li></ol>`,
c:`<p><b>1.</b></p>${py(`temps, distance = 6.892, 19.7
vitesse = distance / temps
print(vitesse)
# 2.8583865351131746
print(f"{vitesse:.2f}")
# 2.86`)}
<p><b>2.</b></p>${py(`# a. if / else
if a > b:
    m = a
else:
    m = b

# b. un seul if
m = a
if b > m:
    m = b

# c. ternaire
m = a if a > b else b`)}
<p>Pour le minimum, on remplace <code>&gt;</code> par <code>&lt;</code>.</p>
<p><b>3.</b></p>${py(`x = int(input())
print("pair" if x % 2 == 0 else "impair")`)}
<p>En Python, <code>-5 % 2</code> vaut <b>1</b>, car le reste a le signe du diviseur. On affiche donc bien « impair ».</p>`},
{n:'Lire une fonction inconnue (exo 7)',min:10,
e:`<p>Que fait cette fonction ? La dérouler sur <code>[3, 1, 2]</code>. Que renvoie-t-elle ?</p>${py(`def mafonction(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n-i-1):
            if arr[j] > arr[j+1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]`)}`,
c:`<p>C’est le <b>tri à bulles</b>, dans l’ordre croissant. Il compare les voisins et les échange s’ils sont mal rangés. Après le tour i, les i+1 plus grands éléments sont à leur place à la fin.</p>
<ul><li>i = 0, j = 0 : 3 &gt; 1, échange, <code>[1, 3, 2]</code></li><li>i = 0, j = 1 : 3 &gt; 2, échange, <code>[1, 2, 3]</code></li><li>Ensuite, plus aucun échange.</li></ul>
<p>La fonction renvoie <b>None</b>, car il n’y a pas de <code>return</code> : elle modifie la liste sur place.</p>
<p class="pi">Le piège : <code>l = mafonction(l)</code> remplace la liste par None. C’est pareil avec <code>l = l.sort()</code>.</p>`},
{n:'Bonus facultatif : compte à rebours et tranches (exos 8 et 10)',min:15,
e:`<ol><li>Pour <code>start = 3</code>, afficher <code>3 2 1 GO!</code> sur une ligne.</li>
<li>Avec <code>my_list = [0, 1, 2, 3, 4]</code>, créer : <code>l1</code>, la liste suivie de la liste à l’envers ; <code>l2</code>, 3 fois les trois premiers éléments ; <code>l3</code>, les éléments dont l’indice est multiple de 3.</li></ol>`,
c:`<p><b>1.</b></p>${py(`for i in range(start, 0, -1):
    print(i, end=" ")
print("GO!")`)}
<p>La borne 0 est exclue : on s’arrête bien à 1.</p><p><b>2.</b></p>${py(`l1 = my_list + my_list[::-1]
# [0, 1, 2, 3, 4, 4, 3, 2, 1, 0]
l2 = my_list[:3] * 3
# [0, 1, 2, 0, 1, 2, 0, 1, 2]
l3 = my_list[::3]
# [0, 3]`)}`},
{n:'Bonus facultatif : dictionnaires et ensembles (exos 15 à 18)',min:20,
e:`<ol><li>Créer <code>my_dict</code> avec les clés "pi" (3.14), "mot" ("mot"), "nombre" (42) et "liste" ([1, 2, 3]).</li>
<li>Lire un mot. Si c’est une clé, afficher « &lt;mot&gt; vaut &lt;valeur&gt; dans my_dict », sinon « &lt;mot&gt; n’est pas une cle de my_dict ».</li>
<li>Ajouter la clé "hello" ("world"), mettre "nombre" à "0", supprimer "pi".</li>
<li>Créer les sets : s1 = 1, 2, 3 ; s2 = les caractères de "Hello World" ; s3 = les valeurs de <code>[10,20,30,40,10,2,40]</code> ; s4 = les entiers de 5 à 15 compris. Combien d’éléments ont s2 et s3 ?</li></ol>`,
c:`${py(`my_dict = {"pi": 3.14, "mot": "mot",
           "nombre": 42, "liste": [1, 2, 3]}

mot = input()
if mot in my_dict:
    v = my_dict[mot]
    print(f"{mot} vaut {v} dans my_dict")
else:
    print(f"{mot} n'est pas une cle de my_dict")

my_dict["hello"] = "world"
my_dict["nombre"] = "0"
del my_dict["pi"]          # ou my_dict.pop("pi")

s1 = {1, 2, 3}
s2 = set("Hello World")
s3 = set([10, 20, 30, 40, 10, 2, 40])
s4 = set(range(5, 16))`)}
<p><b>s2 a 8 éléments</b> : H, e, l, o, l’espace, W, r, d. <b>s3 en a 5</b> : 2, 10, 20, 30, 40.</p>
<p class="pi">Le piège : <code>range(5, 15)</code> s’arrête à 14. Pour avoir 15, il faut écrire 16.</p>`}
]},
{id:'y2',src:'Exercices 3, 4, 5, 6, 9, 12, 13 et 14 de ton TD1. Code écrit par moi et exécuté.',
no:R`<h4>Paramètres facultatifs</h4>
<ul>
<li><code>def f(a, b=None)</code> : b est facultatif. On teste avec <code>if b is None</code>. Ces paramètres se placent en dernier.</li>
<li>Appel nommé : <code>f(l, fin=3, debut=1)</code>, dans n’importe quel ordre.</li>
<li><b>Chercher un maximum</b> : partir du premier élément, parcourir, remplacer si on trouve plus grand.</li>
<li><code>l[a:b]</code> : de a à b exclu. <code>len(l)</code> : la longueur.</li>
</ul>
<h4>Listes, inverser, palindrome</h4>
<ul>
<li><code>for a, b in zip(l1, l2)</code> parcourt deux listes ensemble ; <code>for i, x in enumerate(l)</code> donne aussi l’indice.</li>
<li><code>append(x)</code> ajoute un élément, <code>extend([x, y])</code> en ajoute plusieurs.</li>
<li><code>s[::-1]</code> renverse une chaîne. Avec une boucle : partir de <code>""</code> et coller les lettres une par une.</li>
<li><b>Palindrome</b> : se lit pareil dans les deux sens.</li>
</ul>
<h4>Acronyme et comptages</h4>
<ul>
<li><code>s.split()</code> coupe aux espaces ; <code>"".join(l)</code> recolle ; <code>m[0]</code> est la première lettre.</li>
<li><code>s.upper()</code>, <code>s.lower()</code> : renvoient une <b>nouvelle</b> chaîne.</li>
<li><b>Compter</b> : <code>n = 0</code>, puis <code>n += 1</code> si la condition est vraie. Ou <code>s.count(c)</code>.</li>
<li><code>x in "abc"</code> teste si le caractère est dans la chaîne.</li>
<li><b>Compréhension</b> : <code>[f(x) for x in l if condition]</code>.</li>
<li>Guillemets dans une chaîne : <code>\"</code>.</li>
</ul>`,
ex:[
{n:'Paramètres facultatifs (exos 3 et 4)',min:20,
e:`<ol><li>Écrire <code>volBoite(x1, x2, x3)</code>, qu’on peut appeler avec 0 à 3 arguments : aucun → −1 ; un → cube ; deux → base carrée de côté x1 et hauteur x2 ; trois → pavé. À tester : <code>volBoite(5.2)</code> → 140.608 ; <code>volBoite(5.2, 3)</code> → 81.12 ; <code>volBoite(5.2, 3, 7.4)</code> → 115.44.</li>
<li>Écrire <code>eleMax(liste, debut, fin)</code>, le plus grand élément entre les indices debut et fin (exclu), tous deux facultatifs. Pour <code>serie = [9,3,6,1,7,5,4,8,2]</code> : <code>eleMax(serie)</code> → 9 ; <code>eleMax(serie, 2, 5)</code> → 7 ; <code>eleMax(serie, 2)</code> → 8 ; <code>eleMax(serie, fin=3, debut=1)</code> → 6.</li></ol>`,
c:`<p><b>1.</b></p>${py(`def volBoite(x1=None, x2=None, x3=None):
    if x1 is None:
        return -1
    if x2 is None:
        return x1 ** 3
    if x3 is None:
        return x1 ** 2 * x2
    return x1 * x2 * x3`)}
<p>On obtient bien 140.608, puis 81.12, puis 115.44 (à l’arrondi des floats près).</p><p><b>2.</b></p>${py(`def eleMax(liste, debut=0, fin=None):
    if fin is None:
        fin = len(liste)
    m = liste[debut]
    for x in liste[debut:fin]:
        if x > m:
            m = x
    return m`)}
<p class="pi">Le piège : <code>def eleMax(liste, debut=0, fin=len(liste))</code> ne marche pas. Le défaut est calculé à la définition, quand <code>liste</code> n’existe pas encore. D’où le <code>None</code>.</p>`},
{n:'Alterner deux listes, inverser, palindrome (exos 5, 6 et 9)',min:20,
e:`<ol><li>À partir de <code>t1 = [31, 28, 31, …]</code> et <code>t2 = ['Janvier', 'Février', …]</code>, renvoyer <code>['Janvier', 31, 'Février', 28, …]</code>.</li>
<li>Renvoyer une chaîne inversée : "zorglub" → "bulgroz". Le faire avec une boucle, puis avec une tranche.</li>
<li>Lire un mot et afficher « &lt;mot&gt; is palindrome » ou « &lt;mot&gt; is not palindrome ».</li></ol>`,
c:`${py(`def alterne(t1, t2):
    t3 = []
    for jours, mois in zip(t1, t2):
        t3.extend([mois, jours])
    return t3

def inverse(s):
    res = ""
    for c in s:
        res = c + res      # c se place DEVANT
    return res

def inverse2(s):
    return s[::-1]

mot = input()
if mot == mot[::-1]:
    print(mot, "is palindrome")
else:
    print(mot, "is not palindrome")`)}
<p>Avec <code>res = res + c</code>, on recopierait la chaîne à l’endroit.</p>`},
{n:'Acronyme et comptages (exos 12, 13 et 14)',min:20,
e:`<ol><li>"Société Nationale Chemin Fer" → SNCF ; "Train grande vitesse" → TGV.</li>
<li>Compter les apparitions du caractère <code>c</code> dans <code>chaine</code> et afficher <code>'e' apparaît 2 fois dans "Hi people"</code>.</li>
<li>Écrire <code>vowel_count(s)</code>, le nombre de voyelles (a, e, i, o, u, y, majuscules comprises).</li></ol>`,
c:`${py(`mots = phrase.split()
acronyme = "".join(m[0].upper() for m in mots)

nb = 0
for x in chaine:
    if x == c:
        nb += 1
# ou directement : nb = chaine.count(c)
print(f"'{c}' apparaît {nb} fois dans \\"{chaine}\\"")

def vowel_count(s):
    n = 0
    for x in s.lower():
        if x in "aeiouy":
            n += 1
    return n
# version courte :
# return sum(x in "aeiouy" for x in s.lower())`)}
<p><code>split()</code> sans argument gère aussi les espaces en double : <code>m[0]</code> ne plante jamais.</p>
<p>« é » n’est pas dans "aeiouy" : <code>vowel_count("été")</code> vaut 0. L’énoncé ne demande pas les accents.</p>`}
]}
]},

'2026-12-26':{t:'Structures : réactions et contraintes. Méthodes numériques : annale 2024',s:[
{id:'s1a',src:'Exercices de tes TD1 et TD2. Ces TD n’ont pas de corrigé : les calculs sont de moi, refaits par ordinateur.',
no:R`<h4>TD1 : réactions d’appui</h4>
<ul>
<li><b>Équilibre</b> : $\sum F_x=0$, $\sum F_y=0$, $\sum M_A=0$. Moment = force × distance ; un sens compte +, l’autre −.</li>
<li><b>Appuis</b> : appui simple = 1 réaction verticale ; articulation = 2 ($R_x$, $R_y$) ; encastrement = 3 ($R_x$, $R_y$, $M_A$).</li>
<li><b>Force inclinée de $\theta$</b> : $F\cos\theta$ à l’horizontale, $F\sin\theta$ à la verticale.</li>
<li><b>Charge répartie</b> $q$ sur $\ell$ : une force $q\ell$ placée au <b>milieu</b>.</li>
</ul>
<h4>TD2 : traction et compression</h4>
<ul>
<li>$\sigma=\dfrac NS$, $\ \sigma=E\varepsilon$, $\ \varepsilon=\dfrac{\Delta L}{L_0}$, donc $\Delta L=\dfrac{N\,L_0}{E\,S}$.</li>
<li><b>Sections</b> : disque $\dfrac{\pi D^2}4$ ; tube $\dfrac\pi4(D^2-d^2)$ ; rectangle $b\times h$.</li>
<li><b>Plusieurs tronçons</b> : $N$ = somme des forces à droite de la coupe, + si elles tirent, − si elles poussent. Puis on additionne les $\Delta L$.</li>
<li><b>Unités</b> : avec des N et des mm, on obtient des <b>MPa</b>. 1 GPa = 1000 MPa.</li>
<li><b>Résistance</b> : $\sigma\le\dfrac{\sigma_e}s$, avec $s$ le coefficient de sécurité.</li>
</ul>
<h4>TD2 : plaque percée</h4>
<ul>
<li><b>Section au niveau du trou</b> : largeur $h-d$ au lieu de $h$.</li>
<li><b>Contrainte réelle</b> : $\sigma_{max}=K_t\,\sigma_{nom}$, avec $\sigma_{nom}$ sur la <b>petite</b> section et $K_t$ lu sur l’abaque selon $d/h$.</li>
</ul>
<h4>Flexion (les exercices sont dans la séance « Examen de janvier 2026 »)</h4>
<ul>
<li>$\sigma_{max}=\dfrac{|M_f|_{max}\,y_{max}}{I_{Gz}}$, $\ T=-\dfrac{dM_f}{dx}$, et pour un rectangle $I_{Gz}=\dfrac{bh^3}{12}$.</li>
</ul>`,
ex:[
{n:'TD1, exercice 1 (a) : poutre encastrée',min:15,
e:R`<p>Poutre encastrée en $A$, de longueur 1 m. Une force de 5 kN vers le bas en $B$, et en $C$ une force de 2 kN inclinée à 45°, dirigée <b>vers le bas et vers la gauche</b>. Calculer les réactions en $A$.</p>${poutre(1,{enc:1,P:[[.4,'5 kN']],I:[[1,'2 kN, 45°']],pts:[[0,'A'],[.4,'B'],[1,'C']]})}`,
c:R`<p>On décompose la force en $C$ : $2\cos45°=2\sin45°=1{,}414$ kN. Elle vaut $-1{,}414$ sur $x$ et $-1{,}414$ sur $y$.</p>
<ul><li>$\sum F_x=0$ : $R_{Ax}-1{,}414=0$, donc $R_{Ax}=1{,}41$ kN.</li><li>$\sum F_y=0$ : $R_{Ay}-5-1{,}414=0$, donc $R_{Ay}=6{,}41$ kN.</li><li>$\sum M_A=0$ : $M_A-5\times0{,}4-1{,}414\times1=0$, donc $M_A=3{,}41$ kN·m.</li></ul>
<p>La composante horizontale passe par $A$ : elle ne crée pas de moment.</p>`},
{n:'TD1, exercice 1 (d) : poutre sur deux appuis',min:15,
e:R`<p>Calculer les réactions en $A$ et en $E$.</p>${poutre(4,{P:[[1,'2 kN'],[2,'5 kN']],Q:[[3,4,'4 kN/m']],pts:[[0,'A'],[1,'B'],[2,'C'],[3,'D'],[4,'E']]})}`,
c:R`<p>La charge répartie équivaut à $4\times1=4$ kN, placée à $x=3{,}5$ m.</p>
<ul><li>$\sum F_x=0$ : $R_{Ax}=0$.</li><li>$\sum M_A=0$ : $4R_E=2\times1+5\times2+4\times3{,}5=26$, donc $R_E=6{,}5$ kN.</li><li>$\sum F_y=0$ : $R_A=2+5+4-6{,}5=4{,}5$ kN.</li></ul>
<p class="pi">Pour vérifier, moment en $E$ : $4\times4{,}5=18$, et $2\times3+5\times2+4\times0{,}5=18$. C’est bon.</p>`},
{n:'TD2, exercice 1 : colonne creuse en compression',min:15,
e:R`<p>Une colonne creuse en acier a un diamètre extérieur de 350 mm et un diamètre intérieur de 300 mm. Elle supporte une compression de 2000 kN. $E=200$ GPa, hauteur initiale 5 m. Calculer la contrainte normale et le raccourcissement.</p>`,
c:R`<p><b>Section</b> :</p>$$S=\frac\pi4\big(350^2-300^2\big)=25\,525\ \text{mm}^2$$
<p><b>Contrainte</b> : $\sigma=\dfrac{2\,000\,000}{25\,525}=78{,}4$ MPa, en compression.</p>
<p><b>Raccourcissement</b> :</p>$$\Delta L=\frac{\sigma L_0}E=\frac{78{,}4\times5000}{200\,000}=1{,}96\ \text{mm}$$
<p class="pi">Le piège : $\frac\pi4(350-300)^2$ est faux. Il faut soustraire les <b>carrés</b>.</p>`},
{n:'TD2, exercice 2 : barre à plusieurs tronçons',min:25,
e:R`<p>Barre encastrée à gauche, $E=200$ GPa. Diamètre $D=27{,}64$ mm sur les 0,6 premiers mètres, puis $d=15{,}96$ mm sur 0,4 m. Trois forces horizontales :</p>
<ul><li>330 kN vers la <b>droite</b>, à 0,3 m de l’encastrement ;</li><li>200 kN vers la <b>gauche</b>, à 0,6 m (changement de section) ;</li><li>130 kN vers la <b>droite</b>, à l’extrémité (1 m).</li></ul><p>Déterminer la déformation totale de la barre.</p>`,
c:R`<p><b>1. Effort normal.</b> On coupe chaque tronçon et on additionne les forces situées à <b>droite</b> de la coupe.</p>
<ul><li>De 0,6 à 1 m : $N_3=130$ kN.</li><li>De 0,3 à 0,6 m : $N_2=130-200=-70$ kN (compression).</li><li>De 0 à 0,3 m : $N_1=130-200+330=260$ kN.</li></ul>
<p><b>2. Sections</b> : $S_D=\frac\pi4\,27{,}64^2=600$ mm² et $S_d=\frac\pi4\,15{,}96^2=200$ mm².</p>
<p><b>3. Allongements</b> $\Delta L=\dfrac{NL}{ES}$ :</p>
$$\begin{aligned}\Delta L_1&=\frac{260\,000\times300}{200\,000\times600}=0{,}65\ \text{mm}\\\Delta L_2&=\frac{-70\,000\times300}{200\,000\times600}=-0{,}175\ \text{mm}\\\Delta L_3&=\frac{130\,000\times400}{200\,000\times200}=1{,}30\ \text{mm}\end{aligned}$$
<p><b>Total</b> : $0{,}65-0{,}175+1{,}30=1{,}775$ mm. La barre s’allonge.</p>`},
{n:'TD2, exercice 3 : plaque percée',min:20,
e:R`<p>Plaque de largeur $h=20$ mm et d’épaisseur $e=6$ mm, percée d’un trou de diamètre $d=6$ mm, tirée avec $F=1200$ N.</p>
<ol><li>Contrainte $\sigma_1$ loin du trou ?</li><li>Contrainte $\sigma_2$ dans la section du trou ?</li><li>Contrainte réelle au bord du trou ? Quelques valeurs de l’abaque : $K_t\approx2{,}5$ pour $d/h=0{,}2$ ; $2{,}35$ pour $0{,}3$ ; $2{,}25$ pour $0{,}4$.</li></ol>`,
c:R`<p><b>1.</b> $S_1=20\times6=120$ mm², donc $\sigma_1=\dfrac{1200}{120}=10$ MPa.</p>
<p><b>2.</b> $S_2=(h-d)\,e=14\times6=84$ mm², donc $\sigma_2=\dfrac{1200}{84}=14{,}3$ MPa.</p>
<p><b>3.</b> $\dfrac dh=\dfrac6{20}=0{,}3$, donc $K_t\approx2{,}35$ et $\sigma_B=2{,}35\times14{,}3\approx33{,}6$ MPa.</p>
<p>La lecture sur l’abaque est approximative : entre 33 et 34 MPa, c’est juste.</p>
<p class="pi">Le piège : $K_t$ multiplie $\sigma_2$ (la petite section), pas $\sigma_1$.</p>`}
]},
{id:'m3a',src:'Question 3 de l’annale 2024 et deux exercices de tes feuilles de TD. Les exercices 1 et 2 de cette annale (quadrature, différences finies) ne font pas partie des chapitres 4 et 5 annoncés pour l’examen : le premier est en bonus.',
no:R`<h4>Lire le programme</h4>
<ul>
<li>$Y=\binom{y_1}{y_2}$ et $Y'=F(t,Y)$. <b>Euler</b> : $Y_{i+1}=Y_i+h\,F(t_i,Y_i)$, avec les <b>anciennes</b> valeurs pour toutes les composantes.</li>
<li><b>Python</b> : <code>y[i,:]</code> = ligne i = valeurs à $t_i$ ; <code>y[0]</code>, <code>y[1]</code> dans F = $y_1$, $y_2$. <code>N</code> pas donnent <code>N+1</code> lignes, et $h=\frac{b-a}N$.</li>
</ul>
<h4>Comparer à la vraie solution</h4>
<ul>
<li><b>Résoudre</b> : dériver une équation et y mettre l’autre. $x''=-x$ a pour solutions $A\cos t+B\sin t$ ; $A$ et $B$ viennent de $x(0)$ et $x'(0)$.</li>
<li>$x^2+y^2=1$ : cercle unité. Distance à l’origine : $\sqrt{x^2+y^2}$.</li>
<li>À l’inverse, $u''=g(t,u,u')$ devient un système avec $Y=\binom u{u'}$.</li>
</ul>
<h4>Schéma à 2 pas</h4>
<ul>
<li><b>Nyström</b> : $y_{i+2}=y_i+2h\,f(t_{i+1},y_{i+1})$. Il faut $y_0$ <b>et</b> $y_1$.</li>
<li><b>Heun</b>, pour $y_1$ : $y_{i+1}=y_i+\frac h2\big[f(t_i,y_i)+f(t_{i+1},y_i+hf(t_i,y_i))\big]$.</li>
</ul>
<h4>Bonus : formule de quadrature</h4>
<ul>
<li><b>Degré de précision $n$</b> : exacte pour $1,x,\dots,x^n$, mais pas pour $x^{n+1}$.</li>
<li>$\displaystyle\int_{-1}^1x^k\,dx=\frac2{k+1}$ si $k$ est pair, $0$ si $k$ est impair.</li>
<li><b>Passer de $[-1,1]$ à $[a,b]$</b> : $t=\frac{b-a}2x+\frac{a+b}2$, $dt=\frac{b-a}2dx$.</li>
</ul>`,
ex:[
{n:'Annale 2024, question 3 : lire un programme (2 points)',min:10,
e:`${py(`def Euler_Sys(a, b, N, alpha, F):
    h = (b-a)/float(N)
    t = np.zeros(N+1)
    y = np.zeros((N+1, 2))
    t[0] = a
    y[0,:] = alpha
    for i in range(N):
        y[i+1,:] = y[i,:] + h*F(t[i], y[i,:])
        t[i+1] = t[i] + h
    return y, t

def F(t, y):
    val_f = np.zeros((1,2))
    val_f[:,0] = y[1]
    val_f[:,1] = -y[0]
    return val_f

[y, t] = Euler_Sys(0, 3, 3, [1,0], F)
print("y = ", y)
print("t = ", t)`)}<ol><li>Donner la formule mathématique de F(t, y).</li><li>Quels résultats sont affichés ?</li></ol>`,
c:R`<p><b>1.</b> $F(t,Y)=\begin{pmatrix}y_2\\-y_1\end{pmatrix}$ avec $Y=\begin{pmatrix}y_1\\y_2\end{pmatrix}$.</p>
<p><b>2.</b> $h=\frac{3-0}3=1$, donc $Y_{i+1}=Y_i+F(Y_i)=(y_1+y_2,\;y_2-y_1)$.</p>
<ul><li>$Y_0=(1,0)$</li><li>$Y_1=(1+0,\;0-1)=(1,-1)$</li><li>$Y_2=(1-1,\;-1-1)=(0,-2)$</li><li>$Y_3=(0-2,\;-2-0)=(-2,-2)$</li></ul>
${py(`y =  [[ 1.  0.]
      [ 1. -1.]
      [ 0. -2.]
      [-2. -2.]]
t =  [0. 1. 2. 3.]`)}`},
{n:'TD 9-10, exercice V : comparer à la vraie solution',min:10,
e:R`<p>C’est le même système : $x'=y$, $y'=-x$, avec $x(0)=1$ et $y(0)=0$.</p><ol><li>Donner la solution exacte et la courbe décrite par $(x(t),y(t))$.</li><li>Montrer qu’avec Euler, la distance à l’origine augmente à chaque pas. À quoi ressemble la courbe obtenue ?</li></ol>`,
c:R`<p><b>1.</b> $x''=y'=-x$, avec $x(0)=1$ et $x'(0)=y(0)=0$. Donc $x(t)=\cos t$ et $y(t)=x'(t)=-\sin t$.</p>
<p>Comme $x^2+y^2=1$, la courbe est le <b>cercle unité</b>, parcouru dans le sens des aiguilles d’une montre.</p>
<p><b>2.</b> Avec $x_{i+1}=x_i+hy_i$ et $y_{i+1}=y_i-hx_i$ :</p>
$$\begin{aligned}x_{i+1}^2+y_{i+1}^2&=x_i^2+2hx_iy_i+h^2y_i^2\\&\quad+y_i^2-2hx_iy_i+h^2x_i^2\\&=(1+h^2)(x_i^2+y_i^2).\end{aligned}$$
<p>La distance à l’origine est multipliée par $\sqrt{1+h^2}>1$ à chaque pas : la courbe est une <b>spirale qui s’éloigne</b>. Avec $h=1$, on retrouve $1,\sqrt2,2,2\sqrt2$. Plus $h$ est petit, plus on reste près du cercle.</p>`},
{n:'TD 11-12, exercice I : un schéma à 2 pas à la main',min:10,
e:R`<p>On considère $y'=-y+t+1$ sur $[0,2]$, avec $y(0)=1$. Appliquer le schéma de Nyström à 2 pas avec $h=\frac12$. L’énoncé ne donne pas $y_1$ : le calculer avec Heun.</p>`,
c:R`<p><b>Démarrage</b>, avec $f(t,y)=-y+t+1$ : $f(0,1)=0$, la prédiction vaut $1$, et $f(\frac12,1)=\frac12$. Donc $y_1=1+\frac14\big(0+\frac12\big)=1{,}125$.</p>
<p><b>Nyström</b> : ici $2h=1$, donc $y_{i+2}=y_i+f(t_{i+1},y_{i+1})$.</p>
<ul><li>$y_2=1+(-1{,}125+1{,}5)=1{,}375$</li><li>$y_3=1{,}125+(-1{,}375+2)=1{,}75$</li><li>$y_4=1{,}375+(-1{,}75+2{,}5)=2{,}125$</li></ul>
<p>La solution exacte est $y(t)=t+e^{-t}$ : $1{,}107$ ; $1{,}368$ ; $1{,}723$ ; $2{,}135$. L’écart reste inférieur à 0,03.</p>`},
{n:'Bonus facultatif (hors chapitres 4 et 5) : annale 2024, exercice 1',min:25,
e:R`<p>On approche $\displaystyle\int_{-1}^1f(x)\,dx\approx c_1f(\alpha)+c_2f(\beta)$, avec $\alpha<\beta$.</p><ol><li>Trouver $\alpha,\beta,c_1,c_2$ pour que la formule soit exacte sur les polynômes de degré le plus élevé possible.</li><li>Quel est son degré de précision ?</li><li>En déduire une formule de degré de précision 3 sur $[a,b]$.</li></ol>`,
c:R`<p><b>1.</b> Quatre inconnues : on impose l’exactitude pour $1,x,x^2,x^3$.</p>
$$\begin{cases}c_1+c_2=2\\c_1\alpha+c_2\beta=0\\c_1\alpha^2+c_2\beta^2=\frac23\\c_1\alpha^3+c_2\beta^3=0\end{cases}$$
<p>On calcule (4) $-\,\alpha^2\times$(2) : $c_2\beta(\beta^2-\alpha^2)=0$. Or $c_2\ne0$, sinon (2) et (3) se contredisent. De même $\beta\neq0$, sinon (2) donne $c_1\alpha=0$ et (3) est impossible. Comme $\alpha<\beta$, il reste $\alpha=-\beta$. L’équation (2) donne $c_1=c_2=1$, et (3) donne $\beta^2=\frac13$.</p>
<p>Donc $c_1=c_2=1$, $\alpha=-\dfrac{\sqrt3}3$ et $\beta=\dfrac{\sqrt3}3$.</p>
<p><b>2.</b> Pour $f=x^4$ : l’intégrale vaut $\frac25$, la formule donne $\frac29$. Le degré de précision est donc <b>3</b>.</p>
<p><b>3.</b> Avec $t=\frac{b-a}2x+\frac{a+b}2$ :</p>
$$\begin{aligned}\int_a^bf(t)\,dt\approx\frac{b-a}2\Big[&f\Big(\tfrac{a+b}2-\tfrac{(b-a)\sqrt3}6\Big)\\&+f\Big(\tfrac{a+b}2+\tfrac{(b-a)\sqrt3}6\Big)\Big]\end{aligned}$$
<p>Un changement de variable affine conserve le degré des polynômes, donc le degré de précision reste 3.</p>`}
]}
]},

'2026-12-27':{t:'Optimisation : programmation linéaire et dual. Structures : examen 2026',s:[
{id:'o1a',src:'Exercices de ton fascicule de TD (volet 2, exercices 1 et 4 ; dualité, exercice 3). Le corrigé est de moi, refait par ordinateur.',
no:R`<h4>Écrire et résoudre à la main</h4>
<ul>
<li><b>Modéliser</b> : 1) les variables, 2) la fonction à maximiser, 3) une contrainte par ressource, 4) les signes. Tout dans la même unité.</li>
<li><b>Graphique</b> : l’optimum est sur un <b>sommet</b> du domaine. On calcule $Z$ à chaque sommet. Un sommet = deux contraintes à égalité.</li>
</ul>
<h4>Simplexe (max)</h4>
<ul>
<li>Ajouter un <b>écart</b> $e_i\ge0$ à chaque contrainte $\le$. Base de départ : les $e_i$.</li>
<li><b>Entre</b> : la variable au plus grand coefficient positif sur la ligne $Z$.</li>
<li><b>Sort</b> : la ligne au plus petit rapport $b/a$, avec $a>0$ dans la colonne entrante.</li>
<li><b>Pivot</b> : diviser la ligne du pivot par le pivot, puis soustraire aux autres lignes (et à $Z$) ce qu’il faut pour avoir 0 dans la colonne.</li>
<li><b>Stop</b> quand la ligne $Z$ est $\le0$. Variables de base = colonne $b$, les autres = 0, et la case en bas à droite vaut $-Z$.</li>
</ul>
<h4>Si une ressource change de Δ</h4>
<ul>
<li>Nouvelle colonne $b$ = $b+\Delta\times$ (colonne de $e_i$ du tableau final). Valable tant que tout reste $\ge0$.</li>
<li><b>Prix dual $u_i$</b> : gain de $Z$ par unité en plus. C’est l’opposé du coefficient de $e_i$ sur la ligne $Z$ finale. Il vaut 0 s’il reste de la ressource.</li>
</ul>
<h4>Dual</h4>
<ul>
<li>$\max c^Tx$, $Ax\le b$, $x\ge0$ devient $\min b^Tu$, $A^Tu\ge c$, $u\ge0$ : les colonnes de $A$ deviennent des lignes.</li>
<li><b>Dualité forte</b> : les deux optimums sont égaux.</li>
<li><b>Écarts complémentaires</b> : $x_j>0\Rightarrow$ la contrainte duale $j$ est une égalité ; $e_i>0\Rightarrow u_i=0$.</li>
</ul>`,
ex:[
{n:'Volet 2, exercice 1 : les caisses de champagne',min:40,
e:R`<p>Un grossiste achète $x_1$ caisses de catégorie 1 et $x_2$ de catégorie 2, chaque jour.</p>
<ul><li>Il peut stocker 1000 caisses au total.</li><li>Il peut vendre au plus 700 caisses de catégorie 2.</li><li>Il a 1500 emplacements de transport : une caisse 1 en prend 2, une caisse 2 en prend 1.</li><li>Marge : 3 € par caisse 1, 2 € par caisse 2.</li></ul>
<ol><li>Écrire le programme linéaire.</li><li>Le résoudre graphiquement.</li><li>Le résoudre par le simplexe. Interpréter le tableau final.</li><li>Que change-t-il avec 1001 places de stock ? Avec 1400 emplacements au lieu de 1500 ? Avec plus de débouchés ?</li></ol>`,
c:R`<p><b>1.</b></p>$$\max\,3x_1+2x_2\quad\text{s.c.}\begin{cases}x_1+x_2\le1000\\x_2\le700\\2x_1+x_2\le1500\\x_1,x_2\ge0\end{cases}$$
<p><b>2.</b> Sommets du domaine et valeur de $Z$ :</p>
<div class="tw"><table><tr><th>Sommet (x1 ; x2)</th><th>Z</th></tr><tr><td>(0 ; 0)</td><td>0</td></tr><tr><td>(750 ; 0)</td><td>2250</td></tr><tr><td><b>(500 ; 500)</b></td><td><b>2500</b></td></tr><tr><td>(300 ; 700)</td><td>2300</td></tr><tr><td>(0 ; 700)</td><td>1400</td></tr></table></div>
<p>Optimum : 500 caisses de chaque, marge 2500 €.</p>
<p><b>3.</b> Tableau de départ, base $(e_1,e_2,e_3)$ :</p>
<div class="tw sx"><table><tr><th></th><th>x1</th><th>x2</th><th>e1</th><th>e2</th><th>e3</th><th>b</th></tr><tr><td>e1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1000</td></tr><tr><td>e2</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td><td>700</td></tr><tr><td>e3</td><td><b>2</b></td><td>1</td><td>0</td><td>0</td><td>1</td><td>1500</td></tr><tr><td>Z</td><td>3</td><td>2</td><td>0</td><td>0</td><td>0</td><td>0</td></tr></table></div>
<p>$x_1$ entre (3 est le plus grand). Rapports : 1000 et 750, donc $e_3$ sort.</p>
<div class="tw sx"><table><tr><th></th><th>x1</th><th>x2</th><th>e1</th><th>e2</th><th>e3</th><th>b</th></tr><tr><td>e1</td><td>0</td><td><b>1/2</b></td><td>1</td><td>0</td><td>−1/2</td><td>250</td></tr><tr><td>e2</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td><td>700</td></tr><tr><td>x1</td><td>1</td><td>1/2</td><td>0</td><td>0</td><td>1/2</td><td>750</td></tr><tr><td>Z</td><td>0</td><td>1/2</td><td>0</td><td>0</td><td>−3/2</td><td>−2250</td></tr></table></div>
<p>$x_2$ entre. Rapports : 500, 700 et 1500, donc $e_1$ sort.</p>
<div class="tw sx"><table><tr><th></th><th>x1</th><th>x2</th><th>e1</th><th>e2</th><th>e3</th><th>b</th></tr><tr><td>x2</td><td>0</td><td>1</td><td>2</td><td>0</td><td>−1</td><td>500</td></tr><tr><td>e2</td><td>0</td><td>0</td><td>−2</td><td>1</td><td>1</td><td>200</td></tr><tr><td>x1</td><td>1</td><td>0</td><td>−1</td><td>0</td><td>1</td><td>500</td></tr><tr><td>Z</td><td>0</td><td>0</td><td>−1</td><td>0</td><td>−1</td><td>−2500</td></tr></table></div>
<p>La ligne $Z$ est $\le0$ : c’est l’optimum. $x_1=x_2=500$, $Z=2500$, $e_1=e_3=0$ (stock et transport saturés), $e_2=200$ (il reste 200 débouchés).</p>
<p><b>4.</b> Pour une variation $\Delta$, la nouvelle colonne $b$ vaut $b+\Delta\times$ (colonne de l’écart).</p>
<ul><li><b>1001 places</b> ($\Delta=1$, colonne $e_1$) : $x_1=499$, $x_2=502$, $Z=2501$. On gagne 1 €.</li>
<li><b>1400 emplacements</b> ($\Delta=-100$, colonne $e_3$) : $x_1=400$, $x_2=600$, $e_2=100$, $Z=2400$. On perd 100 €. Tous les $b$ restent $\ge0$ : le calcul est valable.</li>
<li><b>Plus de débouchés</b> : aucun effet, car il en reste déjà 200 inutilisés. Le prix dual est nul.</li></ul>`},
{n:'Dualité, exercice 3 : passer du primal au dual',min:25,
e:R`$$\max\,20x_1+30x_2\quad\text{s.c.}\begin{cases}x_1+4x_2\le20\\2x_1+x_2\le12\\x_1,x_2\ge0\end{cases}$$<ol><li>Résoudre graphiquement.</li><li>Écrire le dual.</li><li>Trouver l’optimum du dual à partir de celui du primal.</li></ol>`,
c:R`<p><b>1.</b> Les deux droites se coupent en $(4,4)$. Sommets : $(0,0)\to0$ ; $(6,0)\to120$ ; $(4,4)\to\mathbf{200}$ ; $(0,5)\to150$. Optimum : $x_1=x_2=4$, $Z=200$.</p>
<p><b>2.</b></p>$$\min\,20u_1+12u_2\quad\text{s.c.}\begin{cases}u_1+2u_2\ge20\\4u_1+u_2\ge30\\u_1,u_2\ge0\end{cases}$$
<p><b>3.</b> $x_1>0$ et $x_2>0$ : les <b>deux</b> contraintes duales sont saturées (écarts complémentaires).</p>
$$\begin{cases}u_1+2u_2=20\\4u_1+u_2=30\end{cases}\Rightarrow\;u_1=\frac{40}7,\;u_2=\frac{50}7$$
<p>On vérifie : $20\times\frac{40}7+12\times\frac{50}7=\frac{1400}7=200$. Les deux optimums sont égaux.</p>
<p class="pi">Une unité de plus de la 1re ressource rapporterait $40/7\approx5{,}71$, et de la 2e, $50/7\approx7{,}14$.</p>`},
{n:'Volet 2, exercice 4 : modéliser et résoudre',min:25,
e:R`<p>Une machine fabrique A (1 minute par unité) ou B (30 secondes par unité), avec 400 minutes par jour. Il faut au moins 100 unités de chaque, au plus 300 de A et 500 de B. Chaque unité, A ou B, consomme une unité de C, et on a 600 unités de C. Bénéfice : 40 par A, 30 par B.</p><ol><li>Écrire le programme linéaire.</li><li>Trouver les quantités optimales graphiquement.</li><li>Quel est le bénéfice ?</li></ol>`,
c:R`<p><b>1.</b></p>$$\max\,40x_A+30x_B\quad\text{s.c.}\begin{cases}x_A+\frac12x_B\le400\\x_A+x_B\le600\\100\le x_A\le300\\100\le x_B\le500\end{cases}$$
<p><b>2.</b> Sommets utiles :</p><ul><li>$x_A=300$, machine saturée : $(300,200)\to18\,000$</li><li>machine et C saturées : $(200,400)\to\mathbf{20\,000}$</li><li>$x_B=500$, C saturé : $(100,500)\to19\,000$</li><li>$(300,100)\to15\,000$ et $(100,100)\to7\,000$</li></ul>
<p>Pour l’intersection : $x_A+x_B=600$ et $x_A+\frac12x_B=400$ donnent $\frac12x_B=200$, donc $x_B=400$ et $x_A=200$.</p>
<p><b>3.</b> 200 A et 400 B, pour un bénéfice de <b>20 000</b>.</p>
<p class="pi">Le piège : 30 secondes = 0,5 minute. Mets tout dans la même unité avant d’écrire la contrainte.</p>`}
]},
{id:'s2a',src:'Examen de janvier 2026, exercices 1 et 4 (12 points sur 20). D’après le corrigé officiel. Calculatrice autorisée.',
no:R`<h4>Exercice 1 : réactions</h4>
<ul>
<li>$\sum F_x=0$, $\sum F_y=0$, $\sum M_A=0$. Encastrement : $R_{Ax}$, $R_{Ay}$ et $M_A$.</li>
<li>Charge répartie $q$ sur $\ell$ : force $q\ell$ au <b>milieu</b>.</li>
<li>Un <b>moment</b> donné s’ajoute tel quel, sans distance. Une force compte force × distance.</li>
</ul>
<h4>Exercice 4 : efforts et contrainte</h4>
<ul>
<li><b>Coupures</b> : une par changement de charge. On garde la partie <b>gauche</b>, à la distance $x$.</li>
<li><b>Effort tranchant</b> (signe de ton cours) : $T$ = forces vers le bas − forces vers le haut, à gauche de la coupe.</li>
<li><b>Moment fléchissant</b> : $M_f$ = somme des forces à gauche × leur distance à la coupe, + vers le haut, − vers le bas. Une charge $q$ commencée en $a$ compte $-\dfrac{q(x-a)^2}2$.</li>
<li><b>Pour vérifier</b> : $T=-\dfrac{dM_f}{dx}$. $M_f$ est maximal là où $T=0$ ou change de signe : c’est la <b>section critique</b>.</li>
<li><b>Moment quadratique</b> : rectangle $I=\dfrac{bh^3}{12}$. Section en I : grand rectangle moins les vides (même axe).</li>
<li>$\sigma_{max}=\dfrac{|M_f|_{max}\,y_{max}}{I}$, avec $y_{max}$ = demi-hauteur. En N·mm, mm et mm⁴, on obtient des MPa.</li>
<li>1 kN·m = 10⁶ N·mm ; 1 cm⁴ = 10⁴ mm⁴.</li>
</ul>
<h4>Bonus : la vis</h4>
<ul>
<li>$\sigma=\dfrac FS$, $S=\dfrac{\pi D^2}4$, $\Delta L=\dfrac{\sigma L}E$, et $\sigma\le\dfrac{\sigma_e}s$.</li>
</ul>`,
ex:[
{n:'Exercice 1 : réactions d’une poutre encastrée (4 points)',min:10,
e:R`<p>Poutre encastrée en $A$, libre en $B$. Elle porte 5 kN/m de $A$ à $C$, 15 kN/m de $C$ à $D$, une force de 20 kN et un moment de 18 kN·m (sens horaire) en $E$. Calculer les réactions en $A$.</p>${poutre(12,{enc:1,Q:[[0,3,'5 kN/m'],[3,6,'15 kN/m']],P:[[9,'20 kN']],M:[[9,'18 kN·m']],pts:[[0,'A'],[3,'C'],[6,'D'],[9,'E'],[12,'B']]})}`,
c:R`<p><b>Forces équivalentes</b> : $5\times3=15$ kN à $x=1{,}5$ m et $15\times3=45$ kN à $x=4{,}5$ m.</p>
<ul><li>$\sum F_x=0$ : $R_{Ax}=0$.</li><li>$\sum F_y=0$ : $R_{Ay}=15+45+20=80$ kN.</li><li>$\sum M_A=0$ :</li></ul>
$$\begin{aligned}M_A&=15\times1{,}5+45\times4{,}5\\&\quad+18+20\times9\\&=423\ \text{kN·m}\end{aligned}$$`},
{n:'Exercice 4 : poutre sur deux appuis (8 points)',min:20,
e:R`<p>Section en I : semelles de 10 cm × 2 cm, âme de 2 cm × 6 cm (hauteur totale 10 cm).</p>${poutre(4,{P:[[1,'5 kN']],Q:[[2,4,'10 kN/m']],pts:[[0,'A'],[1,'C'],[2,'D'],[4,'B']]})}
<ol><li>Réactions en $A$ et $B$.</li><li>Effort tranchant $T(x)$ et moment fléchissant $M_f(x)$.</li><li>Tracer les diagrammes.</li><li>Où est la section critique ?</li><li>Moment quadratique $I_{Gz}$ de la section.</li><li>Contrainte normale maximale en MPa.</li></ol>`,
c:R`<p><b>1.</b> Charge répartie : $10\times2=20$ kN à $x=3$ m. Moment en $A$ : $4R_B=5\times1+20\times3=65$, donc $R_B=16{,}25$ kN. Puis $R_A=25-16{,}25=8{,}75$ kN.</p>
<p><b>2.</b> Trois coupures :</p>
<ul><li><b>De 0 à 1 m</b> : $T=-8{,}75$ kN et $M_f=8{,}75x$.</li><li><b>De 1 à 2 m</b> : $T=-8{,}75+5=-3{,}75$ kN et $M_f=8{,}75x-5(x-1)=3{,}75x+5$.</li>
<li><b>De 2 à 4 m</b> : $T=-3{,}75+10(x-2)=10x-23{,}75$, et</li></ul>
$$\begin{aligned}M_f&=3{,}75x+5-5(x-2)^2\\&=-5x^2+23{,}75x-15.\end{aligned}$$
<p><b>3.</b></p>${DIAG}
<p><b>4.</b> $T=0$ pour $x=\dfrac{23{,}75}{10}=2{,}375$ m. Là, $M_{f,max}=13{,}203$ kN·m.</p>
<p><b>5.</b> Rectangle plein 10 × 10, moins les deux rectangles vides 4 × 6 de chaque côté de l’âme. Tous sont centrés sur l’axe, donc pas de transport :</p>
$$I_{Gz}=\frac{10\times10^3}{12}-2\times\frac{4\times6^3}{12}=689{,}33\ \text{cm}^4$$
<p><b>6.</b> $y_{max}=50$ mm :</p>$$\sigma_{max}=\frac{13{,}203\cdot10^6\times50}{689{,}33\cdot10^4}\approx95{,}8\ \text{MPa}$$
<p class="pi">Pour vérifier : en $x=4$, $M_f=-80+95-15=0$. Normal, il n’y a pas de moment sur un appui simple d’extrémité.</p>
<p>Le corrigé officiel donne la même valeur : 95,77 MPa.</p>`},
{n:'Bonus facultatif : exercice 2, la vis (4 points)',min:10,
e:R`<p>Vis en acier, $L=150$ mm, $D=16$ mm, tirée par $F=10$ kN, $E=200$ GPa.</p><ol><li>Type de contrainte ?</li><li>Valeur de la contrainte.</li><li>Allongement.</li><li>Avec un coefficient de sécurité de 4, quelle limite d’élasticité faut-il ?</li></ol>`,
c:R`<p><b>1.</b> Traction.</p><p><b>2.</b> $S=\dfrac{\pi\,16^2}4=201{,}1$ mm², donc $\sigma=\dfrac{10\,000}{201{,}1}=49{,}7$ MPa.</p>
<p><b>3.</b> $\Delta L=\dfrac{\sigma L}E=\dfrac{49{,}7\times150}{200\,000}=0{,}037$ mm.</p>
<p><b>4.</b> $\sigma\le\dfrac{\sigma_e}4$, donc $\sigma_e\ge4\times49{,}7\approx199$ MPa.</p>
<p class="pi">Attention : le corrigé officiel multiplie par 2 et trouve 99,2 MPa. Avec le coefficient 4 de l’énoncé, c’est bien 199 MPa. À faire confirmer par ton prof si tu as un doute.</p>`}
]}
]},

'2026-12-28':{t:'Fourier : transformée de Fourier et convolution',s:[
{id:'f4',src:'Exercices 1, 2 et 7 de ton TD4. Le dossier ne contient pas de corrigé du TD4 : il est de moi, et les formules sont vérifiées par calcul numérique.',
no:R`<h4>Exercice 1 : les règles</h4>
<ul>
<li><b>Définition</b> : $\hat f(\xi)=\displaystyle\int f(x)e^{-ix\xi}\,dx$. À justifier d’abord : $f\in L^1$, donc $\int|f|<\infty$.</li>
<li>$|e^{i\theta}|=1$ ; $\overline{e^{i\theta}}=e^{-i\theta}$ ; $\overline{\int f}=\int\overline f$.</li>
<li><b>Changement de variable</b> sur $\mathbb R^N$ : $y=\lambda x$ donne $dx=\dfrac{dy}{|\lambda|^N}$ ; $y=x-\alpha$ et $y=-x$ ne changent rien.</li>
</ul>
<h4>Exercice 2 : la fonction triangle</h4>
<ul>
<li>$f$ <b>paire</b> : $\hat f(\xi)=2\displaystyle\int_0^\infty f(x)\cos(x\xi)\,dx$. Puis intégration par parties.</li>
<li>$1-\cos\xi=2\sin^2\frac\xi2$. Traiter $\xi=0$ à part : $\hat f(0)=\int f$.</li>
</ul>
<h4>Exercice 7 : enchaîner</h4>
<ul>
<li>$\displaystyle\int_0^\infty e^{-zx}dx=\frac1z$ si $\operatorname{Re}z>0$. Avec $|x|$ : couper en 0.</li>
<li><b>Inversion</b> : si $f$ <b>et</b> $\hat f\in L^1$, avec $f$ continue, alors $\widehat{\hat f}(x)=2\pi f(-x)$. C’est ce qui donne la transformée d’une fonction qui <b>est déjà</b> une transformée.</li>
<li><b>Convolution</b> : $(f*f)(x)=\displaystyle\int f(x-y)f(y)\,dy$, et $\widehat{f*g}=\hat f\,\hat g$ si $f,g\in L^1$.</li>
<li><b>Dérivée</b> : $f\in C^1$, $f,f'\in L^1\Rightarrow\widehat{f'}=i\xi\hat f$. Chercher si la fonction est une dérivée connue.</li>
</ul>
<h4>Aussi dans ce chapitre (à connaître)</h4>
<ul>
<li><b>Riemann-Lebesgue</b> : $\hat f$ est continue, tend vers 0, et $\|\hat f\|_\infty\le\|f\|_1$.</li>
<li>$xf\in L^1\Rightarrow(\hat f)'=\widehat{-ixf}$. <b>Plancherel</b> : $\|\hat f\|_2^2=2\pi\|f\|_2^2$.</li>
<li><b>Formule d’inversion</b> : $f(x)=\dfrac1{2\pi}\displaystyle\int\hat f(\xi)e^{ix\xi}\,d\xi$.</li>
</ul>`,
ex:[
{n:'TD4, exercice 1 : les règles de calcul',min:25,
e:R`<p>Soit $f\in L^1(\mathbb R^N)$, $\alpha\in\mathbb R^N$, $\lambda\in\mathbb R^*$. Montrer que chaque fonction est dans $L^1$ et calculer sa transformée.</p>
<ol><li>$g(x)=e^{i\alpha x}f(x)$ : $\hat g(\xi)=\hat f(\xi-\alpha)$.</li><li>$g(x)=f(x-\alpha)$ : $\hat g(\xi)=e^{-i\alpha\xi}\hat f(\xi)$.</li><li>$g(x)=f(\lambda x)$ : $\hat g(\xi)=\dfrac1{|\lambda|^N}\hat f\Big(\dfrac\xi\lambda\Big)$.</li><li>$g(x)=\overline{f(-x)}$ : $\hat g=\overline{\hat f}$.</li></ol>`,
c:R`<p><b>1.</b> $|g|=|f|$, donc $g\in L^1$. Et</p>$$\hat g(\xi)=\int f(x)e^{-ix(\xi-\alpha)}dx=\hat f(\xi-\alpha).$$
<p><b>2.</b> Changement de variable $y=x-\alpha$ (translation, jacobien 1) : $\|g\|_1=\|f\|_1$, et</p>$$\hat g(\xi)=\int f(y)e^{-i(y+\alpha)\xi}dy=e^{-i\alpha\xi}\hat f(\xi).$$
<p><b>3.</b> $y=\lambda x$, avec $dx=\dfrac{dy}{|\lambda|^N}$ : $\|g\|_1=\dfrac{\|f\|_1}{|\lambda|^N}$, et</p>$$\hat g(\xi)=\frac1{|\lambda|^N}\int f(y)e^{-iy\xi/\lambda}dy=\frac1{|\lambda|^N}\hat f\Big(\frac\xi\lambda\Big).$$
<p><b>4.</b> $y=-x$ : $\|g\|_1=\|f\|_1$, et</p>$$\begin{aligned}\hat g(\xi)&=\int\overline{f(-x)}\,e^{-ix\xi}dx=\int\overline{f(y)}\,e^{iy\xi}dy\\&=\overline{\int f(y)e^{-iy\xi}dy}=\overline{\hat f(\xi)}.\end{aligned}$$
<p class="pi">Le piège du 3 : la valeur absolue. Avec $\lambda<0$, les bornes s’inversent et c’est ce qui donne $|\lambda|$.</p>`},
{n:'TD4, exercice 2 : la fonction triangle',min:20,
e:R`<p>Calculer la transformée de Fourier de $f(x)=\begin{cases}1+x&\text{si }-1\le x\le0\\1-x&\text{si }0\le x\le1\\0&\text{sinon.}\end{cases}$</p>`,
c:R`<p>$f$ est continue à support compact, donc $f\in L^1$. De plus $f(x)=1-|x|$ sur $[-1,1]$ : $f$ est <b>paire</b>, donc</p>$$\hat f(\xi)=2\int_0^1(1-x)\cos(x\xi)\,dx.$$
<p><b>Pour $\xi\ne0$</b>, intégration par parties :</p>
$$\begin{aligned}\hat f(\xi)&=2\Big[(1-x)\frac{\sin x\xi}\xi\Big]_0^1+\frac2\xi\int_0^1\sin(x\xi)\,dx\\&=0+\frac2\xi\cdot\frac{1-\cos\xi}\xi=\frac{2(1-\cos\xi)}{\xi^2}.\end{aligned}$$
<p>Avec $1-\cos\xi=2\sin^2\frac\xi2$, on obtient aussi $\hat f(\xi)=\Big(\dfrac{\sin(\xi/2)}{\xi/2}\Big)^2$.</p>
<p><b>Pour $\xi=0$</b> : $\hat f(0)=\int f=1$. C’est bien la limite de la formule en 0, ce qui est normal car $\hat f$ est continue.</p>
<p class="pi">Autre méthode : $f=\mathbf 1_{[-\frac12,\frac12]}*\mathbf 1_{[-\frac12,\frac12]}$, donc $\hat f$ est le carré de $\dfrac{2\sin(\xi/2)}\xi$.</p>`},
{n:'TD4, exercice 7 : enchaîner les propriétés',min:45,
e:R`<p>Pour $\alpha>0$, soit $f(x)=e^{-\alpha|x|}$.</p><ol><li>Calculer $\hat f$.</li><li>En déduire la transformée de $x\mapsto\dfrac1{1+x^2}$.</li><li>Calculer $f*f$, puis la transformée de $\dfrac1{(1+x^2)^2}$.</li><li>En déduire la transformée de $\dfrac x{(1+x^2)^3}$.</li></ol>`,
c:R`<p><b>1.</b> $\int|f|=\frac2\alpha$, donc $f\in L^1$. On coupe en 0 :</p>
$$\begin{aligned}\hat f(\xi)&=\int_{-\infty}^0e^{(\alpha-i\xi)x}dx+\int_0^{+\infty}e^{-(\alpha+i\xi)x}dx\\&=\frac1{\alpha-i\xi}+\frac1{\alpha+i\xi}=\frac{2\alpha}{\alpha^2+\xi^2}.\end{aligned}$$
<p><b>2.</b> Prenons $\alpha=1$ : $\hat f(\xi)=\dfrac2{1+\xi^2}\in L^1$, et $f\in L^1$ est continue. Le théorème d’<b>inversion</b> s’applique partout : $\widehat{\hat f}(x)=2\pi f(-x)$. Donc la transformée de $\dfrac2{1+x^2}$ est $2\pi e^{-|\xi|}$, et</p>$$\mathcal F\Big(\frac1{1+x^2}\Big)(\xi)=\pi e^{-|\xi|}.$$
<p><b>3.</b> $f*f$ est paire. Pour $x\ge0$, on sépare $\displaystyle\int e^{-\alpha|x-y|-\alpha|y|}dy$ en trois :</p>
<ul><li>$y<0$ : $\displaystyle\int_{-\infty}^0e^{-\alpha x+2\alpha y}dy=\frac{e^{-\alpha x}}{2\alpha}$</li><li>$0<y<x$ : $\displaystyle\int_0^xe^{-\alpha x}dy=x\,e^{-\alpha x}$</li><li>$y>x$ : $\displaystyle\int_x^{+\infty}e^{\alpha x-2\alpha y}dy=\frac{e^{-\alpha x}}{2\alpha}$</li></ul>
$$(f*f)(x)=\Big(\frac1\alpha+|x|\Big)e^{-\alpha|x|}.$$
<p>Avec $\alpha=1$ : $\widehat{f*f}=\hat f^{\,2}=\dfrac4{(1+\xi^2)^2}$. $f*f$ est continue et dans $L^1$, et $\hat f^{\,2}\in L^1$. Par <b>inversion</b> :</p>
$$\begin{aligned}\mathcal F\Big(\frac1{(1+x^2)^2}\Big)(\xi)&=\frac{2\pi}4(1+|\xi|)e^{-|\xi|}\\&=\frac\pi2(1+|\xi|)e^{-|\xi|}.\end{aligned}$$
<p><b>4.</b> On pose $g(x)=\dfrac1{(1+x^2)^2}$. Alors $g'(x)=\dfrac{-4x}{(1+x^2)^3}$. $g$ est $C^1$, et $g,g'\in L^1$, donc $\widehat{g'}=i\xi\hat g$ :</p>
$$\begin{aligned}\mathcal F\Big(\frac x{(1+x^2)^3}\Big)(\xi)&=-\frac14\,i\xi\,\hat g(\xi)\\&=-\frac{i\pi}8\,\xi(1+|\xi|)e^{-|\xi|}.\end{aligned}$$
<p class="pi">Pour vérifier : la fonction du 4 est réelle et impaire, donc sa transformée doit être imaginaire pure et impaire. C’est le cas.</p>`}
]},
{id:'f5a',src:'Exercice 3 de ta feuille de TD3 (convolution), d’après le corrigé manuscrit de ton dossier, qui s’appelle « Corrigé TD 2 ». Les exercices 1 et 2 de cette feuille sont dans la séance « TD2 : exercices 1 et 2 (convolution) ».',
no:R`<h4>Exercice 3</h4>
<ul>
<li><b>$L^\infty_{loc}$</b> : mesurable et bornée sur chaque compact (intervalle fermé borné).</li>
<li><b>Convolution sur $[0,+\infty[$</b> : prolonger par 0 avant 0. Il reste $(f*g)(x)=\displaystyle\int_0^xf(x-y)g(y)\,dy$. Alors $y$ et $x-y$ restent dans $[0,x]$, où tout est borné.</li>
<li><b>Récurrence</b> : vérifier $n=1$, puis partir de $K_{n+1}=K*K_n$ et utiliser l’inégalité au rang $n$.</li>
<li>$\displaystyle\int_0^xy^{n-1}dy=\frac{x^n}n$, et $n\times(n-1)!=n!$.</li>
</ul>
<h4>Bonus : exercice 4</h4>
<ul>
<li><b>Faire apparaître une convolution</b> : écrire $e^{-t}=e^{-x}e^{x-t}$, et mettre les bornes dans des indicatrices.</li>
<li><b>Théorème</b> : $g\in L^p$, $k\in L^q$, $\frac1p+\frac1q=1$, $1<p<\infty$ $\Rightarrow g*k$ est continue et tend vers 0 à l’infini. Marche avec $p=q=2$.</li>
</ul>`,
ex:[
{n:'TD3, exercice 3 : fonctions de [0, +∞[',min:30,
e:R`<ol><li>Soit $f,g$ mesurables et localement bornées sur $[0,+\infty[$. Montrer que $f*g$ a un sens.</li><li>Soit $K\in L^\infty_{loc}(\mathbb R^+)$ et $K_n=K*\dots*K$ ($n$ facteurs). Montrer que pour tout $a>0$, $n\ge1$ et presque tout $x\in[0,a]$ :</li></ol>
$$|K_n(x)|\le M(a)^n\,\frac{x^{n-1}}{(n-1)!},\quad M(a)=\sup_{[0,a]}|K|.$$`,
c:R`<p><b>1.</b> On prolonge par 0 : $\tilde f=f\,\mathbf 1_{\mathbb R^+}$ et $\tilde g=g\,\mathbf 1_{\mathbb R^+}$. Dans $\int\tilde f(x-y)\tilde g(y)\,dy$, il faut $y\ge0$ et $x-y\ge0$.</p>
<ul><li>Si $x<0$ : aucun $y$ ne convient, l’intégrale vaut 0.</li><li>Si $x\ge0$ : il reste $\displaystyle\int_0^xf(x-y)g(y)\,dy$.</li></ul>
<p>Pour $y\in[0,x]$, on a aussi $x-y\in[0,x]$, qui est compact. Donc</p>
$$\int_0^x|f(x-y)g(y)|\,dy\le x\sup_{[0,x]}|f|\,\sup_{[0,x]}|g|<+\infty.$$
<p>L’intégrale converge : $f*g$ est bien définie. L’inégalité montre aussi que $f*g$ est localement bornée, donc on peut recommencer et définir $K_n$.</p>
<p><b>2.</b> Par récurrence sur $n$, avec $a$ fixé et $M=M(a)$.</p>
<p><b>Initialisation</b> : pour $n=1$, $|K(x)|\le M$. C’est vrai.</p>
<p><b>Hérédité</b> : on suppose l’inégalité vraie au rang $n$. Pour $x\in[0,a]$ et $y\in[0,x]$, on a $0\le x-y\le a$, donc $|K(x-y)|\le M$. Alors</p>
$$\begin{aligned}|K_{n+1}(x)|&\le\int_0^x|K(x-y)||K_n(y)|\,dy\\&\le\int_0^xM\cdot M^n\frac{y^{n-1}}{(n-1)!}\,dy\\&=\frac{M^{n+1}}{(n-1)!}\cdot\frac{x^n}n=M^{n+1}\frac{x^n}{n!}.\end{aligned}$$
<p>C’est l’inégalité au rang $n+1$. La propriété est démontrée.</p>`},
{n:'Bonus facultatif : TD3, exercice 4',min:20,
e:R`<p>Soit $f\in L^2(]0,+\infty[)$ et $h(x)=\displaystyle\int_x^{+\infty}e^{-t}f(t)\,dt$ pour $x\ge0$.</p><ol><li>Écrire $h(x)=e^{-x}(g*k)(x)$ avec $g$ et $k$ à préciser.</li><li>En déduire que $h$ est continue et que $e^xh(x)\to0$ quand $x\to+\infty$.</li></ol>`,
c:R`<p><b>1.</b> $h(x)=e^{-x}\displaystyle\int_x^{+\infty}e^{x-t}f(t)\,dt$. La condition $t\ge x$ s’écrit $x-t\le0$. On pose donc</p>$$g(y)=e^y\,\mathbf 1_{]-\infty,0]}(y),\qquad k(t)=f(t)\,\mathbf 1_{]0,+\infty[}(t).$$
<p>Alors $(g*k)(x)=\displaystyle\int g(x-t)k(t)\,dt=\int_x^{+\infty}e^{x-t}f(t)\,dt$ pour $x\ge0$.</p>
<p><b>2.</b> $\displaystyle\int g^2=\int_{-\infty}^0e^{2y}dy=\frac12$, donc $g\in L^2$. Et $k\in L^2$ car $f\in L^2$. Comme $\frac12+\frac12=1$, le cours donne $g*k$ <b>continue et de limite nulle à l’infini</b>.</p>
<p>Donc $h(x)=e^{-x}(g*k)(x)$ est définie et continue sur $[0,+\infty[$, et $e^xh(x)=(g*k)(x)\to0$.</p>`}
]}
]},

'2026-12-29':{t:'BDD : récupération et transactions',s:[
{id:'b4',src:'Exercices M3.1, M3.2 et M4.1 du TD6 (récupération) et questions 16 à 21 de ton examen blanc. Aucun des deux n’a de corrigé dans ton dossier : les réponses sont de moi, d’après le cours (CM6).',
no:R`<h4>Lire le journal</h4>
<ul>
<li>⟨T, X, V1, V2⟩ : T fait passer X de V1 (ancienne) à V2 (nouvelle).</li>
<li>⟨T, X, V1⟩ : <b>compensation</b>, X remis à V1 pendant une annulation.</li>
<li><b>Transaction annulée normalement</b> : on remonte ses mises à jour, de la dernière à la première, avec une compensation à chaque fois, puis ⟨T abort⟩.</li>
</ul>
<h4>Récupérer après un crash</h4>
<ul>
<li><b>Qui ?</b> start + (commit <b>ou</b> abort) → <b>redo</b>. Start seul → <b>undo</b>. Finie avant le checkpoint → <b>ignorée</b>.</li>
<li><b>1. Redo</b>, du dernier checkpoint vers la fin : undo-list = L au départ. On refait <b>toutes</b> les mises à jour et compensations. start → ajouter ; commit ou abort → retirer. On n’écrit rien.</li>
<li><b>2. Undo</b>, de la fin vers le début : pour chaque T de la liste, remettre V1 et écrire ⟨T, X, V1⟩. Au ⟨T start⟩ : écrire ⟨T abort⟩ et retirer T. Stop quand la liste est vide, même si c’est avant le checkpoint.</li>
<li><b>Checkpoint L</b> : tout est copié sur disque, L = transactions encore actives. <b>Effaçable</b> : ce qui précède le plus ancien start de L.</li>
</ul>
<h4>QCM</h4>
<ul>
<li><b>Stockage</b> : volatil (mémoire) perdu au crash ; non volatil (disque) survit au crash, mais peut tomber en panne ; stable = idéal, approché par des copies.</li>
<li><b>WAL</b> : le journal va sur stockage stable <b>avant</b> la donnée. <b>Validée</b> = ⟨T commit⟩ sur stockage stable.</li>
<li><b>Steal</b> : un bloc non validé peut aller sur disque → <b>undo</b> nécessaire. No-Steal : non.</li>
<li><b>Force</b> : tout va sur disque au commit (lent), pas de redo. <b>No-Force</b> : commit rapide, mais <b>redo</b> nécessaire.</li>
</ul>`,
ex:[
{n:'M3.1 : trois photographies du journal',min:15,
e:`<p>X = 100, Y = 200, Z = 300 au départ. Journal complet :</p>${py(`1 <T1 start>
2 <T1, X, 100, 90>
3 <T1, Y, 200, 210>
4 <T1 commit>
5 <T2 start>
6 <T2, Z, 300, 250>
7 <T2 commit>`)}<p>Le système plante (a) après la ligne 2, (b) après la ligne 6, (c) après la ligne 7.</p>
<ol><li>Dans chaque cas, quelles transactions sont refaites ou annulées ?</li><li>Donner les valeurs finales et les enregistrements écrits par la récupération.</li><li>Dans le cas (b), le système replante juste après avoir écrit ⟨T2, Z, 300⟩. Que se passe-t-il ?</li></ol>`,
c:`<div class="tw sx"><table><tr><th>Cas</th><th>T1</th><th>T2</th><th>X, Y, Z</th><th>Écrit</th></tr>
<tr><td>(a)</td><td>undo</td><td>—</td><td>100, 200, 300</td><td>⟨T1, X, 100⟩ ⟨T1 abort⟩</td></tr>
<tr><td>(b)</td><td>redo</td><td>undo</td><td>90, 210, 300</td><td>⟨T2, Z, 300⟩ ⟨T2 abort⟩</td></tr>
<tr><td>(c)</td><td>redo</td><td>redo</td><td>90, 210, 250</td><td>rien</td></tr></table></div>
<p><b>3.</b> ⟨T2 abort⟩ n’a pas été écrit : T2 est toujours à annuler. On recommence toute la récupération. Le redo refait tout, y compris la compensation Z = 300. L’undo remet encore Z à 300, puis écrit ⟨T2, Z, 300⟩ et ⟨T2 abort⟩.</p>
<p>C’est sans danger : remettre deux fois la même valeur donne le même résultat.</p>`},
{n:'M3.2 : récupération avec un checkpoint',min:20,
e:`<p>A = 10, B = 20, C = 30, D = 40, E = 50 au départ.</p>${py(` 1 <T1 start>
 2 <T1, A, 10, 11>
 3 <T1 commit>
 4 <T2 start>
 5 <T2, B, 20, 25>
 6 <T3 start>
 7 <T3, C, 30, 35>
 8 <checkpoint {T2, T3}>
 9 <T2, B, 25, 26>
10 <T2 commit>
11 <T4 start>
12 <T4, D, 40, 45>
13 <T3, C, 35, 36>
14 <T5 start>
15 <T5, E, 50, 55>
16 <T5 commit>     -- crash`)}<ol><li>Pour chaque transaction : ignorée, refaite ou annulée ?</li><li>Dérouler le redo.</li><li>Dérouler l’undo.</li><li>Qu’est-ce qui était effaçable au moment du checkpoint ?</li></ol>`,
c:`<p><b>1.</b> T1 <b>ignorée</b> (finie avant le checkpoint). T2 et T5 <b>refaites</b> (commit après). T3 et T4 <b>annulées</b> (ni commit ni abort).</p>
<p><b>2. Redo</b>, à partir de la ligne 8, avec undo-list = {T2, T3} :</p>
<div class="tw"><table><tr><th>Ligne</th><th>Action</th><th>undo-list</th></tr><tr><td>9</td><td>B = 26</td><td>T2, T3</td></tr><tr><td>10</td><td>retirer T2</td><td>T3</td></tr><tr><td>11</td><td>ajouter T4</td><td>T3, T4</td></tr><tr><td>12</td><td>D = 45</td><td>T3, T4</td></tr><tr><td>13</td><td>C = 36</td><td>T3, T4</td></tr><tr><td>14</td><td>ajouter T5</td><td>T3, T4, T5</td></tr><tr><td>15</td><td>E = 55</td><td>T3, T4, T5</td></tr><tr><td>16</td><td>retirer T5</td><td><b>T3, T4</b></td></tr></table></div>
<p><b>3. Undo</b>, depuis la fin :</p>
<div class="tw"><table><tr><th>Ligne lue</th><th>Valeur remise</th><th>Écrit</th></tr><tr><td>13</td><td>C = 35</td><td>⟨T3, C, 35⟩</td></tr><tr><td>12</td><td>D = 40</td><td>⟨T4, D, 40⟩</td></tr><tr><td>11</td><td></td><td>⟨T4 abort⟩</td></tr><tr><td>7</td><td>C = 30</td><td>⟨T3, C, 30⟩</td></tr><tr><td>6</td><td></td><td>⟨T3 abort⟩, liste vide : stop</td></tr></table></div>
<p>État final : <b>A = 11, B = 26, C = 30, D = 40, E = 55</b>.</p>
<p><b>4.</b> Tout ce qui précède le plus ancien start de L, soit ⟨T2 start⟩ : les <b>lignes 1 à 3</b>.</p>
<p class="pi">Le piège : le redo part du checkpoint, mais l’undo peut remonter <b>avant</b> lui. Ici, il va jusqu’à la ligne 6.</p>`},
{n:'M4.1 : annulation, puis crash',min:25,
e:`<p>A = 100, B = 200, C = 300, D = 400 au départ.</p>${py(`1 <T0 start>
2 <T0, B, 200, 210>
3 <T1 start>
4 <checkpoint {T0, T1}>
5 <T1, C, 300, 320>
6 <T1 commit>
7 <T2 start>
8 <T2, A, 100, 90>
9 <T0, B, 210, 230>`)}<p>Après la ligne 9, T0 s’annule toute seule, puis T2 fait passer D de 400 à 380. Le système plante.</p>
<ol><li>Écrire les lignes 10 à 13.</li><li>Dérouler le redo.</li><li>Dérouler l’undo.</li><li>Valeurs finales et sort de T0, T1, T2 ?</li></ol>`,
c:`<p><b>1.</b> T0 remonte ses propres mises à jour, de la dernière à la première :</p>${py(`10 <T0, B, 210>
11 <T0, B, 200>
12 <T0 abort>
13 <T2, D, 400, 380>`)}
<p><b>2. Redo</b> depuis la ligne 4, undo-list = {T0, T1} :</p><ul><li>5 : C = 320 ; 6 : retirer T1 ; 7 : ajouter T2 ; 8 : A = 90</li><li>9 : B = 230 ; 10 : B = 210 ; 11 : B = 200 ; 12 : retirer T0</li><li>13 : D = 380</li></ul>
<p>À la fin : A = 90, B = 200, C = 320, D = 380 et undo-list = <b>{T2}</b>.</p>
<p><b>3. Undo</b> :</p><ul><li>13 : D = 400, on écrit ⟨T2, D, 400⟩</li><li>8 : A = 100, on écrit ⟨T2, A, 100⟩</li><li>7 : on écrit ⟨T2 abort⟩, la liste est vide, on s’arrête.</li></ul>
<p><b>4. A = 100, B = 200, C = 320, D = 400.</b> T0 était déjà annulée (on a rejoué son annulation), T1 est validée, T2 est annulée par la récupération.</p>
<p class="pi">Le piège : T0 est « refaite », pas « annulée ». Elle a un ⟨T0 abort⟩, donc le redo rejoue ses compensations et elle sort de la liste.</p>`},
{n:'Examen blanc, questions 16 à 21',min:30,qcm:[
[`<b>(0,5 pt)</b> Types de stockage : qu’est-ce qui est exact ?`,[['Le stockage stable est une abstraction, approchée en répliquant les données sur des supports non volatils indépendants.',1],['Le contenu de la mémoire principale est perdu lors d’un crash du système.',1],['Le stockage non volatil survit à une défaillance du disque sans perte.',0],['Le stockage volatil survit à une coupure de courant.',0]],
`Le stockage stable est un idéal. Le non volatil (disque) survit à un crash, mais le disque lui-même peut tomber en panne. Le volatil disparaît avec le courant.`],
[`<b>(0,5 pt)</b> WAL et validation : qu’est-ce qui est exact ?`,[['Pour être validée, une transaction doit avoir son ⟨Ti commit⟩ sur stockage stable.',1],['Avec le WAL, les données sont écrites sur disque avant le journal.',0],['⟨Ti, X, V1, V2⟩ doit être sur stockage stable avant l’écriture sur disque du bloc de X.',1],['Une transaction peut être validée alors que son commit n’est qu’en mémoire.',0]],
`WAL veut dire <i>Write-Ahead Logging</i> : le journal passe toujours <b>avant</b> la donnée. Et un commit encore en mémoire serait perdu lors d’un crash.`],
[`<b>(0,5 pt)</b> Gestion du tampon : qu’est-ce qui est exact ?`,[['Avec Steal, un bloc non validé peut aller sur disque, donc un undo peut être nécessaire.',1],['Avec No-Steal, aucun undo n’est nécessaire après un crash.',1],['Avec Steal et Force, un redo est nécessaire après un crash.',0],['Avec No-Force, le commit est plus coûteux qu’avec Force.',0]],
`Steal → undo, No-Force → redo. Avec Force, tout est sur disque au commit : pas de redo, mais un commit <b>lent</b>. No-Force est donc plus rapide au commit.`],
[`<b>(1,5 pt)</b> Pas de checkpoint. Journal au moment du crash :${py(` 1 <T1 start>
 2 <T1, A, 10, 20>
 3 <T2 start>
 4 <T2, B, 5, 8>
 5 <T3 start>
 6 <T3, C, 70, 90>
 7 <T2 commit>
 8 <T3, C, 70>
 9 <T3 abort>
10 <T4 start>
11 <T4, D, 3, 4>
12 <T1, A, 20, 35>`)}Valeurs après la récupération ?`,[['A = 35 ; B = 8 ; C = 90 ; D = 4',0],['A = 10 ; B = 8 ; C = 70 ; D = 3',1],['A = 20 ; B = 8 ; C = 70 ; D = 3',0],['A = 10 ; B = 5 ; C = 70 ; D = 3',0]],
`T1 et T4 n’ont ni commit ni abort : <b>undo</b>. A repasse à 20 puis à <b>10</b>, et D à 3. T2 a son commit : B = 8. T3 a son abort : le redo rejoue 90, puis la compensation 70.`],
[`<b>(1 pt)</b> Journal au moment du crash :${py(` 1 <T1 start>
 2 <T1, A, 1, 2>
 3 <T2 start>
 4 <T2, B, 3, 4>
 5 <T1 commit>
 6 <checkpoint {T2}>
 7 <T3 start>
 8 <T3, C, 5, 6>
 9 <T2, D, 7, 8>
10 <T3 commit>`)}Qu’est-ce qui est exact ?`,[['T2 doit être annulée.',1],['T3 est validée et ses mises à jour doivent être rejouées.',1],['T1 doit être rejouée, car son commit précède le checkpoint.',0],['⟨T2, B, 3, 4⟩ ne peut pas être annulée, car elle précède le checkpoint.',0]],
`T1 est finie avant le checkpoint : ses données sont déjà sur disque, on l’ignore. T2 est active : l’undo remonte jusqu’à ⟨T2 start⟩, donc <b>avant</b> le checkpoint.`],
[`<b>(1,5 pt)</b> Récupération en deux phases. Journal au moment du crash :${py(` 1 <T0 start>
 2 <T0, X, 10, 20>
 3 <T1 start>
 4 <checkpoint {T0, T1}>
 5 <T1, Y, 30, 40>
 6 <T0 commit>
 7 <T2 start>
 8 <T2, Z, 50, 60>
 9 <T1, Y, 40, 45>
10 <T3 start>
11 <T3, X, 20, 25>
12 <T3 commit>`)}Qu’est-ce qui est exact ?`,[['À la fin du redo, la undo-list vaut {T1, T2}.',1],['Pendant le redo, la lecture de ⟨T0 commit⟩ retire T0 de la undo-list.',1],['L’undo écrit ⟨T1, Y, 40⟩ puis ⟨T1, Y, 30⟩.',1],['L’undo écrit ⟨T3 abort⟩.',0]],
`Départ {T0, T1} ; ligne 6 : T0 sort ; ligne 7 : T2 entre ; ligne 10 : T3 entre ; ligne 12 : T3 sort. Reste {T1, T2}. L’undo va de la fin vers le début : Y revient à 40, puis à 30. T3 est validée, donc jamais annulée.`]
]}
]},
{id:'b5a',src:'10 des 20 questions du QCM de ton TD4 (questions 4, 7, 8, 9, 10, 12, 13, 14, 16 et 18), légèrement raccourcies. Pas de corrigé dans le dossier : réponses et explications de moi, d’après le cours CM4.',
no:R`<h4>ACID et MySQL</h4>
<ul>
<li><b>Atomicité</b> : tout ou rien. <b>Cohérence</b> : d’un état correct à un autre. <b>Isolation</b> : comme si elle était seule, même si d’autres tournent en même temps. <b>Durabilité</b> : définitif après COMMIT.</li>
<li><b>COMMIT implicite</b> : CREATE, DROP, ALTER, et START TRANSACTION si une transaction est déjà ouverte. INSERT, UPDATE, DELETE s’annulent avec ROLLBACK.</li>
</ul>
<h4>Les anomalies</h4>
<ul>
<li><b>Mise à jour perdue</b> : deux transactions lisent la même valeur, puis la seconde écriture écrase la première. On l’évite en les exécutant l’une après l’autre, ou en lisant et écrivant en <b>une seule</b> instruction.</li>
<li><b>Lecture sale</b> : lire une valeur <b>pas encore validée</b>.</li>
<li><b>Non répétable</b> : la <b>même ligne</b> change entre deux lectures (autre transaction validée).</li>
<li><b>Fantôme</b> : des <b>lignes</b> apparaissent ou disparaissent dans la même requête.</li>
</ul>
<h4>Les niveaux (norme SQL)</h4>
<div class="tw sx"><table><tr><th>Possible ?</th><th>Sale</th><th>Non répétable</th><th>Fantôme</th></tr><tr><td>read uncommitted</td><td>oui</td><td>oui</td><td>oui</td></tr><tr><td>read committed</td><td><b>non</b></td><td>oui</td><td>oui</td></tr><tr><td>repeatable read</td><td><b>non</b></td><td><b>non</b></td><td>oui</td></tr><tr><td>serializable</td><td><b>non</b></td><td><b>non</b></td><td><b>non</b></td></tr></table></div>
<ul>
<li>Plus c’est strict, plus les transactions s’attendent : moins de concurrence.</li>
</ul>`,
ex:[{n:'TD4, exercice 1 : 10 questions, tout ou rien',min:30,qcm:[
[`Quelles définitions des propriétés ACID sont correctes ?`,[['Atomicité : validée complètement ou pas du tout',1],['Cohérence : mène d’un état cohérent à un autre',1],['Isolation : s’exécute comme si elle était seule',1],['Durabilité : après le COMMIT, les résultats sont définitifs',1],['Isolation : deux transactions ne sont jamais actives en même temps',0]],
`L’isolation n’interdit pas la concurrence : elle garantit que le résultat est le même que si chacune était seule.`],
[`Dans MySQL, lesquelles provoquent un COMMIT implicite, sans pouvoir être annulées par un ROLLBACK ?`,[['CREATE TABLE',1],['DROP TABLE',1],['ALTER TABLE',1],['UPDATE',0],['START TRANSACTION, alors qu’une transaction est déjà ouverte',1]],
`Les commandes DDL valident ce qui précède. Ouvrir une nouvelle transaction valide aussi celle en cours. UPDATE est une mise à jour normale, donc annulable.`],
[`L’anomalie des mises à jour perdues :`,[['Deux transactions lisent la même donnée puis la modifient ; la dernière écrase la première',1],['Une transaction lit une valeur non validée',0],['Le résultat final ignore l’une des deux mises à jour',1],['Elle peut survenir même si chaque programme est correct',1],['Elle ne survient que s’il y a un ROLLBACK',0]],
`La deuxième proposition décrit une lecture sale. Ici, les deux transactions peuvent très bien faire COMMIT : c’est l’entrelacement qui pose problème.`],
[`Le compte C1 vaut 0 €. T1 verse 800 €, T2 verse 300 €. Chacune lit C1, calcule en mémoire, puis écrit. Les deux lectures ont lieu avant les deux écritures.`,[['Si T1 écrit en dernier, C1 vaut 800 €',1],['Si T2 écrit en dernier, C1 vaut 300 €',1],['C1 vaut forcément 1 100 €',0],['Les clients ont payé 1 100 €, mais le vendeur a reçu moins',1],['L’anomalie est une lecture sale',0]],
`Les deux lisent 0, puis écrivent 0 + 800 et 0 + 300. La dernière écriture gagne : c’est une mise à jour perdue. Les valeurs lues étaient validées, donc pas de lecture sale.`],
[`Comment éviter cette mise à jour perdue ?`,[['Exécuter les transactions l’une après l’autre',1],['Écrire SET solde = solde + montant en une seule instruction',1],['Ajouter un COMMIT juste après la lecture',0],['Allonger la pause entre lecture et écriture',0],['Relire juste avant d’écrire suffit toujours',0]],
`Une instruction unique lit et écrit d’un coup, sans valeur périmée. Relire réduit le risque, mais une autre transaction peut encore passer entre la relecture et l’écriture.`],
[`C1 vaut 0. T1 écrit C1 = 800, sans valider. T2 lit 800, ajoute 300, écrit 1 100 et fait COMMIT. T1 fait ROLLBACK.`,[['T2 a fait une lecture sale',1],['Après le ROLLBACK, C1 devrait valoir 300 €',1],['1 100 € est correct, puisque T2 a fait COMMIT',0],['T1 viole l’atomicité en faisant ROLLBACK',0],['Le défaut est au niveau de l’isolation',1]],
`Les 800 € n’ont jamais existé officiellement : seul le versement de 300 € compte. Le ROLLBACK, lui, respecte l’atomicité.`],
[`Une lecture non répétable :`,[['Une transaction lit deux fois la même ligne et obtient deux résultats',1],['Une autre transaction a modifié et validé la ligne entre les deux',1],['Elle vient de l’insertion d’une nouvelle ligne',0],['Elle porte sur une ligne, le fantôme sur un ensemble de lignes',1],['Elle est impossible dès READ COMMITTED',0]],
`L’insertion d’une ligne donne un fantôme. Il faut au moins <i>repeatable read</i> pour interdire la lecture non répétable.`],
[`Une lecture fantôme :`,[['T1 relit un ensemble avec la même condition et trouve une ligne de plus, insérée par T2',1],['Des lignes apparaissent ou disparaissent dans la même requête relancée',1],['Une autre transaction modifie une ligne déjà lue',0],['C’est la même chose que la lecture sale',0]],
`La troisième proposition décrit la lecture non répétable.`],
[`Niveaux d’isolation selon la norme SQL :`,[['READ UNCOMMITTED : toutes les anomalies de lecture sont possibles',1],['READ COMMITTED : pas de lecture sale',1],['REPEATABLE READ évite aussi les fantômes',0],['SERIALIZABLE : aucune anomalie de lecture',1],['Plus le niveau est strict, plus la concurrence augmente',0]],
`Pour la norme, les fantômes restent possibles en <i>repeatable read</i>. Plus on est strict, plus les transactions s’attendent : la concurrence <b>diminue</b>.`],
[`Quels niveaux autorisent encore les lectures non répétables (norme SQL) ?`,[['READ UNCOMMITTED',1],['READ COMMITTED',1],['REPEATABLE READ',0],['SERIALIZABLE',0]],
`Le nom aide : à partir de <i>repeatable read</i>, la lecture est répétable.`]
]}]}
]},

'2026-12-30':{t:'Python : pandas et NumPy',s:[
{id:'y5',src:'Exercices créés à partir de ton cours pandas (il n’y a pas de TD papier dessus dans ton dossier). Tout le code a été exécuté : les résultats affichés sont les vrais.',
no:R`<h4>Explorer et sélectionner</h4>
<ul>
<li><b>DataFrame</b> = tableau, <b>Series</b> = une colonne : <code>df["a"]</code>. Plusieurs colonnes : <code>df[["a", "b"]]</code>.</li>
<li><code>df.shape</code> = (lignes, colonnes) ; <code>head()</code>, <code>info()</code>, <code>describe()</code> pour un aperçu.</li>
<li><code>df["a"].isna().sum()</code> compte les valeurs manquantes. <code>mean()</code> les <b>ignore</b>. Comparer NaN donne False.</li>
<li><b>loc</b> = par étiquette, fin <b>incluse</b> ; <b>iloc</b> = par position, fin <b>exclue</b>.</li>
<li><b>Filtrer</b> : <code>df.loc[(cond1) &amp; (cond2), "colonne"]</code>. Parenthèses obligatoires ; <code>&amp;</code> et, <code>|</code> ou, <code>~</code> non.</li>
</ul>
<h4>Nettoyer et créer des colonnes</h4>
<ul>
<li><code>fillna(v)</code> remplace les manquantes, <code>dropna()</code> enlève les lignes.</li>
<li><code>df["new"] = …</code> crée une colonne ; <code>mean(axis=1)</code> = moyenne <b>par ligne</b>.</li>
<li><code>np.where(cond, a, b)</code> : a si vrai, b sinon.</li>
<li><code>df.sort_values("a", ascending=False)</code> : tri décroissant.</li>
</ul>
<h4>Regrouper</h4>
<ul>
<li><code>df.groupby("g")["a"].mean()</code> : une moyenne par groupe.</li>
<li><code>size()</code> compte les lignes, <code>count()</code> les valeurs <b>présentes</b>.</li>
<li>Plusieurs calculs : <code>.agg(nom=("colonne", "max"))</code>. Barres : <code>.plot.bar()</code>.</li>
</ul>
<h4>Lire un fichier</h4>
<ul>
<li><code>pd.read_csv("f.csv", sep=";", decimal=",")</code> pour un fichier « à la française ».</li>
</ul>`,
ex:[
{n:'Explorer et sélectionner',min:20,
e:`${py(`import pandas as pd, numpy as np
df = pd.DataFrame({
  "nom":  ["Ana", "Bob", "Chloé", "Dan", "Eva"],
  "grp":  ["A", "B", "A", "B", "A"],
  "py":   [15, 9, 12, 14, 7],
  "ma":   [11, 13, np.nan, 8, 16]})`)}<ol><li>Que donnent <code>df.shape</code> et <code>df["ma"].isna().sum()</code> ?</li><li>Que vaut <code>df["ma"].mean()</code> ?</li><li>Combien de lignes renvoient <code>df.loc[1:3]</code> et <code>df.iloc[1:3]</code> ?</li><li>Écrire : les noms des étudiants avec au moins 10 en Python <b>et</b> en maths.</li></ol>`,
c:`<p><b>1.</b> <code>(5, 4)</code> et 1 (la note de Chloé).</p><p><b>2.</b> Le NaN est ignoré : (11 + 13 + 8 + 16) / <b>4</b> = <b>12.0</b>.</p>
<p><b>3.</b> <code>loc[1:3]</code> donne <b>3</b> lignes (1, 2, 3), <code>iloc[1:3]</code> en donne <b>2</b> (1, 2).</p>
<p><b>4.</b></p>${py(`ok = (df["py"] >= 10) & (df["ma"] >= 10)
df.loc[ok, "nom"]
# 0    Ana`)}<p>Chloé n’y est pas : comparer NaN donne toujours False.</p>
<p class="pi">Le piège : sans parenthèses, <code>&amp;</code> passe avant <code>&gt;=</code> et le code plante.</p>`},
{n:'Nettoyer et créer des colonnes',min:20,
e:`<p>Avec le même <code>df</code> :</p><ol><li>Remplacer la note manquante de maths par la moyenne de la colonne.</li><li>Ajouter <code>moy</code>, la moyenne de py et ma.</li><li>Ajouter <code>res</code> : "admis" si moy ≥ 10, sinon "refusé".</li><li>Trier par <code>moy</code> décroissante et afficher nom et moy.</li></ol>`,
c:`${py(`df["ma"] = df["ma"].fillna(df["ma"].mean())
df["moy"] = df[["py", "ma"]].mean(axis=1)
df["res"] = np.where(df["moy"] >= 10,
                     "admis", "refusé")
df = df.sort_values("moy", ascending=False)
print(df[["nom", "moy"]])`)}
<p>Moyennes : Ana 13 ; Chloé 12 ; Eva 11,5 ; Bob 11 ; Dan 11. Tout le monde est admis.</p>
<p><code>axis=1</code> calcule <b>par ligne</b>. Avec <code>axis=0</code>, on aurait la moyenne de chaque colonne.</p>`},
{n:'Regrouper et compter',min:20,
e:`<p>Avec le <code>df</code> de départ (note manquante comprise) :</p><ol><li>Moyenne de py par groupe.</li><li>Différence entre <code>df.groupby("grp")["ma"].size()</code> et <code>.count()</code> ?</li><li>Meilleure note de py et nombre d’étudiants par groupe, en une instruction.</li><li>Tracer la moyenne de py par groupe en barres.</li></ol>`,
c:`<p><b>1.</b></p>${py(`df.groupby("grp")["py"].mean()
# A    11.333333
# B    11.500000`)}
<p><b>2.</b> Groupe A : size = 3, count = <b>2</b>, car la note manquante n’est pas comptée. Groupe B : 2 et 2.</p><p><b>3.</b></p>${py(`df.groupby("grp").agg(best=("py", "max"),
                      nb=("nom", "size"))
#      best  nb
# A      15   3
# B      14   2`)}<p><b>4.</b> <code>df.groupby("grp")["py"].mean().plot.bar()</code></p>`}
]},
{id:'y6a',src:'Exercices 2, 3 et 4 et partie 2 de ton TP5. Le fichier de données du TP n’est pas dans ton dossier : je l’ai testé sur des données au hasard.',
no:R`<h4>Tableaux et tracé</h4>
<ul>
<li><code>np.arange(a, b, pas)</code> : on choisit le <b>pas</b>, b exclu. <code>np.linspace(a, b, n)</code> : on choisit le <b>nombre</b> de points, b inclus.</li>
<li><code>np.sin(x)</code> s’applique à tout le tableau, sans boucle. <code>a1 + a2</code> additionne terme à terme (avec des listes, <code>+</code> les colle).</li>
<li><code>plt.plot(x, y, 'ro-')</code> : courbe, points rouges ; <code>plt.scatter(x, y)</code> : nuage ; puis <code>plt.show()</code>.</li>
</ul>
<h4>Normaliser</h4>
<ul>
<li><code>np.genfromtxt("fichier")</code> charge un fichier de nombres.</li>
<li><code>data.mean(axis=0)</code>, <code>data.std(axis=0)</code> : un résultat <b>par colonne</b>.</li>
<li><b>Normaliser</b> : (valeur − moyenne) / écart-type, colonne par colonne. NumPy le fait d’un coup pour toutes les lignes.</li>
</ul>
<h4>Covariance et ACP</h4>
<ul>
<li><b>Covariance</b> de données centrées : $C=\dfrac1nX^TX$. <code>X.T</code> = transposée, <code>@</code> = produit matriciel (<code>*</code> = terme à terme).</li>
<li><code>np.cov(X, rowvar=False, bias=True)</code> : variables en <b>colonnes</b>, division par n.</li>
<li><code>valp, vecp = np.linalg.eig(C)</code> : les vecteurs propres sont les <b>colonnes</b> de <code>vecp</code>.</li>
<li><code>np.argsort(v)[::-1]</code> : indices du tri décroissant. <code>M[:, ordre]</code> réordonne les colonnes, <code>M[:, :2]</code> garde les 2 premières.</li>
<li><b>Projeter</b> : <code>X @ pca</code>.</li>
</ul>`,
ex:[
{n:'arange, linspace et tracé (exos 2, 3 et 4)',min:15,
e:`<ol><li>Que donnent <code>np.arange(0, 1, 0.25)</code> et <code>np.linspace(0, 1, 5)</code> ?</li><li>Tracer sin(x) entre 0 et 2π avec 10 échantillons.</li><li>Le tracer avec un pas de 0,2.</li></ol>`,
c:`<p><b>1.</b> <code>[0. 0.25 0.5 0.75]</code> (4 valeurs, 1 exclu) et <code>[0. 0.25 0.5 0.75 1.]</code> (5 valeurs, 1 inclus).</p><p><b>2 et 3.</b></p>${py(`import numpy as np
import matplotlib.pyplot as plt

# 10 échantillons
x = np.linspace(0, 2*np.pi, 10)
# ou, avec un pas de 0,2 :
# x = np.arange(0, 2*np.pi, 0.2)
y = np.sin(x)
plt.plot(x, y, 'ro-')
plt.show()`)}<p>« 10 échantillons » → linspace. « Pas de 0,2 » → arange, qui donne ici 32 points.</p>`},
{n:'Partie 2 : normaliser et réduire des données (ACP)',min:45,
e:`<p><code>data</code> est un tableau de n lignes et 3 colonnes.</p><ol><li>Charger le fichier TP4_2.data, puis calculer la moyenne et l’écart-type de chaque colonne.</li><li>Écrire <code>normalisation(data)</code>, et poser <code>datanorm = normalisation(data)</code>.</li><li>Calculer la covariance avec un produit matriciel, puis avec <code>np.cov</code>.</li><li>Calculer valeurs et vecteurs propres, et trier les vecteurs par valeur propre décroissante.</li><li>Garder les 2 premiers vecteurs (<code>pca</code>), projeter les données et tracer.</li></ol>`,
c:`${py(`data = np.genfromtxt("TP4_2.data")
# ajouter delimiter="," si besoin
print(data.shape)               # (n, 3)
data.mean(axis=0), data.std(axis=0)

def normalisation(data):
    m, s = data.mean(axis=0), data.std(axis=0)
    return (data - m) / s

datanorm = normalisation(data)

n = datanorm.shape[0]
covariance = datanorm.T @ datanorm / n      # (3, 3)
covariance2 = np.cov(datanorm, rowvar=False, bias=True)

valp, vecp = np.linalg.eig(covariance)
ordre = np.argsort(valp)[::-1]     # décroissant
valp, vecp = valp[ordre], vecp[:, ordre]

pca = vecp[:, :2]                  # (3, 2)
projecteddata = datanorm @ pca     # (n, 2)
plt.scatter(projecteddata[:, 0], projecteddata[:, 1])
plt.show()`)}
<ul><li><b>np.cov</b> considère par défaut que chaque <b>ligne</b> est une variable : d’où <code>rowvar=False</code>. Et il divise par n − 1 : <code>bias=True</code> le fait diviser par n.</li>
<li><b>Vecteurs propres</b> : ce sont les <b>colonnes</b> de <code>vecp</code>. On trie donc avec <code>vecp[:, ordre]</code>.</li>
<li><b>À quoi ça sert</b> : c’est une ACP. On passe de 3 à 2 dimensions en gardant les directions où les données varient le plus.</li></ul>
<p class="pi">Pour vérifier : la diagonale de la covariance vaut 1 partout, car chaque colonne normalisée a une variance de 1.</p>`}
]}
]},

'2026-12-31':{t:'Quantique et marchés financiers',s:[
{id:'q3',src:'Quantique : exercices 1, 2, 3, 4, 6, 9, 12, 13 et 14 de ta feuille d’exercices. Finance : QCM créé à partir de ton cours IMF, car il n’y a pas d’exercice de finance dans ton dossier. Les corrigés sont de moi, refaits par ordinateur.',
no:R`<h4>Nombres complexes et mesure</h4>
<ul>
<li>$|a+ib|^2=a^2+b^2$ ; $\overline{a+ib}=a-ib$ ; $\dfrac1z=\dfrac{\overline z}{|z|^2}$ ; $e^{i\pi/2}=i$ ; $i^2=-1$.</li>
<li><b>Mesure</b> de $\alpha|0\rangle+\beta|1\rangle$ : $P(0)=\dfrac{|\alpha|^2}{|\alpha|^2+|\beta|^2}$.</li>
<li>$|z-z_0|=r$ : cercle de centre $z_0$ et de rayon $r$, soit $z=z_0+re^{i\theta}$.</li>
</ul>
<h4>Orthogonalité, produit tensoriel, intrication</h4>
<ul>
<li>$\langle u|v\rangle=\overline{u_1}v_1+\overline{u_2}v_2$ : on <b>conjugue</b> le premier. Orthogonaux $\iff$ 0. Norme 1 : diviser par $\sqrt{|v_1|^2+|v_2|^2}$.</li>
<li>$(a,b)\otimes(c,d)=(ac,ad,bc,bd)$ sur $|00\rangle,|01\rangle,|10\rangle,|11\rangle$.</li>
<li>$a|00\rangle+b|01\rangle+c|10\rangle+d|11\rangle$ est <b>intriqué</b> (pas un produit) $\iff ad-bc\ne0$.</li>
<li><b>Hermitienne</b> : $\overline A^{\,T}=A$. Diagonale réelle, coefficients symétriques conjugués.</li>
</ul>
<h4>Valeurs propres et exponentielle</h4>
<ul>
<li>$\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix}$, $\sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$, et $\sigma^2=I$.</li>
<li><b>Matrice 2×2</b> : $\lambda^2-\operatorname{tr}(A)\lambda+\det A=0$, puis résoudre $(A-\lambda I)v=0$.</li>
<li>$Av=\lambda v\Rightarrow A^kv=\lambda^kv$.</li>
<li>$e^A=\displaystyle\sum_k\frac{A^k}{k!}$ ; $\cosh1=\displaystyle\sum\frac1{(2k)!}$ ; $\sinh1=\displaystyle\sum\frac1{(2k+1)!}$.</li>
</ul>
<h4>Finance</h4>
<ul>
<li><b>Intérêts</b> : simple $C(1+rt)$, composé $C(1+r)^t$, continu $Ce^{rt}$. Taux trimestriel → annuel : $(1+r)^4-1$.</li>
<li><b>Obligation</b> = prêt : $P=\sum_{i=1}^T\dfrac c{(1+r)^i}+\dfrac R{(1+r)^T}$. Si $r$ monte, $P$ baisse. $P$ dépasse le pair si le coupon dépasse $r$.</li>
<li><b>Action</b> = part d’une entreprise. En cas de faillite, l’obligataire passe avant l’actionnaire.</li>
<li><b>Forward</b> = <b>obligation</b> d’acheter à $K$ : gain $S_T-K$. Sans dividende, sa valeur est $f_0=S_0-Ke^{-rT}$.</li>
<li><b>Option</b> = <b>droit</b>, payé par une prime. Payoff : call $(S_T-K)^+$, put $(K-S_T)^+$. <b>P&amp;L</b> = payoff − prime. Call : pari à la hausse ; put : à la baisse.</li>
</ul>`,
ex:[
{n:'Mesure (exos 1 et 2)',min:15,
e:R`<ol><li>$|\psi\rangle=2i|0\rangle-(1-2i)|1\rangle$. Probabilités d’observer $|0\rangle$ et $|1\rangle$ ?</li><li>$|\psi\rangle=-i|0\rangle-\sin\!\big(\frac\pi3\big)e^{i\pi/2}|1\rangle$ et $|\psi'\rangle=|0\rangle-a|1\rangle$, avec $a\in\mathbb C$. On pose $|\varphi\rangle=|\psi\rangle+|\psi'\rangle$. Trouver $a$ pour que la probabilité d’observer $|0\rangle$ soit $\frac13$.</li></ol>`,
c:R`<p><b>1.</b> $|2i|^2=4$ et $|1-2i|^2=1+4=5$. Donc $P(0)=\dfrac49$ et $P(1)=\dfrac59$.</p>
<p><b>2.</b> $e^{i\pi/2}=i$ et $\sin\frac\pi3=\frac{\sqrt3}2$. Donc</p>$$|\varphi\rangle=(1-i)|0\rangle-\Big(a+\frac{\sqrt3}2i\Big)|1\rangle.$$
<p>$|1-i|^2=2$. On veut $\dfrac2{2+|a+\frac{\sqrt3}2i|^2}=\dfrac13$, soit $\Big|a+\dfrac{\sqrt3}2i\Big|^2=4$.</p>
<p>Il y a une <b>infinité</b> de solutions : $a=-\dfrac{\sqrt3}2i+2e^{i\theta}$, $\theta\in\mathbb R$. C’est le cercle de centre $-\frac{\sqrt3}2i$ et de rayon 2.</p>`},
{n:'Orthogonalité et produit tensoriel (exos 3 et 4)',min:20,
e:R`<ol><li>$u=\begin{pmatrix}3i-4\\2i\end{pmatrix}$. Trouver tous les vecteurs orthogonaux à $u$ de norme 1.</li><li>$|\varphi\rangle=(1-i)|0\rangle+(1+i)|1\rangle$ et $|\psi\rangle=\dfrac1{1+i}|0\rangle+\dfrac i{i-1}|1\rangle$. Calculer $|\varphi\rangle\otimes|\psi\rangle$.</li></ol>`,
c:R`<p><b>1.</b> On conjugue $u$ : $\langle u|v\rangle=(-4-3i)v_1-2i\,v_2=0$. Une solution est $v=\begin{pmatrix}2i\\-4-3i\end{pmatrix}$, car $(-4-3i)(2i)-2i(-4-3i)=0$.</p>
<p>Sa norme au carré vaut $4+(16+9)=29$. L’ensemble cherché est donc</p>$$\Big\{\frac{e^{i\theta}}{\sqrt{29}}\begin{pmatrix}2i\\-4-3i\end{pmatrix},\ \theta\in\mathbb R\Big\}.$$
<p><b>2.</b> On simplifie : $\dfrac1{1+i}=\dfrac{1-i}2$, et $\dfrac i{i-1}=\dfrac{i(-1-i)}2=\dfrac{1-i}2$. Les deux coefficients sont égaux.</p>
<ul><li>$(1-i)\cdot\dfrac{1-i}2=\dfrac{-2i}2=-i$</li><li>$(1+i)\cdot\dfrac{1-i}2=\dfrac22=1$</li></ul>
$$|\varphi\rangle\otimes|\psi\rangle=-i|00\rangle-i|01\rangle+|10\rangle+|11\rangle$$`},
{n:'Intrication et matrices hermitiennes (exos 6 et 9)',min:15,
e:R`<ol><li>Montrer que $\frac1{\sqrt2}(|01\rangle-|10\rangle)$ est intriqué.</li><li>Montrer que $\frac{\sqrt6}4(|00\rangle+|01\rangle)+\frac{\sqrt2}4(|10\rangle+|11\rangle)$ ne l’est pas.</li><li>Lesquelles sont hermitiennes ?</li></ol>$$A_1=\begin{pmatrix}0&-i\\i&0\end{pmatrix}\quad A_2=\begin{pmatrix}1-i&2\\2&-5i\end{pmatrix}$$$$A_3=\begin{pmatrix}2&1-i&5\\1+i&2&i\\5&-i&0\end{pmatrix}$$`,
c:R`<p><b>1.</b> Si c’était un produit $(a,b)\otimes(c,d)$, on aurait $ac=0$, $bd=0$, $ad=\frac1{\sqrt2}$ et $bc=-\frac1{\sqrt2}$. Alors $(ac)(bd)=0$, mais aussi $(ac)(bd)=(ad)(bc)=-\frac12$. Contradiction : l’état est <b>intriqué</b>.</p>
<p><b>2.</b> On factorise :</p>$$\Big(\frac{\sqrt3}2|0\rangle+\frac12|1\rangle\Big)\otimes\frac1{\sqrt2}\big(|0\rangle+|1\rangle\big)$$<p>En effet $\frac{\sqrt3}2\cdot\frac1{\sqrt2}=\frac{\sqrt6}4$ et $\frac12\cdot\frac1{\sqrt2}=\frac{\sqrt2}4$. C’est un produit, donc il n’est <b>pas intriqué</b>.</p>
<p><b>3.</b> $A_1$ et $A_3$ sont hermitiennes : diagonale réelle, et coefficients symétriques conjugués. $A_2$ ne l’est pas : sa diagonale contient $1-i$ et $-5i$.</p>`},
{n:'Valeurs propres et exponentielle (exos 12, 13 et 14)',min:30,
e:R`<ol><li>Valeurs propres et vecteurs propres normalisés de $\sigma_x$, $\sigma_y$, $\sigma_z$. En déduire ceux de $\sigma_x^2$ et $\sigma_x^3$.</li><li>Même question pour $B=\begin{pmatrix}1&i\\-i&1\end{pmatrix}$ et pour $B^2$.</li><li>Calculer $e^{\sigma_x}$.</li></ol>`,
c:R`<p><b>1.</b> Chaque matrice a une trace nulle et un déterminant $-1$ : $\lambda^2-1=0$, donc $\lambda=\pm1$.</p>
<div class="tw"><table><tr><th></th><th>λ = 1</th><th>λ = −1</th></tr><tr><td>$\sigma_x$</td><td>$\frac1{\sqrt2}\binom11$</td><td>$\frac1{\sqrt2}\binom1{-1}$</td></tr><tr><td>$\sigma_y$</td><td>$\frac1{\sqrt2}\binom1i$</td><td>$\frac1{\sqrt2}\binom1{-i}$</td></tr><tr><td>$\sigma_z$</td><td>$\binom10$</td><td>$\binom01$</td></tr></table></div>
<p>Si $Av=\lambda v$, alors $A^kv=\lambda^kv$. $\sigma_x^2=I$ est la matrice identité : sa seule valeur propre est 1, et tout vecteur non nul est propre, donc aussi ceux de $\sigma_x$. $\sigma_x^3=\sigma_x$ a les mêmes valeurs et vecteurs que $\sigma_x$.</p>
<p><b>2.</b> $\operatorname{tr}B=2$ et $\det B=1-(i)(-i)=1-1=0$. Donc $\lambda^2-2\lambda=0$ : $\lambda=0$ ou $2$.</p>
<ul><li>$\lambda=0$ : $x+iy=0$, donc $\frac1{\sqrt2}\binom1i$ (en effet $1+i\cdot i=0$).</li><li>$\lambda=2$ : $-x+iy=0$, donc $\frac1{\sqrt2}\binom1{-i}$ (en effet $-1+i(-i)=0$).</li></ul>
<p>$B^2$ a les mêmes vecteurs propres, avec les valeurs propres $0$ et $4$.</p>
<p><b>3.</b> $\sigma_x^{2k}=I$ et $\sigma_x^{2k+1}=\sigma_x$. On sépare les puissances paires et impaires :</p>
$$\begin{aligned}e^{\sigma_x}&=\sum_k\frac1{(2k)!}I+\sum_k\frac1{(2k+1)!}\sigma_x\\&=\cosh(1)\,I+\sinh(1)\,\sigma_x\\&=\begin{pmatrix}\cosh1&\sinh1\\\sinh1&\cosh1\end{pmatrix}.\end{aligned}$$`},
{n:'QCM de finance : 8 questions',min:40,qcm:[
[`On place 2 000 € à 5 % par an pendant 3 ans.`,[['Taux simple : 2 300 €',1],['Taux composé : 2 315,25 €',1],['Taux continu : 2 323,67 €',1],['Le taux simple rapporte le plus',0]],R`Simple : $2000\times1{,}15$. Composé : $2000\times1{,}05^3$. Continu : $2000\,e^{0{,}15}$. Au même taux et sur plus d’un an : simple &lt; composé &lt; continu.`],
[`Un taux trimestriel composé de 2 % équivaut à un taux annuel composé de :`,[['8 %',0],['8,24 % environ',1],['2 % ÷ 4',0],['$(1{,}02)^4-1$',1]].map(([t,v])=>[t.replace(/\$.*\$/,'(1,02)⁴ − 1'),v]),R`$1+r_{an}=(1{,}02)^4=1{,}0824$. Dire 8 % serait additionner les taux, donc raisonner en intérêts simples.`],
[`Une obligation de nominal 100 € verse un coupon annuel de 5 %, pendant 2 ans, avec remboursement au pair. Le taux d’actualisation composé est de 4 %.`,[['Son prix est d’environ 101,89 €',1],['Son prix est de 110 €',0],['Son prix est supérieur au pair, car le coupon dépasse le taux',1],['Si le taux passe à 6 %, son prix monte',0]],R`$P=\dfrac5{1{,}04}+\dfrac{105}{1{,}04^2}=4{,}81+97{,}08=101{,}89$. À 6 %, le prix tomberait à 98,17 € : prix et taux varient en sens inverse.`],
[`Actions et obligations :`,[['Une action est un titre de propriété',1],['Une obligation est un titre d’emprunt',1],['Les États émettent des actions',0],['En cas de faillite, l’obligataire est payé avant l’actionnaire',1]],`Seules les entreprises émettent des actions. Les obligations sont émises par les États et les entreprises. « L’obligataire prime sur l’actionnaire ».`],
[`Un forward d’achat :`,[['Donne le droit, mais pas l’obligation, d’acheter',0],['Rapporte S<sub>T</sub> − K à l’échéance',1],['Peut faire perdre de l’argent à son acheteur',1],['Acheter un forward de vente revient à vendre un forward d’achat',1]],R`Le forward est une <b>obligation</b>. Si $S_T<K$, l’acheteur paie plus cher que le marché et perd. Le droit sans obligation, c’est l’option.`],
[`Un call a pour strike K = 100 et pour prime 5. À l’échéance, S<sub>T</sub> = 103. Pour l’acheteur :`,[['Le payoff vaut 3',1],['Le P&amp;L vaut 3',0],['Le P&amp;L vaut −2',1],['Il n’a pas intérêt à exercer',0]],R`Payoff : $(103-100)^+=3$. P&L : $3-5=-2$. Il exerce quand même : il perd 2 au lieu de 5. Il gagne à partir de $S_T=105$.`.replace('&L','&amp;L')],
[`Pour l’acheteur d’une option :`,[['La perte est limitée à la prime',1],['Le gain d’un call est potentiellement illimité',1],['Le gain d’un put est potentiellement illimité',0],['Acheter un put sert à jouer une hausse',0]],`Le sous-jacent ne descend pas sous 0 : le gain du put est au plus K moins la prime. Acheter un put, c’est jouer la <b>baisse</b>, ou protéger des actions qu’on possède.`],
[`Une action vaut S<sub>0</sub> = 50, sans dividende. Le taux continu est de 3 %. Pour un forward d’achat de strike K = 50 et de maturité 1 an :`,[['f<sub>0</sub> = S<sub>0</sub> − K e<sup>−rT</sup>',1],['f<sub>0</sub> ≈ 1,48',1],['f<sub>0</sub> = 0, car K = S<sub>0</sub>',0],['f<sub>0</sub> est nul si K = S<sub>0</sub> e<sup>rT</sup>',1]],R`$50-50e^{-0{,}03}=50-48{,}52=1{,}48$. Payer 50 dans un an vaut moins que 50 aujourd’hui. Le strike qui annule $f_0$ est $50e^{0{,}03}\approx51{,}52$.`]
]}
]}
]},

'2027-01-02':{t:'Méthodes numériques : annale 2025',s:[
{id:'m6',src:'Examen de janvier 2025, sujet complet (20 points), d’après le corrigé officiel. Fais-le en 1h30, sans calculatrice, sans ouvrir les corrigés. Puis 30 min de correction.',
no:R`<p class="pi">À lire <b>avant</b> de lancer le chronomètre, puis à refermer.</p>
<h4>Exercice 1 : prédiction-correction</h4>
<ul>
<li><b>Construire</b> : $y(t_{i+1})-y(t_i)=\displaystyle\int_{t_i}^{t_{i+1}}f$. On remplace $f$ par son polynôme de Lagrange, puis on intègre avec $x=s-t_i$.</li>
<li><b>Lagrange</b> : $P(x)=\sum_kf_k\displaystyle\prod_{j\ne k}\frac{x-x_j}{x_k-x_j}$. Ici, les points sont $-h,0,h$.</li>
<li><b>Prédicteur-correcteur</b> : le schéma explicite donne $y^{app}$, qu’on met à droite dans le schéma implicite. Ne pas oublier l’initialisation ($y_0$, $y_1$, $t_i$, $h$).</li>
<li><b>Calcul à la main</b> : simplifier le schéma pour le $f$ donné <b>avant</b> de remplacer par des nombres.</li>
</ul>
<h4>Exercice 2 : erreur d’Euler</h4>
<ul>
<li><b>Taylor</b> : $y(t_{i+1})=y(t_i)+hy'(t_i)+\frac{h^2}2y''(\theta_i)$, avec $y'=f(t,y)$.</li>
<li><b>Lipschitzienne en $y$</b> : $|f(t,y_1)-f(t,y_2)|\le L|y_1-y_2|$.</li>
<li><b>Plan</b> : soustraire Euler à Taylor, majorer, faire la récurrence depuis $e_0=0$.</li>
<li>$\displaystyle\sum_{k=0}^{i-1}q^k=\frac{q^i-1}{q-1}$ ; $\ 1+x\le e^x$ ; $\ ih=t_i-a$.</li>
</ul>
<h4>Exercice 3 : Python</h4>
<ul>
<li>$Y_{i+1}=Y_i+h\,F(t_i,Y_i)$. <code>y[i,:]</code> = ligne i ; <code>y[:,0]</code> = première composante à tous les temps.</li>
<li><b>Lire F</b> : la première composante de F est $x'$, la deuxième est $y'$. <code>alpha</code> donne la condition initiale.</li>
<li><code>plt.plot(abscisses, ordonnées)</code> relie les points.</li>
</ul>`,
ex:[
{n:'Exercice 1 : une méthode de prédiction-correction (10 points)',min:45,
e:R`<p>On considère $y'=f(t,y)$ sur $[a,b]$, $y(a)=\alpha$, avec $N+1$ points équidistants $t_i$ et un pas $h$.</p>
<ol><li>En intégrant l’équation sur $[t_i,t_{i+1}]$ et en approchant $f(s,y(s))$ par son polynôme d’interpolation aux 3 points $t_{i-1},t_i,t_{i+1}$, construire la méthode d’Adams-Moulton à 2 pas ($y_0=\alpha$, $y_1=\beta$) :</li></ol>
$$\begin{aligned}y_{i+1}=y_i+\frac h{12}\big[&5f(t_{i+1},y_{i+1})\\&+8f(t_i,y_i)-f(t_{i-1},y_{i-1})\big]\end{aligned}$$
<ol start="2"><li>Écrire la méthode de prédiction-correction avec Heun comme prédicteur et Adams-Moulton à 2 pas comme correcteur. Initialiser $\beta$ avec Heun.</li><li>L’appliquer à $y'=-y+t+1$ sur $[0,4]$, $y(0)=1$, avec $h=1$. On peut arrondir à une décimale.</li></ol>
<p>Rappel, Heun : $y_{i+1}=y_i+\frac h2\big(f(t_i,y_i)+f(t_{i+1},y_i+hf(t_i,y_i))\big)$.</p>`,
c:R`<p><b>1.</b> On note $f_k=f(t_k,y(t_k))$ et $x=s-t_i$. Les trois points sont $x=-h,0,h$, et</p>
$$\begin{aligned}P=&\;f_{i-1}\frac{x(x-h)}{2h^2}-f_i\frac{(x+h)(x-h)}{h^2}\\&+f_{i+1}\frac{(x+h)x}{2h^2}.\end{aligned}$$
<p>On intègre de $0$ à $h$ :</p><ul><li>$\displaystyle\int_0^hx(x-h)\,dx=\frac{h^3}3-\frac{h^3}2=-\frac{h^3}6$</li><li>$\displaystyle\int_0^h(x^2-h^2)\,dx=-\frac{2h^3}3$</li><li>$\displaystyle\int_0^h(x^2+hx)\,dx=\frac{5h^3}6$</li></ul>
$$\int_{t_i}^{t_{i+1}}\!\!P=-\frac h{12}f_{i-1}+\frac{8h}{12}f_i+\frac{5h}{12}f_{i+1}.$$
<p>Donc $y(t_{i+1})\approx y(t_i)+\frac h{12}(5f_{i+1}+8f_i-f_{i-1})$. On remplace $y(t_k)$ par $y_k$ : c’est le schéma demandé.</p>
<p><b>2. Initialisation</b> : $h=\frac{b-a}N$, $t_0=a$, $t_1=a+h$, $y_0=\alpha$ et</p>$$y_1=y_0+\tfrac h2\big(f(t_0,y_0)+f(t_1,y_0+hf(t_0,y_0))\big).$$
<p><b>Itération</b>, pour $i=1,\dots,N-1$ :</p>
$$\begin{aligned}y^{app}&=y_i+\tfrac h2\big(f(t_i,y_i)\\&\qquad+f(t_{i+1},y_i+hf(t_i,y_i))\big)\\y_{i+1}&=y_i+\tfrac h{12}\big(5f(t_{i+1},y^{app})\\&\qquad+8f(t_i,y_i)-f(t_{i-1},y_{i-1})\big)\end{aligned}$$
<p><b>3.</b> Ici $f(t,y)=-y+t+1$ et $h=1$. <b>On simplifie Heun d’abord.</b> $y_i+f(t_i,y_i)=t_i+1=t_{i+1}$, donc $f(t_{i+1},t_{i+1})=1$ et</p>$$\begin{aligned}y^{app}&=y_i+\tfrac12(-y_i+t_i+2)\\&=y_i+\tfrac12(-y_i+t_{i+1}+1).\end{aligned}$$
<p><b>Départ</b> : $y_0=1$ et $y_1=1+\frac12(-1+1+1)=1{,}5$.</p>
<div class="tw"><table><tr><th>t</th><th>y app</th><th>correction</th><th>y</th></tr><tr><td>2</td><td>1,5 + ½(1,5) = 2,25</td><td>1,5 + (5×0,75 + 8×0,5 − 0)/12</td><td><b>2,1</b></td></tr><tr><td>3</td><td>2,1 + ½(1,9) ≈ 3,1</td><td>2,1 + (5×0,9 + 8×0,9 − 0,5)/12</td><td><b>3,0</b></td></tr><tr><td>4</td><td>3 + ½(2) = 4</td><td>3 + (5×1 + 8×1 − 0,9)/12</td><td><b>4,0</b></td></tr></table></div>
<p>La solution exacte, $t+e^{-t}$, vaut 2,14 ; 3,05 ; 4,02 : les résultats sont cohérents.</p>`},
{n:'Exercice 2 : l’erreur de la méthode d’Euler (5 points)',min:25,
e:R`<p>Soit $f$ continue et $L$-lipschitzienne en $y$, $y$ la solution de $y'=f(t,y)$, $y(a)=\alpha$, et $y_i$ les valeurs données par Euler. On suppose $|y''(t)|\le M$ sur $[a,b]$. Montrer que</p>$$|y(t_i)-y_i|\le\frac{hM}{2L}\big(e^{L(t_i-a)}-1\big).$$`,
c:R`<p>On note $e_i=|y(t_i)-y_i|$.</p>
<p><b>Étape 1, Taylor.</b> Il existe $\theta_i\in[t_i,t_{i+1}]$ tel que</p>$$y(t_{i+1})=y(t_i)+hf(t_i,y(t_i))+\tfrac{h^2}2y''(\theta_i).$$
<p><b>Étape 2, on soustrait</b> Euler, $y_{i+1}=y_i+hf(t_i,y_i)$ :</p>
$$\begin{aligned}y(t_{i+1})-y_{i+1}=&\;y(t_i)-y_i\\&+h\big[f(t_i,y(t_i))-f(t_i,y_i)\big]\\&+\tfrac{h^2}2y''(\theta_i).\end{aligned}$$
<p><b>Étape 3, inégalité triangulaire et Lipschitz :</b></p>$$e_{i+1}\le(1+hL)\,e_i+\frac{h^2M}2.$$
<p><b>Étape 4, récurrence.</b> Comme $e_0=|\alpha-\alpha|=0$ :</p>$$\begin{aligned}e_i&\le\frac{h^2M}2\sum_{k=0}^{i-1}(1+hL)^k\\&=\frac{h^2M}2\cdot\frac{(1+hL)^i-1}{hL}.\end{aligned}$$
<p><b>Étape 5.</b> $1+x\le e^x$ avec $x=hL$ donne $(1+hL)^i\le e^{ihL}=e^{L(t_i-a)}$, car $ih=t_i-a$. Donc</p>$$e_i\le\frac{hM}{2L}\big(e^{L(t_i-a)}-1\big).$$
<p class="pi">À apprendre par cœur : cette preuve est aussi dans ton TD 13-14 (exercice II).</p>`},
{n:'Exercice 3 : Python (5 points)',min:20,
e:`${py(`def Euler_Sys(a, b, N, alpha, F):
    h = (b-a)/float(N)
    t = np.zeros(N+1)
    y = np.zeros((N+1, 2))
    t[0] = a
    y[0,:] = alpha
    for i in range(N):
        y[i+1,:] = y[i,:] + h* ?????
        t[i+1] = t[i] + h
    return y, t

def F(t, y):
    val_f = np.zeros((1,2))
    val_f[:,0] = 2*y[1]
    val_f[:,1] = -y[0]
    return val_f

[y, t] = Euler_Sys(0, 1, 2, [1,0], F)
print("y = ", y)`)}<ol><li>Compléter « ????? ».</li><li>Quel système d’équations différentielles ce programme résout-il ?</li><li>Quels résultats sont affichés ?</li><li>Ajouter la ligne qui trace la courbe reliant les points de y.</li></ol>`,
c:R`<p><b>1.</b> <code>F(t[i], y[i,:])</code></p><p><b>2.</b> $x'(t)=2y(t)$ et $y'(t)=-x(t)$ sur $[0,1]$, avec $x(0)=1$ et $y(0)=0$.</p>
<p><b>3.</b> $h=\frac12$, donc $x_{i+1}=x_i+y_i$ et $y_{i+1}=y_i-\frac12x_i$ :</p><ul><li>$(1,\;0)$</li><li>$(1+0,\;0-0{,}5)=(1,\;-0{,}5)$</li><li>$(1-0{,}5,\;-0{,}5-0{,}5)=(0{,}5,\;-1)$</li></ul>
${py(`y =  [[ 1.   0. ]
      [ 1.  -0.5]
      [ 0.5 -1. ]]`)}<p><b>4.</b> <code>plt.plot(y[:,0], y[:,1])</code></p><p>N’oublie pas la condition initiale à la question 2 : elle vaut un point.</p>`}
]}
]},

'2027-01-03':{t:'Fourier : le TD4 avec toutes les justifications',s:[
{id:'f8',src:'Exercices 3, 4 et 5 de ton TD4 (les exercices 1, 2 et 7 sont dans la séance « Transformée de Fourier »). Corrigé de moi, avec le nom des théorèmes ; formules vérifiées par calcul numérique.',
no:R`<p><b>Méthode</b> : à chaque ligne, écrire le <b>nom du théorème</b> et ses <b>hypothèses vérifiées</b>.</p>
<h4>Exercice 3 : noyau de Poisson</h4>
<ul>
<li><b>Bien définie</b> : l’intégrande est dans $L^1$. $\displaystyle\int_0^\infty e^{-zt}dt=\frac1z$ si $\operatorname{Re}z>0$.</li>
<li>$\displaystyle\int_{\mathbb R}\frac{du}{1+u^2}=\pi$, et $\displaystyle\int_A^\infty\frac{du}{1+u^2}=\frac\pi2-\arctan A$.</li>
<li><b>$L^1\cap L^\infty\subset L^p$</b> : $\int|f|^p\le\|f\|_\infty^{p-1}\|f\|_1$.</li>
<li><b>Approximation de l’identité</b> : $h_\lambda\ge0$ ; $\int h_\lambda=1$ ; $\displaystyle\int_{|x|\ge\delta}h_\lambda\to0$ quand $\lambda\to0$, pour tout $\delta>0$.</li>
</ul>
<h4>Exercices 4 et 5 : gaussiennes</h4>
<ul>
<li><b>Dériver $f$</b> : $f\in C^1$, $f,f'\in L^1\Rightarrow\widehat{f'}=i\xi\hat f$.</li>
<li><b>Multiplier par $x$</b> : $f,xf\in L^1\Rightarrow(\hat f)'=\widehat{-ixf}$, donc $\widehat{xf}=i(\hat f)'$.</li>
<li><b>Équation</b> : $u'=-c\,\xi\,u\Rightarrow u(\xi)=u(0)e^{-c\xi^2/2}$, avec $\hat f(0)=\int f$.</li>
<li>$\displaystyle\int_{\mathbb R}e^{-\lambda x^2}dx=\sqrt{\frac\pi\lambda}$. <b>Échelle</b> : $\widehat{f(\lambda\,\cdot)}(\xi)=\dfrac1{|\lambda|^N}\hat f\Big(\dfrac\xi\lambda\Big)$.</li>
<li><b>Plusieurs variables</b> : Tonelli sur $|f|$ pour avoir $f\in L^1$, puis Fubini pour séparer en produit d’intégrales.</li>
<li><b>Convolution</b> : $f,g\in L^1\Rightarrow\widehat{f*g}=\hat f\,\hat g$. <b>Injectivité</b> : $\hat f=\hat g\Rightarrow f=g$ p.p.</li>
<li><b>À retrouver</b> : $\widehat{e^{-x^2/2}}=\sqrt{2\pi}\,e^{-\xi^2/2}$ et $\widehat{e^{-\lambda x^2}}=\sqrt{\dfrac\pi\lambda}\,e^{-\xi^2/4\lambda}$.</li>
</ul>`,
ex:[
{n:'TD4, exercice 3 : le noyau de Poisson',min:40,
e:R`<p>Soit $H(t)=e^{-|t|}$ et, pour $\lambda>0$, $h_\lambda(x)=\dfrac1{2\pi}\displaystyle\int_{\mathbb R}H(\lambda t)e^{itx}\,dt$.</p><ol><li>Montrer que $h_\lambda$ est bien définie.</li><li>Montrer que $h_\lambda(x)=\dfrac\lambda{\pi(x^2+\lambda^2)}$.</li><li>Montrer que $\int h_\lambda=1$.</li><li>Montrer que $h_\lambda\in L^p(\mathbb R)$ pour tout $1\le p\le\infty$.</li><li>Relier $h_\lambda$ à $h=h_1$.</li><li>Montrer que $(h_\lambda)$ est une approximation de l’identité.</li></ol>`,
c:R`<p><b>1.</b> $|H(\lambda t)e^{itx}|=e^{-\lambda|t|}$, d’intégrale $\frac2\lambda<\infty$. L’intégrande est mesurable et dans $L^1$ : $h_\lambda(x)$ existe pour tout $x$.</p>
<p><b>2.</b> On coupe en 0 :</p>$$\begin{aligned}h_\lambda(x)&=\frac1{2\pi}\Big(\int_{-\infty}^0e^{(\lambda+ix)t}dt+\int_0^{\infty}e^{-(\lambda-ix)t}dt\Big)\\&=\frac1{2\pi}\Big(\frac1{\lambda+ix}+\frac1{\lambda-ix}\Big)=\frac\lambda{\pi(x^2+\lambda^2)}.\end{aligned}$$
<p><b>3.</b> Avec $x=\lambda u$ : $\displaystyle\int h_\lambda=\frac1\pi\int_{\mathbb R}\frac{du}{1+u^2}=\frac\pi\pi=1$.</p>
<p><b>4.</b> $0\le h_\lambda\le\frac1{\pi\lambda}$, donc $h_\lambda\in L^\infty$. La question 3 donne $h_\lambda\in L^1$. Pour $1<p<\infty$ :</p>$$\int h_\lambda^p\le\|h_\lambda\|_\infty^{p-1}\int h_\lambda=\Big(\frac1{\pi\lambda}\Big)^{p-1}<\infty.$$
<p><b>5.</b> $\dfrac1\lambda h\Big(\dfrac x\lambda\Big)=\dfrac1\lambda\cdot\dfrac1{\pi(1+x^2/\lambda^2)}=\dfrac\lambda{\pi(\lambda^2+x^2)}$. Donc $h_\lambda(x)=\dfrac1\lambda h\Big(\dfrac x\lambda\Big)$.</p>
<p><b>6.</b> Trois points, quand $\lambda\to0^+$ :</p><ul><li>$h_\lambda\ge0$ ;</li><li>$\int h_\lambda=1$ (question 3) ;</li><li>pour $\delta>0$, avec $u=x/\lambda$ :</li></ul>
$$\int_{|x|\ge\delta}h_\lambda=\frac2\pi\Big(\frac\pi2-\arctan\frac\delta\lambda\Big)\to0.$$`},
{n:'TD4, exercice 4 : la gaussienne',min:40,
e:R`<p>Soit $\rho(x)=e^{-|x|^2/2}$ sur $\mathbb R^N$. On rappelle $\int_{\mathbb R}e^{-x^2/2}dx=\sqrt{2\pi}$.</p><ol><li><b>$N=1$.</b> Montrer que $\rho\in C^\infty\cap L^p$ pour tout $p$, et que $i\xi\hat\rho(\xi)=-i(\hat\rho)'(\xi)$. En déduire $\hat\rho$.</li><li><b>$N\ge1$.</b> Montrer que $\hat\rho(\xi)=(2\pi)^{N/2}e^{-|\xi|^2/2}$.</li><li>Pour $\lambda>0$, en déduire la transformée de $e^{-\lambda|x|^2}$.</li></ol>`,
c:R`<p><b>1.</b> $\rho$ est $C^\infty$ comme composée. $0<\rho\le1$, donc $\rho\in L^\infty$, et pour $p<\infty$, $\int\rho^p=\int e^{-px^2/2}dx<\infty$.</p>
<p>On part de $\rho'(x)=-x\rho(x)$ et on transforme les deux côtés.</p>
<ul><li>$\rho\in C^1$, et $\rho,\rho'\in L^1$ : $\widehat{\rho'}=i\xi\hat\rho$.</li><li>$x\rho\in L^1$ : $(\hat\rho)'=\widehat{-ix\rho}=-i\,\widehat{x\rho}$, donc $\widehat{x\rho}=i(\hat\rho)'$.</li></ul>
<p>Ainsi $i\xi\hat\rho=-\widehat{x\rho}=-i(\hat\rho)'$, soit $(\hat\rho)'=-\xi\hat\rho$. Les solutions sont $\hat\rho(\xi)=\hat\rho(0)e^{-\xi^2/2}$, avec $\hat\rho(0)=\int\rho=\sqrt{2\pi}$ :</p>$$\hat\rho(\xi)=\sqrt{2\pi}\,e^{-\xi^2/2}.$$
<p><b>2.</b> $\rho(x)=\prod_je^{-x_j^2/2}$ et $e^{-ix\cdot\xi}=\prod_je^{-ix_j\xi_j}$. La fonction $|\rho|$ est positive, et <b>Tonelli</b> donne $\int|\rho|=(2\pi)^{N/2}<\infty$, donc $\rho\in L^1(\mathbb R^N)$. On peut appliquer <b>Fubini</b> :</p>$$\begin{aligned}\hat\rho(\xi)&=\prod_{j=1}^N\int_{\mathbb R}e^{-x_j^2/2}e^{-ix_j\xi_j}dx_j\\&=\prod_{j=1}^N\sqrt{2\pi}\,e^{-\xi_j^2/2}=(2\pi)^{N/2}e^{-|\xi|^2/2}.\end{aligned}$$
<p><b>3.</b> $e^{-\lambda|x|^2}=\rho(\sqrt{2\lambda}\,x)$. Règle de changement d’échelle, avec le facteur $\sqrt{2\lambda}$ :</p>$$\begin{aligned}\widehat{e^{-\lambda|\cdot|^2}}(\xi)&=\frac1{(2\lambda)^{N/2}}\,\hat\rho\Big(\frac\xi{\sqrt{2\lambda}}\Big)\\&=\Big(\frac\pi\lambda\Big)^{N/2}e^{-|\xi|^2/4\lambda}.\end{aligned}$$`},
{n:'TD4, exercice 5 : gaussiennes et convolution',min:40,
e:R`<p>Pour $\lambda>0$, $f_\lambda(x)=e^{-\lambda x^2}$ sur $\mathbb R$.</p><ol><li>Montrer que $f_\lambda\in L^p$ pour $1\le p\le\infty$ et que $2\lambda(\hat f_\lambda)'(\xi)+\xi\hat f_\lambda(\xi)=0$.</li><li>Montrer que $\hat f_\lambda=\alpha f_\beta$, avec $\alpha,\beta$ à déterminer.</li><li>Trouver $\lambda$ tel que $\hat f_\lambda=\sqrt{2\pi}f_\lambda$.</li><li>Trouver $\gamma$ et $\lambda$ tels que $f_\alpha*f_\beta=\gamma f_\lambda$.</li></ol>`,
c:R`<p><b>1.</b> $0<f_\lambda\le1$, et $\int f_\lambda^p=\int e^{-p\lambda x^2}dx=\sqrt{\frac\pi{p\lambda}}<\infty$.</p>
<p>$f_\lambda'=-2\lambda xf_\lambda$. $f_\lambda$ est $C^1$, et $f_\lambda$, $f_\lambda'$, $xf_\lambda$ sont dans $L^1$. On transforme : $i\xi\hat f_\lambda=-2\lambda\,\widehat{xf_\lambda}=-2\lambda\,i(\hat f_\lambda)'$. En divisant par $i$ : $2\lambda(\hat f_\lambda)'+\xi\hat f_\lambda=0$.</p>
<p><b>2.</b> C’est une équation linéaire d’ordre 1 : $\hat f_\lambda(\xi)=\hat f_\lambda(0)\,e^{-\xi^2/4\lambda}$, avec $\hat f_\lambda(0)=\int f_\lambda=\sqrt{\frac\pi\lambda}$. Donc</p>$$\alpha=\sqrt{\frac\pi\lambda},\qquad\beta=\frac1{4\lambda}.$$
<p><b>3.</b> Il faut $\frac1{4\lambda}=\lambda$, soit $\lambda=\frac12$. Alors $\alpha=\sqrt{2\pi}$ : ça marche.</p>
<p><b>4.</b> $f_\alpha,f_\beta\in L^1$, donc $f_\alpha*f_\beta\in L^1$ et $\widehat{f_\alpha*f_\beta}=\hat f_\alpha\hat f_\beta$ :</p>$$\hat f_\alpha\hat f_\beta(\xi)=\frac\pi{\sqrt{\alpha\beta}}\exp\Big(-\frac{\xi^2}4\Big(\frac1\alpha+\frac1\beta\Big)\Big).$$
<p>On veut $\frac1\lambda=\frac1\alpha+\frac1\beta$, donc $\lambda=\dfrac{\alpha\beta}{\alpha+\beta}$. Et $\gamma\sqrt{\frac\pi\lambda}=\dfrac\pi{\sqrt{\alpha\beta}}$ donne</p>$$\gamma=\sqrt{\frac{\pi\lambda}{\alpha\beta}}=\sqrt{\frac\pi{\alpha+\beta}}.$$
<p>Les transformées sont égales : par <b>injectivité</b> de la transformée de Fourier sur $L^1$, $f_\alpha*f_\beta=\gamma f_\lambda$ p.p., et partout car les deux fonctions sont continues.</p>
<p class="pi">Pour vérifier, en $x=0$ : $(f_\alpha*f_\beta)(0)=\int e^{-(\alpha+\beta)y^2}dy=\sqrt{\frac\pi{\alpha+\beta}}=\gamma$. C’est bon.</p>`}
]}
]}
});
/* Python, TD2 : énoncés de ton dossier, code écrit et exécuté pour l'appli */
Object.assign(window.JOURS,{'python-td2':{t:'',s:[
{id:'y3',src:'Exercices 1.1, 1.2, 2.1, 2.2, 2.4, 3.1 et 3.2 de ton TD2. Pas de corrigé dans ton dossier : le code est de moi, et je l’ai exécuté.',
no:`<h4>Dictionnaires</h4>
<ul>
<li><code>d = {"a": 1}</code> ; <code>d["b"] = 2</code> ajoute ou remplace. <code>{}</code> est un dictionnaire vide.</li>
<li><code>for k, v in d.items()</code> parcourt les couples ; <code>d.keys()</code> les clés, <code>d.values()</code> les valeurs.</li>
<li><code>d.get(k, 0)</code> : 0 si la clé manque. <code>d[k]</code> lèverait <code>KeyError</code>.</li>
<li><code>d1.update(d2)</code> modifie d1 et renvoie <code>None</code>. <code>d1 | d2</code> crée un <b>nouveau</b> dictionnaire. Clé commune : d2 gagne.</li>
</ul>
<h4>Ensembles</h4>
<ul>
<li>Pas de doublon, pas d’ordre garanti. Vide : <code>set()</code>, pas <code>{}</code>.</li>
<li><code>|</code> union, <code>&amp;</code> intersection, <code>-</code> différence, <code>^</code> dans un seul des deux, <code>&lt;=</code> inclusion.</li>
<li><code>remove(x)</code> plante si x est absent, <code>discard(x)</code> non.</li>
<li>Éléments et clés doivent être <b>hashables</b> : un tuple oui, une liste non.</li>
</ul>
<h4>Fichiers</h4>
<ul>
<li><code>with open(nom, encoding="utf-8") as f</code> : le fichier se ferme tout seul. <code>"w"</code> pour écrire (efface l’ancien contenu).</li>
<li><code>for ligne in f</code> lit ligne par ligne ; <code>ligne.strip()</code> enlève le retour à la ligne.</li>
<li><code>f.write()</code> veut une chaîne et n’ajoute pas <code>\\n</code>.</li>
<li><code>try: … except ValueError:</code> attrape une conversion ratée. <code>continue</code> passe à la ligne suivante.</li>
</ul>`,
ex:[
{n:'Dictionnaires : le calendrier (exos 1.1 et 1.2)',min:20,
e:`<ol><li>Créer <code>mois</code>, qui associe à chaque mois son nombre de jours, et afficher « janvier : 31 jours », etc. avec <code>items()</code>.</li>
<li>Écrire <code>est_bissextile(annee)</code> : divisible par 4 mais pas par 100, ou divisible par 400. Tester 1900, 2000 et 2024.</li>
<li>Calculer le nombre de jours de l’année avec <code>sum()</code>.</li>
<li>Construire <code>Semestre1</code> (septembre à janvier) et <code>Semestre2</code> (janvier à juin) à partir de <code>mois</code>, puis les fusionner de deux façons. Quelle différence ? Et la clé commune ?</li></ol>`,
c:`<p><b>1 à 3.</b></p>${py(`mois = {"janvier": 31, "février": 28, "mars": 31, "avril": 30,
        "mai": 31, "juin": 30, "juillet": 31, "août": 31,
        "septembre": 30, "octobre": 31, "novembre": 30, "décembre": 31}

for m, n in mois.items():
    print(f"{m} : {n} jours")

def est_bissextile(annee):
    return (annee % 4 == 0 and annee % 100 != 0) or annee % 400 == 0

annee = 2024
if est_bissextile(annee):
    mois["février"] = 29
total = sum(mois.values())`)}<p>1900 : non. 2000 : oui. 2024 : oui, donc 366 jours.</p><p><b>4.</b></p>${py(`Semestre1 = {}
for m in ["septembre", "octobre", "novembre", "décembre", "janvier"]:
    Semestre1[m] = mois[m]
Semestre2 = {m: mois[m] for m in ["janvier", "février", "mars",
                                  "avril", "mai", "juin"]}

Annee = Semestre1 | Semestre2      # nouveau dictionnaire
Semestre1.update(Semestre2)        # modifie Semestre1, renvoie None`)}<p>« janvier » est dans les deux : il n’apparaît qu’une fois, avec la valeur du second. Ici c’est 31 dans les deux cas, et l’année scolaire a 10 mois.</p>
<p class="pi">Le piège : <code>x = d1.update(d2)</code> met <code>None</code> dans x.</p>`},
{n:'Ensembles : options et pangramme (exos 2.1, 2.2 et 2.4)',min:15,
e:`<p><code>python = {"Alice", "Bob", "Chloé", "David", "Emma"}</code><br><code>web = {"Bob", "Emma", "Farid", "Gaëlle"}</code><br><code>data = {"Alice", "Emma", "Gaëlle", "Hugo"}</code></p>
<ol><li>Trouver : ceux qui ont au moins une option ; les trois ; Python mais pas Web ; exactement une des deux entre Python et Web. Vérifier que <code>{"Bob", "Emma"}</code> est inclus dans web.</li>
<li>Pourquoi <code>{[1, 2], [3]}</code> plante, et pas <code>{(1, 2), (3,)}</code> ?</li>
<li>Écrire <code>est_pangramme(phrase)</code> : vrai si toutes les lettres de l’alphabet y sont.</li></ol>`,
c:`<p><b>1.</b></p>${py(`python | web | data          # au moins une option
python & web & data          # les trois : {"Emma"}
python - web                 # Python mais pas Web
python ^ web                 # exactement une des deux
{"Bob", "Emma"} <= web       # True : inclus`)}<p>Python mais pas Web : Alice, Chloé, David. Exactement une des deux : Alice, Chloé, David, Farid, Gaëlle.</p>
<p><b>2.</b> Une liste peut changer, donc elle n’est pas hashable (<code>TypeError</code>). Un tuple ne change pas. C’est la même règle pour les clés d’un dictionnaire.</p><p><b>3.</b></p>${py(`def est_pangramme(phrase):
    return set("abcdefghijklmnopqrstuvwxyz") <= set(phrase.lower())`)}<p>La phrase « Le vif zéphyr jubile sur les kumquats du clown gracieux » donne <code>True</code>.</p>`},
{n:'Fichiers : tri et arrondis (exos 3.1 et 3.2)',min:25,
e:`<ol><li>Charger <code>tableau.dat</code> dans une liste d’entiers, la trier, afficher le minimum, le maximum, la moyenne et le nombre de valeurs distinctes. Écrire les valeurs triées dans <code>tableau_trie.dat</code>, une par ligne.</li>
<li><code>reels.txt</code> contient un réel par ligne, avec une ligne vide et une ligne <code>abc</code>. Écrire les valeurs arrondies dans <code>entiers.txt</code> : ignorer les lignes vides, signaler les invalides.</li>
<li>Que valent <code>round(2.5)</code> et <code>round(3.5)</code> ?</li></ol>`,
c:`<p><b>1.</b></p>${py(`with open("tableau.dat", encoding="utf-8") as f:
    l = [int(x) for x in f.read().split()]

l.sort()
print(l[0], l[-1], sum(l) / len(l))   # min, max, moyenne
print(len(set(l)))                    # valeurs distinctes

with open("tableau_trie.dat", "w", encoding="utf-8") as f:
    for x in l:
        f.write(f"{x}\\n")`)}<p><b>2.</b></p>${py(`with open("reels.txt", encoding="utf-8") as f, \\
     open("entiers.txt", "w", encoding="utf-8") as g:
    for ligne in f:
        ligne = ligne.strip()
        if not ligne:
            continue
        try:
            v = float(ligne)
        except ValueError:
            print("Ligne invalide :", ligne)
            continue
        g.write(f"{round(v)}\\n")`)}<p><b>3.</b> 2 et 4. Pile au milieu, Python arrondit vers l’entier <b>pair</b> (arrondi bancaire).</p>
<p class="pi">Le piège : tester la ligne vide <b>avant</b> <code>float()</code>, sinon elle est signalée comme invalide.</p>`}
]},
{id:'y4',src:'Exercices 4.1, 4.2 et 4.3 de ton TD2, et la classe des 8 reines de ton TD3. Pas de corrigé dans ton dossier : le code est de moi, et je l’ai exécuté.',
no:`<h4>Une classe</h4>
<ul>
<li><code>__init__(self, …)</code> est le <b>constructeur</b>. <code>self.x = x</code> crée une variable d’<b>instance</b>, propre à chaque objet.</li>
<li>Une variable écrite directement dans la classe est une variable de <b>classe</b>, partagée. On la modifie avec <code>NomClasse.var</code>.</li>
<li><code>c1.var = 10</code> ne la modifie pas : ça crée une variable d’instance dans c1, qui la cache.</li>
<li><code>raise ValueError("message")</code> signale une valeur interdite.</li>
</ul>
<h4>Méthodes spéciales</h4>
<ul>
<li><code>print(u)</code> : <code>__str__</code>, ou <code>__repr__</code> à défaut. Elles <b>renvoient</b> une chaîne.</li>
<li><code>u + v</code> : <code>__add__</code> ; <code>u - v</code> : <code>__sub__</code> ; <code>u == v</code> : <code>__eq__</code> ; <code>abs(u)</code> : <code>__abs__</code>.</li>
<li><code>u * 2</code> : <code>__mul__</code> ; <code>2 * u</code> : <code>__rmul__</code> ; <code>u @ v</code> : <code>__matmul__</code> ; <code>u ^ v</code> : <code>__xor__</code>.</li>
<li><code>u[0]</code> : <code>__getitem__</code> ; <code>u[2] = 5</code> : <code>__setitem__</code>.</li>
<li>Type inattendu dans <code>__eq__</code> : <code>if not isinstance(o, Classe): return NotImplemented</code>.</li>
<li>Comparer des floats : <code>math.isclose(a, b)</code>.</li>
</ul>
<h4>Héritage</h4>
<ul>
<li><code>class B(A)</code> : B a toutes les méthodes de A. <code>super().__init__(…)</code> appelle le constructeur de A.</li>
<li>Réécrire une méthode dans B remplace celle de A.</li>
</ul>`,
ex:[
{n:'CompteBancaire : lire et compléter une classe (exo 4.1)',min:15,
e:`${py(`class CompteBancaire:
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

c1 = CompteBancaire("Dupont", "FR20029999", 1000)
c2 = CompteBancaire("Martin", "FR20020123", 100)
c3 = CompteBancaire("Martin", "FR20020123")`)}<ol><li>Quel est le constructeur ? Les variables d’instance ? De classe ?</li>
<li>Que valent <code>c1 == c2</code>, <code>c2 == c3</code> et <code>c1.cb_count</code> ?</li>
<li>On exécute <code>c1.cb_count = 10</code>. Que valent <code>c1.cb_count</code>, <code>c2.cb_count</code> et <code>CompteBancaire.cb_count</code> ?</li>
<li>Que fait <code>c1 == 42</code> ? Corriger <code>__eq__</code>.</li>
<li>Ajouter <code>deposer(montant)</code> et <code>retirer(montant)</code>, qui lève une <code>ValueError</code> si le solde est insuffisant.</li></ol>`,
c:`<p><b>1.</b> <code>__init__</code>. Instance : nomClient, solde, iban. Classe : cb_count.</p><p><b>2.</b> <code>False</code>, <code>True</code> (même IBAN, le solde ne compte pas) et 3 comptes créés.</p>
<p><b>3.</b> 10, 3 et 3 : on a créé une variable d’instance dans c1, la variable de classe n’a pas bougé.</p><p><b>4.</b> <code>AttributeError</code> : 42 n’a pas d’iban. <b>4 et 5 :</b></p>${py(`    def __eq__(self, autrecompte):
        if not isinstance(autrecompte, CompteBancaire):
            return NotImplemented
        return self.iban == autrecompte.iban

    def deposer(self, montant):
        self.solde += montant

    def retirer(self, montant):
        if montant > self.solde:
            raise ValueError("solde insuffisant")
        self.solde -= montant`)}
<p class="pi">Bonus : <code>{c1}</code> donne <code>TypeError: unhashable</code>. Dès qu’on définit <code>__eq__</code> sans <code>__hash__</code>, l’objet ne peut plus aller dans un ensemble.</p>`},
{n:'La classe Point3D (exo 4.2)',min:30,
e:`<p>Écrire <code>Point3D(x, y, z)</code> pour que ce code marche :</p>${py(`u, v = Point3D(1, 2, 3), Point3D(4, 5, 6)
print(u + v)                  # Point3D(5, 7, 9)
print(v - u)                  # Point3D(3, 3, 3)
print(u * 2, 2 * u)           # Point3D(2, 4, 6) Point3D(2, 4, 6)
print(u @ v)                  # 32
print(u ^ v)                  # Point3D(-3, 6, -3)
print(abs(Point3D(3, 4, 0)))  # 5.0
print(u == Point3D(1, 2, 3))  # True
u[0] = 10
print(u[0])                   # 10`)}<ol><li>Écrire la classe (<code>IndexError</code> si l’indice n’est pas 0, 1 ou 2).</li><li>Pourquoi <code>2 * u</code> a-t-il besoin de <code>__rmul__</code> ?</li><li>Avec <code>u = Point3D(1, 2, 3)</code>, que donne <code>u ^ v + u</code> ?</li></ol>`,
c:`<p><b>1.</b> Commence par <code>__init__</code>, <code>__repr__</code> et <code>__add__</code> : les autres se ressemblent.</p>${py(`import math

class Point3D:
    def __init__(self, x, y, z):
        self.x, self.y, self.z = x, y, z

    def __repr__(self):
        return f"Point3D({self.x}, {self.y}, {self.z})"

    def __add__(self, o):
        return Point3D(self.x + o.x, self.y + o.y, self.z + o.z)

    def __sub__(self, o):
        return Point3D(self.x - o.x, self.y - o.y, self.z - o.z)

    def __mul__(self, k):              # u * 2
        return Point3D(k * self.x, k * self.y, k * self.z)
    __rmul__ = __mul__                 # 2 * u

    def __matmul__(self, o):           # u @ v : un nombre
        return self.x * o.x + self.y * o.y + self.z * o.z

    def __xor__(self, o):              # u ^ v : un Point3D
        return Point3D(self.y * o.z - self.z * o.y,
                       self.z * o.x - self.x * o.z,
                       self.x * o.y - self.y * o.x)

    def __abs__(self):
        return math.sqrt(self @ self)

    def __eq__(self, o):
        if not isinstance(o, Point3D):
            return NotImplemented
        return (math.isclose(self.x, o.x) and math.isclose(self.y, o.y)
                and math.isclose(self.z, o.z))`)}<p>Et l’accès par indice, dans la même classe :</p>${py(`    def __getitem__(self, i):
        if not 0 <= i <= 2:
            raise IndexError("indice entre 0 et 2")
        return (self.x, self.y, self.z)[i]

    def __setitem__(self, i, val):
        if not 0 <= i <= 2:
            raise IndexError("indice entre 0 et 2")
        setattr(self, "xyz"[i], val)`)}
<p><b>2.</b> Python essaie d’abord <code>2.__mul__(u)</code>. Un entier ne sait pas faire, alors il essaie <code>u.__rmul__(2)</code>.</p>
<p><b>3.</b> <code>+</code> passe avant <code>^</code> : c’est <code>u ^ (v + u)</code>, soit <code>Point3D(-3, 6, -3)</code>. Avec les parenthèses, <code>(u ^ v) + u</code> donne <code>Point3D(-2, 8, 0)</code>.</p>`},
{n:'Mass3D : hériter de Point3D (exo 4.3)',min:15,
e:`<ol><li>Créer <code>Mass3D(x, y, z, m)</code>, qui hérite de <code>Point3D</code> et lève une <code>ValueError</code> si m ≤ 0. L’affichage montre aussi la masse.</li>
<li>Ajouter <code>force(autre)</code> : F = G·m₁·m₂ / d², avec G = 6.674e-11.</li>
<li>Écrire <code>centre_de_masse(masses)</code>. Avec <code>Mass3D(0, 0, 0, 2)</code> et <code>Mass3D(4, 0, 0, 6)</code>, on doit obtenir <code>Point3D(3.0, 0.0, 0.0)</code>.</li></ol>`,
c:`${py(`class Mass3D(Point3D):
    def __init__(self, x, y, z, m):
        super().__init__(x, y, z)
        if m <= 0:
            raise ValueError("la masse doit être > 0")
        self.m = m

    def __repr__(self):
        return f"Mass3D({self.x}, {self.y}, {self.z}, m={self.m})"

    def force(self, autre):
        G = 6.674e-11
        d = abs(self - autre)
        return G * self.m * autre.m / d ** 2

def centre_de_masse(masses):
    total = sum(a.m for a in masses)
    s = Point3D(0, 0, 0)
    for a in masses:
        s = s + a * a.m
    return s * (1 / total)`)}<p><code>a * a.m</code> marche parce que Mass3D hérite de <code>__mul__</code>, et <code>abs(self - autre)</code> est la distance entre les deux masses.</p>`},
{n:'Bonus facultatif : les 8 reines, conflits d’un échiquier (TD3)',min:15,
e:`<p>Un échiquier est une liste : à la position i, la ligne de la reine de la colonne i. Exemple : <code>[0, 4, 7, 5, 2, 6, 1, 3]</code>.</p><ol><li>Écrire <code>conflict(p1, p2)</code> : vrai si deux reines, données par [colonne, ligne], s’attaquent (ligne, colonne ou diagonale). <code>conflict([0, 1], [1, 2])</code> → True.</li><li>Écrire <code>fitness(val)</code>, le nombre de conflits de l’échiquier.</li></ol>`,
c:`${py(`def conflict(p1, p2):
    return (p1[0] == p2[0] or p1[1] == p2[1]
            or abs(p1[0] - p2[0]) == abs(p1[1] - p2[1]))

def fitness(val):                      # val[colonne] = ligne
    n = 0
    for i in range(len(val)):
        for j in range(i + 1, len(val)):   # chaque paire une seule fois
            if conflict([i, val[i]], [j, val[j]]):
                n += 1
    return n`)}<p>L’exemple donne 0 : c’est une solution. Avec <code>[0] * 8</code>, toutes les reines sont sur la même ligne : 28 conflits. Dans ton TD3, ces deux fonctions sont des méthodes de la classe individu.</p>`}
]}
]}});
}
/* Les séances suivent plan.js : si le planning bouge, chaque page « exercices du jour » se refait toute seule.
   Un exercice de exos.js (question par question, avec indice) est mis au même format. */
if(window.PLAN2){
  const S={};for(const j of Object.values(window.JOURS))for(const s of j.s)S[s.id]=s;
  const e=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
  const H=t=>t.split(/(~~~[\s\S]+?~~~|\$\$[\s\S]+?\$\$)/).map(b=>b.startsWith('~~~')?`<pre tabindex="0">${e(b.slice(3,-3).trim())}</pre>`:b.startsWith('$$')?b:b.split('\n').filter(l=>l.trim()).map(l=>'<p>'+l.split(/(\$[^$]+\$)/).map(p=>p[0]==='$'?p:e(p).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')).join('')+'</p>').join('')).join('');
  for(const [id,x] of Object.entries(window.EXOS||{})){const k=PLAN2.tasks.find(t=>t.id===id);if(k&&!S[id])S[id]={id,src:x.t+' ('+x.m+')',no:x.no||'',ex:x.q.map(([q,i,c,g],n)=>({n:'Question '+(n+1),min:Math.max(1,Math.round(k.min/x.q.length)),e:(n?'':H(x.intro))+H(q)+(g||'')+`<details><summary>Indice</summary>${H(i)}</details>`,c:H(c)}))}}
  /* Python : un éditeur sous chaque énoncé (py.js) */
  for(const id in S)if(/^y\d/.test(id))S[id].ex.forEach((x,n)=>{if(!x.qcm)x.e+=`<div class="pyb" data-py="${id}.${n}"></div>`});
  if(window.document?.currentScript){const p=document.createElement('script');p.src=new URL('py.js',document.currentScript.src).href;document.head.append(p)}
  /* toutes les séances restent connues par leur identifiant (JOURS_S), et JOURS suit le planning choisi */
  window.JOURS_S=S;const J=window.JOURS;
  PLAN2.group=()=>{for(const k in J)delete J[k];for(const d of PLAN2.days){const s=d.t.map(t=>S[t[0]]).filter(Boolean);if(s.length)J[d.d]={t:d.ti||'Exercices du jour',s}}};PLAN2.group()}
