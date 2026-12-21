/* Exercices corrigés, une entrée par jour (page jour.html).
   Pour ajouter un jour : JOURS['AAAA-MM-JJ'] = { t:titre, s:[séances] }.
   Séance : id = identifiant de la tâche dans plan.js, no = notions à savoir (HTML), ex = exercices.
   Exercice : n = nom, min = durée conseillée, e = énoncé, c = corrigé, ou qcm = questions [énoncé, [[choix, 1 si vrai]], explication].
   Les maths s'écrivent en LaTeX entre $…$ (dans la ligne) ou $$…$$ (centré). */
{
const R=String.raw;
window.JOURS={

'2026-12-22':{t:'Méthodes numériques et outils de Lebesgue',s:[

{id:'m1',src:'Exercices créés à partir de ta fiche, au format de l’examen : sans calculatrice.',
no:R`<h4>Exercice 1 : consistance, stabilité, ordre</h4>
<ul>
<li><b>Schéma à un pas</b> : $y_{i+1}=y_i+h\,\Phi(t_i,y_i,h)$. On commence toujours par écrire $\Phi$.</li>
<li><b>Consistant</b> $\iff\Phi(t,y,0)=f(t,y)$ (th. 5.2).</li>
<li><b>Stable</b> si $|\Phi(t,y_1,h)-\Phi(t,y_2,h)|\le K|y_1-y_2|$, avec $K$ indépendante de $h\in\,]0,h_0]$ (th. 5.4).</li>
<li><b>Consistant et stable</b> $\Rightarrow$ <b>convergent</b> (th. 5.6 et 5.7).</li>
<li><b>Erreur de troncature</b>, avec $y$ la solution exacte : $\varepsilon_i=\dfrac{y(t_{i+1})-y(t_i)}h-\Phi(t_i,y(t_i),h)$. <b>Ordre $p$</b> : $\varepsilon_i=O(h^p)$. Si $\Phi$ est lipschitzienne, $\max|y_i-y(t_i)|=O(h^p)$ aussi (th. 5.9).</li>
<li><b>Taylor</b> : $\dfrac{y(t+h)-y(t)}h=y'+\frac h2y''+O(h^2)$, avec $y'=f$ et $y''=f_t+f_y\,f$.</li>
<li><b>Taylor à deux variables</b> : $f(t+a,y+b)=f+a\,f_t+b\,f_y+O(h^2)$ si $a,b$ sont en $O(h)$.</li>
</ul>
<h4>Exercice 2 : calculs à la main</h4>
<ul>
<li><b>Euler</b> : $y_{i+1}=y_i+hf(t_i,y_i)$.</li>
<li><b>Heun</b> : $y^*=y_i+hf(t_i,y_i)$, puis $y_{i+1}=y_i+\frac h2\big[f(t_i,y_i)+f(t_{i+1},y^*)\big]$.</li>
</ul>
<h4>Exercice 3 : A-stabilité</h4>
<ul>
<li><b>A-stable</b> : pour $y'=-Ay$, $\operatorname{Re}(A)>0$, on a $y_i\to0$ pour <b>tout</b> $h>0$.</li>
<li>Si $y_{i+1}=r\,y_i$, alors $y_i=r^iy_0$, et $y_i\to0\iff|r|<1$.</li>
</ul>
<h4>Exercice 4 : Adams-Bashforth</h4>
<ul>
<li><b>Recette</b> : intégrer $y'=f$, remplacer $f$ par la droite de Lagrange $P(s)=f_i\,\dfrac{s-t_{i+1}}{t_i-t_{i+1}}+f_{i+1}\,\dfrac{s-t_i}{t_{i+1}-t_i}$, poser $s=t_i+uh$ et intégrer.</li>
<li><b>Troncature</b> : même idée, avec $\dfrac{y(t_{i+2})-y(t_{i+1})}h$ et $f_i=y'(t_i)$. On développe tout autour de $t_i$.</li>
</ul>`,
ex:[
{n:'Consistance, stabilité et ordre du schéma du point milieu',min:25,
e:R`<p>Soit $f$ de classe $C^2$ et $L$-lipschitzienne en $y$. On considère le schéma</p>
$$y_{i+1}=y_i+h\,f\!\Big(t_i+\tfrac h2,\;y_i+\tfrac h2 f(t_i,y_i)\Big),\;y_0=\alpha.$$
<ol><li>Donner la fonction $\Phi$. Le schéma est-il explicite ou implicite ?</li>
<li>Montrer qu’il est consistant.</li>
<li>Montrer qu’il est stable.</li>
<li>Montrer qu’il est d’ordre 2 au moins.</li>
<li>Que peut-on en conclure sur $\max_i|y_i-y(t_i)|$ ?</li>
<li>Un camarade propose $y_{i+1}=y_i+h\big[f(t_i,y_i)+f(t_{i+1},y_i+hf(t_i,y_i))\big]$. Ce schéma est-il consistant ?</li></ol>`,
c:R`<p><b>1.</b> $\Phi(t,y,h)=f\big(t+\tfrac h2,\,y+\tfrac h2f(t,y)\big)$. Le schéma est <b>explicite</b> : $y_{i+1}$ n’apparaît pas à droite.</p>
<p><b>2.</b> En $h=0$ : $\Phi(t,y,0)=f(t,y)$. Le schéma est consistant d’après le théorème 5.2.</p>
<p><b>3.</b> On utilise deux fois que $f$ est $L$-lipschitzienne en $y$ :</p>
$$\begin{aligned}|\Phi(t,y_1,h)&-\Phi(t,y_2,h)|\\&\le L\Big|y_1\!-\!y_2+\tfrac h2\big(f(t,y_1)-f(t,y_2)\big)\Big|\\&\le L\Big(1+\tfrac{hL}2\Big)|y_1-y_2|.\end{aligned}$$
<p>Pour $h\in\,]0,h_0]$, la constante est majorée par $L\big(1+\tfrac{h_0L}2\big)$, qui ne dépend pas de $h$. Le schéma est stable d’après le théorème 5.4.</p>
<p><b>4.</b> Soit $y$ la solution exacte. Elle est de classe $C^3$ car $f$ est $C^2$. On note $f,f_t,f_y$ les valeurs au point $(t_i,y(t_i))$.</p>
<p>Taylor sur $y$, avec $y'=f$ et $y''=f_t+f_y\,f$ :</p>
$$\begin{aligned}\frac{y(t_{i+1})-y(t_i)}h&=y'(t_i)+\frac h2y''(t_i)+O(h^2)\\[1mm]&=f+\frac h2(f_t+f_y\,f)+O(h^2).\end{aligned}$$
<p>Taylor à deux variables sur $\Phi$, avec les accroissements $\tfrac h2$ en $t$ et $\tfrac h2f$ en $y$ :</p>
$$\Phi\big(t_i,y(t_i),h\big)=f+\frac h2f_t+\frac h2f\,f_y+O(h^2).$$
<p>Les termes en $1$ et en $h$ se simplifient : $\varepsilon_i=O(h^2)$, uniformément en $i$ car les dérivées sont continues, donc bornées, sur les compacts en jeu. Le schéma est d’ordre 2 au moins.</p>
<p><b>5.</b> Il est consistant et stable, donc convergent. Comme $\Phi$ est lipschitzienne en $y$, le théorème 5.9 donne $\max_i|y_i-y(t_i)|=O(h^2)$ : diviser $h$ par 2 divise l’erreur par 4 environ.</p>
<p><b>6.</b> Non. Ici $\Phi(t,y,0)=f(t,y)+f(t,y)=2f(t,y)$, différent de $f(t,y)$ dès que $f(t,y)\ne0$. Il manque le facteur $\tfrac12$ de Heun.</p>`},
{n:'Euler et Heun à la main',min:15,
e:R`<p>On considère $y'(t)=t-y(t)$ sur $[0,1]$, avec $y(0)=1$ et $h=\tfrac12$.</p>
<ol><li>Vérifier que la solution exacte est $y(t)=t-1+2e^{-t}$.</li>
<li>Calculer $y_1$ et $y_2$ avec le schéma d’Euler.</li>
<li>Calculer $y_1$ et $y_2$ avec le schéma de Heun.</li>
<li>Comparer avec $y(1)=2/e\approx0{,}736$.</li></ol>`,
c:R`<p><b>1.</b> $y'(t)=1-2e^{-t}$ et $t-y(t)=t-t+1-2e^{-t}=1-2e^{-t}$. De plus $y(0)=-1+2=1$. C’est bien la solution.</p>
<p><b>2. Euler</b>, $y_{i+1}=y_i+\tfrac12(t_i-y_i)$ :</p>
<ul><li>$y_1=1+\tfrac12(0-1)=0{,}5$</li><li>$y_2=0{,}5+\tfrac12(0{,}5-0{,}5)=0{,}5$</li></ul>
<p><b>3. Heun</b> : on prédit $y^*$ avec Euler, puis on fait la moyenne des deux pentes.</p>
<div class="tw"><table><tr><th>$i$</th><th>$t_i$</th><th>$y_i$</th><th>$f_i$</th><th>$y^*$</th><th>$f(t_{i+1},y^*)$</th><th>$y_{i+1}$</th></tr>
<tr><td>0</td><td>0</td><td>1</td><td>−1</td><td>0,5</td><td>0</td><td>1 + ¼(−1 + 0) = <b>0,75</b></td></tr>
<tr><td>1</td><td>0,5</td><td>0,75</td><td>−0,25</td><td>0,625</td><td>0,375</td><td>0,75 + ¼(0,125) = <b>0,78125</b></td></tr></table></div>
<p><b>4.</b> Erreur d’Euler : $|0{,}5-0{,}736|\approx0{,}24$. Erreur de Heun : $|0{,}781-0{,}736|\approx0{,}05$. Heun est bien plus précis avec le même pas, ce qui est cohérent avec son ordre 2.</p>
<p class="pi">Le piège : dans Heun, la deuxième pente se calcule en $t_{i+1}$ <b>et</b> en $y^*$, pas en $y_i$.</p>`},
{n:'A-stabilité : Euler explicite, Euler implicite, Crank-Nicolson',min:15,
e:R`<p>On applique trois schémas à $y'=-Ay$, avec $A>0$ réel et $y_0\neq0$.</p>
<ol><li>Pour chacun, écrire $y_{i+1}=r\,y_i$ et donner $r$ en fonction de $z=Ah$ : Euler explicite, Euler implicite $y_{i+1}=y_i+hf(t_{i+1},y_{i+1})$, Crank-Nicolson $y_{i+1}=y_i+\tfrac h2(f_i+f_{i+1})$.</li>
<li>Pour quels $h>0$ a-t-on $y_i\to0$ ?</li>
<li>Application : $A=50$. Quels pas peut-on prendre avec Euler explicite ? Que se passe-t-il pour $h=0{,}1$ ?</li></ol>`,
c:R`<p><b>1.</b></p>
<ul><li><b>Euler explicite</b> : $y_{i+1}=y_i-Ah\,y_i$, donc $r=1-z$.</li>
<li><b>Euler implicite</b> : $y_{i+1}=y_i-Ah\,y_{i+1}$, donc $(1+z)\,y_{i+1}=y_i$ et $r=\dfrac1{1+z}$.</li>
<li><b>Crank-Nicolson</b> : $\big(1+\tfrac z2\big)y_{i+1}=\big(1-\tfrac z2\big)y_i$, donc $r=\dfrac{1-z/2}{1+z/2}$.</li></ul>
<p><b>2.</b> $y_i=r^i\,y_0$, donc $y_i\to0\iff|r|<1$.</p>
<ul><li><b>Euler explicite</b> : $|1-z|<1\iff0<z<2$, soit $h<\dfrac2A$. Il y a une condition sur $h$ : le schéma <b>n’est pas A-stable</b>, son rayon de stabilité est 2.</li>
<li><b>Euler implicite</b> : $0<\dfrac1{1+z}<1$ pour tout $z>0$. Aucune condition sur $h$.</li>
<li><b>Crank-Nicolson</b> : $\big|1-\tfrac z2\big|<1+\tfrac z2$ pour tout $z>0$. Aucune condition sur $h$.</li></ul>
<p>Les deux schémas implicites sont A-stables. La définition demande aussi le cas $A$ complexe avec $\operatorname{Re}(A)>0$. On a alors $\operatorname{Re}(z)>0$, donc $|1+z|>1$ et $\big|1+\tfrac z2\big|>\big|1-\tfrac z2\big|$ : la conclusion est la même.</p>
<p><b>3.</b> Il faut $h<\tfrac2{50}=0{,}04$. Pour $h=0{,}1$, $z=5$ et $r=-4$ : la solution numérique change de signe et est multipliée par 4 en valeur absolue à chaque pas. Elle explose, alors que la solution exacte tend vers 0.</p>`},
{n:'Construire Adams-Bashforth à 2 pas et trouver son ordre',min:15,
e:R`<ol><li>Intégrer $y'=f(t,y)$ entre $t_{i+1}$ et $t_{i+2}$.</li>
<li>Remplacer $f$ par son polynôme de Lagrange aux points $t_i$ et $t_{i+1}$, puis calculer l’intégrale. En déduire le schéma.</li>
<li>Montrer que l’erreur de troncature est en $O(h^2)$ (on suppose $y$ de classe $C^3$).</li>
<li>Comment calculer $y_1$ ?</li></ol>`,
c:R`<p><b>1.</b> $y(t_{i+2})=y(t_{i+1})+\displaystyle\int_{t_{i+1}}^{t_{i+2}}f\big(s,y(s)\big)\,ds$.</p>
<p><b>2.</b> Le polynôme de Lagrange est $P(s)=f_i\,\dfrac{s-t_{i+1}}{t_i-t_{i+1}}+f_{i+1}\,\dfrac{s-t_i}{t_{i+1}-t_i}$. On pose $s=t_i+uh$, $ds=h\,du$, avec $u$ de 1 à 2 :</p>
$$P=f_i\,(1-u)+f_{i+1}\,u.$$
$$\int_1^2(1-u)\,du=-\frac12,\qquad\int_1^2u\,du=\frac32.$$
<p>On obtient le schéma, qui est explicite :</p>
$$y_{i+2}=y_{i+1}+\frac h2\,(3f_{i+1}-f_i).$$
<p><b>3.</b> On développe autour de $t=t_i$, avec $f_i=y'(t)$ et $f_{i+1}=y'(t+h)$ :</p>
$$\begin{aligned}&\frac{y(t+2h)-y(t+h)}h\\&\quad=y'+\frac32h\,y''+\frac76h^2y'''+o(h^2)\end{aligned}$$
$$\begin{aligned}&\frac12\big(3y'(t+h)-y'(t)\big)\\&\quad=y'+\frac32h\,y''+\frac34h^2y'''+o(h^2)\end{aligned}$$
<p>La différence vaut $\varepsilon_i=\dfrac5{12}h^2y'''(t)+o(h^2)=O(h^2)$. Le schéma est d’ordre 2.</p>
<p><b>4.</b> Seul $y_0=\alpha$ est donné. On calcule $y_1$ avec un schéma à un pas de même ordre, par exemple Heun.</p>`}
]},

{id:'f1',src:'Exercices créés à partir de ta fiche. À l’examen, le nom du théorème et ses hypothèses rapportent des points : écris-les à chaque fois.',
no:R`<h4>Exercice 1 : limites d’intégrales</h4>
<ul>
<li><b>Convergence dominée</b> : $f_n\to f$ p.p. et $|f_n|\le g$ avec $g\in L^1$ <b>indépendante de $n$</b> $\Rightarrow\int f_n\to\int f$.</li>
<li><b>Domaine qui dépend de $n$</b> : le mettre dans la fonction avec une indicatrice $\mathbf 1_{[0,n]}$.</li>
<li><b>Limites</b> : $\dfrac{\sin u}u\to1$ en 0 ; $\big(1-\frac xn\big)^n\to e^{-x}$.</li>
<li><b>Majorations</b> : $|\sin u|\le|u|$ ; $|\cos|\le1$ ; $1-u\le e^{-u}$.</li>
<li><b>Intégrales</b> : $\displaystyle\int_0^\infty\frac{dx}{1+x^2}=\frac\pi2$ ; $\displaystyle\int_0^\infty e^{-zx}dx=\frac1z$ si $\operatorname{Re}z>0$ ; $\cos x=\operatorname{Re}e^{ix}$.</li>
</ul>
<h4>Exercice 2 : intervertir deux intégrales</h4>
<ul>
<li><b>Tonelli</b> : si $F\ge0$ est mesurable, on peut toujours intervertir.</li>
<li><b>Fubini</b> : si $F\in L^1$, on peut intervertir. On montre <b>d’abord</b> $F\in L^1$ avec Tonelli sur $|F|$.</li>
<li><b>Définitions</b> : $(f*g)(x)=\displaystyle\int f(x-y)g(y)\,dy$ et $\hat f(\xi)=\displaystyle\int f(x)e^{-ix\xi}\,dx$.</li>
<li><b>Changement de variable</b> $u=x-y$ à $y$ fixé : $\displaystyle\int|f(x-y)|\,dx=\|f\|_1$, et $e^{-ix\xi}=e^{-iu\xi}e^{-iy\xi}$.</li>
</ul>
<h4>Exercice 3 : dériver sous l’intégrale</h4>
<ul>
<li><b>Trois points à vérifier</b> : $f(\cdot,\lambda)$ intégrable ; $f$ dérivable en $\lambda$ ; $\Big|\dfrac{\partial f}{\partial\lambda}\Big|\le h(x)$, $h\in L^1$ indépendante de $\lambda$. Si c’est impossible partout, le faire sur $\lambda\ge a$, pour tout $a>0$.</li>
<li>$|x|^ke^{-x^2/2}\in L^1(\mathbb R)$, et $\big(e^{-x^2/2}\big)'=-x\,e^{-x^2/2}$ (utile pour l’intégration par parties).</li>
<li>$F'=-\lambda F\Rightarrow F(\lambda)=F(0)\,e^{-\lambda^2/2}$.</li>
<li>$e^{-ix\xi}=\cos x\xi-i\sin x\xi$ ; l’intégrale d’une fonction impaire vaut 0.</li>
</ul>`,
ex:[
{n:'Convergence dominée : deux limites et un contre-exemple',min:25,
e:R`<ol><li>Calculer $\displaystyle\lim_{n\to\infty}\int_0^{+\infty}\frac{n\sin(x/n)}{x\,(1+x^2)}\,dx$.</li>
<li>Calculer $\displaystyle\lim_{n\to\infty}\int_0^n\Big(1-\frac xn\Big)^n\cos x\,dx$.</li>
<li>Soit $f_n=n\,\mathbf 1_{]0,1/n[}$. Calculer la limite p.p. de $f_n$ et la limite de $\int f_n$. Quelle hypothèse du théorème n’est pas vérifiée ? Le démontrer.</li></ol>`,
c:R`<p><b>1.</b> On pose $f_n(x)=\dfrac{n\sin(x/n)}{x(1+x^2)}$ sur $]0,+\infty[$, qui est mesurable car continue.</p>
<ul><li><b>Limite simple</b> : $\dfrac{\sin(x/n)}{x/n}\to1$, donc $f_n(x)\to\dfrac1{1+x^2}$.</li>
<li><b>Domination</b> : $|\sin u|\le|u|$, donc $|f_n(x)|\le\dfrac1{1+x^2}=g(x)$, avec $g\in L^1(]0,+\infty[)$ indépendante de $n$.</li></ul>
<p>Par <b>convergence dominée</b>, la limite vaut $\displaystyle\int_0^{+\infty}\frac{dx}{1+x^2}=\frac\pi2$.</p>
<p><b>2.</b> Le domaine dépend de $n$ : on le fait entrer dans la fonction avec une indicatrice, $f_n(x)=\big(1-\tfrac xn\big)^n\cos x\;\mathbf 1_{[0,n]}(x)$ sur $[0,+\infty[$.</p>
<ul><li><b>Limite simple</b> : $x$ étant fixé, pour $n>x$ on a $\big(1-\tfrac xn\big)^n=e^{n\ln(1-x/n)}\to e^{-x}$. Donc $f_n(x)\to e^{-x}\cos x$.</li>
<li><b>Domination</b> : pour $x\in[0,n]$, $0\le1-\tfrac xn\le e^{-x/n}$, donc $|f_n(x)|\le e^{-x}\in L^1(]0,+\infty[)$.</li></ul>
<p>Par <b>convergence dominée</b>, la limite vaut</p>
$$\begin{aligned}\int_0^{+\infty}e^{-x}\cos x\,dx&=\operatorname{Re}\int_0^{+\infty}e^{-(1-i)x}\,dx\\[1mm]&=\operatorname{Re}\frac1{1-i}=\operatorname{Re}\frac{1+i}2=\frac12.\end{aligned}$$
<p><b>3.</b> Si $x\le0$, $f_n(x)=0$. Si $x>0$, $f_n(x)=0$ dès que $n\ge1/x$. Donc $f_n\to0$ partout. Pourtant $\int f_n=n\cdot\tfrac1n=1$, qui ne tend pas vers $\int0=0$.</p>
<p>C’est la <b>domination</b> qui manque. En effet, si $f_n\le g$ pour tout $n$, alors pour $x\in\,]0,1[$ on prend le plus grand entier $n<1/x$. Il vérifie $n\ge\tfrac1x-1$ et $f_n(x)=n$, donc $g(x)\ge\tfrac1x-1$. Cette fonction n’est pas intégrable en 0, donc $g\notin L^1$.</p>`},
{n:'Fubini-Tonelli : une intégrale, puis la transformée d’une convolution',min:25,
e:R`<ol><li>Soit $0<a<b$. Vérifier que $\dfrac{e^{-ax}-e^{-bx}}x=\displaystyle\int_a^be^{-xy}\,dy$ pour $x>0$. En déduire $\displaystyle\int_0^{+\infty}\frac{e^{-ax}-e^{-bx}}x\,dx$.</li>
<li>Soit $f,g\in L^1(\mathbb R)$. Montrer que $f*g$ est définie p.p., qu’elle est dans $L^1$ et que $\|f*g\|_1\le\|f\|_1\|g\|_1$.</li>
<li>Montrer que $\widehat{f*g}=\hat f\,\hat g$. Préciser à chaque étape si tu utilises Tonelli ou Fubini.</li></ol>`,
c:R`<p><b>1.</b> Pour $x>0$, $\displaystyle\int_a^be^{-xy}\,dy=\Big[-\frac{e^{-xy}}x\Big]_{y=a}^{y=b}=\frac{e^{-ax}-e^{-bx}}x$. La fonction $(x,y)\mapsto e^{-xy}$ est mesurable et <b>positive</b>, donc on peut intervertir par <b>Tonelli</b> :</p>
$$\begin{aligned}\int_0^{+\infty}\!\!\int_a^be^{-xy}\,dy\,dx&=\int_a^b\!\!\int_0^{+\infty}e^{-xy}\,dx\,dy\\[1mm]&=\int_a^b\frac{dy}y=\ln\frac ba.\end{aligned}$$
<p><b>2.</b> On pose $F(x,y)=f(x-y)\,g(y)$, mesurable. <b>Tonelli</b> sur $|F|\ge0$, puis changement de variable $u=x-y$ à $y$ fixé :</p>
$$\begin{aligned}\iint|f(x&-y)||g(y)|\,dx\,dy\\&=\int|g(y)|\Big(\int|f(x-y)|\,dx\Big)dy\\[1mm]&=\|f\|_1\|g\|_1<\infty.\end{aligned}$$
<p>Donc $F\in L^1(\mathbb R^2)$. Par <b>Fubini</b>, $y\mapsto F(x,y)$ est intégrable pour presque tout $x$ : $f*g$ est définie p.p. et appartient à $L^1$. Enfin</p>
$$\begin{aligned}\|f*g\|_1&=\int\Big|\int F(x,y)\,dy\Big|dx\\&\le\iint|F|\,dy\,dx=\|f\|_1\|g\|_1.\end{aligned}$$
<p><b>3.</b> Soit $\xi\in\mathbb R$. On pose $G(x,y)=f(x-y)\,g(y)\,e^{-ix\xi}$. Comme $|G|=|F|$, la question 2 donne $G\in L^1(\mathbb R^2)$, donc on peut appliquer <b>Fubini</b> :</p>
$$\begin{aligned}\widehat{f*g}(\xi)&=\int e^{-ix\xi}\int f(x-y)g(y)\,dy\,dx\\[1mm]&=\int g(y)\Big(\int f(x-y)e^{-ix\xi}\,dx\Big)dy.\end{aligned}$$
<p>Avec $u=x-y$, l’intégrale intérieure vaut $e^{-iy\xi}\displaystyle\int f(u)e^{-iu\xi}\,du=e^{-iy\xi}\hat f(\xi)$. Donc</p>
$$\widehat{f*g}(\xi)=\hat f(\xi)\int g(y)e^{-iy\xi}\,dy=\hat f(\xi)\,\hat g(\xi).$$`},
{n:'Dérivation sous l’intégrale : la transformée de la gaussienne',min:20,
e:R`<p>Pour $\lambda\in\mathbb R$, on pose $F(\lambda)=\displaystyle\int_{\mathbb R}e^{-x^2/2}\cos(\lambda x)\,dx$. On admet que $\displaystyle\int_{\mathbb R}e^{-x^2/2}\,dx=\sqrt{2\pi}$.</p>
<ol><li>Montrer que $F$ est bien définie et dérivable sur $\mathbb R$, puis donner $F'(\lambda)$.</li>
<li>Avec une intégration par parties, montrer que $F'(\lambda)=-\lambda F(\lambda)$.</li>
<li>En déduire $F$, puis la transformée de Fourier de $e^{-x^2/2}$.</li></ol>`,
c:R`<p><b>1.</b> On pose $f(x,\lambda)=e^{-x^2/2}\cos(\lambda x)$ et on vérifie les trois hypothèses.</p>
<ul><li><b>Intégrable en $x$</b> : $|f(x,\lambda)|\le e^{-x^2/2}\in L^1(\mathbb R)$. Donc $F$ est bien définie.</li>
<li><b>Dérivable en $\lambda$</b> : $\dfrac{\partial f}{\partial\lambda}(x,\lambda)=-x\,e^{-x^2/2}\sin(\lambda x)$.</li>
<li><b>Domination</b> : $\Big|\dfrac{\partial f}{\partial\lambda}\Big|\le|x|e^{-x^2/2}=h(x)$, avec $h\in L^1(\mathbb R)$ indépendante de $\lambda$ (son intégrale vaut 2).</li></ul>
<p>Par le théorème de <b>dérivation sous l’intégrale</b>, $F$ est dérivable et $F'(\lambda)=-\displaystyle\int_{\mathbb R}x\,e^{-x^2/2}\sin(\lambda x)\,dx$.</p>
<p><b>2.</b> On remarque que $-x\,e^{-x^2/2}=\big(e^{-x^2/2}\big)'$ :</p>
$$\begin{aligned}F'(\lambda)&=\Big[e^{-x^2/2}\sin(\lambda x)\Big]_{-\infty}^{+\infty}\\&\quad-\lambda\int_{\mathbb R}e^{-x^2/2}\cos(\lambda x)\,dx\\[1mm]&=0-\lambda F(\lambda).\end{aligned}$$
<p><b>3.</b> L’équation $F'=-\lambda F$ donne $F(\lambda)=F(0)\,e^{-\lambda^2/2}$, avec $F(0)=\sqrt{2\pi}$. Donc $F(\lambda)=\sqrt{2\pi}\,e^{-\lambda^2/2}$.</p>
<p>Comme $e^{-x^2/2}$ est paire, la partie en sinus de $e^{-ix\xi}$ s’annule :</p>
$$\widehat{e^{-x^2/2}}(\xi)=\int_{\mathbb R}e^{-x^2/2}\cos(x\xi)\,dx=\sqrt{2\pi}\,e^{-\xi^2/2}.$$
<p>C’est bien la ligne de ta table des transformées.</p>`}
]},

{id:'f3a',src:'D’après les exercices 1 et 2 de ton TD2 (convolution). Le corrigé suit celui du TD, avec les étapes détaillées.',
no:R`<h4>Les deux exercices</h4>
<ul>
<li><b>Définition</b> : $(f*g)(x)=\displaystyle\int f(x-y)\,g(y)\,dy$, et $f*g=g*f$.</li>
<li><b>Convolables</b> : il suffit que $f,g$ soient mesurables et <b>positives</b>, ou toutes les deux dans $L^1$.</li>
<li><b>Méthode</b> : $\mathbf 1_{[a,b]}(x-y)=1\iff x-b\le y\le x-a$. Chercher pour quels $y$ les deux indicatrices valent 1, puis distinguer les cas selon $x$.</li>
<li><b>Support</b> : $\operatorname{supp}(f*g)\subset\overline{\operatorname{supp}f+\operatorname{supp}g}$. Pour vérifier où le résultat est nul.</li>
<li>$\displaystyle\int_0^xe^{cy}dy=\frac{e^{cx}-1}c$ si $c\ne0$, et $x$ si $c=0$.</li>
</ul>
<h4>Convolution de deux indicatrices</h4>
<ul>
<li><b>Normes</b> : $\|f\|_p=\big(\int|f|^p\big)^{1/p}$, et $\|f\|_\infty$ = plus grande valeur de $|f|$ (hors ensemble négligeable).</li>
<li><b>Paire</b> : montrer $(f*g)(-x)=(f*g)(x)$ en posant $z=-y$.</li>
<li>$\int\mathbf 1_I\mathbf 1_J$ = longueur de $I\cap J$.</li>
</ul>
<h4>Bonus : intégrale à paramètre</h4>
<ul>
<li><b>Continuité et limite</b> : prendre une suite $t_n\to t$ et appliquer la convergence dominée ($f_n\to f$, $|f_n|\le g\in L^1$).</li>
<li><b>Dériver sous l’intégrale</b> : dominer la dérivée en $t$ par une fonction de $L^1$ sans $t$. Ici, travailler sur $t\ge a>0$.</li>
<li>$\dfrac x{1+x^2}\le\dfrac12$ ; $\dfrac{x^2}{1+x^2}\le1$ ; $\displaystyle\int_0^\infty e^{-tx}dx=\frac1t$.</li>
</ul>`,
ex:[
{n:'TD2, exercice 2 : convolution de deux exponentielles',min:12,
e:R`<p>Soit $\alpha,\beta\in\mathbb R$, $f(x)=e^{\alpha x}\,\mathbf 1_{[0,+\infty[}(x)$ et $g(x)=e^{\beta x}\,\mathbf 1_{[0,+\infty[}(x)$.</p>
<ol><li>Justifier que $f$ et $g$ sont convolables.</li><li>Calculer $f*g$. On distinguera $\alpha=\beta$ et $\alpha\neq\beta$.</li></ol>`,
c:R`<p><b>1.</b> $f$ et $g$ sont mesurables (continues sauf en $0$) et <b>positives</b> : elles sont donc convolables.</p>
<p><b>2.</b> On écrit la définition :</p>
$$\begin{aligned}(f*g)(x)=\int_{\mathbb R}&e^{\alpha(x-y)}\,\mathbf 1_{[0,+\infty[}(x-y)\\&\times e^{\beta y}\,\mathbf 1_{[0,+\infty[}(y)\,dy.\end{aligned}$$
<p>Les deux indicatrices valent 1 quand $y\ge0$ et $x-y\ge0$, soit $0\le y\le x$.</p>
<ul><li><b>Si $x\le0$</b> : au plus un point $y$ convient, donc $(f*g)(x)=0$.</li>
<li><b>Si $x>0$</b> : $(f*g)(x)=\displaystyle\int_0^xe^{\alpha(x-y)}e^{\beta y}\,dy=e^{\alpha x}\int_0^xe^{(\beta-\alpha)y}\,dy$.</li></ul>
<p><b>Cas $\alpha=\beta$</b>, pour $x>0$ : l’intégrale vaut $x$, donc $(f*g)(x)=x\,e^{\alpha x}$.</p>
<p><b>Cas $\alpha\neq\beta$</b>, pour $x>0$ :</p>
$$(f*g)(x)=e^{\alpha x}\,\frac{e^{(\beta-\alpha)x}-1}{\beta-\alpha}=\frac{e^{\beta x}-e^{\alpha x}}{\beta-\alpha}.$$
<p class="pi">Pour vérifier : la formule est symétrique en $\alpha$ et $\beta$, comme $f*g=g*f$. Et quand $\beta\to\alpha$, elle redonne $x\,e^{\alpha x}$.</p>`},
{n:'TD2, exercice 1 : convolution de deux indicatrices',min:18,
e:R`<p>Soit $a\ge1$, $f=\mathbf 1_{[-1,1]}$ et $g=\mathbf 1_{[-a,a]}$.</p>
<ol><li>Montrer que $f$ et $g$ sont dans $L^p(\mathbb R)$ pour tout $1\le p\le+\infty$. Sont-elles convolables ?</li>
<li>Montrer que $f*g$ est paire.</li>
<li>Calculer $f*g$ sur $[0,+\infty[$, puis donner son expression sur $\mathbb R$ et son allure.</li></ol>`,
c:R`<p><b>1.</b> Ce sont des indicatrices d’intervalles fermés, donc des fonctions mesurables.</p>
<ul><li><b>Si $p<+\infty$</b> : $\|g\|_p=\Big(\displaystyle\int_{-a}^a1\,dx\Big)^{1/p}=(2a)^{1/p}<+\infty$.</li>
<li><b>Si $p=+\infty$</b> : $\|g\|_\infty=1$.</li></ul>
<p>Même calcul pour $f$ avec $a=1$. Elles sont donc convolables. Dire « mesurables et positives » suffisait aussi.</p>
<p><b>2.</b> $f$ et $g$ sont paires. Avec le changement de variable $z=-y$ :</p>
$$\begin{aligned}(f*g)(-x)&=\int_{\mathbb R}f(-x-y)\,g(y)\,dy\\&=\int_{\mathbb R}f(-x+z)\,g(-z)\,dz\\&=\int_{\mathbb R}f(x-z)\,g(z)\,dz\\&=(f*g)(x).\end{aligned}$$
<p><b>3.</b> Soit $x\ge0$. Avec $u=x-y$ :</p>
$$\begin{aligned}(f*g)(x)&=\int_{-a}^a\mathbf 1_{[-1,1]}(x-y)\,dy\\&=\int_{x-a}^{x+a}\mathbf 1_{[-1,1]}(u)\,du.\end{aligned}$$
<p>C’est la longueur de $[x-a,x+a]\cap[-1,1]$. Comme $x+a\ge1$, seule la position de $x-a$ compte :</p>
<ul><li><b>$x-a\le-1$</b>, soit $0\le x\le a-1$ : tout $[-1,1]$ est couvert, donc $2$.</li>
<li><b>$-1\le x-a\le1$</b>, soit $a-1\le x\le a+1$ : $\displaystyle\int_{x-a}^1du=1+a-x$.</li>
<li><b>$x-a\ge1$</b>, soit $x\ge a+1$ : $0$.</li></ul>
<p>Par parité, sur $\mathbb R$, $(f*g)(x)$ vaut :</p>
$$\begin{cases}2&\text{si }|x|\le a-1\\1+a-|x|&\text{si }a-1\le|x|\le a+1\\0&\text{si }|x|\ge a+1\end{cases}$$
<svg viewBox="0 0 300 130" role="img" aria-label="Trapèze de hauteur 2, plat entre 1−a et a−1, nul en dehors de −a−1 et a+1"><path d="M8 100H292M150 112V14" stroke="currentColor" opacity=".45" fill="none"/><path d="M8 100H40L100 36H200L260 100H292" fill="none" stroke="var(--c,currentColor)" stroke-width="2.5"/><path d="M100 36V100M200 36V100" stroke="currentColor" opacity=".35" stroke-dasharray="3 3"/><g fill="currentColor" font-size="12" text-anchor="middle"><text x="40" y="118">−a−1</text><text x="100" y="118">1−a</text><text x="200" y="118">a−1</text><text x="260" y="118">a+1</text><text x="160" y="31">2</text></g></svg>
<p>La courbe est un trapèze, triangle si $a=1$. $f*g$ est continue et à support $[-(a+1),a+1]$ : la convolution a régularisé deux fonctions discontinues.</p>`},
{n:'Bonus facultatif : une intégrale à paramètre',min:30,
e:R`<p>Pour $t\ge0$, on pose $F(t)=\displaystyle\int_0^{+\infty}\frac{e^{-tx}}{1+x^2}\,dx$.</p>
<ol><li>Montrer que $F$ est bien définie et continue sur $[0,+\infty[$. Calculer $F(0)$.</li>
<li>Montrer que $F(t)\to0$ quand $t\to+\infty$.</li>
<li>Montrer que $F$ est deux fois dérivable sur $]0,+\infty[$ et donner $F'$ et $F''$.</li>
<li>Montrer que $F''(t)+F(t)=\dfrac1t$ pour tout $t>0$.</li></ol>`,
c:R`<p>On note $f(x,t)=\dfrac{e^{-tx}}{1+x^2}$.</p>
<p><b>1.</b> Pour $t\ge0$ et $x\ge0$, $0\le f(x,t)\le\dfrac1{1+x^2}=g(x)\in L^1(]0,+\infty[)$. Donc $F$ est bien définie. Pour la continuité, soit $t_n\to t$ dans $[0,+\infty[$ :</p>
<ul><li>$f(x,t_n)\to f(x,t)$ pour tout $x$, car l’exponentielle est continue ;</li><li>$|f(x,t_n)|\le g(x)$, avec $g\in L^1$ indépendante de $n$.</li></ul>
<p>Par <b>convergence dominée</b>, $F(t_n)\to F(t)$ : $F$ est continue. De plus $F(0)=\displaystyle\int_0^{+\infty}\frac{dx}{1+x^2}=\frac\pi2$.</p>
<p><b>2.</b> Soit $t_n\to+\infty$. Pour tout $x>0$, $f(x,t_n)\to0$, avec la même domination $g$. Par <b>convergence dominée</b>, $F(t_n)\to0$.</p>
<p>Autre méthode, plus rapide : $0\le F(t)\le\displaystyle\int_0^{+\infty}e^{-tx}\,dx=\frac1t\to0$.</p>
<p><b>3.</b> On fixe $a>0$ et on travaille sur $t>a$. Les dérivées en $t$ sont</p>
$$\frac{\partial f}{\partial t}=-\frac{x\,e^{-tx}}{1+x^2},\qquad\frac{\partial^2f}{\partial t^2}=\frac{x^2e^{-tx}}{1+x^2}.$$
<p>Comme $\dfrac x{1+x^2}\le\dfrac12$ et $\dfrac{x^2}{1+x^2}\le1$, on a pour tout $t>a$ :</p>
$$\Big|\frac{\partial f}{\partial t}\Big|\le\frac12e^{-ax},\qquad\Big|\frac{\partial^2f}{\partial t^2}\Big|\le e^{-ax},$$
<p>et $e^{-ax}\in L^1(]0,+\infty[)$ ne dépend pas de $t$. On applique deux fois le théorème de <b>dérivation sous l’intégrale</b> : $F$ est deux fois dérivable sur $]a,+\infty[$. Comme $a>0$ est quelconque, c’est vrai sur $]0,+\infty[$, et</p>
$$\begin{aligned}F'(t)&=-\int_0^{+\infty}\frac{x\,e^{-tx}}{1+x^2}\,dx,\\F''(t)&=\int_0^{+\infty}\frac{x^2e^{-tx}}{1+x^2}\,dx.\end{aligned}$$
<p><b>4.</b> Par linéarité de l’intégrale :</p>
$$\begin{aligned}F''(t)+F(t)&=\int_0^{+\infty}\frac{(x^2+1)\,e^{-tx}}{1+x^2}\,dx\\&=\int_0^{+\infty}e^{-tx}\,dx=\frac1t.\end{aligned}$$
<p class="pi">Le piège : en $t=0$, la majoration de $\partial f/\partial t$ ne marche plus, car $x/(1+x^2)$ n’est pas intégrable. C’est pour cela qu’on se place sur $t>a$.</p>`}
]}
]},

'2026-12-23':{t:'BDD : transactions et concurrence',s:[

{id:'b1',src:'Exercices créés à partir de ta fiche, au format des questions de concurrence du QCM.',
no:R`<h4>Graphe de précédence</h4>
<ul>
<li><b>Conflit</b> : transactions <b>différentes</b>, <b>même</b> donnée, <b>au moins une écriture</b>.</li>
<li><b>Arc $T_i\to T_j$</b> : l’opération de $T_i$ vient <b>avant</b> celle de $T_j$ et elles sont en conflit.</li>
<li><b>Pas de cycle</b> $\iff$ sérialisable par conflits. Ordre série : on place chaque transaction après toutes celles qui pointent vers elle.</li>
</ul>
<h4>Type de 2PL</h4>
<ul>
<li><b>Base</b> : après le premier UNLOCK, plus aucun LOCK. À vérifier <b>en premier</b>.</li>
<li><b>Strict</b> : en plus, les verrous X sont gardés jusqu’au COMMIT. <b>Rigoureux</b> : <b>tous</b> les verrous.</li>
</ul>
<h4>Interblocage</h4>
<ul>
<li><b>S</b> = lecture, <b>X</b> = écriture. Seul S avec S est compatible ; sinon, on attend.</li>
<li><b>Graphe d’attente</b> : arc $T_i\to T_j$ si $T_i$ attend un verrou de $T_j$. <b>Cycle</b> $\iff$ interblocage. On en sort en annulant une transaction <b>du cycle</b>.</li>
<li>La plus <b>ancienne</b> a la plus <b>petite</b> estampille. Une transaction annulée ici repart avec la <b>même</b> estampille.</li>
</ul>
<div class="tw sx"><table><tr><th></th><th>L’ancienne demande à la jeune</th><th>La jeune demande à l’ancienne</th></tr><tr><td>Wait-die</td><td>elle attend</td><td>elle meurt (rollback)</td></tr><tr><td>Wound-wait</td><td>elle fait annuler la jeune</td><td>elle attend</td></tr></table></div>
<h4>Protocole à estampilles</h4>
<ul>
<li>$L\_ST(X)$ et $E\_ST(X)$ : plus grande estampille ayant lu, ou écrit, $X$.</li>
<li><b>$T_i$ lit $X$</b> : accepté si $ST(T_i)\ge E\_ST(X)$. Alors $L\_ST(X)=\max(L\_ST(X),ST(T_i))$.</li>
<li><b>$T_i$ écrit $X$</b> : accepté si $ST(T_i)\ge L\_ST(X)$ <b>et</b> $ST(T_i)\ge E\_ST(X)$. Alors $E\_ST(X)=ST(T_i)$.</li>
<li>Sinon, $T_i$ est annulée et repart avec une <b>nouvelle</b> estampille, plus grande.</li>
</ul>`,
ex:[
{n:'Graphe de précédence',min:15,
e:R`<p>Pour chaque ordonnancement, lister les conflits, tracer le graphe de précédence et dire s’il est sérialisable. Si oui, donner tous les ordres série équivalents.</p>
<ol><li><code>R1(A) W2(A) R2(B) W1(B)</code></li>
<li><code>R1(A) R2(B) W1(A) R3(A) W2(C) W3(B) R1(C)</code></li>
<li>Dans l’ordonnancement 2, on ajoute <code>W2(A)</code> à la fin. Que devient la réponse ?</li></ol>`,
c:R`<p><b>1.</b></p><ul><li>Sur A : R1 puis W2, donc $T_1\to T_2$.</li><li>Sur B : R2 puis W1, donc $T_2\to T_1$.</li></ul>
<p>Il y a un cycle $T_1\to T_2\to T_1$ : <b>non sérialisable</b>.</p>
<p><b>2.</b></p><ul><li>Sur A : R1, W1, R3. W1 puis R3 donne $T_1\to T_3$. R1 et W1 viennent de la même transaction : pas de conflit.</li>
<li>Sur B : R2 puis W3, donc $T_2\to T_3$.</li><li>Sur C : W2 puis R1, donc $T_2\to T_1$.</li></ul>
<p>Les arcs sont $T_2\to T_1$, $T_1\to T_3$ et $T_2\to T_3$. Pas de cycle : <b>sérialisable</b>. Le seul ordre série équivalent est $T_2,T_1,T_3$.</p>
<p><b>3.</b> Sur A, W2 arrive après R1, W1 et R3. On ajoute donc $T_1\to T_2$ et $T_3\to T_2$. Avec $T_2\to T_1$, on a un cycle : l’ordonnancement <b>n’est plus sérialisable</b>.</p>`},
{n:'Reconnaître le type de 2PL',min:10,
e:R`<p>LS = verrou partagé, LX = verrou exclusif, U = déverrouillage. Pour chaque transaction, dire si elle respecte le 2PL de base, strict, rigoureux, ou aucun.</p>
<ol><li><code>LS(A) R(A) LX(B) W(B) U(A) U(B) COMMIT</code></li>
<li><code>LS(A) R(A) LX(B) W(B) U(A) COMMIT U(B)</code></li>
<li><code>LS(A) R(A) U(A) LX(B) W(B) COMMIT U(B)</code></li>
<li><code>LS(A) R(A) LX(B) W(B) COMMIT U(A) U(B)</code></li></ol>`,
c:R`<ol><li><b>2PL de base seulement.</b> Aucun LOCK après le premier UNLOCK. Mais le verrou X sur B est relâché avant le COMMIT : pas strict.</li>
<li><b>Strict, mais pas rigoureux.</b> Le verrou X sur B est gardé jusqu’au COMMIT, mais le verrou S sur A est relâché avant.</li>
<li><b>Aucun.</b> LX(B) arrive après U(A) : la règle des deux phases est violée. Garder B jusqu’au COMMIT n’y change rien.</li>
<li><b>Rigoureux</b>, donc aussi strict et de base : tous les verrous sont gardés jusqu’au COMMIT.</li></ol>
<p class="pi">Le piège : vérifie d’abord le 2PL de base. S’il est violé, la réponse est « aucun », même si les verrous X sont gardés.</p>`},
{n:'Interblocage, wait-die et wound-wait',min:20,
e:R`<p>Les demandes de verrous arrivent dans cet ordre, et chaque transaction garde ses verrous jusqu’à sa fin :</p>
<div class="tw"><table><tr><th>Étape</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
<tr><td>Demande</td><td>T1 : S(A)</td><td>T2 : X(B)</td><td>T3 : S(A)</td><td>T1 : S(B)</td><td>T3 : X(C)</td><td>T2 : X(A)</td></tr></table></div>
<ol><li>Sans prévention : quelles demandes sont accordées ? Tracer le graphe d’attente après l’étape 6. Y a-t-il un interblocage ?</li>
<li>Quelles transactions peut-on annuler pour en sortir ? Annuler T3 suffit-il ?</li>
<li>On a $ST(T_1)=1$, $ST(T_2)=2$, $ST(T_3)=3$. Que se passe-t-il avec wait-die ?</li>
<li>Et avec wound-wait ?</li></ol>`,
c:R`<p><b>1.</b></p><ul><li>Étapes 1, 2, 3 et 5 : <b>accordées</b>. L’étape 3 aussi, car S et S sont compatibles sur A.</li>
<li>Étape 4 : T1 veut S(B), mais T2 détient X(B). <b>T1 attend T2</b>.</li>
<li>Étape 6 : T2 veut X(A), mais T1 et T3 détiennent S(A). <b>T2 attend T1 et T3</b>.</li></ul>
<p>Les arcs sont $T_1\to T_2$, $T_2\to T_1$ et $T_2\to T_3$. Le cycle $T_1\to T_2\to T_1$ est un <b>interblocage</b>.</p>
<p><b>2.</b> Il faut annuler une transaction <b>du cycle</b>, donc T1 ou T2, en choisissant la moins coûteuse. Annuler T3 ne suffit pas : T1 et T2 s’attendraient toujours.</p>
<p><b>3. Wait-die.</b> Étape 4 : T1 est plus ancienne que T2, donc T1 <b>attend</b>. Étape 6 : T2 demande A, détenu par T1, plus ancienne qu’elle. T2 <b>meurt</b> : elle est annulée et libère B, et T1 obtient S(B). T2 est relancée avec la même estampille 2.</p>
<p><b>4. Wound-wait.</b> Étape 4 : T1, plus ancienne, <b>blesse</b> T2. T2 est annulée tout de suite et libère B, et T1 obtient S(B) sans attendre. La demande de l’étape 6 n’a pas lieu à ce moment-là : T2 est relancée plus tard, avec la même estampille 2.</p>
<p>Dans les deux cas c’est T2 qui est annulée, mais plus tôt avec wound-wait.</p>`},
{n:'Protocole à estampilles',min:20,
e:R`<p>$ST(T_1)=10$, $ST(T_2)=20$, $ST(T_3)=30$. Au départ, E_ST et L_ST valent 0 pour A et pour B. Les opérations arrivent dans cet ordre :</p>
<p><code>R2(A) R1(B) R3(B) W1(A) W3(A) R2(A) W3(B)</code></p>
<ol><li>Dérouler le protocole dans un tableau. Quelles transactions sont annulées, et à quelle opération ?</li>
<li>T1 est relancée après ces opérations, avec l’estampille 40. Elle refait <code>R1(B) W1(A)</code>. Est-elle acceptée ?</li>
<li>Ce protocole peut-il produire un interblocage ?</li></ol>`,
c:R`<p><b>1.</b></p>
<div class="tw"><table><tr><th>Opération</th><th>Test</th><th>Résultat</th><th>E_ST(A)</th><th>L_ST(A)</th><th>E_ST(B)</th><th>L_ST(B)</th></tr>
<tr><td>R2(A)</td><td>20 ≥ E_ST(A) = 0</td><td>acceptée</td><td>0</td><td><b>20</b></td><td>0</td><td>0</td></tr>
<tr><td>R1(B)</td><td>10 ≥ E_ST(B) = 0</td><td>acceptée</td><td>0</td><td>20</td><td>0</td><td><b>10</b></td></tr>
<tr><td>R3(B)</td><td>30 ≥ E_ST(B) = 0</td><td>acceptée</td><td>0</td><td>20</td><td>0</td><td><b>30</b></td></tr>
<tr><td>W1(A)</td><td>10 &lt; L_ST(A) = 20</td><td><b>T1 annulée</b></td><td>0</td><td>20</td><td>0</td><td>30</td></tr>
<tr><td>W3(A)</td><td>30 ≥ 20 et 30 ≥ 0</td><td>acceptée</td><td><b>30</b></td><td>20</td><td>0</td><td>30</td></tr>
<tr><td>R2(A)</td><td>20 &lt; E_ST(A) = 30</td><td><b>T2 annulée</b></td><td>30</td><td>20</td><td>0</td><td>30</td></tr>
<tr><td>W3(B)</td><td>30 ≥ 30 et 30 ≥ 0</td><td>acceptée</td><td>30</td><td>20</td><td><b>30</b></td><td>30</td></tr></table></div>
<p>T1 est annulée à W1(A), T2 à sa deuxième lecture de A. Seule T3 va au bout.</p>
<p><b>2.</b> Oui. R1(B) : 40 ≥ E_ST(B) = 30, acceptée, et L_ST(B) = 40. W1(A) : 40 ≥ L_ST(A) = 20 et 40 ≥ E_ST(A) = 30, acceptée, et E_ST(A) = 40.</p>
<p><b>3.</b> Non. Une transaction n’attend jamais : son opération est acceptée ou elle est annulée. En revanche, il peut y avoir des annulations répétées.</p>
<p class="pi">Le piège : à W3(B), l’égalité 30 ≥ 30 suffit. Une transaction peut écrire une donnée qu’elle a lue elle-même.</p>`}
]},

{id:'b2a',src:'D’après les questions 1 à 5 de ton examen blanc, légèrement reformulées. Le sujet n’a pas de corrigé : les réponses et explications sont de moi, vérifiées avec le cours.',
no:R`<p>Format de l’examen : <b>plusieurs bonnes réponses possibles, et tout ou rien</b>. Juge chaque proposition séparément, comme un vrai ou faux.</p>
<h4>Pannes et transactions</h4>
<ul>
<li><b>Atomicité</b> : tout ou rien ; sans COMMIT, une panne annule tout. <b>Cohérence</b> : d’un état correct à un autre.</li>
<li><b>Isolation</b> : comme si elle était seule. <b>Durabilité</b> : après le COMMIT, c’est définitif, même avec une panne.</li>
<li><b>MySQL</b> : CREATE, ALTER, DROP font un <b>COMMIT implicite</b>. Un ROLLBACK placé après n’annule plus rien de ce qui précède.</li>
</ul>
<h4>Anomalies et niveaux</h4>
<ul>
<li><b>Lecture sale</b> : lire une valeur <b>pas encore validée</b>.</li>
<li><b>Non répétable</b> : relire la <b>même ligne</b>, modifiée et validée entre-temps par une autre.</li>
<li><b>Fantôme</b> : relancer la même requête et trouver des <b>lignes</b> en plus ou en moins.</li>
</ul>
<div class="tw sx"><table><tr><th>Possible ?</th><th>Sale</th><th>Non répétable</th><th>Fantôme</th></tr><tr><td>read uncommitted</td><td>oui</td><td>oui</td><td>oui</td></tr><tr><td>read committed</td><td><b>non</b></td><td>oui</td><td>oui</td></tr><tr><td>repeatable read</td><td><b>non</b></td><td><b>non</b></td><td>oui</td></tr><tr><td>serializable</td><td><b>non</b></td><td><b>non</b></td><td><b>non</b></td></tr></table></div>
<h4>Conflits</h4>
<ul>
<li>Deux opérations sont en conflit si : transactions <b>différentes</b>, <b>même</b> donnée, <b>au moins une écriture</b>.</li>
</ul>`,
ex:[
{n:'Examen blanc, questions 1 à 5',min:20,qcm:[
[R`<b>(0,5 pt)</b> Une commande retire 3 unités au stock de l’article 7, puis doit insérer la ligne de commande. Une panne arrive entre les deux. Au redémarrage, le SGBD annule le retrait. Qu’est-ce qui est exact ?`,
[['Cette annulation illustre l’atomicité : tout ou rien.',1],['Cette annulation relève de l’isolation entre transactions concurrentes.',0],['Si le COMMIT avait eu lieu avant la panne, le retrait aurait été conservé, grâce à la durabilité.',1],['Après l’annulation, le stock est inférieur de 3 unités à sa valeur de départ.',0]],
R`Sans COMMIT, la transaction est annulée en entier : <b>atomicité</b>, et le stock retrouve sa valeur de départ. Une fois validée, elle survit à la panne : <b>durabilité</b>. L’isolation concerne plusieurs transactions en même temps, et ici il n’y en a qu’une.`],
[R`<b>(1 pt)</b> Le stock de l’article 7 vaut 50. T1 et T2 démarrent. T2 met le stock à 20. T1 lit le stock et trouve 20. T2 fait un ROLLBACK, puis T1 un COMMIT. Qu’est-ce qui est exact ?`,
[['T1 subit une lecture sale.',1],['T1 subit une lecture fantôme.',0],['La lecture sale est possible au niveau read uncommitted.',1],['La lecture sale est possible au niveau repeatable read.',0]],
R`T1 lit une valeur <b>non validée</b>, qui est ensuite annulée : c’est une lecture sale. Un fantôme serait une ligne qui apparaît ou disparaît entre deux mêmes requêtes. Seul <i>read uncommitted</i> autorise les lectures sales.`],
[R`<b>(0,5 pt)</b> Selon la norme SQL, quels niveaux interdisent les lectures non répétables ?`,
[['read uncommitted',0],['read committed',0],['repeatable read',1],['serializable',1]],
R`C’est le but de <i>repeatable read</i> : relire une ligne donne la même valeur. <i>serializable</i>, plus fort, l’interdit aussi. Avec <i>read committed</i>, une autre transaction peut valider un changement entre les deux lectures.`],
[R`<b>(1 pt)</b> Dans MySQL (InnoDB, le compte 2 existe) : <code>START TRANSACTION; INSERT INTO compte VALUES (4, 200); UPDATE compte SET solde = solde + 30 WHERE id = 2; ALTER TABLE compte ADD COLUMN devise CHAR(3); ROLLBACK;</code> Qu’est-ce qui est exact après le ROLLBACK ?`,
[['L’INSERT de la ligne (4, 200) est annulé.',0],['L’ALTER TABLE provoque un COMMIT implicite.',1],['La colonne devise existe toujours.',1],['Le solde du compte 2 retrouve sa valeur d’avant la transaction.',0]],
R`ALTER TABLE est une commande DDL : elle provoque un <b>COMMIT implicite</b>. L’INSERT et l’UPDATE sont donc validés avant elle, et la colonne est créée définitivement. Le ROLLBACK n’a plus rien à annuler.`],
[R`<b>(1 pt)</b> On considère l’ordonnancement S : <code>R2(C) W1(A) R3(A) W3(B) R1(B) W3(C)</code>. Quelles paires sont en conflit ?`,
[['W1(A) – R3(A)',1],['W3(B) – R1(B)',1],['R3(A) – W3(B)',0],['R2(C) – W1(A)',0]],
R`Il faut deux transactions différentes, la même donnée et au moins une écriture. R3(A) et W3(B) viennent de la même transaction. R2(C) et W1(A) portent sur deux données différentes. Il existe un autre conflit dans S, non proposé ici : R2(C) – W3(C).`]
]},
{n:'Bonus facultatif : 5 questions du même format',min:30,qcm:[
[R`Une transaction débite le compte A de 100 €, puis doit créditer le compte B de 100 €. Le serveur tombe en panne après le débit, avant le COMMIT.`,
[['Au redémarrage, le débit de A est annulé.',1],['C’est l’atomicité qui l’impose.',1],['La durabilité garantit que le débit est conservé.',0],['Au redémarrage, le système termine la transaction en créditant B.',0]],
R`Sans COMMIT, la transaction est annulée en entier : c’est l’atomicité. La durabilité ne protège que ce qui est <b>validé</b>. Le système ne connaît pas la suite de la transaction, il ne peut pas la terminer.`],
[R`Sous MySQL (table $t$ en InnoDB), on exécute : <code>START TRANSACTION; INSERT INTO t VALUES (1); CREATE TABLE u (id INT); ROLLBACK;</code>`,
[['La ligne insérée dans t est conservée.',1],['Le CREATE TABLE a provoqué un COMMIT implicite.',1],['Le ROLLBACK annule l’INSERT et le CREATE TABLE.',0],['La table u n’existe pas après le ROLLBACK.',0]],
R`Une commande DDL provoque un COMMIT implicite : l’INSERT est validé avant le CREATE TABLE, et la création de $u$ l’est aussi. Le ROLLBACK n’a plus rien à annuler.`],
[R`Au niveau d’isolation <i>read committed</i> :`,
[['Une lecture sale est impossible.',1],['Une lecture non répétable est possible.',1],['Une lecture fantôme est impossible.',0],['C’est le niveau le plus faible qui interdit les lectures sales.',1]],
R`On lit seulement des valeurs validées, donc pas de lecture sale. Mais une autre transaction peut valider entre deux lectures : lectures non répétables et fantômes restent possibles. Le seul niveau plus faible, <i>read uncommitted</i>, autorise les lectures sales.`],
[R`On considère <code>R1(A) W2(A) COMMIT2 R1(A)</code>, où T2 change la valeur de A et où les deux lectures de T1 donnent des valeurs différentes.`,
[['T1 fait une lecture sale.',0],['T1 fait une lecture non répétable.',1],['Le niveau repeatable read interdit cette situation.',1],['Le niveau read committed interdit cette situation.',0]],
R`T1 lit deux fois la même ligne et trouve deux valeurs : lecture non répétable. Ce n’est pas une lecture sale, car T2 a fait son COMMIT avant la deuxième lecture. Il faut au moins <i>repeatable read</i> pour l’interdire.`],
[R`Dans <code>R1(X) W2(X) R2(Y) R3(Y) W1(Z) W3(X)</code>, quelles paires sont en conflit ?`,
[['R1(X) et W2(X)',1],['R2(Y) et R3(Y)',0],['W2(X) et R2(Y)',0],['W2(X) et W3(X)',1],['R1(X) et W1(Z)',0]],
R`Il faut deux transactions différentes, la même donnée et au moins une écriture. R2(Y) et R3(Y) sont deux lectures. W2(X) et R2(Y), comme R1(X) et W1(Z), viennent d’une même transaction et portent sur des données différentes.`]
]}
]}
]}

};
}
