/* Cours condensés pour les partiels, rédigés à partir des cours de l'année (aucun document d'origine n'est copié ici).
   Un chapitre : id, sid (matière), n (titre), min (lecture), key (l'essentiel), s [[titre, html]], pi (pièges), ex (à l'examen), src, pdf (noms des fichiers d'origine) */
(function(){
const R=String.raw,C=[];const ch=o=>C.push(o);

/* ===================== MÉTHODES NUMÉRIQUES ===================== */
ch({id:'m-eq',sid:'methodes',n:'Résoudre f(x) = 0',c:'Chapitre 1',min:9,
key:[
R`<b>Dichotomie</b> : on coupe l’intervalle en deux. Toujours sûre si $f$ est continue et $f(a)f(b)<0$, mais lente.`,
R`<b>Newton</b> : $x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$. Très rapide, mais il faut partir assez près de la racine.`,
R`<b>Point fixe</b> : on écrit $f(x)=0$ sous la forme $x=g(x)$, puis $x_{n+1}=g(x_n)$. Ça marche si $g$ est strictement contractante.`,
R`<b>Ordre</b> $\alpha$ : $|x_{n+1}-x^*|\approx\lambda|x_n-x^*|^\alpha$. Ordre 1 : linéaire. Ordre 2 : quadratique, comme Newton.`],
s:[
['Dichotomie',R`<ol><li>Prendre le milieu $x=\frac{a+b}2$.</li><li>Si $f(a)f(x)>0$, la racine est à droite : $a=x$. Sinon $b=x$.</li><li>Recommencer jusqu’au test d’arrêt.</li></ol>
$$|x_n-x^*|\le\frac{b-a}{2^n}$$
<p><b>Tests d’arrêt</b> possibles : $|x_{n+1}-x_n|<\varepsilon$, $|f(x_n)|<\varepsilon$, ou l’écart relatif $\frac{|x_{n+1}-x_n|}{|x_{n+1}|}<\varepsilon$.</p>
<p><b>Échec du cours</b> : $e^x-x=0$ n’a pas de racine et $f(a)f(b)>0$. L’algorithme renvoie quand même un nombre : toujours vérifier que $f(x^*)\simeq0$.</p>`],
['Newton',R`<p>On remplace la courbe par sa tangente, et on prend le point où elle coupe l’axe.</p>
<p><b>Exemple</b> : $\cos x-x=0$ avec $x_0=1$ donne $0{,}7504$, puis $0{,}7391$, puis $0{,}7391$. Trois pas suffisent.</p>
<p><b>Théorème</b> : si $f\in C^2$ et $f'(x^*)\ne0$ (racine simple), Newton converge dès que $x_0$ est assez proche de $x^*$, et il est au moins d’ordre 2.</p>
<ul><li><b>Défauts</b> : le choix de $x_0$, et $f'(x_n)$ à calculer à chaque pas.</li><li><b>Sécante</b> : on remplace $f'(x_n)$ par $\frac{f(x_n)-f(x_{n-1})}{x_n-x_{n-1}}$, avec deux points de départ.</li></ul>
<p><b>Pour un système</b> $F(X)=0$, avec $J_F$ la matrice jacobienne :</p>$$X^{(n+1)}=X^{(n)}-J_F(X^{(n)})^{-1}F(X^{(n)})$$`],
['Point fixe : le théorème',R`<p>Si</p><ol><li>$x\in[a,b]\Rightarrow g(x)\in[a,b]$,</li><li>$|g(x)-g(y)|\le L|x-y|$ avec $0\le L<1$,</li></ol>
<p>alors $g$ a un <b>unique</b> point fixe $x^*$ dans $[a,b]$, la suite converge vers lui pour tout $x_0\in[a,b]$, et</p>$$|x_n-x^*|\le\frac{L^n}{1-L}\,|x_1-x_0|$$
<p><b>En pratique</b>, le point 2 se montre avec $\max_{[a,b]}|g'|=L<1$.</p>
<p><b>Exemple</b> : pour $\cos x=x$, $g(x)=\cos x$ converge. Mais $g(x)=\frac{\cos^2x}x$, pourtant équivalente, ne converge pas.</p>`],
['Ordre de convergence',R`$$\lim_{n\to\infty}\frac{|x_{n+1}-x^*|}{|x_n-x^*|^\alpha}=\lambda>0$$
<p>Pour un point fixe, on développe $g$ autour de $x^*$. <b>La première dérivée non nulle donne l’ordre</b> : $g'(x^*)\ne0$ : ordre 1. $g'(x^*)=0$ et $g''(x^*)\ne0$ : ordre 2.</p>
<p>La dichotomie n’a pas d’ordre de convergence.</p>
<p><b>Steffensen</b> transforme une méthode d’ordre 1 en méthode d’ordre 2 au moins :</p>$$G(x)=\frac{x\,g(g(x))-g(x)^2}{g(g(x))-2g(x)+x}$$`]],
pi:[R`$|g'(x)|<1$ partout ne suffit pas : il faut un maximum $L$ <b>strictement</b> plus petit que 1. Contre-exemple : $g(x)=x+\frac1x$ sur $[1,+\infty[$ n’a aucun point fixe.`,R`Ne pas oublier de vérifier que $g$ envoie $[a,b]$ <b>dans</b> $[a,b]$.`,R`Newton peut ne jamais converger si $x_0$ est mal choisi.`],
ex:R`<b>À voir en dernier</b> : ton examen porte sur les chapitres 4 et 5, et ce chapitre n’apparaît dans aucune des trois annales. Le point fixe sert quand même à résoudre un schéma implicite.`,
src:'Slides du chapitre 1',pdf:['Slide_Ch1.pdf']});

ch({id:'m-int',sid:'methodes',n:'Interpolation polynomiale et moindres carrés',c:'Chapitre 2',min:9,
key:[
R`Par $n+1$ points d’abscisses différentes passe <b>un seul</b> polynôme de degré $\le n$, noté $P_n$.`,
R`<b>Lagrange</b> : $P_n(x)=\displaystyle\sum_{i=0}^nf(x_i)L_{n,i}(x)$ avec $L_{n,i}(x)=\prod_{k\ne i}\frac{x-x_k}{x_i-x_k}$.`,
R`<b>Newton</b> : on construit le même polynôme avec les différences divisées. Pratique pour ajouter un point.`,
R`<b>Moindres carrés</b> : le polynôme passe <b>au plus près</b> des points, pas forcément dessus. On résout $U^TUa=U^TY$.`],
s:[
['Lagrange',R`<p>$L_{n,i}$ vaut 1 en $x_i$ et 0 aux autres points. C’est ce qui fait marcher la formule.</p>
<p><b>Avec 2 points</b> :</p>$$P_1(x)=f(x_0)\frac{x-x_1}{x_0-x_1}+f(x_1)\frac{x-x_0}{x_1-x_0}$$
<p>C’est la base des <b>schémas d’Adams</b> du chapitre 4 : on remplace $f$ par ce polynôme, puis on l’intègre.</p>
<p>On peut aussi trouver les coefficients avec un système linéaire, mais la matrice est mal conditionnée : on s’en sert peu.</p>`],
['L’erreur d’interpolation',R`<p>Si $f\in C^{n+1}$ :</p>$$f(x)-P_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)\cdots(x-x_n)$$
<p>donc</p>$$\begin{aligned}|f(x)&-P_n(x)|\\&\le\frac{|(x-x_0)\cdots(x-x_n)|}{(n+1)!}\max_{[a,b]}|f^{(n+1)}|\end{aligned}$$
<p>où $[a,b]$ est le plus petit intervalle qui contient $x$ et tous les $x_i$.</p>`],
['Newton et les différences divisées',R`$$f[x_0]=f(x_0),\qquad f[x_0,x_1]=\frac{f[x_1]-f[x_0]}{x_1-x_0}$$ $$f[x_0,x_1,x_2]=\frac{f[x_1,x_2]-f[x_0,x_1]}{x_2-x_0}$$
$$\begin{aligned}P_n(x)=f[x_0]&+f[x_0,x_1](x-x_0)\\&+f[x_0,x_1,x_2](x-x_0)(x-x_1)+\dots\end{aligned}$$
<p><b>Exemple du cours</b> : points $(0,0)$, $(1,1)$, $(2,4)$, $(3,9)$, $(4,16)$.</p>
<ul><li>Ordre 1 : 1, 3, 5, 7.</li><li>Ordre 2 : 1, 1, 1.</li><li>Ordres 3 et 4 : 0.</li></ul>
<p>Donc $P(x)=0+1\cdot x+1\cdot x(x-1)=x^2$. Ajouter $(5,25)$ ne change rien : le nouveau coefficient est nul.</p>`],
['Moindres carrés',R`<p>On cherche $P_m$ de degré $m\le n$ qui rend $\sum_i\big(f(x_i)-P_m(x_i)\big)^2$ le plus petit possible. Utile quand il y a beaucoup de points, ou des mesures pas exactes.</p>
<ol><li>$U$ a pour lignes $(1,x_i,\dots,x_i^m)$ et $Y$ contient les $f(x_i)$.</li><li>Résoudre $U^TU\,a=U^TY$.</li></ol>
<p><b>Pour une droite</b> $a_0+a_1x$, avec $N$ points :</p>$$\begin{pmatrix}N&\sum x_i\\\sum x_i&\sum x_i^2\end{pmatrix}\begin{pmatrix}a_0\\a_1\end{pmatrix}=\begin{pmatrix}\sum y_i\\\sum x_iy_i\end{pmatrix}$$
<p><b>Mini-exemple</b> (fabriqué) : $(0,1)$, $(1,2)$, $(2,2)$. On a $3a_0+3a_1=5$ et $3a_0+5a_1=6$, donc $a_1=\frac12$ et $a_0=\frac76$.</p>
<p>Si $m=n$, on retrouve le polynôme d’interpolation.</p>`]],
pi:[R`$n+1$ points donnent un degré $n$ <b>au plus</b>, pas $n+1$.`,R`Dans l’erreur, c’est la dérivée d’ordre $n+1$ et $(n+1)!$.`,R`Au dénominateur d’une différence divisée : la <b>dernière</b> abscisse moins la <b>première</b>.`],
ex:R`Ton examen porte sur les chapitres 4 et 5, mais <b>Lagrange est à savoir</b> : il sert à construire un schéma d’Adams (2022 et 2025). La formule de l’erreur a été demandée telle quelle en 2024, pour 2 points.`,
src:'Slides du chapitre 2',pdf:['Slide_Ch2.pdf']});

ch({id:'m-der',sid:'methodes',n:'Dériver et intégrer avec des points',c:'Chapitre 3',min:11,
key:[
R`<b>Dérivée, schéma centré</b> (ordre 2) : $f'(x_0)\simeq\dfrac{f(x_0+h)-f(x_0-h)}{2h}$.`,
R`<b>Trapèze</b> : $\displaystyle\int_a^bf\simeq\frac{b-a}2\big(f(a)+f(b)\big)$.`,
R`<b>Simpson</b> : $\displaystyle\int_a^bf\simeq\frac{b-a}6\Big(f(a)+4f\big(\tfrac{a+b}2\big)+f(b)\Big)$.`,
R`<b>Degré de précision $n$</b> : la formule est exacte pour $1,x,\dots,x^n$, mais pas pour $x^{n+1}$.`],
s:[
['Les schémas pour f ′',R`<p>On note $f_k=f(x_0+kh)$, donc $f_0=f(x_0)$ et $f_{-1}=f(x_0-h)$.</p>
<ul><li><b>2 points</b> : $\dfrac{f_1-f_0}h$, erreur en $O(h)$.</li>
<li><b>Centré, 3 points</b> : $\dfrac{f_1-f_{-1}}{2h}$, erreur $-\frac{h^2}6f^{(3)}(\xi)$.</li>
<li><b>Décentré, 3 points</b> : $\dfrac{-3f_0+4f_1-f_2}{2h}$, erreur $\frac{h^2}3f^{(3)}(\xi)$.</li>
<li><b>Centré, 5 points</b> : $\dfrac{f_{-2}-8f_{-1}+8f_1-f_2}{12h}$, erreur $\frac{h^4}{30}f^{(5)}(\xi)$.</li></ul>`],
['Trouver un schéma soi-même',R`<p><b>Avec Taylor</b> : on développe en chaque point, puis on combine pour éliminer ce qu’on ne veut pas.</p>
$$f(x_0+h)=f+hf'+\tfrac{h^2}2f''+\tfrac{h^3}6f'''+\dots$$ $$f(x_0-h)=f-hf'+\tfrac{h^2}2f''-\tfrac{h^3}6f'''+\dots$$
<ul><li><b>Différence</b> : on trouve le schéma centré pour $f'$.</li><li><b>Somme</b> : on trouve $f''$.</li></ul>
$$f''(x_0)\simeq\frac{f(x_0+h)-2f(x_0)+f(x_0-h)}{h^2}$$<p>Erreur : $-\frac{h^2}{12}f^{(4)}(\xi)$. Cette formule vient de l’annale 2024.</p>
<p><b>Avec l’interpolation</b> : on dérive $P_n$ au point $x_0$.</p>$$f'(x_0)-P_n'(x_0)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x_0-x_1)\cdots(x_0-x_n)$$
<p><b>Annale 2022</b>, 4 points $x_0,\dots,x_0+3h$, ordre 3 :</p>$$f'(x_0)\simeq\frac{-11f_0+18f_1-9f_2+2f_3}{6h}$$`],
['Extrapolation de Richardson',R`<p>Si $A(h)$ approche $A$ avec une erreur en $h^n$, on combine deux pas pour faire disparaître cette erreur :</p>$$A\simeq\frac{2^nA(h)-A(2h)}{2^n-1}$$<p>Avec le schéma centré à 3 points ($n=2$), on retrouve celui à 5 points.</p>`],
['Trapèze et Simpson',R`<p>On intègre le polynôme d’interpolation : 2 points donnent le trapèze, 3 points donnent Simpson.</p>
<ul><li><b>Trapèze</b> : degré de précision 1, erreur au plus $\frac{(b-a)^3}{12}\max|f''|$.</li>
<li><b>Simpson</b> : degré de précision 3, erreur au plus $\frac1{90}\big(\frac{b-a}2\big)^5\max|f^{(4)}|$.</li></ul>
<p><b>Exemple du cours</b> : $\int_0^1(1-x^2)^{3/2}dx=\frac{3\pi}{16}\simeq0{,}589$. Trapèze : $0{,}5$. Simpson : $0{,}5997$.</p>`],
['Trouver les coefficients d’une formule',R`<p>On écrit que la formule est exacte pour $1$, $x$, $x^2$… et on résout.</p>
<p><b>Annale 2024</b> : $\int_{-1}^1f\simeq c_1f(\alpha)+c_2f(\beta)$ avec $\alpha<\beta$.</p>
<ol><li>$f=1$ : $c_1+c_2=2$.</li><li>$f=x$ : $c_1\alpha+c_2\beta=0$.</li><li>$f=x^2$ : $c_1\alpha^2+c_2\beta^2=\frac23$.</li><li>$f=x^3$ : $c_1\alpha^3+c_2\beta^3=0$.</li></ol>
<p>On trouve $c_1=c_2=1$, $\alpha=-\frac1{\sqrt3}$, $\beta=\frac1{\sqrt3}$. Pour $x^4$ : $\frac25\ne\frac29$, donc le degré de précision est <b>3</b>.</p>`],
['Grand intervalle : méthodes composites',R`<p>On découpe $[a,b]$ en $n$ morceaux de longueur $h=\frac{b-a}n$, et on applique la formule sur chacun.</p>
<p><b>Trapèze composite</b>, avec $x_i=a+ih$ :</p>$$\frac h2\Big(f(a)+2\sum_{i=1}^{n-1}f(x_i)+f(b)\Big)$$
<p><b>Simpson composite</b> :</p>$$\frac h6\sum_{i=0}^{n-1}\Big(f(x_i)+4f\big(x_i+\tfrac h2\big)+f(x_{i+1})\Big)$$
<p>Erreur : en $h^2$ pour le trapèze, en $h^4$ pour Simpson.</p>`]],
pi:[R`Simpson est construit pour le degré 2, mais son degré de précision est <b>3</b>.`,R`Prendre $h$ trop petit n’aide pas toujours : on divise par $h$, donc les <b>arrondis</b> grossissent.`,R`Pour prouver un degré de précision, il faut aussi montrer que ça <b>rate</b> pour $x^{n+1}$.`],
ex:R`Ton examen porte sur les chapitres 4 et 5, mais ce chapitre est souvent dans les annales : une formule pour $f'$ à 4 points en 2022, et en 2024 le schéma centré, une formule d’intégration et l’approximation de $f''$. À voir après les chapitres 4 et 5.`,
src:'Slides du chapitre 3, et les annales 2022 et 2024 quand c’est indiqué',pdf:['Slide_Ch3.pdf']});

ch({id:'m-edo',sid:'methodes',n:'Schémas pour les équations différentielles',c:'Chapitre 4',min:12,
key:[
R`<b>Le problème de Cauchy</b> : trouver $y$ telle que $y'=f(t,y)$ et $y(a)=\alpha$. On calcule des valeurs $y_i\approx y(t_i)$ avec $t_i=a+ih$ et $h=\frac{b-a}N$.`,
R`<b>Euler</b> (ordre 1) : $y_{i+1}=y_i+h\,f(t_i,y_i)$. <b>Heun</b> (ordre 2) : on fait la moyenne de deux pentes. <b>RK4</b> (ordre 4) : quatre pentes.`,
R`<b>Adams</b> : on intègre $y'=f$ entre deux points et on remplace $f$ par son polynôme de Lagrange. Explicite = Bashforth, implicite = Moulton.`,
R`<b>Prédicteur-correcteur</b> : un schéma explicite donne une première valeur, un schéma implicite la corrige une fois.`],
s:[
['Existence et unicité (Cauchy-Lipschitz)',R`<p>Si $f$ est <b>continue</b> et <b>lipschitzienne en $y$</b>, c’est-à-dire $|f(t,y_1)-f(t,y_2)|\le L|y_1-y_2|$ avec $L$ qui ne dépend pas de $t$, alors le problème de Cauchy a une <b>unique</b> solution de classe $C^1$.</p>
<p>En pratique : si $\left|\frac{\partial f}{\partial y}\right|\le L$ partout, $f$ est lipschitzienne en $y$ (accroissements finis).</p>`],
['Schémas à un pas',R`<ul><li><b>Euler</b> : développement limité à l’ordre 1. $$y_{i+1}=y_i+h\,f(t_i,y_i)$$</li>
<li><b>Taylor d’ordre 2</b> : on ajoute le terme en $y''$, avec $y''=\frac{\partial f}{\partial t}+\frac{\partial f}{\partial y}f$. $$y_{i+1}=y_i+hf+\frac{h^2}2\Big(\frac{\partial f}{\partial t}+\frac{\partial f}{\partial y}f\Big)$$ Défaut : il faut calculer les dérivées de $f$.</li>
<li><b>Heun (RK2)</b> : même ordre, sans dérivée. $$y^*=y_i+hf(t_i,y_i)$$ $$y_{i+1}=y_i+\frac h2\big[f(t_i,y_i)+f(t_{i+1},y^*)\big]$$</li>
<li><b>RK4</b> : $K_1=f(t_i,y_i)$, $K_2=f(t_i+\frac h2,y_i+\frac h2K_1)$, $K_3=f(t_i+\frac h2,y_i+\frac h2K_2)$, $K_4=f(t_{i+1},y_i+hK_3)$. $$y_{i+1}=y_i+\frac h6(K_1+2K_2+2K_3+K_4)$$</li></ul>
<p><b>Exemple</b> : $y'=y$, $y(0)=2$, sur $[0,1]$ avec $N=2$, donc $h=0{,}5$.</p>
<ul><li>Euler : $y_1=3$, $y_2=4{,}5$.</li><li>Heun : $y_1=2+0{,}25(2+3)=3{,}25$, $y_2=5{,}28$.</li><li>Valeur exacte : $2e\approx5{,}44$. Heun est bien plus proche.</li></ul>`],
['Construire un schéma d’Adams',R`<p>La recette, la même à chaque fois :</p><ol><li>Écrire $\displaystyle y(t_{i+2})=y(t_{i+1})+\int_{t_{i+1}}^{t_{i+2}}f(t,y(t))\,dt$.</li>
<li>Remplacer $f$ par le polynôme $P$ qui passe par les points choisis.</li><li>Intégrer $P$ (poser $t=t_{i+1}+uh$ simplifie tout).</li></ol>
<ul><li><b>Bashforth à 2 pas</b> (points $i$ et $i+1$, explicite, ordre 2) : $$y_{i+2}=y_{i+1}+\frac h2\,(3f_{i+1}-f_i)$$</li>
<li><b>Moulton à 2 pas</b> (on ajoute le point $i+2$, implicite, ordre 3) : $$y_{i+2}=y_{i+1}+\frac h{12}\,(5f_{i+2}+8f_{i+1}-f_i)$$</li>
<li><b>Trapèzes</b>, ou Crank-Nicolson (implicite, 1 pas, ordre 2) : $y_{i+1}=y_i+\frac h2(f_i+f_{i+1})$.</li>
<li><b>Nyström à 2 pas</b> (on intègre sur deux pas) : $y_{i+2}=y_i+2hf_{i+1}$.</li></ul>
<p>À $k$ pas : Bashforth est d’ordre $k$, Moulton d’ordre $k+1$.</p>`],
['Démarrer, prédire, corriger',R`<ul><li><b>Démarrage</b> : un schéma à 2 pas a besoin de $y_1$. On le calcule avec un schéma à un pas <b>du même ordre</b> : Heun pour Bashforth à 2 pas.</li>
<li><b>Implicite</b> : $y_{i+2}$ est des deux côtés. Il faut résoudre une équation (point fixe), ce qui coûte cher.</li>
<li><b>Prédicteur-correcteur</b> : on ne fait qu’une itération.</li></ul>
<p>Prédicteur :</p>$$y^*=y_{i+1}+\tfrac h2(3f_{i+1}-f_i)$$<p>Correcteur :</p>$$y_{i+2}=y_{i+1}+\tfrac h{12}\big(5f(t_{i+2},y^*)+8f_{i+1}-f_i\big)$$
<p>Correcteur d’ordre $k+1$ avec prédicteur d’ordre $k$ : l’ensemble est d’ordre $k+1$.</p>`],
['Équation d’ordre 2, ou plus',R`<p>On se ramène à un système d’ordre 1. Pour $\theta''=-\frac gL\theta$, on pose $Y=\begin{pmatrix}\theta\\\theta'\end{pmatrix}$ :</p>$$Y'=\begin{pmatrix}0&1\\-\frac gL&0\end{pmatrix}Y,\qquad Y(0)=\begin{pmatrix}\theta_0\\0\end{pmatrix}$$<p>Ensuite Euler ou Heun s’appliquent, avec des vecteurs.</p>`]],
pi:[R`Dans Heun, la deuxième pente se prend en $(t_{i+1},y^*)$, pas en $(t_{i+1},y_i)$.`,R`Dans Adams, vérifier que la somme des coefficients vaut 1 : $\frac{3-1}2=1$ et $\frac{5+8-1}{12}=1$. Sinon il y a une erreur de calcul.`,R`« Implicite » veut dire que l’inconnue apparaît aussi <b>dans</b> $f$.`],
ex:R`Sans calculatrice. Construire un schéma en intégrant le polynôme d’interpolation est tombé en 2022 et en 2025, avec le prédicteur-correcteur à chaque fois. Il y a aussi du <b>Python</b> dans les trois annales : compléter une ligne, dire ce qui s’affiche ou écrire le programme. Tombées aussi : des questions du chapitre 3 (approcher $f'$ et $f''$, intégrer). Le chapitre 6 est de l’approfondissement, d’après ce que tu te souviens du prof.`,
src:'Slides du chapitre 4',pdf:['Slide_Ch4.pdf']});

ch({id:'m-err',sid:'methodes',n:'Analyse des erreurs : consistance, stabilité, ordre',c:'Chapitre 5',min:12,
key:[
R`Tout schéma à un pas s’écrit $y_{i+1}=y_i+h\,\Phi(t_i,y_i,h)$. <b>Toujours commencer par écrire $\Phi$.</b>`,
R`<b>Consistant</b> $\iff\Phi(t,y,0)=f(t,y)$.`,
R`<b>Stable</b> dès que $\Phi$ est lipschitzienne en $y$, avec une constante qui ne dépend pas de $h$.`,
R`<b>Consistant + stable = convergent.</b> Et si l’erreur de troncature est en $O(h^p)$, l’erreur finale l’est aussi.`],
s:[
['Consistance',R`<p><b>Erreur de troncature</b> (la solution exacte $y$ mise dans le schéma) :</p>$$\varepsilon_i=\frac{y(t_{i+1})-y(t_i)}h-\Phi(t_i,y(t_i),h)$$
<p>Le schéma est consistant si $\max_i|\varepsilon_i|\to0$ quand $h\to0$. <b>Critère rapide</b> : $\Phi(t,y,0)=f(t,y)$.</p>
<p><b>Exemples</b></p><ul><li>Heun : $\Phi(t,y,0)=\frac12(f+f)=f$. Consistant.</li><li>$\Phi=2f(t,\frac y2)$ : $\Phi(t,y,0)=2f(t,\frac y2)\ne f(t,y)$ en général. Pas consistant.</li></ul>`],
['Stabilité',R`<p>Idée : une petite erreur sur les données ne doit pas exploser, et ceci quel que soit $h$.</p>
$$\max_i|z_i-y_i|\le M_1|z_0-y_0|+M_2\max_i|\varepsilon_i|$$
<p><b>Critère</b> : il existe $L$ telle que $|\Phi(t,y_1,h)-\Phi(t,y_2,h)|\le L|y_1-y_2|$ pour tout $h\in\,]0,h_0]$.</p>
<p><b>Rédaction pour Heun</b>, avec $f$ $K$-lipschitzienne :</p>
$$\begin{aligned}|\Phi(y_1)-\Phi(y_2)|&\le\tfrac12K|y_1-y_2|\\&\quad+\tfrac12K(1+hK)|y_1-y_2|\\&\le K\Big(1+\tfrac{h_0K}2\Big)|y_1-y_2|\end{aligned}$$`],
['Ordre',R`<p>Ordre au moins $p$ $\iff\varepsilon_i=O(h^p)$ pour toute solution. <b>Méthode</b> :</p>
<ol><li>Développer $\dfrac{y(t+h)-y(t)}h=y'+\dfrac h2y''+\dfrac{h^2}6y'''+\dots$</li>
<li>Remplacer $y'=f$ et $y''=f_t+f_y\,f$.</li>
<li>Développer $\Phi$ avec $f(t+a,y+b)=f+a\,f_t+b\,f_y+O(h^2)$.</li>
<li>Faire la différence : la première puissance de $h$ qui reste donne l’ordre.</li></ol>
<p>À connaître : <b>Euler 1, Heun 2, RK4 4</b>.</p>`],
['Preuve de l’erreur d’Euler',R`<p>Hypothèses : $f$ est $L$-lipschitzienne en $y$ et $|y''|\le M$. On pose $e_i=y(t_i)-y_i$.</p>
<ol><li>Taylor : $y(t_{i+1})=y(t_i)+hf(t_i,y(t_i))+\frac{h^2}2y''(\zeta_i)$.</li>
<li>On soustrait le schéma : $|e_{i+1}|\le(1+hL)|e_i|+\frac{h^2}2M$.</li>
<li>Récurrence, avec $e_0=0$ : $|e_i|\le\dfrac{(1+hL)^i-1}{hL}\cdot\dfrac{h^2M}2$.</li>
<li>Comme $(1+hL)^i\le e^{ihL}\le e^{(b-a)L}$ :</li></ol>
$$\max_i|e_i|\le\frac{Mh}{2L}\big(e^{(b-a)L}-1\big)=O(h)$$`],
['A-stabilité et choix du pas',R`<p>On teste le schéma sur $y'=-Ay$ avec $\operatorname{Re}(A)>0$ : la vraie solution tend vers 0. Le schéma est <b>A-stable</b> si $y_i\to0$ pour <b>tout</b> $h>0$.</p>
<p><b>Méthode</b> : écrire $y_{i+1}=r\,y_i$, puis regarder quand $|r|<1$.</p>
<ul><li><b>Euler</b> : $r=1-Ah$. Pour $A$ réel, $|r|<1\iff0<Ah<2$. Donc <b>pas A-stable</b>, et son rayon de stabilité vaut 2.</li>
<li><b>Euler implicite</b> : $r=\dfrac1{1+Ah}$, donc $|r|<1$ toujours : A-stable.</li></ul>
<p>Avec l’ordinateur, trop réduire $h$ finit par augmenter l’erreur, à cause des <b>arrondis</b> : il existe un pas optimal.</p>`]],
pi:[R`Ne pas confondre stabilité (petites perturbations, $h\to0$) et A-stabilité (temps long, $h$ fixé).`,R`La constante de Lipschitz de $\Phi$ ne doit pas dépendre de $h$ : on majore $h$ par $h_0$.`,R`L’erreur sur <b>un pas</b> d’Euler est en $h^2$, mais l’erreur <b>finale</b> est en $h$.`,R`Dans la troncature, on met la solution exacte $y(t_i)$, pas $y_i$.`],
ex:R`La <b>preuve de l’erreur d’Euler</b> est tombée en 2025 : à savoir refaire. En 2022, il fallait lire l’ordre sur une courbe d’erreur en échelle logarithmique. Consistance et stabilité sont surtout travaillées en TD : aucune des trois annales ne les demande directement.`,
src:'Slides du chapitre 5',pdf:['Slide_Ch5.pdf']});

/* ===================== FOURIER ===================== */
ch({id:'f-leb',sid:'fourier',n:'Les outils de Lebesgue',c:'Intégrale de Lebesgue',min:10,
key:[
R`<b>Convergence dominée</b> : limite presque partout + domination par une fonction intégrable qui ne dépend pas de $n$ = on échange limite et intégrale.`,
R`<b>Tonelli</b> (fonction positive) : on échange toujours. <b>Fubini</b> : on échange si la fonction est intégrable sur le produit. On vérifie avec Tonelli appliqué à $|F|$.`,
R`<b>Dérivation sous l’intégrale</b> : c’est la dérivée qu’il faut dominer.`,
R`<b>Hölder</b> : $\|fg\|_1\le\|f\|_p\|g\|_q$ si $\frac1p+\frac1q=1$.`],
s:[
['Vocabulaire',R`<ul><li><b>Presque partout</b> (p.p.) : partout sauf sur un ensemble de mesure nulle. $\mathbb Q$ est de mesure nulle, donc $\int_{[0,1]}\mathbf 1_{\mathbb Q}=0$.</li>
<li><b>Mesurable</b> : toute fonction continue l’est, et les limites de fonctions mesurables aussi.</li>
<li><b>$f\in L^1$</b> $\iff f$ mesurable et $\int|f|<+\infty$.</li>
<li>$f=g$ p.p. $\Rightarrow\int f=\int g$. Si $f\ge0$ et $\int f=0$, alors $f=0$ p.p.</li></ul>`],
['Convergence monotone et Fatou',R`<ul><li><b>Beppo-Levi</b> : $f_n\ge0$ croissante vers $f$ $\Rightarrow\int f_n\to\int f$.</li>
<li><b>Fatou</b> : $f_n\ge0$ $\Rightarrow\int\liminf f_n\le\liminf\int f_n$.</li></ul>`],
['Convergence dominée',R`<p>Si</p><ol><li>$f_n(x)\to f(x)$ pour presque tout $x$,</li><li>$|f_n(x)|\le g(x)$ pour tout $n$, avec $g\in L^1$ <b>indépendante de $n$</b>,</li></ol><p>alors $f\in L^1$, $\int f_n\to\int f$ et $\|f_n-f\|_1\to0$.</p>
<p><b>Contre-exemple à connaître</b> : $f_n=n\mathbf 1_{[0,1/n]}$ tend vers 0 p.p., mais $\int f_n=1$. Il n’y a pas de domination.</p>`],
['Fubini et Tonelli : la rédaction',R`<ol><li>« $(x,y)\mapsto F(x,y)$ est mesurable. »</li><li>« Par <b>Tonelli</b>, $\iint|F|=\int\big(\int|F|\,dx\big)dy=\dots<+\infty$, donc $F\in L^1$. »</li><li>« Par <b>Fubini</b>, on peut échanger l’ordre d’intégration de $F$. »</li></ol>`],
['Intégrales à paramètre',R`<p>$G(\xi)=\int F(x,\xi)\,dx$ est dérivable et $G'(\xi)=\int\partial_\xi F(x,\xi)\,dx$ si :</p>
<ol><li>$F(\cdot,\xi)\in L^1$ pour tout $\xi$,</li><li>$F(x,\cdot)$ est dérivable pour presque tout $x$,</li><li>$|\partial_\xi F(x,\xi)|\le g(x)$ avec $g\in L^1$ indépendante de $\xi$.</li></ol>`],
['Espaces Lᵖ',R`<ul><li>$\|f\|_p=\big(\int|f|^p\big)^{1/p}$, et $\|f\|_\infty$ est la borne supérieure essentielle.</li>
<li><b>Minkowski</b> : $\|f+g\|_p\le\|f\|_p+\|g\|_p$. <b>Riesz-Fischer</b> : $L^p$ est complet.</li>
<li><b>Tests utiles</b> : $\int_0^1\frac{dx}{x^a}<\infty\iff a<1$, et $\int_1^\infty\frac{dx}{x^a}<\infty\iff a>1$.</li></ul>`]],
pi:[R`La fonction qui domine ne doit dépendre ni de $n$, ni du paramètre.`,R`Ne jamais écrire « par Fubini » sans avoir d’abord montré que $\iint|F|$ est finie.`,R`$\frac1{\sqrt x}$ est intégrable sur $]0,1]$, mais $\frac1x$ ne l’est pas.`],
ex:R`Tout doit être justifié. À chaque échange, écrire le <b>nom du théorème</b> et vérifier ses <b>hypothèses</b> une par une.`,
src:'Intégrale de Lebesgue',pdf:['Integral-de-Lebesgue.pdf']});

ch({id:'f-conv',sid:'fourier',n:'Le produit de convolution',c:'Chapitre 3',min:9,
key:[
R`$\displaystyle(f*g)(x)=\int f(x-y)\,g(y)\,dy$. C’est commutatif.`,
R`<b>Young</b> : si $\frac1p+\frac1q=1+\frac1r$, alors $\|f*g\|_r\le\|f\|_p\|g\|_q$. Cas le plus utile : $L^1*L^p\subset L^p$.`,
R`<b>Dérivation</b> : $(f*g)'=f*g'$. La convolution prend la régularité de la meilleure des deux fonctions.`,
R`<b>Approximation de l’identité</b> : $f_\varepsilon*f\to f$ quand $\varepsilon\to0$.`],
s:[
['Support',R`$$\operatorname{supp}(f*g)\subset\overline{\operatorname{supp}f+\operatorname{supp}g}$$<p>Pour calculer une convolution de fonctions définies par morceaux, on cherche d’abord les $y$ où $f(x-y)$ <b>et</b> $g(y)$ sont non nulles, puis on discute selon $x$.</p>
<p><b>Exemple</b> : $\mathbf 1_{[0,1]}*\mathbf 1_{[0,1]}(x)$ est la longueur de $[0,1]\cap[x-1,x]$. On obtient un triangle : $x$ sur $[0,1]$, $2-x$ sur $[1,2]$, 0 ailleurs.</p>`],
['Dans quel espace tombe-t-on ?',R`<div class="tw"><table><tr><th>Hypothèses</th><th>Résultat</th></tr>
<tr><td>$L^1*L^1$</td><td>$L^1$ (Tonelli puis Fubini)</td></tr>
<tr><td>$L^1*L^p$</td><td>$L^p$, $\|f*g\|_p\le\|f\|_1\|g\|_p$</td></tr>
<tr><td>$L^p*L^q$, $\frac1p+\frac1q=1$</td><td>continue et bornée, $\|f*g\|_\infty\le\|f\|_p\|g\|_q$ (Hölder)</td></tr>
<tr><td>idem, $1\lt p,q\lt\infty$</td><td>en plus, tend vers 0 à l’infini</td></tr></table></div>`],
['Approximation de l’identité',R`<p>Une famille $(f_\varepsilon)$ de $L^1$ telle que :</p><ol><li>$f_\varepsilon\ge0$ et $\int f_\varepsilon=1$,</li><li>pour tout $\delta>0$, $\displaystyle\int_{|x|\ge\delta}f_\varepsilon\to0$ quand $\varepsilon\to0$.</li></ol>
<p><b>Construction</b> : on part de $f\ge0$ intégrable et on pose $f_\varepsilon(x)=\dfrac c{\varepsilon^N}f\big(\frac x\varepsilon\big)$ avec $c=\dfrac1{\int f}$. Pour le point 1, changement de variable $y=\frac x\varepsilon$. Pour le point 2, convergence dominée.</p>
<p><b>Résultat</b> : si $f\in L^p$ avec $1\le p<\infty$, $f_\varepsilon*f\to f$ dans $L^p$. Si $f$ est continue et bornée, la convergence est uniforme sur tout compact.</p>
<p><b>Suite régularisante</b> : même chose, avec en plus $f_\varepsilon\in C^\infty$ et à support dans $B(0,\varepsilon)$.</p>`],
['Dérivation',R`<p>Si $f\in L^1$ et $g$ est $C^k$ avec ses dérivées bornées, alors $f*g$ est $C^k$ et $\partial^\alpha(f*g)=f*\partial^\alpha g$.</p>
<p><b>Exemple</b> : $\big(e^{-y^2}*f\big)'(x)=-2\displaystyle\int(x-y)e^{-(x-y)^2}f(y)\,dy$, même si $f$ n’est que dans $L^1$.</p>`]],
pi:[R`$L^p$ avec $p=\infty$ : l’approximation de l’identité ne converge pas en norme $L^\infty$ en général.`,R`Il n’y a pas d’élément neutre dans $L^1$ : aucune fonction $g$ ne vérifie $f*g=f$ pour tout $f$.`,R`On ne dérive qu’<b>une</b> des deux fonctions, pas les deux.`],
ex:R`Montrer que $f*g$ est bien définie en citant le bon théorème, calculer une convolution par morceaux, ou montrer qu’une famille est une approximation de l’identité.`,
src:'Chapitre 3, produit de convolution',pdf:['Chapitre 3_esilv.pdf']});

ch({id:'f-tf',sid:'fourier',n:'La transformée de Fourier',c:'Chapitre 4',min:15,
key:[
R`$\displaystyle\hat f(\xi)=\int f(x)\,e^{-ix\xi}\,dx$ pour $f\in L^1$. <b>Riemann-Lebesgue</b> : $\hat f$ est continue et tend vers 0 à l’infini.`,
R`<b>Dériver devient multiplier</b> : $\widehat{f'}=i\xi\hat f$ et $(\hat f)'=\widehat{-ixf}$. <b>Convoler devient multiplier</b> : $\widehat{f*g}=\hat f\,\hat g$.`,
R`<b>Inversion</b> : si $f$ et $\hat f$ sont dans $L^1$, $\displaystyle f(x)=\frac1{2\pi}\int\hat f(\xi)e^{ix\xi}d\xi$ p.p.`,
R`<b>Plancherel</b> : dans $L^2(\mathbb R)$, $\displaystyle\int|\hat f|^2=2\pi\int|f|^2$.`],
s:[
['Règles de calcul',R`<div class="tw"><table><tr><th>Fonction</th><th>Transformée</th></tr>
<tr><td>$f(x-\alpha)$</td><td>$e^{-i\alpha\xi}\hat f(\xi)$</td></tr><tr><td>$e^{i\alpha x}f(x)$</td><td>$\hat f(\xi-\alpha)$</td></tr>
<tr><td>$f(\lambda x)$</td><td>$\frac1{|\lambda|}\hat f\big(\frac\xi\lambda\big)$</td></tr>
<tr><td>$f'$</td><td>$i\xi\hat f(\xi)$</td></tr><tr><td>$f''$</td><td>$-\xi^2\hat f(\xi)$</td></tr>
<tr><td>$xf(x)$</td><td>$i(\hat f)'(\xi)$</td></tr><tr><td>$f*g$</td><td>$\hat f\,\hat g$</td></tr></table></div>
<p>Formule d’échange, pour $f,g\in L^1$ : $\int\hat f\,g=\int f\,\hat g$ (Fubini).</p>`],
['Transformées à connaître',R`<div class="tw"><table><tr><th>Fonction</th><th>Transformée</th></tr>
<tr><td>$e^{-\lambda|x|}$</td><td>$\dfrac{2\lambda}{\lambda^2+\xi^2}$</td></tr>
<tr><td>$\dfrac1{1+x^2}$</td><td>$\pi e^{-|\xi|}$ (par inversion)</td></tr>
<tr><td>$e^{-\lambda x^2}$</td><td>$\sqrt{\dfrac\pi\lambda}\;e^{-\xi^2/4\lambda}$</td></tr>
<tr><td>$\mathbf 1_{[-a,a]}$</td><td>$\dfrac{2\sin(a\xi)}\xi$</td></tr></table></div>
<p>Dans $\mathbb R^N$, la gaussienne donne $\big(\frac\pi\lambda\big)^{N/2}e^{-|\xi|^2/4\lambda}$, et le facteur de l’inversion est $\frac1{(2\pi)^N}$.</p>`],
['Hypothèses à écrire',R`<ul><li><b>Dériver $\hat f$</b> : il faut $f\in L^1$ et $xf\in L^1$.</li>
<li><b>Transformer $f'$</b> : il faut $f$ dérivable, $f\in L^1$ et $f'\in L^1$. Alors $f\to0$ à l’infini, donc le terme entre crochets de l’intégration par parties disparaît.</li>
<li><b>Inversion</b> : il faut $f\in L^1$ <b>et</b> $\hat f\in L^1$.</li>
<li><b>Injectivité</b> : si $\hat f=\hat g$, alors $f=g$ p.p. C’est ce qui permet de conclure « par injectivité ».</li></ul>
<p>Plus $f$ est régulière, plus $\hat f$ décroît vite. Plus $f$ décroît vite, plus $\hat f$ est régulière.</p>`],
['Schwartz et L²',R`<ul><li>$\mathcal S$ : fonctions $C^\infty$ qui décroissent, avec toutes leurs dérivées, plus vite que toute puissance. La gaussienne en fait partie. $\mathcal F$ est une bijection de $\mathcal S$ dans $\mathcal S$.</li>
<li>Dans $L^2$, Plancherel : $\displaystyle\int f\,\overline g=\frac1{2\pi}\int\hat f\,\overline{\hat g}$.</li>
<li>Produit : $\widehat{fg}=\frac1{2\pi}\hat f*\hat g$ pour $f,g\in L^2$.</li></ul>
<p><b>Exemple</b> : Plancherel avec $e^{-|x|}$ donne $\displaystyle\int\frac{4\,d\xi}{(1+\xi^2)^2}=2\pi\int e^{-2|x|}dx=2\pi$, donc $\displaystyle\int\frac{d\xi}{(1+\xi^2)^2}=\frac\pi2$.</p>`],
['Résoudre une équation avec Fourier',R`<p><b>La méthode</b> : on transforme, on isole $\hat u$, on reconnaît un produit de transformées, on revient avec la convolution.</p>
<p><b>$-\lambda u''+u=f$</b> devient $(1+\lambda\xi^2)\hat u=\hat f$, donc $\hat u=\dfrac{\hat f}{1+\lambda\xi^2}$ et</p>
$$u=\frac1{2\sqrt\lambda}\,e^{-|\cdot|/\sqrt\lambda}*f$$
<p><b>Chaleur</b> : $\partial_tu=\lambda\,\partial_{xx}u$, $u(0,\cdot)=u_0$. On transforme en $x$, à $\xi$ fixé :</p>
$$\partial_t\hat u=-\lambda\xi^2\hat u\;\Rightarrow\;\hat u(t,\xi)=e^{-\lambda t\xi^2}\hat u_0(\xi)$$ $$u(t,x)=\frac1{\sqrt{4\pi\lambda t}}\int e^{-\frac{(x-y)^2}{4\lambda t}}u_0(y)\,dy$$
<p><b>Ondes</b> : $\partial_{tt}u=c^2\partial_{xx}u$ donne $\partial_{tt}\hat u=-c^2\xi^2\hat u$, donc $\hat u=\hat\phi\cos(c\xi t)+\hat\psi\,\dfrac{\sin(c\xi t)}{c\xi}$.</p>
<p><b>Équation intégrale</b> $u+k*u=f$ : $\hat u=\dfrac{\hat f}{1+\hat k}$.</p>`]],
pi:[R`$\widehat{xf}=i(\hat f)'$, mais $\widehat{f'}=i\xi\hat f$ : ne pas mélanger les signes.`,R`Ne pas oublier le $\frac1{2\pi}$ dans l’inversion et dans Plancherel.`,R`$\hat f$ n’est pas toujours dans $L^1$ : pour $\mathbf 1_{[-a,a]}$, l’inversion directe ne s’applique pas.`,R`Pour l’équation de la chaleur, on transforme en $x$ seulement : $t$ reste un paramètre.`],
ex:R`Sans calculatrice. Dans les finals de 2024 et 2026 : la transformée de $e^{-a|x|}$, une convolution, et une équation du type $g''-a^2g=f$. En 2026, il y avait aussi l’inversion et Plancherel en question de cours. La chaleur et l’équation intégrale viennent du cours et des TD. Écrire les hypothèses à chaque théorème.`,
src:'Chapitre 4, transformation de Fourier',pdf:['Chapitre 4_esilv.pdf']});

/* ===================== BDD ===================== */
ch({id:'b-tr',sid:'bdd',n:'Les transactions',c:'CM4',min:7,
key:[
R`Une <b>transaction</b> est une suite de lectures et d’écritures, validée en entier (<code>COMMIT</code>) ou annulée en entier (<code>ROLLBACK</code>).`,
R`<b>ACID</b> : Atomicité (tout ou rien), Cohérence, Isolation (comme si elle était seule), Durabilité (définitif après le commit).`,
R`<b>4 anomalies</b> : mise à jour perdue, lecture sale, lecture non répétable, lecture fantôme.`,
R`<b>4 niveaux d’isolation</b>, du plus souple au plus strict. Plus c’est strict, moins il y a d’anomalies, mais moins il y a de concurrence.`],
s:[
['Reconnaître les anomalies',R`<ul><li><b>Mise à jour perdue</b> : T1 et T2 lisent la même valeur, puis écrivent toutes les deux. La dernière écrase l’autre. Exemple : deux paiements de 800 et 300, et le vendeur ne reçoit que 300.</li>
<li><b>Lecture sale</b> : T2 lit une valeur que T1 n’a pas validée, puis T1 est annulée.</li>
<li><b>Lecture non répétable</b> : T1 relit la <b>même ligne</b> et sa valeur a changé (<code>UPDATE</code> d’une autre transaction validée).</li>
<li><b>Lecture fantôme</b> : T1 relance la <b>même requête</b> et une ligne est apparue (<code>INSERT</code>).</li></ul>`],
['Niveaux d’isolation',R`<div class="tw sx"><table><tr><th>Niveau</th><th>Sale</th><th>Non répétable</th><th>Fantôme</th></tr>
<tr><td>read uncommitted</td><td>oui</td><td>oui</td><td>oui</td></tr><tr><td>read committed</td><td>non</td><td>oui</td><td>oui</td></tr>
<tr><td>repeatable read</td><td>non</td><td>non</td><td>oui</td></tr><tr><td>serializable</td><td>non</td><td>non</td><td>non</td></tr></table></div>
<ul><li>Par défaut : <b>repeatable read</b> pour MySQL (InnoDB), <b>read committed</b> pour Oracle, SQL Server et PostgreSQL.</li>
<li>En repeatable read, une mise à jour perdue reste possible avec <code>SELECT</code> puis <code>UPDATE</code>, sauf avec <code>SELECT … FOR UPDATE</code>.</li>
<li>Serializable : isolation totale, mais risque d’interblocages.</li></ul>`],
['Dans MySQL',R`<pre>START TRANSACTION;
UPDATE compte SET solde = solde - 100 WHERE id = 1;
UPDATE compte SET solde = solde + 100 WHERE id = 2;
COMMIT;      -- ou ROLLBACK;

SELECT @@transaction_isolation;
SET SESSION TRANSACTION
  ISOLATION LEVEL READ COMMITTED;</pre>
<p><b>Commit implicite</b> : <code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>, <code>LOCK TABLES</code> et un nouveau <code>START TRANSACTION</code> valident tout ce qui précède. On ne peut plus revenir en arrière.</p>`]],
pi:[R`Non répétable = une ligne <b>modifiée</b>. Fantôme = une ligne <b>ajoutée</b>.`,R`Lecture sale : la valeur lue n’est <b>pas validée</b>. Si elle est validée, c’est une lecture non répétable.`,R`Un <code>CREATE TABLE</code> au milieu d’une transaction valide ce qui précède.`],
ex:R`QCM de 22 questions, tout ou rien. Dans l’examen blanc, cette partie fait les questions 1 à 4 (3 points sur 20).`,
src:'CM4, les transactions',pdf:['CM4.pdf']});

ch({id:'b-conc',sid:'bdd',n:'Le contrôle de la concurrence',c:'CM5',min:14,
key:[
R`<b>Conflit</b> : deux transactions différentes, la même donnée, au moins une écriture.`,
R`<b>Sérialisable</b> $\iff$ le graphe de précédence n’a <b>pas de cycle</b>.`,
R`<b>2PL</b> : on prend tous ses verrous, puis on les rend. Il garantit la sérialisabilité, mais pas l’absence d’interblocage.`,
R`<b>Estampilles</b> : l’ordre d’arrivée décide. Celle qui arrive trop tard est annulée, et il n’y a jamais d’interblocage.`],
s:[
['Graphe de précédence',R`<ol><li>Prendre chaque donnée séparément.</li><li>Pour chaque conflit, tracer un arc de la transaction qui passe <b>en premier</b> vers l’autre.</li><li>Chercher un cycle. S’il n’y en a pas, l’ordre des flèches donne l’ordre série.</li></ol>
<p><b>Exemple</b> : <code>R1(A) W2(A) R2(B) W1(B)</code>. Sur A : $T_1\to T_2$. Sur B : $T_2\to T_1$. Cycle, donc <b>pas sérialisable</b>.</p>
<p>Conflit lecture-écriture : lecture non répétable. Écriture-lecture : lecture sale. Écriture-écriture : mise à jour perdue.</p>`],
['Verrous et 2PL',R`<ul><li><b>S</b> (partagé) pour lire, <b>X</b> (exclusif) pour écrire. Seuls deux S sont compatibles.</li><li>Une transaction seule à avoir S sur une donnée peut passer à X.</li></ul>
<div class="tw"><table><tr><th>Version</th><th>Règle</th><th>Garantit</th></tr>
<tr><td>2PL</td><td>plus aucun verrou pris après le premier rendu</td><td>sérialisable</td></tr>
<tr><td>strict</td><td>en plus, les X sont gardés jusqu’au commit</td><td>+ pas d’annulation en cascade</td></tr>
<tr><td>rigoureux</td><td>tous les verrous gardés jusqu’au commit</td><td>+ ordre série = ordre des commits</td></tr></table></div>
<p>Aucune des trois versions n’évite les <b>interblocages</b>.</p><p><b>Cascade</b> : T2 a lu une valeur non validée de T1. Si T1 est annulée, T2 doit l’être aussi.</p>`],
['Interblocages',R`<ul><li><b>Graphe d’attente</b> : $T_i\to T_j$ si $T_i$ attend un verrou de $T_j$. <b>Cycle = interblocage.</b></li>
<li><b>En sortir</b> : annuler une victime, celle qui coûte le moins. Compter ses annulations évite la <b>famine</b> (toujours la même victime).</li></ul>
<p><b>Les éviter</b>, quand $T_i$ demande un verrou tenu par $T_j$ :</p>
<div class="tw"><table><tr><th></th><th>$T_i$ plus ancienne</th><th>$T_i$ plus jeune</th></tr><tr><td>Wait-die</td><td>elle attend</td><td>elle est annulée</td></tr><tr><td>Wound-wait</td><td>elle fait annuler $T_j$</td><td>elle attend</td></tr></table></div>
<p>L’annulée repart avec la <b>même</b> estampille, pour vieillir et finir par passer.</p>`],
['Estampilles',R`<p>Chaque transaction a une estampille $ST$ (petite = ancienne). Chaque donnée garde $L\_ST$ et $E\_ST$, la plus grande estampille qui l’a lue et écrite.</p>
<ul><li><b>Lire $A$</b> : autorisé si $ST(T)\ge E\_ST(A)$. Ensuite $L\_ST(A)=\max(L\_ST(A),ST(T))$.</li>
<li><b>Écrire $A$</b> : autorisé si $ST(T)\ge L\_ST(A)$ <b>et</b> $ST(T)\ge E\_ST(A)$. Ensuite $E\_ST(A)=ST(T)$.</li><li>Sinon : annulée, elle repart avec une <b>nouvelle</b> estampille.</li></ul>
<p>Avantage : pas d’interblocage, et sérialisable. Défaut : des cascades restent possibles, et la récupérabilité n’est pas garantie.</p>`],
['Validation (optimiste)',R`<p>Trois phases : <b>lecture</b> (on travaille sur des copies), <b>validation</b>, <b>écriture</b>. Pour valider $T_j$, il faut, pour chaque $T_i$ validée avant :</p>
<ul><li>soit $\text{Fin}(T_i)<\text{Début}(T_j)$,</li><li>soit $\text{Début}(T_j)<\text{Fin}(T_i)<\text{Validation}(T_j)$ et $T_j$ n’a <b>rien lu</b> de ce que $T_i$ a écrit.</li></ul><p>Efficace quand il y a peu de conflits.</p>`]],
pi:[R`Deux lectures ne sont jamais en conflit.`,R`La plus <b>ancienne</b> a la plus <b>petite</b> estampille.`,R`Même estampille après wait-die ou wound-wait, <b>nouvelle</b> estampille avec le protocole à estampilles.`,R`Pour savoir si c’est du 2PL strict, vérifier d’abord que c’est du 2PL : aucun verrou pris après un verrou rendu.`],
ex:R`La partie la plus rentable : dans l’examen blanc, questions 5 à 15, soit 11 points sur 20. Savoir lire un ordonnancement et tracer le graphe sans se tromper de sens.`,
src:'CM5, contrôle de concurrence',pdf:['CM5.pdf']});

ch({id:'b-rec',sid:'bdd',n:'La récupération après une panne',c:'CM6',min:11,
key:[
R`Le <b>journal</b> note chaque changement avant qu’il soit fait : <code>&lt;Ti, X, ancienne, nouvelle&gt;</code>. Règle d’or (WAL) : <b>le journal d’abord, la donnée ensuite</b>.`,
R`<b>Redo</b> : on remet les nouvelles valeurs, vers l’avant. <b>Undo</b> : on remet les anciennes, vers l’arrière.`,
R`Après un crash : <code>commit</code> ou <code>abort</code> dans le journal = redo. <code>start</code> sans fin = undo.`,
R`Un <b>checkpoint</b> évite de relire tout le journal.`],
s:[
['Pannes et stockage',R`<ul><li><b>Transaction</b> : erreur logique ou interblocage. <b>Système</b> : la mémoire vive est perdue, le disque reste. <b>Disque</b> : il faut des copies.</li>
<li><b>Volatil</b> (RAM), <b>non volatil</b> (disque), <b>stable</b> (idéal, approché avec plusieurs copies).</li>
<li><code>read</code> et <code>write</code> travaillent dans le tampon en mémoire. <code>input</code> et <code>output</code> font l’échange avec le disque, parfois bien plus tard.</li></ul>`],
['Le journal',R`<pre>&lt;T0 start&gt;
&lt;T0, A, 1000, 950&gt;
&lt;T0, B, 2000, 2050&gt;
&lt;T0 commit&gt;
&lt;T1 start&gt;
&lt;T1, C, 700, 600&gt;</pre>
<p>Crash ici : <b>redo(T0)</b>, donc A = 950 et B = 2050. Puis <b>undo(T1)</b>, donc C = 700, et on écrit <code>&lt;T1, C, 700&gt;</code> puis <code>&lt;T1 abort&gt;</code>.</p>
<ul><li>Une transaction est validée quand son <code>commit</code> est <b>écrit sur stockage stable</b>, même si les données sont encore en mémoire.</li>
<li><b>Undo écrit dans le journal</b> (enregistrements de compensation), redo n’écrit rien.</li></ul>`],
['L’algorithme en deux phases',R`<ol><li><b>Redo</b>, du dernier checkpoint vers la fin : on refait <b>tout</b>, même les transactions annulées (on répète l’histoire). La liste à annuler part de la liste $L$ du checkpoint : on ajoute à chaque <code>start</code>, on retire à chaque <code>commit</code> ou <code>abort</code>.</li>
<li><b>Undo</b>, de la fin vers le début : on annule ce qui reste dans la liste, jusqu’à trouver leur <code>start</code>. On écrit alors <code>&lt;Ti abort&gt;</code>.</li></ol>`],
['Checkpoints',R`<ol><li>Écrire le journal sur stockage stable.</li><li>Écrire les blocs modifiés sur le disque.</li><li>Écrire <code>&lt;checkpoint L&gt;</code>, avec $L$ les transactions actives.</li></ol>
<ul><li>Terminée <b>avant</b> le checkpoint : on l’ignore.</li><li>Terminée <b>après</b> : redo.</li><li>Pas terminée au crash : undo.</li></ul>
<p><b>Checkpoint flou</b> : l’arrêt est très court, les blocs sont écrits en arrière-plan, puis le pointeur <code>last_checkpoint</code> est mis à jour.</p>`],
['Steal, force',R`<ul><li><b>Steal</b> : un bloc peut partir sur le disque <b>avant</b> le commit. Il faut donc pouvoir faire <b>undo</b>.</li><li><b>Force</b> : tous les blocs partent sur le disque <b>au</b> commit. Alors redo devient inutile.</li></ul>
<div class="tw sx"><table><tr><th></th><th>No-steal</th><th>Steal</th></tr><tr><td>Force</td><td>ni undo ni redo</td><td>undo</td></tr><tr><td>No-force</td><td>redo</td><td>undo et redo</td></tr></table></div>
<p>Le choix courant est <b>steal + no-force</b> : le plus rapide, avec undo et redo.</p>`],
['Undo logique et sauvegarde à distance',R`<ul><li>Si les verrous sont rendus tôt (index B+), on annule par l’<b>opération inverse</b> : insertion ⇄ suppression. Avant <code>operation-end</code> : undo physique. Après : undo logique. Le <b>redo reste toujours physique</b>.</li>
<li><b>One-safe</b> : commit dès que le site principal a écrit (on peut perdre des transactions). <b>Two-very-safe</b> : il faut les deux sites. <b>Two-safe</b> : les deux s’ils sont actifs, sinon le principal seul. C’est le bon compromis.</li></ul>`]],
pi:[R`Une transaction annulée (<code>abort</code> dans le journal) est <b>refaite</b> en phase redo, avec ses compensations.`,R`Steal impose <b>undo</b>, no-force impose <b>redo</b>. Pas l’inverse.`,R`Dans <code>&lt;Ti, X, V1, V2&gt;</code>, V1 est l’ancienne valeur : undo utilise V1, redo utilise V2.`],
ex:R`Questions 16 à 22 de l’examen blanc, soit 6 points sur 20. Le classique : un journal avec un checkpoint et un crash, et il faut dire qui est ignoré, refait ou annulé.`,
src:'CM6, système de récupération',pdf:['CM6.pdf']});

/* ===================== STRUCTURES ===================== */
ch({id:'s-base',sid:'structures',n:'Statique, liaisons et géométrie des sections',c:'Chapitre 1',min:9,
key:[
R`<b>Équilibre</b> : $\sum F_x=0$, $\sum F_y=0$, $\sum M_A=0$. C’est toujours la première étape.`,
R`<b>Appuis</b> : appui simple 1 inconnue, articulation 2, encastrement 3.`,
R`<b>Moment quadratique</b> : rectangle $\frac{bh^3}{12}$, cercle $\frac{\pi d^4}{64}$. <b>Huygens</b> : $I_\Delta=I_G+A\,d^2$.`,
R`<b>Treillis</b> : $h=N+r-2n$. Isostatique si $h=0$.`],
s:[
['Hypothèses de la RDM',R`<p>Poutre longue, matériau homogène, isotrope, élastique linéaire, petites déformations.</p>
<ul><li><b>Saint-Venant</b> : loin des appuis et des charges, les contraintes ne dépendent que des efforts internes.</li><li><b>Navier-Bernoulli</b> : une section plane et perpendiculaire à la ligne moyenne le reste après déformation.</li></ul>`],
['Moment d’une force et charges',R`<p>$M_A(F)=F\times d$, avec $d$ le bras de levier, perpendiculaire à la force.</p>
<ul><li>Charge uniforme $q$ sur $L$ : force $qL$ au <b>milieu</b>.</li><li>Charge triangulaire : force $\frac{q_{max}L}2$ à $\frac{2L}3$ de la pointe.</li></ul>
<p>Prendre les moments <b>par rapport à un appui</b> fait disparaître ses réactions.</p>`],
['Centre de gravité',R`$$Y_G=\frac{\sum A_i\,y_i}{\sum A_i}$$<p>Le moment statique vaut $Q_x=A\,Y_G$. Il est nul pour un axe qui passe par $G$. Un trou compte comme une aire négative.</p>`],
['Moment quadratique d’une section composée',R`<ol><li>Découper en rectangles et trouver $Y_G$.</li><li>Pour chaque morceau : $I_{G_i}+A_i(Y_{G_i}-Y_G)^2$.</li><li>Additionner. Retrancher les vides.</li></ol>
<p><b>Section en I</b> (10 × 10 cm, deux vides de 4 × 6 cm) :</p>$$I=\frac{10\cdot10^3}{12}-2\cdot\frac{4\cdot6^3}{12}=689{,}3\ \text{cm}^4$$
<p>La retranche directe marche ici parce que les vides sont centrés sur l’axe.</p>`],
['Treillis',R`<p>$h=N+r-2n$, avec $N$ barres, $r$ réactions, $n$ nœuds. $h<0$ : hypostatique (instable). $h=0$ : isostatique. $h>0$ : hyperstatique.</p>
<p>Exemple : 15 barres, 3 réactions, 9 nœuds : $15+3-18=0$, isostatique. Chaque barre est en traction ou en compression pure, et on écrit l’équilibre de chaque nœud.</p>`]],
pi:[R`Dans $\frac{bh^3}{12}$, $h$ est la dimension <b>perpendiculaire</b> à l’axe de flexion.`,R`Huygens ajoute $A\,d^2$ seulement en <b>partant</b> du centre de gravité.`,R`$1\ \text{cm}^4=10^4\ \text{mm}^4$.`],
ex:R`Les réactions et le moment quadratique servent dans presque tous les exercices : une erreur ici se paie partout. Vérifier $R_A+R_B$ = charge totale.`,
src:'Chapitre 1, introduction au calcul de structures',pdf:['Chapitre 1-Introduction au calcul de structures.pdf']});

ch({id:'s-cont',sid:'structures',n:'Contraintes et déformations',c:'Chapitre 2',min:11,
key:[
R`<b>Traction</b> : $\sigma=\frac NS$, $\sigma=E\varepsilon$, $\varepsilon=\frac{\Delta L}{L_0}$, donc $\Delta L=\frac{N L_0}{ES}$.`,
R`<b>Cisaillement</b> : $\tau=\frac TS$ et $\tau=G\gamma$, avec $G=\frac E{2(1+\nu)}$.`,
R`<b>Torsion</b> : $\tau_{max}=\frac{M_t}{I_0}R$. <b>Flexion</b> : $\sigma=-\frac{M_f}{I_{Gz}}y$.`,
R`<b>Résistance</b> : contrainte réelle $\le$ limite élastique divisée par le coefficient de sécurité.`],
s:[
['Traction et compression',R`<ul><li>Unités : N, mm² et MPa ($1\ \text{MPa}=1\ \text{N/mm}^2$).</li><li>Traction : $\sigma>0$. Compression : $\sigma<0$, avec un risque de <b>flambement</b> si la pièce est longue.</li>
<li><b>Poisson</b> : $\varepsilon_y=-\nu\,\varepsilon_x$ (en s’allongeant, la pièce s’amincit).</li></ul>
<p><b>Courbe de traction</b> : zone élastique (la pente est $E$), limite $R_e$ (ou $R_{e0,2}$, pour 0,2 % de déformation restante), zone plastique, maximum $R_m$, striction, rupture.</p>`],
['Dimensionner',R`$$\sigma\le\sigma_{adm}=\frac{\sigma_e}C,\qquad\tau\le\tau_{adm}=\frac{\tau_e}C,\qquad C>1$$
<p><b>Exemple</b> : si $\sigma=49{,}7$ MPa et que le coefficient vaut 4, il faut $\sigma_e\ge4\times49{,}7\approx199$ MPa.</p>`],
['Cisaillement',R`<p>$\tau=\dfrac TS$, où $S$ est l’aire <b>totale</b> cisaillée : l’aire du rivet multipliée par le nombre de plans de cisaillement.</p>`],
['Torsion d’un arbre',R`<ul><li>$\tau=G\theta r$, nulle au centre et maximale au bord : $\tau_{max}=\dfrac{M_t\,R}{I_0}$.</li>
<li>Cercle plein : $I_0=\dfrac{\pi d^4}{32}$. Tube : $\dfrac{\pi(D^4-d^4)}{32}$.</li><li>Angle total : $\varphi=\dfrac{M_t\,L}{G\,I_0}$, en radians.</li>
<li>Puissance : $P=M_t\,\omega$, avec $\omega=\dfrac{2\pi n}{60}$ si $n$ est en tours par minute.</li></ul>`],
['Flexion',R`<ul><li><b>Pure</b> : $N=0$ et $T=0$. <b>Simple</b> : $N=0$ et $T\ne0$.</li><li>D’un côté les fibres sont tendues, de l’autre comprimées. Entre les deux, la <b>fibre neutre</b> passe par le centre de gravité.</li></ul>
$$\sigma_{max}=\frac{|M_f|_{max}\;y_{max}}{I_{Gz}}$$`],
['Concentration de contraintes',R`<p>Près d’un trou ou d’un changement de section, la contrainte réelle est plus grande : $\sigma_{max}=K_t\,\sigma_{nom}$. $K_t$ se lit sur un abaque et dépend de la forme et du type de sollicitation.</p>
<p><b>Exemple du cours</b> : $F=50\,000$ N, plaque de 10 mm, largeur réduite 64 mm. $\sigma_{nom}=\frac{50000}{640}=78$ MPa, et avec $K_t=2{,}5$ : $\sigma_{max}=195$ MPa.</p>`]],
pi:[R`$\sigma_{nom}$ se calcule sur la section <b>réduite</b>.`,R`Torsion : $I_0=\frac{\pi d^4}{32}$. Flexion : $I=\frac{\pi d^4}{64}$. Un facteur 2 entre les deux.`,R`1 daN = 10 N, et en N·mm : $1\ \text{kN·m}=10^6\ \text{N·mm}$.`],
ex:R`Calculatrice non programmable autorisée. En janvier 2026, 4 points sur une vis en traction (contrainte, allongement, limite élastique) et 4 points sur un arbre à deux diamètres (contrainte dans chaque section, puis contrainte maximale avec $K_t$).`,
src:'Chapitre 2, contraintes et déformations',pdf:['Chapitre 2-contraintes déformations-Version finale.pdf']});

ch({id:'s-flex',sid:'structures',n:'Flexion, diagrammes et déformée',c:'Chapitre 3',min:12,
key:[
R`<b>L’ordre</b> : réactions, coupures, $T(x)$ et $M_f(x)$, vérifier $T=-M_f'$, tracer, chercher $|M_f|_{max}$.`,
R`<b>Section dangereuse</b> : là où $|M_f|$ est maximal, souvent où $T=0$.`,
R`<b>Navier</b> : $\sigma=-\dfrac{M_f}{I_{Gz}}\,y$.`,
R`<b>Déformée</b> : $EI\,v''=M_f$, on intègre deux fois, et les appuis donnent les constantes.`],
s:[
['Méthode des coupures',R`<ol><li>Une coupure par <b>tronçon</b> : on change à chaque appui, force, couple, début ou fin de charge.</li><li>On isole la partie <b>gauche</b>, de longueur $x$.</li><li>$\sum F_y=0$ donne $T$. $\sum M=0$ <b>au point de la coupure</b> donne $M_f$.</li></ol>
<p>Avec la convention du cours : $T=-R_A+qx$ et $M_f=R_Ax-\dfrac{qx^2}2$ sous une charge uniforme.</p>`],
['Exemple complet du cours',R`<p>Poutre de 4 m sur deux appuis : 5 kN/m sur $[0,2]$, puis 10 kN/m sur $[2,4]$.</p>
<ul><li><b>Réactions</b> : $4R_B=10\times1+20\times3=70$, donc $R_B=17{,}5$ kN et $R_A=12{,}5$ kN.</li>
<li><b>$0\le x\le2$</b> : $M_f=12{,}5x-2{,}5x^2$, donc $M_f(2)=15$ kN·m.</li>
<li><b>$2\le x\le4$</b> : $M_f=-10+22{,}5x-5x^2$. On retrouve bien $M_f(2)=15$ et $M_f(4)=0$.</li>
<li><b>Maximum</b> : $M_f'=22{,}5-10x=0$, donc $x=2{,}25$ m et $M_{max}=15{,}3$ kN·m.</li></ul>`],
['Lire et vérifier un diagramme',R`<ul><li>Force ponctuelle : <b>saut</b> de $T$, cassure de $M_f$.</li><li>Couple ponctuel : <b>saut</b> de $M_f$.</li><li>Sans charge : $T$ constant et $M_f$ droit. Charge uniforme : $T$ droit et $M_f$ parabole. Charge triangulaire : $T$ parabole et $M_f$ de degré 3.</li>
<li>Aux extrémités articulées ou sur appui simple, sans couple : $M_f=0$.</li></ul>`],
['Déformée',R`$$\begin{aligned}EI\,v''&=M_f\\EI\,v'&=\int M_f+C_1\\EI\,v&=\iint M_f+C_1x+C_2\end{aligned}$$
<ul><li>Appui simple ou articulation : $v=0$.</li><li>Encastrement : $v=0$ <b>et</b> $v'=0$.</li><li>Entre deux tronçons : $v$ et $v'$ sont continues.</li></ul>
<p><b>Console</b> (encastrée en 0, force $F$ vers le bas au bout) : $M_f=-F(L-x)$. Avec $v(0)=v'(0)=0$ :</p>
$$EI\,v=-F\Big(\frac{Lx^2}2-\frac{x^3}6\Big),\qquad|v_{max}|=\frac{FL^3}{3EI}$$`]],
pi:[R`Une seule coupure ne suffit pas s’il y a plusieurs tronçons.`,R`Dans la coupure, on ne compte que la charge <b>déjà passée</b>, sur la longueur $x$, et pas toute la charge.`,R`Si $M_f$ n’est pas continu en changeant de tronçon, et qu’il n’y a pas de couple, il y a une erreur.`,R`Section sans symétrie horizontale : calculer $\sigma$ en haut <b>et</b> en bas.`],
ex:R`L’exercice à 8 points de janvier 2026 : une poutre sur deux appuis, avec les réactions, $T$ et $M_f$, les diagrammes, la section critique, le moment quadratique et $\sigma_{max}$. La déformée n’est pas tombée cette année-là.`,
src:'Chapitre 3, flexion et diagrammes',pdf:['Chapitre3- flexion et diagrammes des efforts internes-VF.pdf']});

/* ===================== OPTIMISATION ===================== */
ch({id:'o-nl',sid:'optimisation',n:'Optimisation de fonctions',c:'CM1',min:12,
key:[
R`<b>Étape 1</b> : résoudre $\nabla f=0$ pour trouver les points critiques.`,
R`<b>Étape 2</b> : calculer la hessienne $H$ en chaque point. À 2 variables : $\det H>0$ et trace $>0$ : min. $\det H>0$ et trace $<0$ : max. $\det H<0$ : selle.`,
R`<b>Global</b> : si $f$ est convexe partout, le min est global. Concave partout, le max est global.`,
R`<b>Avec contraintes</b> : Lagrangien $\mathcal L=f-\sum\lambda_jg_j$, dérivées nulles, puis hessienne bordée.`],
s:[
['Signe d’une matrice',R`<p>On calcule les <b>mineurs principaux diagonaux</b> $D_1,D_2,\dots,D_n$ (les déterminants en partant du coin en haut à gauche).</p>
<ul><li>Tous $>0$ : <b>définie positive</b>, donc minimum.</li><li>Signes alternés en commençant par $-$ : <b>définie négative</b>, donc maximum.</li><li>Pour « semi-définie », il faut regarder <b>tous</b> les mineurs principaux, pas seulement les diagonaux.</li></ul>
<p>$f$ est convexe $\iff H$ est semi-définie positive partout. Concave $\iff$ semi-définie négative partout.</p>`],
['Sans contrainte : exemple du cours',R`<p>$f(x,y)=3xy-x^3-y^3$.</p><ol><li>$\nabla f=(3y-3x^2,\;3x-3y^2)=0$ donne $(0,0)$ et $(1,1)$.</li><li>$H=\begin{pmatrix}-6x&3\\3&-6y\end{pmatrix}$.</li>
<li>En $(0,0)$ : $\det=-9<0$, point selle.</li><li>En $(1,1)$ : $\det=27>0$ et trace $=-12<0$, <b>maximum local</b>, de valeur 1.</li><li>Pas global : $f(-1,-1)=5>1$.</li></ol>`],
['Avec contraintes égalité : Lagrange',R`<ol><li><b>Qualification</b> : la jacobienne des contraintes est de rang maximal (automatique si elles sont affines et indépendantes).</li><li>$\mathcal L(x,\lambda)=f(x)-\sum_j\lambda_j\,(g_j(x)-b_j)$.</li><li>Résoudre $\dfrac{\partial\mathcal L}{\partial x_i}=0$ avec les contraintes.</li><li>Conclure avec l’ordre 2.</li></ol>
<p>$\lambda_j$ est la variation de l’optimum quand $b_j$ augmente d’une unité.</p>
<p><b>Exemple</b> : maximiser $xy$ avec $x+y=10$. $y=\lambda$, $x=\lambda$, donc $x=y=5$, $\lambda=5$ et $f=25$.</p>`],
['Ordre 2 : hessienne bordée',R`$$H_B=\begin{pmatrix}0&J_g\\J_g^T&\nabla^2_x\mathcal L\end{pmatrix}$$
<p>$n$ variables, $p$ contraintes : on regarde les <b>$n-p$ derniers</b> mineurs diagonaux.</p>
<ul><li><b>Minimum</b> : ils ont tous le signe de $(-1)^p$.</li><li><b>Maximum</b> : ils alternent, et le dernier (le déterminant complet) a le signe de $(-1)^n$.</li></ul>
<p>Cas courant $n=2$, $p=1$ : un seul déterminant à calculer. <b>Positif : max. Négatif : min.</b> Pour l’exemple $xy$ : $\det\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}=2>0$, donc max.</p>
<p><b>Autre méthode</b> : remplacer la contrainte dans $f$, ou prendre les directions $h$ telles que $J_gh=0$ et regarder le signe de $h^T\nabla^2_x\mathcal L\,h$.</p>`]],
pi:[R`$\det H=0$ : on ne peut <b>pas conclure</b> avec la hessienne. Il faut étudier $f$ autour du point.`,R`Un minimum local n’est global que si on a justifié la convexité (ou un autre argument).`,R`Ne pas oublier de vérifier que la contrainte est satisfaite.`],
ex:R`Aucune des quatre annales de ton dossier ne pose de question sur ce chapitre : à voir après la programmation linéaire et le transport. Présenter toujours dans l’ordre : points critiques, hessienne, nature, local ou global.`,
src:'CM1, optimisation de fonctions',pdf:['COURS_RO_CM1-ESILV_A3.PDF','Chap 1 - (CM1) Optimisation.pdf']});

ch({id:'o-pl',sid:'optimisation',n:'Programmation linéaire et dualité',c:'CM3',min:13,
key:[
R`<b>Primal</b> $\max c^Tx$, $Ax\le b$, $x\ge0$. <b>Dual</b> $\min b^Tu$, $A^Tu\ge c$, $u\ge0$.`,
R`<b>Dualité forte</b> : à l’optimum, les deux valeurs sont égales.`,
R`<b>Écarts complémentaires</b> : $e_i\,u_i=0$ et $x_j\,f_j=0$. C’est ce qui permet de passer d’une solution à l’autre.`,
R`$u_i$ est le <b>coût marginal</b> : ce que rapporte une unité de plus de la ressource $i$.`],
s:[
['Le simplexe, en bref',R`<ol><li><b>Forme standard</b> : ajouter une variable d’écart $e_i\ge0$ par contrainte $\le$.</li><li><b>Entrante</b> (max) : le plus grand coût réduit $c_j-z_j>0$.</li><li><b>Sortante</b> : le plus petit ratio $\dfrac{b_i}{a_{ij}}$ avec $a_{ij}>0$.</li><li><b>Pivot</b>, et on recommence. Fini quand tous les $c_j-z_j\le0$.</li></ol>
<p>À l’optimum, les $u_i$ se lisent au signe près sous les variables d’écart. Un coût réduit nul hors base signale plusieurs solutions optimales.</p>`],
['Écrire le dual',R`<ul><li>Une contrainte du primal donne une variable du dual, et une variable donne une contrainte.</li><li>$b$ et $c$ échangent leurs rôles, et $A$ est transposée.</li><li>Une contrainte $\ge$ dans un max : la multiplier d’abord par $-1$. Une contrainte $=$ : variable duale de signe libre.</li><li>Le dual du dual est le primal.</li></ul>`],
['Exemple complet',R`<p>$\max x_1+2x_2$ avec $x_1+3x_2\le450$, $2x_1+x_2\le350$, $x_1+x_2\le200$.</p>
<ul><li><b>Primal</b> : $x=(75,125)$, $z=325$. Contraintes 1 et 3 saturées, $e_2=75$.</li>
<li><b>Dual</b> : $\min450u_1+350u_2+200u_3$ avec $u_1+2u_2+u_3\ge1$ et $3u_1+u_2+u_3\ge2$.</li>
<li><b>Écarts</b> : $e_2\ne0$ donc $u_2=0$. $x_1,x_2\ne0$ donc les deux contraintes duales sont des égalités : $u_1+u_3=1$ et $3u_1+u_3=2$.</li>
<li>$u=(\frac12,0,\frac12)$ et $450\cdot\frac12+200\cdot\frac12=325$. <b>Égal à $z$, c’est vérifié.</b></li></ul>
<p>Une unité de plus de la ressource 1 rapporte 0,5. La ressource 2 n’est pas épuisée : une unité de plus ne rapporte rien.</p>`],
['Dual du simplexe',R`<p>À utiliser quand les coûts réduits sont bons ($\le0$) mais qu’un $b_i$ est négatif.</p><ol><li><b>Sortante d’abord</b> : le $b_i$ le plus négatif.</li><li><b>Entrante</b> : le plus petit $\left|\dfrac{c_j-z_j}{a_{ij}}\right|$ avec $a_{ij}<0$.</li><li>Le pivot est négatif. Fini quand tous les $b_i\ge0$.</li></ol>`]],
pi:[R`Dual d’un max avec $\le$ : c’est un min avec $\ge$. Bien transposer $A$.`,R`Si $e_i=0$, on ne peut <b>rien</b> dire de $u_i$. C’est seulement $e_i\ne0$ qui force $u_i=0$.`,R`Toujours finir en vérifiant que $c^Tx=b^Tu$.`],
ex:R`Écrire le dual et le résoudre avec les écarts complémentaires, puis expliquer ce que veulent dire les $u_i$. Un programme linéaire à résoudre et son dual à écrire tombent dans les quatre annales de ton dossier.`,
src:'CM3, dualité. Le simplexe est un rappel : le CM2 n’est pas dans ton dossier',pdf:['CM3_ESILV_2026-2027EL.pdf']});

ch({id:'o-tr',sid:'optimisation',n:'Analyse post-optimale et transport',c:'CM4',min:13,
key:[
R`<b>Changer $b$</b> : la base reste bonne tant que $x_B=A_B^{-1}b\ge0$, et $\Delta z=u^T\Delta b$.`,
R`<b>Changer $c$</b> : la base reste optimale tant que les coûts réduits restent $\le0$. $x$ ne bouge pas, seul $z$ change.`,
R`<b>Transport</b> : il faut offre totale = demande totale, et $m+n-1$ cases de base.`,
R`<b>Potentiels</b> : $u_i+v_j=c_{ij}$ sur la base. Optimal si $w_{ij}=(u_i+v_j)-c_{ij}\le0$ partout ailleurs.`],
s:[
['Sensibilité sur une ressource',R`<p>Si $b_i$ devient $b_i+\Delta$ :</p>$$x_B'=x_B+\Delta\cdot(\text{colonne finale de }e_i)$$ $$z'=z+u_i\,\Delta$$<p>On écrit que chaque composante de $x_B'$ reste $\ge0$ : on obtient l’intervalle où $u_i$ est valable. En dehors, on repart avec le <b>dual du simplexe</b>.</p>`],
['Sensibilité sur un prix, nouvelle activité',R`<ul><li><b>Prix hors base</b> : rien ne change tant que son coût réduit reste $\le0$.</li><li><b>Prix en base</b> : recalculer tous les coûts réduits et résoudre les inégalités.</li>
<li><b>Nouvelle activité</b> de colonne $a$ et de prix $c$ : intéressante si $c>u^Ta$. On compare ce qu’elle rapporte à la valeur des ressources qu’elle utilise.</li></ul>`],
['Transport : solution de départ',R`<ol><li><b>Équilibrer</b> : si l’offre et la demande diffèrent, ajouter une source ou une destination <b>fictive</b> de coût 0.</li><li><b>Coin Nord-Ouest</b> : on remplit la case en haut à gauche au maximum, puis on avance à droite ou en bas.</li><li>Vérifier qu’on a $m+n-1$ cases de base.</li></ol>`],
['Transport : améliorer',R`<ol><li>Poser $u_1=0$ et trouver tous les $u_i$, $v_j$ avec $u_i+v_j=c_{ij}$ sur les cases de base.</li><li>Calculer $w_{ij}=u_i+v_j-c_{ij}$ sur les autres cases.</li><li>Tous $\le0$ : <b>optimal</b>. Sinon, la case du plus grand $w_{ij}$ entre.</li>
<li>Tracer la <b>boucle</b> qui passe par cette case et des cases de base, avec les signes $+,-,+,-$.</li><li>Déplacer $\theta$, la plus petite quantité des cases marquées $-$. Le coût baisse de $\theta\,w_{ij}$.</li></ol>`],
['Mini-exemple',R`<p>Offres 20 et 30, demandes 25 et 25, coûts $\begin{pmatrix}4&1\\2&3\end{pmatrix}$.</p><ul><li>Nord-Ouest : $x_{11}=20$, $x_{21}=5$, $x_{22}=25$. Coût : $80+10+75=165$.</li>
<li>$u_1=0$, $v_1=4$, $u_2=-2$, $v_2=5$. $w_{12}=0+5-1=4>0$ : la case (1,2) entre.</li><li>Boucle : $+(1,2)$, $-(1,1)$, $+(2,1)$, $-(2,2)$. $\theta=\min(20,25)=20$.</li>
<li>$x_{12}=20$, $x_{21}=25$, $x_{22}=5$. Coût : $165-20\times4=85$. C’est l’optimum.</li></ul>`]],
pi:[R`Le coût marginal $u_i$ n’est valable que <b>dans l’intervalle</b> trouvé.`,R`Dans la boucle, prendre le minimum sur les cases <b>$-$</b> seulement.`,R`S’il manque une case de base (dégénérescence), ajouter un 0 dans une case bien choisie, sans créer de boucle.`],
ex:R`Le transport est tombé en 2025. Une question sur un stock qui change revient en 2021, 2022 et 2025. Écrire le coût à chaque étape : il doit baisser.`,
src:'CM4, analyse post-optimale et transport. Le mini-exemple a été fabriqué pour s’entraîner',pdf:['Analyse_PostOpt_Transport_CM4_V.pdf']});

/* ===================== MARCHÉS / QUANTIQUE ===================== */
ch({id:'q-fi1',sid:'marches',n:'Taux, obligations, forwards et options',c:'IMF partie 1',min:13,
key:[
R`<b>Capitaliser</b> : simple $C(1+tr)$, composé $C(1+r)^t$, continu $Ce^{rt}$. Actualiser, c’est faire l’inverse.`,
R`<b>Obligation</b> = prêt, avec coupons et remboursement. <b>Action</b> = part de l’entreprise, avec dividendes.`,
R`<b>Forward</b> : obligation d’acheter ou de vendre. <b>Option</b> : un droit, payé avec une prime.`,
R`<b>À l’échéance</b> : call $(S_T-K)^+$, put $(K-S_T)^+$, achat à terme $S_T-K$.`],
s:[
['Les taux',R`<p>1000 € à 10 % pendant 2 ans : <b>1200</b> en simple, <b>1210</b> en composé, <b>1221,40</b> en continu.</p>
<p><b>Taux équivalents</b> : $(1+r_{an})=(1+r_{trim})^4=(1+r_{mois})^{12}$. 3 % par trimestre font 12,55 % par an, pas 12 %. Et 10 % par an font 0,80 % par mois en composé (0,83 % en simple).</p>
<p><b>Valeur présente</b> de $C$ reçu dans $t$ ans : $\dfrac C{(1+r)^t}$ ou $Ce^{-rt}$.</p>`],
['Actions et obligations',R`<div class="tw"><table><tr><th></th><th>Obligation</th><th>Action</th></tr><tr><td>Nature</td><td>dette</td><td>propriété</td></tr><tr><td>Qui émet</td><td>États, entreprises</td><td>entreprises seulement</td></tr><tr><td>Revenu</td><td>coupon, prévu</td><td>dividende, incertain</td></tr><tr><td>Faillite</td><td>remboursé avant</td><td>remboursé en dernier</td></tr></table></div>
$$\text{Prix}=\sum_{i=1}^T\frac c{(1+r)^i}+\frac R{(1+r)^T}$$
<p>Quand les taux montent, le prix des obligations <b>baisse</b>. Si le coupon est égal au taux du marché, l’obligation vaut son nominal (« au pair »).</p>
<p>Marché <b>primaire</b> : émission. <b>Secondaire</b> : échange entre investisseurs. <b>Gré à gré</b> : sans bourse, de personne à personne.</p>`],
['Forwards',R`<ul><li>On fixe aujourd’hui le prix $K$ d’un échange futur. Rien à payer au départ.</li><li>Acheteur (long) : $S_T-K$. Vendeur (short) : $K-S_T$.</li><li><b>Prix à terme</b> juste, sans dividende : $F=S_0e^{rT}$. Valeur du contrat : $f_0=S_0-Ke^{-rT}$.</li></ul>
<p>Ce prix vient de l’<b>absence d’opportunité d’arbitrage</b> : pas de gain certain sans mise de départ ni risque.</p>`],
['Options',R`<div class="tw"><table><tr><th>Position</th><th>Gain max</th><th>Perte max</th></tr><tr><td>Achat de call</td><td>illimité</td><td>la prime</td></tr><tr><td>Vente de call</td><td>la prime</td><td>illimitée</td></tr><tr><td>Achat de put</td><td>$K-$ prime</td><td>la prime</td></tr><tr><td>Vente de put</td><td>la prime</td><td>$K-$ prime</td></tr></table></div>
<ul><li><b>Européenne</b> : exercée à l’échéance seulement. <b>Américaine</b> : à tout moment.</li><li>Achat de call : je crois à la hausse. Achat de put : à la baisse.</li><li>Seuil de gain : $K+$ prime pour un call, $K-$ prime pour un put.</li><li>Black-Scholes donne le prix des options européennes.</li></ul>`],
['Stratégies',R`<ul><li><b>Action + achat de put</b> : assurance, la perte est limitée.</li><li><b>Action + vente de call</b> : on touche la prime, mais on renonce à la forte hausse.</li>
<li><b>Straddle</b> (call + put, même $K$) : le prix doit bouger, dans un sens ou dans l’autre. Un <b>petit</b> mouvement peut suffire (les mots du cours).</li><li><b>Strangle</b> (call + put, $K$ différents) : moins cher, mais il faut un <b>gros</b> mouvement.</li><li><b>Butterfly</b> : on gagne si le prix <b>reste stable</b>.</li><li><b>Strip</b> (1 call, 2 puts) : plutôt baisse. <b>Strap</b> (2 calls, 1 put) : plutôt hausse.</li></ul>`]],
pi:[R`Une option est un <b>droit</b>, un forward est une <b>obligation</b>.`,R`$(S_T-K)^+$ est le gain <b>avant</b> la prime. Le résultat final la retire.`,R`Un État n’émet pas d’actions.`],
ex:R`La partie marchés est un <b>QCM</b>. Beaucoup de questions de vocabulaire, de payoffs, et de lecture de stratégies.`,
src:'IMF partie 1',pdf:['IMF partie 1.pdf']});

ch({id:'q-fi2',sid:'marches',n:'Gestion de portefeuille, risque et crises',c:'IMF CM3 à CM5',min:13,
key:[
R`<b>VaR à 99 %</b> : la perte qu’on ne dépasse que dans 1 % des cas.`,
R`<b>Markowitz</b> : chercher le meilleur compromis entre rendement et variance. La <b>diversification</b> réduit le risque si les actifs ne bougent pas ensemble.`,
R`<b>Assurer un portefeuille</b> : stop-loss, OBPI (avec une option), CPPI (avec un coussin).`,
R`<b>Backtest</b> : tester sur des données <b>différentes</b> de celles qui ont servi à construire la stratégie.`],
s:[
['Produits structurés',R`<p>Montages vendus clef en main, de gré à gré, peu liquides. Quatre familles : <b>capital garanti</b>, <b>rendement</b>, <b>participation</b>, <b>levier</b>.</p>`],
['Assurance de portefeuille',R`<ul><li><b>Stop-loss</b> : on vend tout sous un seuil. Simple, mais on rate le rebond.</li><li><b>OBPI</b> : actif + put. La valeur finale ne descend pas sous $K$ : $\lambda S+(K-\lambda S)^+\ge K$.</li>
<li><b>CPPI</b> : plancher $P=Ge^{-r(T-t)}$, coussin $C=V-P$, somme investie dans l’actif risqué : $m\,C$. Quand l’actif monte, on en achète ; quand il baisse, on en vend.</li>
<li><b>TIPP</b> : comme la CPPI, mais le plancher monte avec le plus haut atteint. <b>Volatility target</b> : on investit moins quand ça bouge beaucoup.</li></ul>
<p>Risques de la CPPI : le <b>gap</b> (chute trop brutale pour vendre à temps ; protégé si $m\le\frac1{\text{chute max}}$) et la <b>monétarisation</b> (coussin à zéro : on reste bloqué sans actif risqué).</p>`],
['Mesurer le risque',R`<ul><li><b>Volatilité</b> : écart type des rendements.</li><li><b>VaR</b> : $\text{VaR}_\alpha=-F^{-1}(1-\alpha)$.</li><li><b>VaR historique</b> : trier les $N$ rendements du pire au meilleur et prendre celui de rang $N(1-\alpha)$. 500 jours à 99 % : le 5ᵉ pire.</li>
<li>Une bonne VaR : le bon <b>nombre</b> de dépassements, et des dépassements <b>indépendants</b> (pas en paquets).</li><li>Sa limite : elle ne dit pas combien on perd <b>au-delà</b>.</li></ul>`],
['Markowitz',R`$$\operatorname{Var}(R_p)=w_1^2\sigma_1^2+w_2^2\sigma_2^2+2w_1w_2\,\rho\,\sigma_1\sigma_2$$
<ul><li>$\rho=1$ : aucun effet de diversification. $\rho=-1$ : on peut annuler le risque. Entre les deux : on le réduit.</li><li>On maximise rendement $-\lambda\,\times$ variance, avec $\lambda$ l’aversion au risque. En faisant varier $\lambda$, on décrit la <b>frontière efficiente</b>.</li></ul>`],
['Styles de gestion',R`<ul><li><b>Passive</b> : suivre un indice (ETF), peu de frais. <b>Active</b> : essayer de le battre.</li><li><b>Systématique</b> : des règles et des algorithmes. <b>Discrétionnaire</b> : décision humaine. <b>Quantamentale</b> : un mélange.</li><li><b>Alternative</b> : hedge funds.</li></ul>
<p><b>Biais d’un backtest</b> : le <b>survivant</b> (on oublie les entreprises disparues), tester sur les données d’apprentissage, oublier les frais et la liquidité.</p>`],
['Crises et faits stylisés',R`<ul><li><b>1637</b>, tulipes : première grande bulle.</li><li><b>19 octobre 1987</b> : $-22{,}6$ % en un jour sur le Dow Jones. Ensuite, création des coupe-circuits.</li><li><b>2008</b>, subprimes : des CDO mal évalués, risque <b>systémique</b>, puis plus de régulation.</li></ul>
<p><b>Faits stylisés</b> : queues épaisses (les extrêmes sont plus fréquents que dans une loi normale), volatilité en paquets, pertes plus brutales que les hausses.</p>
<p><b>Modèle d’Ising</b> : quand chacun imite ses voisins, le marché peut basculer d’un coup (état critique).</p>`],
['Apprentissage automatique',R`<p>Risque de crédit, couverture d’options, renforcement, sélection de variables (Lasso). <b>GAN</b> : un réseau fabrique de fausses données, un autre essaie de les repérer. Le point faible : la transparence des modèles.</p>`]],
pi:[R`CPPI : on achète quand ça <b>monte</b>. Ne pas inverser.`,R`Une VaR à 99 % de 1 M€ ne veut pas dire que la perte maximale est de 1 M€.`,R`Diversifier marche dès que $\rho<1$, pas seulement si $\rho<0$.`],
ex:R`QCM : savoir définir chaque mot en une phrase et reconnaître les avantages et défauts de chaque méthode.`,
src:'IMF, CM3 à CM5',pdf:['IMF_CM3-5_2026-2027.pdf']});

ch({id:'q-qu',sid:'marches',n:'Mathématiques du quantique',c:'Qubits, matrices, circuits',min:15,
key:[
R`<b>Qubit</b> : $|\psi\rangle=\alpha|0\rangle+\beta|1\rangle$ avec $|\alpha|^2+|\beta|^2=1$. On mesure 0 avec la probabilité $|\alpha|^2$.`,
R`<b>Unitaire</b> : $A^*A=I$ (toutes les portes). <b>Hermitienne</b> : $A^*=A$ (ce qu’on mesure).`,
R`<b>Intriqué ?</b> $a|00\rangle+b|01\rangle+c|10\rangle+d|11\rangle$ est séparable $\iff ad=bc$.`,
R`<b>Bloch</b> : $\cos\frac\theta2|0\rangle+e^{i\varphi}\sin\frac\theta2|1\rangle$. Pôle nord $|0\rangle$, pôle sud $|1\rangle$.`],
s:[
['Complexes et normalisation',R`<ul><li>$|a+ib|=\sqrt{a^2+b^2}$, $\dfrac1z=\dfrac{\bar z}{|z|^2}$, $e^{i\theta}=\cos\theta+i\sin\theta$.</li>
<li><b>Normaliser</b> : diviser par la norme. Pour $\begin{pmatrix}1+2i\\1-i\end{pmatrix}$ : $5+2=7$, donc on divise par $\sqrt7$, et $P(0)=\frac57$, $P(1)=\frac27$.</li>
<li>$e^{i\gamma}|\psi\rangle$ et $|\psi\rangle$ donnent les mêmes mesures : la <b>phase globale</b> ne se voit pas. La phase entre $\alpha$ et $\beta$, elle, compte.</li><li>Après la mesure, l’état devient $|0\rangle$ ou $|1\rangle$.</li></ul>`],
['Produit hermitien',R`$$\langle u|v\rangle=\sum_i\overline{u_i}\,v_i$$<ul><li>On conjugue celui de <b>gauche</b>. $\langle v|u\rangle=\overline{\langle u|v\rangle}$.</li><li>Orthogonaux si $\langle u|v\rangle=0$.</li><li>Cauchy-Schwarz : $|\langle u|v\rangle|\le\|u\|\,\|v\|$.</li></ul>`],
['Sphère de Bloch',R`<p>$x=\sin\theta\cos\varphi$, $y=\sin\theta\sin\varphi$, $z=\cos\theta$.</p>
<p><b>Trouver $\theta,\varphi$</b> : rendre $\alpha$ réel positif en factorisant une phase, puis $\cos\frac\theta2=\alpha$ et $\varphi$ = l’argument de $\beta$.</p>
<p>Deux états orthogonaux sont aux points <b>opposés</b> de la sphère. $\frac{|0\rangle+|1\rangle}{\sqrt2}$ est sur l’axe $x$.</p>`],
['Matrices et Pauli',R`<ul><li><b>Adjointe</b> $A^*$ : transposer et conjuguer. $(AB)^*=B^*A^*$.</li><li><b>Unitaire</b> : colonnes orthonormées, conserve la norme, valeurs propres de module 1.</li><li><b>Hermitienne</b> : valeurs propres réelles.</li></ul>
$$\sigma_1=\begin{pmatrix}0&1\\1&0\end{pmatrix}\quad\sigma_2=\begin{pmatrix}0&-i\\i&0\end{pmatrix}\quad\sigma_3=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$$
<p>Elles sont hermitiennes <b>et</b> unitaires, $\sigma_k^2=I$, valeurs propres $\pm1$. Avec $I$, elles forment une base des matrices hermitiennes $2\times2$.</p>
<p>Vecteurs propres : $\sigma_3$ : $|0\rangle,|1\rangle$. $\sigma_1$ : $\frac{|0\rangle\pm|1\rangle}{\sqrt2}$. $\sigma_2$ : $\frac{|0\rangle\pm i|1\rangle}{\sqrt2}$.</p>`],
['Deux qubits et intrication',R`$$\begin{pmatrix}a\\b\end{pmatrix}\otimes\begin{pmatrix}c\\d\end{pmatrix}=\begin{pmatrix}ac\\ad\\bc\\bd\end{pmatrix}$$
<p>$n$ qubits : vecteur de taille $2^n$. Le produit tensoriel n’est pas commutatif.</p>
<p><b>États de Bell</b> : $\frac{|00\rangle\pm|11\rangle}{\sqrt2}$ et $\frac{|01\rangle\pm|10\rangle}{\sqrt2}$, tous intriqués. Preuve pour le premier : $ad=\frac12$ et $bc=0$.</p>`],
['Matrice densité',R`<p>État pur : $\rho=|\psi\rangle\langle\psi|$. Mélange : $\rho=\sum p_i|\psi_i\rangle\langle\psi_i|$. Toujours $\operatorname{tr}\rho=1$.</p><p><b>Test</b> : $\operatorname{tr}\rho^2=1$ pour un état pur, $<1$ pour un mélange.</p>`],
['Portes et circuits',R`<ul><li>$X$ échange $|0\rangle$ et $|1\rangle$. $H=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, et $H^2=I$.</li><li><b>CNOT</b> : retourne la cible si le contrôle vaut 1.</li>
<li>$|00\rangle\xrightarrow{H\text{ sur le 1er}}\frac{|00\rangle+|10\rangle}{\sqrt2}\xrightarrow{\text{CNOT}}\frac{|00\rangle+|11\rangle}{\sqrt2}$.</li>
<li><b>Walsh-Hadamard</b> : une porte $H$ sur chaque qubit, donc tous les états avec la même probabilité.</li><li><b>QFT</b> : version quantique de la transformée de Fourier discrète, utilisée dans l’algorithme de Shor.</li></ul>
<pre>from qat.lang.AQASM import Program, H, CNOT
prog = Program()
q = prog.qalloc(2)
prog.apply(H, q[0])
prog.apply(CNOT, q[0], q[1])
circuit = prog.to_circ()</pre>`]],
pi:[R`$P(0)=|\alpha|^2$, avec le <b>module</b> : $|1+2i|^2=5$, pas $(1+2i)^2$.`,R`Dans Bloch, l’angle est $\frac\theta2$ dans l’état et $\theta$ sur la sphère.`,R`Ne pas oublier de conjuguer à gauche dans $\langle u|v\rangle$.`],
ex:R`Normaliser un état, donner les probabilités, montrer qu’une matrice est unitaire, dire si un état est intriqué, dérouler un petit circuit.`,
src:'Cours de mathématiques quantiques et CA1',pdf:['Math_quantum_problems_cours_Francais.pdf','Maths_quantum_2026.pdf','CA1_Cours.pdf']});

/* ===================== ÉCO-CONCEPTION ===================== */
ch({id:'e-1',sid:'eco',n:'L’homme, la nature et la biodiversité',c:'Cours 1',min:6,
key:[
R`<b>Décision éclairée</b> = 3 conditions : plusieurs <b>impacts</b>, plusieurs <b>phases</b> du cycle de vie, et l’avis d’<b>experts</b>.`,
R`<b>Causes du déclin</b> : destruction des habitats, changement d’usage des sols, pollutions, climat, espèces invasives.`,
R`Face à un changement, une espèce peut <b>s’adapter</b>, <b>partir</b>, ou ne plus se reproduire.`],
s:[
['Deux visions de la nature',R`<ul><li><b>Utilitariste</b> : la nature vaut par ce qu’elle nous apporte.</li><li><b>Naturaliste</b> (biologique) : l’homme est un être vivant parmi les autres.</li></ul><p>Nous l’avons mise à distance pour la sécurité et le confort. Dans une société de services, la connaissance est confiée à des experts.</p>`],
['La décision éclairée',R`<p>Elle est <b>adéquate et nécessaire</b>. Ce qu’il ne faut pas faire : regarder le CO₂ seul, regarder seulement l’utilisation, ou décider seul dans son coin.</p>`],
['Le déclin de la biodiversité',R`<ul><li><b>Habitats</b> : artificialisation, forêt transformée en champ, rénovation des vieux bâtiments (les nids disparaissent).</li><li><b>Pollutions</b> : plastiques, médicaments, mais aussi lumière et bruit.</li><li><b>Eau et sols</b> : eutrophisation (trop de nutriments), acidification.</li><li><b>Climat</b> : évènements extrêmes.</li><li><b>Espèces</b> invasives ou domestiques.</li></ul>
<p>Exemple d’adaptation : en ville, les oiseaux chantent plus fort et plus aigu. Pour la reproduction : soit les partenaires ne se trouvent plus, soit ils renoncent.</p>`],
['Subir ou agir',R`<ul><li><b>« Ça s’impose à moi »</b> : la réglementation. Exemple : nitrates sous 50 mg/L dans l’eau (le cours écrit « nitrites »). Rien encore sur les microplastiques.</li><li><b>« Je suis moteur »</b> : j’agis avant d’y être obligé.</li></ul>`]],
pi:[R`Une étude sur le CO₂ seul n’est <b>jamais</b> une décision éclairée.`,R`« Changement d’affectation des sols » ne veut pas dire « pollution des sols ».`],
ex:R`QCM d’une heure, avec aussi de la lecture de textes. Une mauvaise réponse enlève des points : dans le doute complet, mieux vaut ne pas répondre. Case noircie, stylo noir ou bleu.`,
src:'Cours 1',pdf:['2026 COURS 1 ECOCONCEPTION ED.pdf']});

ch({id:'e-2',sid:'eco',n:'Écoconception et analyse du cycle de vie',c:'Cours 2',min:9,
key:[
R`<b>Écoconception</b> : intégrer l’environnement <b>dès la conception</b>, sur <b>tout</b> le cycle de vie, sans transfert d’impacts.`,
R`<b>ACV</b> : méthode normalisée (ISO 14040 et 14044), <b>multicritère</b> et <b>multi-étape</b>.`,
R`<b>4 étapes</b> : objectifs et champ, inventaire, évaluation des impacts, interprétation.`,
R`<b>Unité fonctionnelle</b> : verbe à l’infinitif + objet + quantité + durée.`],
s:[
['Les 4 étapes de l’ACV',R`<ol><li><b>Objectifs et champ</b> : quoi, pour qui, pourquoi, unité fonctionnelle, limites, flux de référence.</li><li><b>Inventaire</b> : tous les flux qui entrent et qui sortent.</li><li><b>Évaluation des impacts</b> : on traduit les flux en impacts. Midpoint = le problème (réchauffement). Endpoint = le dommage (santé, écosystèmes).</li><li><b>Interprétation</b> : ce qui pèse le plus, qualité et solidité des résultats, limites.</li></ol>`],
['L’unité fonctionnelle',R`<p>Elle répond à : quoi, combien, comment, combien de temps.</p><ul><li>« Couvrir 1 m² de mur, avec une opacité de 0,98, pendant 10 ans. »</li><li>« Isoler 1 m² de toiture, avec R = 2, pendant 20 ans. »</li></ul><p>Le <b>flux de référence</b> est la quantité de produit nécessaire pour y arriver. Un même produit peut avoir plusieurs unités fonctionnelles.</p>`],
['L’inventaire',R`<ol><li>Arbre des processus.</li><li>Inventaire de production.</li><li>Recherche des facteurs d’émission.</li><li>Pour chaque processus : quantité × facteur.</li><li>Somme.</li></ol>
<p>Exemple : 1,174 g de CO par km sur 80 km font 93,92 g.</p><p><b>Sources internes</b> : entretiens, rapports, fournisseurs. <b>Externes</b> : GIEC, données publiques, EcoInvent.</p>`],
['Roue de Brezet et acteurs',R`<ul><li><b>Roue de Brezet</b> (ou LiDS) : 8 axes notés de 0 à 5, pour comparer au moins <b>2</b> solutions, la référence et la nouvelle.</li><li><b>Parties prenantes</b> : bénéficiaires (le public visé), directes (celles qui peuvent agir), indirectes (influence, argent, réglementation).</li>
<li><b>À quoi sert une ACV</b> : informer, préparer la réglementation, améliorer un produit, guider des politiques.</li></ul>`],
['Autres notions',R`<ul><li><b>Économie linéaire</b> : acheter, utiliser, jeter.</li><li><b>Service numérique</b> = équipements + infrastructures + logiciels + autres services.</li><li><b>ODD</b> : 7 pour l’énergie, 11 pour les villes.</li><li><b>Faux amis</b> : un métier « durable », « RSE », « QSE » ou « vert » n’est pas forcément de l’écoconception.</li></ul>`]],
pi:[R`L’unité fonctionnelle décrit un <b>service rendu</b>, pas un produit : « un pot de peinture » n’en est pas une.`,R`Deux produits ne se comparent qu’avec la <b>même</b> unité fonctionnelle.`,R`L’inventaire compte des <b>flux</b>. Les impacts viennent à l’étape suivante.`],
ex:R`Reconnaître une bonne unité fonctionnelle, remettre les étapes de l’ACV dans l’ordre, retrouver à quelle étape appartient une action.`,
src:'Cours 2',pdf:['2026 COURS 2 ECOCONCEPTION ED.pdf']});

ch({id:'e-3',sid:'eco',n:'Économie circulaire, effet rebond, greenwashing',c:'Cours 3',min:7,
key:[
R`<b>Économie circulaire</b> (ADEME) : 3 domaines d’action, <b>7 piliers</b>.`,
R`<b>Transfert d’impacts</b> : on améliore une étape ou un indicateur, mais on en dégrade un autre.`,
R`<b>Effet rebond</b> : un gain d’efficacité est <b>réduit ou annulé</b> par plus de consommation.`,
R`<b>Greenwashing</b> : communication trompeuse sur l’environnement.`],
s:[
['Les 7 piliers',R`<ol><li>Approvisionnement durable</li><li>Écoconception</li><li>Écologie industrielle et territoriale</li><li>Économie de la fonctionnalité (vendre l’usage, pas l’objet)</li><li>Consommation responsable</li><li>Allongement de la durée d’usage</li><li>Recyclage</li></ol>
<p>But : préserver les ressources, les garder dans l’économie, limiter ce qui entre et ce qui sort. Moins de déchets, plus de souveraineté, mais il faut créer les moyens.</p>`],
['Prolonger la durée de vie',R`$$\text{impact par an}=\frac{\text{impact du cycle de vie}}{\text{durée de vie}}$$<p>De 2 à 5 ans, l’impact est divisé par <b>2,5</b>.</p>`],
['Transfert d’impacts',R`<ul><li><b>Entre étapes</b> : un emballage réutilisable réduit les déchets, mais il faut le laver et le transporter.</li><li><b>Entre indicateurs</b> : la voiture électrique émet moins de CO₂ à l’usage, mais demande plus de métaux.</li></ul>`],
['Effet rebond',R`<ul><li><b>Direct</b> : j’isole ma maison, puis je chauffe à 21 °C au lieu de 19.</li><li><b>Indirect</b> : l’argent économisé paie un voyage en avion.</li><li><b>Macro-économique</b> : à l’échelle du pays, la consommation augmente.</li></ul>`],
['Greenwashing',R`<ul><li>Promesse disproportionnée</li><li>Image suggestive (feuilles vertes, nature)</li><li>Imprécision : l’information existe, mais il faut une loupe pour la lire</li><li>Faux label</li><li>Fausse exclusivité (vanter ce qui est déjà obligatoire)</li></ul><p>Conséquences : consommateurs trompés, perte de confiance, dégâts sur l’environnement.</p>`]],
pi:[R`Rebond direct = <b>même</b> usage. Indirect = <b>autre</b> dépense.`,R`Transfert d’impacts et effet rebond sont deux choses différentes : le rebond vient du <b>comportement</b>.`,R`Le recyclage n’est qu’<b>un</b> des 7 piliers.`],
ex:R`On te donne souvent une situation, et il faut dire de quel type d’effet rebond ou de greenwashing il s’agit.`,
src:'Cours 3',pdf:['2026 COURS 3 ECOCONCEPTION ED.pdf']});

ch({id:'e-4',sid:'eco',n:'Éco-anxiété et engagement',c:'Cours 4',min:7,
key:[
R`<b>Éco-anxiété</b> : détresse face au changement climatique. Ce n’est <b>pas une maladie</b>, mais elle peut rendre malade.`,
R`<b>Solastalgie</b> : tristesse de voir sa terre changer. <b>Amnésie écologique</b> : chaque génération oublie ce qui existait avant.`,
R`<b>Éco-citoyenneté</b> : reconnaître sa responsabilité <b>et</b> agir.`,
R`<b>BISOU</b> avant d’acheter : Besoin, Immédiat, Semblable, Origine, Utile.`],
s:[
['Les notions et leurs auteurs',R`<ul><li><b>Éco-anxiété</b> : Hogg (2021). Pour Sutter (2025), c’est un continuum. Elle aide à s’adapter si on régule ses émotions et qu’on agit.</li><li><b>Deuil écologique</b> : être témoin de la dégradation. Les 7 étapes viennent de Kübler-Ross.</li><li><b>Amnésie écologique</b> : Kahn (2002).</li><li><b>Éco-citoyenneté</b> : Moutamalle (2006).</li></ul>
<p>Deux causes : les évènements aigus (incendie, inondation) et les changements lents.</p><p><b>Que faire</b> : médecin, psychologue (TCC), ne pas s’isoler.</p>`],
['Les chiffres des 15-25 ans',R`<ul><li><b>79 %</b> : l’environnement est important.</li><li><b>65 %</b> se disent engagés, mais <b>9 %</b> seulement dans une association, et <b>14 %</b> auraient participé à une manifestation pour le climat.</li><li>Remarques faites aux parents : <b>71 %</b>, aux grands-parents : <b>63 %</b>. Reçues d’eux : <b>67 %</b> et <b>48 %</b>.</li></ul><p>À retenir : un grand écart entre ce qu’on dit et ce qu’on fait.</p>`],
['Analyser un produit',R`<ul><li>Au moins <b>3 impacts</b> et <b>3 phases</b> du cycle de vie.</li><li>Le CO₂ est toujours étudié, mais il ne suffit pas. On ajoute l’impact le plus fort du secteur : <b>matériaux critiques</b> pour l’électronique, <b>pollution de l’eau et des sols</b> et emballages pour la pharmacie.</li><li>« Le meilleur déchet est celui qui n’est pas produit. »</li></ul>`],
['Gestes concrets du cours',R`<ul><li>Prendre <b>moins de médicaments</b> quand c’est possible : ils finissent dans les urines, et la station d’épuration ne les filtre pas.</li><li>Nourrir les oiseaux de mi-novembre à fin mars, <b>jamais de pain</b>, et de l’eau toute l’année.</li><li>Voiture : même sous 40 km/h, ce qu’on entend n’est pas le moteur, mais le bruit des <b>pneus</b>.</li><li>Dons : réduction d’impôt de 66 % pour un particulier, 60 % pour une entreprise.</li></ul>`]],
pi:[R`L’éco-anxiété n’est pas classée comme une maladie.`,R`Solastalgie : ma terre change. Amnésie : je ne vois même pas qu’elle a changé.`],
ex:R`Des définitions à relier au bon mot, quelques auteurs et quelques chiffres. Rien sur les vidéos ni sur le TD d’après la fiche « Que réviser ».`,
src:'Cours 4',pdf:['2026 COURS 4 ECOCONCEPTION ED.pdf']});

/* ===================== PYTHON ===================== */
ch({id:'y-base',sid:'python',n:'Les bases de Python',c:'Cours d’introduction',min:13,
key:[
R`Les blocs se font avec l’<b>indentation</b> et les deux-points. Une erreur n’apparaît qu’à l’exécution de la ligne.`,
R`<b>Modifiables</b> : <code>list</code>, <code>dict</code>, <code>set</code>. <b>Non modifiables</b> : <code>int</code>, <code>str</code>, <code>tuple</code>.`,
R`<b>Découpage</b> : <code>s[début:fin:pas]</code>, la fin est exclue. <code>s[::-1]</code> renverse.`,
R`<b>Fichiers</b> : toujours <code>with open(…) as f</code>.`],
s:[
['Syntaxe utile',R`<pre>for i, x in enumerate(notes):   # indice et valeur
    print(f"{i} : {x:.2f}")

for nom, note in zip(noms, notes):
    ...

r = "ok" if note &gt;= 10 else "non"

7 // 2, 7 % 2, 7 / 2     # 3, 1, 3.5</pre><p><code>input()</code> renvoie toujours une chaîne : écrire <code>int(input())</code>. <code>else</code> après une boucle s’exécute s’il n’y a pas eu de <code>break</code>.</p>`],
['Fonctions',R`<pre>def f(a, b=2, *args, **kwargs):
    return a + b

f(1); f(1, b=5)
def fact(n):
    return 1 if n &lt;= 1 else n * fact(n - 1)</pre><p><code>*args</code> est un tuple, <code>**kwargs</code> un dictionnaire. Une récursivité a besoin d’un <b>cas d’arrêt</b>. Sans <code>return</code>, la fonction renvoie <code>None</code>.</p>`],
['Listes et chaînes',R`<pre>L.append(x); L.extend(M); L.insert(0, x)
L.pop(); L.remove(x); L.sort()
"a,b".split(","); "-".join(["a", "b"])
s.strip(); s.lower(); s.replace("a", "b")</pre><p><code>append</code> et <code>sort</code> modifient la liste et renvoient <code>None</code>. Les méthodes de chaîne renvoient une <b>nouvelle</b> chaîne.</p>`],
['Dictionnaires et ensembles',R`<pre>d = {"Ada": 15}
d.get("Bob", 0)          # 0, pas d'erreur
for k, v in d.items(): ...

compte = {}
for c in "abca":
    compte[c] = compte.get(c, 0) + 1

A | B, A &amp; B, A - B, A ^ B   # ensembles</pre><p>Une clé doit être non modifiable. <code>{}</code> est un dictionnaire vide, <code>set()</code> un ensemble vide.</p>`],
['Fichiers',R`<pre>with open("f.txt", "r", encoding="utf-8") as f:
    for ligne in f:
        print(ligne.strip())</pre><p>Modes : <code>r</code> lire, <code>w</code> écraser, <code>a</code> ajouter à la fin.</p>`],
['Classes',R`<pre>class Point3D:
    def __init__(self, x, y, z):
        self.x, self.y, self.z = x, y, z
    def __str__(self):
        return f"({self.x}, {self.y}, {self.z})"
    def __eq__(self, o):
        return (self.x, self.y, self.z) == (o.x, o.y, o.z)
    def __add__(self, o):
        return Point3D(self.x+o.x, self.y+o.y, self.z+o.z)

class Mass3D(Point3D):
    def __init__(self, x, y, z, m):
        super().__init__(x, y, z)
        self.m = m</pre>
<p><code>__str__</code> pour <code>print</code>, <code>__repr__</code> pour la console, <code>__len__</code> pour <code>len()</code>, <code>__lt__</code> pour <code>&lt;</code> et le tri, <code>__getitem__</code> pour les crochets.</p>`]],
pi:[R`<code>b = a</code> ne copie pas une liste : les deux noms désignent la même. Copie : <code>a[:]</code> ou <code>a.copy()</code>. Listes dans des listes : <code>copy.deepcopy(a)</code>.`,R`Jamais <code>def f(L=[])</code> : la liste est partagée entre les appels. Écrire <code>L=None</code>.`,R`<code>==</code> compare les valeurs, <code>is</code> compare les objets.`,R`Un tuple à un élément s’écrit <code>(3,)</code>.`],
ex:R`Pas d’annale. Le programme couvre les TD1 à TD7. Écrire le code <b>soi-même</b>, sans regarder, est ce qui prépare le mieux.`,
src:'Cours d’introduction',pdf:['cours-intro-python-fr.pdf']});

ch({id:'y-plus',sid:'python',n:'Aller plus loin',c:'Compréhensions, générateurs, exceptions',min:12,
key:[
R`<b>Compréhension</b> : <code>[expr for x in L if test]</code>. Le <code>if</code> à la fin filtre. <code>a if c else b</code> au début transforme.`,
R`<b>Générateur</b> : <code>yield</code> donne les valeurs une par une, sans tout garder en mémoire.`,
R`<b>Portée</b> LEGB : local, englobant, global, intégré.`,
R`<b>Exceptions</b> : <code>try</code>, <code>except</code>, <code>else</code> (si pas d’erreur), <code>finally</code> (toujours).`],
s:[
['Compréhensions',R`<pre>[n*n for n in range(6) if n % 2 == 0]   # [0, 4, 16]
["pair" if n % 2 == 0 else "impair" for n in L]
{m: len(m) for m in mots}               # dictionnaire
{x % 3 for x in L}                      # ensemble
[x for ligne in M for x in ligne]       # aplatir</pre>`],
['Fonctions utiles et lambda',R`<pre>any(x &gt; 10 for x in L); all(x &gt; 0 for x in L)
sorted(mots, key=len, reverse=True)
max(d, key=d.get)            # clé de la plus grande valeur
list(map(lambda x: x*2, L))
list(filter(lambda x: x &gt; 0, L))</pre><p><code>sorted(L)</code> renvoie une nouvelle liste, <code>L.sort()</code> modifie sur place.</p>`],
['Générateurs',R`<pre>def pairs(n):
    for i in range(0, n, 2):
        yield i

g = pairs(6)
next(g)        # 0
list(g)        # [2, 4] : la suite
sum(x*x for x in range(10))</pre><p>Un générateur se parcourt <b>une seule fois</b>. À la fin, <code>next</code> lève <code>StopIteration</code>.</p>`],
['Portée des noms',R`<pre>def compteur():
    n = 0
    def tick():
        nonlocal n
        n += 1
        return n
    return tick</pre><p>Dès qu’on <b>affecte</b> un nom dans une fonction, il est local. D’où <code>UnboundLocalError</code> si on le lit avant. <code>global</code> vise le module, <code>nonlocal</code> la fonction qui entoure.</p>`],
['Héritage multiple et MRO',R`<p>La <b>MRO</b> est l’ordre dans lequel Python cherche une méthode : <code>Classe.__mro__</code>. Pour <code>class D(B, C)</code> où B et C héritent de A : D, B, C, A.</p><p><code>super()</code> appelle la classe <b>suivante dans la MRO</b>, pas forcément le parent. Ainsi, A n’est initialisée qu’une fois.</p>`],
['Exceptions',R`<pre>class SoldeInsuffisant(Exception):
    pass

try:
    n = int(texte)
except ValueError as e:
    print("Pas un nombre", e)
else:
    print("Bien", n)
finally:
    print("Toujours")

raise ValueError("message")</pre><p>Attraper des erreurs <b>précises</b>, de la plus précise à la plus générale. <code>raise X from e</code> garde la cause.</p>`],
['JSON et pickle',R`<pre>import json
with open("d.json", "w") as f:
    json.dump(d, f)
with open("d.json") as f:
    d = json.load(f)</pre><p><code>dumps</code> et <code>loads</code> travaillent avec une chaîne. JSON : lisible, pour échanger, types simples (un tuple devient une liste, les clés deviennent des chaînes). <b>pickle</b> : presque tout objet Python, mais ne jamais ouvrir un fichier d’origine inconnue.</p>`]],
pi:[R`<code>[n for n in L if n > 5 else 0]</code> est une erreur : avec <code>else</code>, la condition se met <b>au début</b>.`.replace('n > 5 else','n &gt; 5 else'),R`<code>map</code> et <code>filter</code> ne renvoient pas une liste : ajouter <code>list(…)</code>.`,R`Un générateur déjà parcouru est vide.`],
ex:R`Les compréhensions, le tri avec <code>key</code>, les classes et les exceptions reviennent dans presque tous les TD.`,
src:'Cours « aller plus loin »',pdf:['cours-python-aller-plus-loin-fr.pdf']});

ch({id:'y-data',sid:'python',n:'NumPy et pandas',c:'Analyse de données',min:11,
key:[
R`<b>NumPy</b> : un tableau d’un seul type, et des calculs <b>sans boucle</b>.`,
R`<b>pandas</b> : <code>Series</code> = une colonne avec un index, <code>DataFrame</code> = un tableau.`,
R`<code>loc</code> = par <b>étiquette</b>, fin <b>incluse</b>. <code>iloc</code> = par <b>position</b>, fin <b>exclue</b>.`,
R`<b>groupby</b> : séparer, calculer, rassembler.`],
s:[
['NumPy',R`<pre>import numpy as np
a = np.array([12, 15.5, 9, 17])
a + 1; a.mean(); a.shape; a.dtype
a[a &gt;= 10]                      # masque
np.where(a &gt;= 10, "ok", "non")

m = np.array([[1, 2, 3], [4, 5, 6]])
m.sum(axis=0)   # par colonne : [5 7 9]
m.sum(axis=1)   # par ligne : [6 15]
m @ m.T         # produit matriciel</pre><p>Utile : <code>np.arange</code>, <code>np.linspace</code>, <code>np.zeros</code>, <code>reshape</code>.</p>`],
['Charger et explorer',R`<pre>import pandas as pd
df = pd.read_csv("notes.csv", sep=";", decimal=",")
df.head(); df.shape; df.info(); df.describe()
df.isna().sum()                 # valeurs manquantes
df.to_csv("sortie.csv", index=False)</pre>`],
['Sélectionner',R`<pre>df["note"]                      # Series
df[["nom", "note"]]             # DataFrame
df.loc[2:4, "note"]             # lignes 2, 3 et 4
df.iloc[2:4, 0]                 # lignes 2 et 3
df[(df["note"] &gt;= 10) &amp; (df["groupe"] == "A")]
df.loc[df["note"] &lt; 0, "note"] = 0</pre>`],
['Nettoyer et transformer',R`<pre>df.dropna(); df.fillna(0)
df.drop_duplicates()
df.sort_values("note", ascending=False)
df["double"] = df["note"] * 2
df.rename(columns={"note": "n"})
df.drop(columns=["double"])</pre><p>Ces méthodes renvoient un <b>nouveau</b> tableau : écrire <code>df = df.dropna()</code>.</p>`],
['Regrouper et tracer',R`<pre>df.groupby("groupe")["note"].mean()
df.groupby("groupe")["note"].agg(["mean", "max", "count"])
df["groupe"].value_counts()
df["note"].plot(kind="hist")</pre><p>Histogramme pour une répartition, courbe pour une évolution, barres pour comparer des groupes, nuage de points pour relier deux variables.</p>`]],
pi:[R`Entre deux conditions : <code>&amp;</code> et <code>|</code> avec des <b>parenthèses</b>, pas <code>and</code> ni <code>or</code>.`,R`<code>axis=0</code> donne un résultat par <b>colonne</b>.`,R`<code>size</code> compte toutes les lignes, <code>count</code> ignore les valeurs manquantes.`,R`Fichier français : séparateur <code>;</code> et virgule décimale à préciser.`],
ex:R`TP5 (NumPy), TP6 (JSON et scraping) et TD7 (pandas, données covid). Savoir charger, filtrer, regrouper et tracer sans aide.`,
src:'Cours pandas',pdf:['cours-pandas-analyse-donnees-fr.pdf']});

/* quelle séance utilise quel cours : voir map.js */
const t=window.COURST||{};
window.COURS={C,t,get:id=>C.find(c=>c.id===id),of:id=>(t[id]||[]).map(k=>C.find(c=>c.id===k))};
})();
