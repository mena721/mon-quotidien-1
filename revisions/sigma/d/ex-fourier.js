/* Exercices des séances qui n'avaient que leur titre : Analyse de Fourier. Voir ex-methodes.js pour le format. */
if(window.JOURS_S){
const S=window.JOURS_S,R=String.raw;
const TD3='Feuille de TD3 (convolution), d’après le corrigé manuscrit de ton dossier, qui s’appelle « Corrigé TD 2 ».';

S.f3b={id:'f3b',plus:1,src:TD3+' Ce sont les exercices 5 et 6.',
no:R`<ul>
<li><b>$f*g$ existe et est continue bornée</b> si $f\in L^1$ et $g\in L^\infty$ (ou $L^p$ et $L^{p'}$).</li>
<li><b>$\int h=1$</b> permet d’écrire $f(x)=\int f(x)h(t)\,dt$ : c’est l’astuce des approximations de l’identité.</li>
<li><b>$C_c(\mathbb R)$ est dense dans $L^1$</b> : on prouve pour $f$ continue à support compact, puis on passe à $L^1$.</li>
<li><b>Uniformément continue</b> : toute fonction de $C_c(\mathbb R)$ l’est.</li></ul>`,
ex:[
{n:'TD3, exercice 5 : fonctions höldériennes',min:10,
e:R`<p>Soit $f\in L^1(\mathbb R)$ à support compact et $g:\mathbb R\to\mathbb R$ continue et $\alpha$-höldérienne, avec $\alpha\in\,]0,1]$ :</p>$$\exists C>0,\;\forall x,y,\quad|g(x)-g(y)|\le C|x-y|^\alpha.$$<p>Démontrer que $f*g$ existe et est $\alpha$-höldérienne.</p>`,
c:R`<h4>1. Existence</h4>
<p>Attention : $g$ n’est pas forcément bornée (par exemple $g(x)=x$). On utilise le support compact de $f$. Soit $K=\operatorname{supp}f$. Pour $x$ fixé, $t\in K$ impose $x-t\in x-K$, qui est compact. $g$ y est bornée, car elle est continue. Donc</p>
$$\int|f(t)|\,|g(x-t)|\,dt\le\Big(\sup_{x-K}|g|\Big)\,\|f\|_1<+\infty$$
<p>$f*g(x)$ existe pour tout $x$.</p>
<h4>2. Höldérienne</h4>
$$\begin{aligned}|f*g(x)-f*g(y)|&\le\int|f(t)|\,|g(x-t)-g(y-t)|\,dt\\&\le\int|f(t)|\,C|x-y|^\alpha dt=C\|f\|_1\,|x-y|^\alpha\end{aligned}$$
<p>car $(x-t)-(y-t)=x-y$. La nouvelle constante est $C'=C\|f\|_1$.</p>`},
{n:'TD3, exercice 6 : approximation de l’identité dans $L^1$',min:20,
e:R`<p>Soit $h$ positive et bornée sur $\mathbb R$, avec $\int_{\mathbb R}h=1$. On note $h_u(x)=u\,h(ux)$ pour $u>0$. Soit $f\in L^1(\mathbb R)$. Montrer que :</p>
<ol><li>$|f*h_u(x)-f(x)|\le\displaystyle\int_{\mathbb R}\Big|f\Big(x-\frac tu\Big)-f(x)\Big|h(t)\,dt$ pour presque tout $x$.</li>
<li>Pour tout $A>0$, $\displaystyle\lim_{u\to\infty}\int_{-A}^Ah(t)\Big(\int_{\mathbb R}\Big|f\Big(x-\frac tu\Big)-f(x)\Big|dx\Big)dt=0$. (Supposer d’abord $f\in C_c(\mathbb R)$.)</li>
<li>$\|f*h_u-f\|_{L^1}\to0$ quand $u\to\infty$.</li></ol>`,
c:R`<h4>1. Faire apparaître f(x)</h4>
<p>On pose $t=uy$ dans la convolution : $f*h_u(x)=\int f(x-y)\,u\,h(uy)\,dy=\int f\big(x-\frac tu\big)h(t)\,dt$.</p>
<p>Comme $\int h=1$, on écrit aussi $f(x)=\int f(x)h(t)\,dt$. On soustrait et on passe à la valeur absolue ($h\ge0$) :</p>
$$|f*h_u(x)-f(x)|\le\int\Big|f\Big(x-\frac tu\Big)-f(x)\Big|h(t)\,dt$$
<h4>2. Sur [−A, A]</h4>
<p><b>Si $f\in C_c$</b>, avec $\operatorname{supp}f\subset[-B,B]$. $f$ est uniformément continue : pour $\varepsilon>0$, il existe $\delta\le1$ tel que $|y|\le\delta\Rightarrow|f(x-y)-f(x)|\le\varepsilon$. Dès que $u\ge A/\delta$, tout $t\in[-A,A]$ vérifie $\frac{|t|}u\le\delta$. L’intégrale en $x$ ne porte que sur $[-B-1,B+1]$ :</p>
$$\int_{-A}^Ah(t)\Big(\int|\cdots|dx\Big)dt\le2(B+1)\,\varepsilon$$
<p><b>Si $f\in L^1$</b>, on prend $\varphi\in C_c$ avec $\|f-\varphi\|_1\le\varepsilon$. On écrit</p>
$$\Big\|f\big(\cdot-\tfrac tu\big)-f\Big\|_1\le\underbrace{\Big\|f\big(\cdot-\tfrac tu\big)-\varphi\big(\cdot-\tfrac tu\big)\Big\|_1}_{\le\varepsilon}+\Big\|\varphi\big(\cdot-\tfrac tu\big)-\varphi\Big\|_1+\underbrace{\|\varphi-f\|_1}_{\le\varepsilon}$$
<p>Le terme du milieu tend vers 0 d’après le premier cas. Le total est donc plus petit que $3\varepsilon$ pour $u$ grand.</p>
<h4>3. Conclusion</h4>
<p>On intègre l’inégalité de la question 1. Tout est positif, donc <b>Tonelli</b> permet d’échanger :</p>
$$\|f*h_u-f\|_1\le\int h(t)\Big\|f\big(\cdot-\tfrac tu\big)-f\Big\|_1dt$$
<p>On coupe en deux. Pour $|t|>A$, on majore la norme par $2\|f\|_1$ :</p>
$$\int_{|t|>A}\cdots\le2\|f\|_1\int_{|t|>A}h(t)\,dt\le\varepsilon\quad\text{pour }A\text{ assez grand, car }h\in L^1$$
<p>$A$ est maintenant fixé. D’après la question 2, le morceau sur $[-A,A]$ est plus petit que $\varepsilon$ pour $u$ assez grand. Donc $\|f*h_u-f\|_1\le2\varepsilon$.</p>
<p><b>L’ordre compte</b> : on choisit d’abord $A$, ensuite $u$.</p>`}]};

S.f5b={id:'f5b',plus:1,src:TD3+' Ce sont les exercices 7, 8 et 9.',
no:R`<ul>
<li>Si $f\in L^1$ et $g\in C^1_b$, alors $f*g$ est $C^1$ et $(f*g)'=f*g'$. La dérivée va <b>où on veut</b>, sur une seule des deux fonctions.</li>
<li>La convolution est commutative : $f*g=g*f$.</li>
<li>$\operatorname{supp}(f*g)\subset\overline{\operatorname{supp}f+\operatorname{supp}g}$.</li></ul>`,
ex:[
{n:'TD3, exercice 7 : quand $C^1*C^1$ donne $C^2$',min:15,
e:R`<ol><li>Soit $f$ et $g$ de classe $C^1$, bornées et à dérivées bornées. On suppose que $f$ et $g'$ sont dans $L^1(\mathbb R)$. Montrer que $f*g$ est bien définie et de classe $C^2$.</li>
<li>Généraliser à $f,g\in C^k_b(\mathbb R)$.</li></ol>`,
c:R`<h4>1. Le cas k = 1</h4>
<p><b>Définie.</b> $f\in L^1$ et $g\in L^\infty$ : $f*g$ existe partout, elle est continue et bornée.</p>
<p><b>Première dérivée, sur $g$.</b> $f\in L^1$ et $g\in C^1_b$, donc d’après le théorème du cours $f*g\in C^1_b$ et $(f*g)'=f*g'$.</p>
<p><b>Deuxième dérivée, sur $f$.</b> Les rôles s’échangent : maintenant $g'\in L^1$ et $f\in C^1_b$. On applique le même théorème à $f*g'=g'*f$ :</p>
$$(f*g)''=(f*g')'=f'*g'$$
<p>Cette fonction est continue ($f'\in L^\infty$, $g'\in L^1$). Donc $f*g\in C^2$.</p>
<h4>2. Le cas général</h4>
<p>On suppose en plus que les dérivées $f^{(j)}$ et $g^{(j)}$, $1\le j\le k$, sont dans $L^1$. On montre par récurrence que $f*g\in C^{2k}$.</p>
<p>Pour $k=1$, c’est la question 1. Supposons le résultat au rang $k-1$ : $f*g\in C^{2k-2}$ et $(f*g)^{(2k-2)}=f^{(k-1)}*g^{(k-1)}$. Les fonctions $\tilde f=f^{(k-1)}$ et $\tilde g=g^{(k-1)}$ vérifient les hypothèses de la question 1, donc $\tilde f*\tilde g\in C^2$. Finalement $f*g\in C^{2k}$ et $(f*g)^{(2k)}=f^{(k)}*g^{(k)}$.</p>
<p><b>À retenir.</b> La convolution additionne les régularités : $k+k=2k$.</p>`},
{n:'TD3, exercice 8 : fonctions paires et radiales',min:15,
e:R`<ol><li>Montrer que si $f,g\in L^1(\mathbb R)$ sont paires, alors $f*g$ est paire.</li>
<li>Une fonction $f:\mathbb R^n\to\mathbb C$ est radiale si $f(x)$ ne dépend que de $\|x\|$. Montrer que la convolée de deux fonctions radiales de $L^1(\mathbb R^n)$ est radiale.</li></ol>`,
c:R`<h4>1. Paires</h4>
<p>On pose $y=-u$ :</p>
$$f*g(-x)=\int f(-x-y)g(y)\,dy=\int f(-x+u)g(-u)\,du=\int f(x-u)g(u)\,du=f*g(x)$$
<h4>2. Radiales</h4>
<p>Soit $x_1,x_2$ avec $\|x_1\|=\|x_2\|$. Il existe une matrice orthogonale $A$ telle que $x_2=Ax_1$. Elle conserve la norme, et $|\det A|=1$. On pose $y=Au$ :</p>
$$\begin{aligned}f*g(x_2)&=\int f(Ax_1-y)g(y)\,dy=\int f\big(A(x_1-u)\big)\,g(Au)\,|\det A|\,du\\&=\int f(x_1-u)\,g(u)\,du=f*g(x_1)\end{aligned}$$
<p>car $\|A(x_1-u)\|=\|x_1-u\|$ et $\|Au\|=\|u\|$.</p>
<p>La question 1 est le cas $n=1$ : les seules matrices orthogonales sont $1$ et $-1$.</p>`},
{n:'Bonus facultatif : TD3, exercice 9, la somme de deux ensembles',min:20,
e:R`<p>Soient $A,B\subset\mathbb R$ mesurables, avec $0<m(A)<\infty$ et $0<m(B)<\infty$.</p>
<ol><li>Montrer que $f=\mathbf 1_A*\mathbf 1_B$ est continue et non identiquement nulle.</li>
<li>Montrer que $\{x\,/\,f(x)\ne0\}\subset A+B$.</li><li>Montrer que $A+B$ est d’intérieur non vide.</li></ol>`,
c:R`<p><b>1.</b> $\mathbf 1_A$ et $\mathbf 1_B$ sont dans $L^1\cap L^\infty$, donc $f$ est continue. Tout est positif, donc Tonelli donne $\int f=m(A)\,m(B)>0$ : $f$ n’est pas nulle.</p>
<p><b>2.</b> $f(x)=\int_B\mathbf 1_A(x-y)\,dy$. Si $x\notin A+B$, alors pour tout $y\in B$ on a $x-y\notin A$ (sinon $x=(x-y)+y\in A+B$). L’intégrande est nulle, donc $f(x)=0$. C’est la contraposée.</p>
<p><b>3.</b> $\{f\ne0\}$ est <b>ouvert</b> car $f$ est continue, et non vide d’après la question 1. Il est contenu dans $A+B$, qui a donc un intérieur non vide.</p>`}]};

S.f6={id:'f6',plus:1,src:'Feuille de TD4, exercices 8, 9 et 10 (les exercices 1 à 5 et 7 sont dans tes autres séances). Le dossier ne contient pas de corrigé du TD4 : il est de moi, vérifié pas à pas.',
no:R`<ul>
<li>$\widehat{u''}(\xi)=-\xi^2\hat u(\xi)$, et en dimension $N$ : $\widehat{\Delta u}=-|\xi|^2\hat u$.</li>
<li>$\widehat{e^{-a|x|}}=\dfrac{2a}{a^2+\xi^2}$, et sur $\mathbb R^N$ : $\widehat{e^{-\mu|x|^2}}=\Big(\dfrac\pi\mu\Big)^{N/2}e^{-\frac{|\xi|^2}{4\mu}}$.</li>
<li><b>Recette</b> : transformer l’équation, isoler $\hat u$, reconnaître un produit $\hat k\hat f=\widehat{k*f}$, conclure par injectivité de $\mathcal F$ sur $L^1$.</li>
<li><b>Young</b> : $\|k*f\|_p\le\|k\|_p\|f\|_1$.</li></ul>`,
ex:[
{n:'TD4, exercice 8 : une équation différentielle avec conditions aux limites',min:35,
e:R`<p>Soit $\lambda>0$ et $f\in L^1(\mathbb R)$. On considère</p>$$-\lambda u''(x)+u(x)=f(x)\;\;\forall x\in\mathbb R,\qquad\lim_{|x|\to+\infty}u(x)=0.\quad(1)$$
<ol><li>On suppose que (1) admet une solution assez régulière. Donner $u$ en fonction de $f$ et montrer que $u\in C_0(\mathbb R)$.</li>
<li>Montrer que $u\in L^p(\mathbb R)$ pour tout $1\le p\le+\infty$.</li>
<li>On suppose $f$ continue et intégrable. Montrer que $u\in C^2(\mathbb R)$ et que $u$ vérifie (1).</li>
<li>Montrer que si $f\in\mathcal S(\mathbb R)$, alors $u\in\mathcal S(\mathbb R)$.</li></ol>`,
c:R`<h4>1. La formule</h4>
<p>On transforme (1) : $(\lambda\xi^2+1)\hat u(\xi)=\hat f(\xi)$. On pose $a=\dfrac1{\sqrt\lambda}$ :</p>
$$\hat u(\xi)=\frac{a^2}{a^2+\xi^2}\hat f(\xi)=\frac a2\cdot\frac{2a}{a^2+\xi^2}\,\hat f(\xi)=\hat k(\xi)\hat f(\xi),\qquad k(x)=\frac a2e^{-a|x|}$$
<p>$k*f\in L^1$ et $\widehat{k*f}=\hat k\hat f$. Par injectivité de $\mathcal F$ :</p>
$$u(x)=(k*f)(x)=\frac1{2\sqrt\lambda}\int_{\mathbb R}e^{-\frac{|x-s|}{\sqrt\lambda}}f(s)\,ds$$
<p><b>$u\in C_0$.</b> On a $|k(x-s)f(s)|\le\frac a2|f(s)|$, intégrable et indépendant de $x$. Le théorème de convergence dominée donne la continuité (car $k$ est continue), et la limite 0 quand $|x|\to\infty$ (car $k(x-s)\to0$ pour chaque $s$).</p>
<h4>2. Dans tous les Lᵖ</h4>
<p>$k$ est bornée et intégrable, donc $k\in L^p$ pour tout $p$. L’inégalité de Young donne $\|u\|_p\le\|k\|_p\|f\|_1<+\infty$.</p>
<h4>3. Régularité</h4>
<p>On coupe l’intégrale en $s=x$ : $u=\frac a2(P+Q)$, avec</p>
$$P(x)=e^{-ax}\int_{-\infty}^xe^{as}f(s)\,ds,\qquad Q(x)=e^{ax}\int_x^{+\infty}e^{-as}f(s)\,ds$$
<p>$f$ est continue, donc $P$ et $Q$ sont $C^1$, avec $P'=-aP+f$ et $Q'=aQ-f$. Les $f$ se compensent :</p>
$$u'=\frac{a^2}2(-P+Q),\qquad u''=\frac{a^2}2(aP-f+aQ-f)=a^2u-a^2f$$
<p>$u''$ est continue : $u\in C^2$. Et comme $a^2=\frac1\lambda$, on retrouve $-\lambda u''+u=f$.</p>
<h4>4. Dans l’espace de Schwartz</h4>
<p>$\hat f\in\mathcal S$. La fonction $\dfrac1{1+\lambda\xi^2}$ est $C^\infty$, et toutes ses dérivées sont bornées. Le produit $\hat u$ est donc dans $\mathcal S$. $\mathcal F$ est une bijection de $\mathcal S$ dans $\mathcal S$ : $u\in\mathcal S$.</p>`},
{n:'TD4, exercice 9 : l’équation de la chaleur',min:35,
e:R`<p>Soit $\lambda>0$ et $u_0\in L^1(\mathbb R^N)$. On étudie</p>$$\partial_tu-\lambda\Delta u=0\;\;(t>0,\,x\in\mathbb R^N),\qquad u(0,x)=u_0(x).\quad(2)$$
<ol><li>Montrer que si $u$ est solution, alors $\partial_t\hat u(t,\xi)+\lambda|\xi|^2\hat u(t,\xi)=0$ et $\hat u(0,\xi)=\hat u_0(\xi)$.</li>
<li>Donner l’expression de $u$ en fonction de $u_0$.</li>
<li>Montrer que pour tout $t>0$, $u(t,\cdot)\in L^p\cap C_0$, et que $u$ est $C^\infty$ sur $]0,+\infty[\times\mathbb R^N$.</li>
<li>Montrer que $u$ vérifie bien l’équation.</li>
<li>Montrer que $\|u(t,\cdot)-u_0\|_{L^1}\to0$ quand $t\to0^+$. Que dire si $u_0\in C_0(\mathbb R^N)$ ?</li></ol>`,
c:R`<h4>1. Transformer en x</h4>
<p>La transformée est en $x$, avec $t$ fixé : $\widehat{\partial_tu}=\partial_t\hat u$ et $\widehat{\Delta u}=-|\xi|^2\hat u$. L’équation devient $\partial_t\hat u+\lambda|\xi|^2\hat u=0$, et la condition initiale $\hat u(0,\xi)=\hat u_0(\xi)$.</p>
<h4>2. Résoudre</h4>
<p>À $\xi$ fixé, c’est une équation du premier ordre en $t$ : $\hat u(t,\xi)=\hat u_0(\xi)\,e^{-\lambda t|\xi|^2}$.</p>
<p>On cherche $G_t$ avec $\hat G_t=e^{-\lambda t|\xi|^2}$. Dans la formule de la gaussienne, il faut $\frac1{4\mu}=\lambda t$, donc $\mu=\frac1{4\lambda t}$, et on divise par $(\pi/\mu)^{N/2}=(4\pi\lambda t)^{N/2}$ :</p>
$$u(t,x)=(G_t*u_0)(x)=\frac1{(4\pi\lambda t)^{N/2}}\int_{\mathbb R^N}e^{-\frac{|x-y|^2}{4\lambda t}}u_0(y)\,dy$$
<h4>3. Régularité</h4>
<ul><li>$G_t\in L^p$ pour tout $p$, $u_0\in L^1$ : Young donne $u(t,\cdot)\in L^p$.</li>
<li>$G_t\in C_0$ et $u_0\in L^1$ : par convergence dominée, $u(t,\cdot)\in C_0$.</li>
<li>Pour $t\in[\tau,T]$ avec $\tau>0$, toutes les dérivées de $G_t(x-y)$ en $t$ et en $x$ sont bornées. Multipliées par $|u_0(y)|$, elles sont dominées par une fonction intégrable. On dérive sous l’intégrale autant de fois qu’on veut : $u\in C^\infty$.</li></ul>
<h4>4. L’équation</h4>
<p>On dérive sous l’intégrale : il suffit que $G_t$ vérifie l’équation. Pour $r=|x|$ :</p>
$$\partial_tG_t=\Big(-\frac N{2t}+\frac{r^2}{4\lambda t^2}\Big)G_t,\qquad\Delta G_t=\Big(-\frac N{2\lambda t}+\frac{r^2}{4\lambda^2t^2}\Big)G_t$$
<p>Donc $\partial_tG_t=\lambda\Delta G_t$.</p>
<h4>5. Quand t tend vers 0</h4>
<p>$G_t\ge0$, $\int G_t=\hat G_t(0)=1$, et $G_t(x)=\frac1{t^{N/2}}G_1\big(\frac x{\sqrt t}\big)$ : c’est une <b>approximation de l’identité</b>. Donc $G_t*u_0\to u_0$ dans $L^1$ (et dans $L^p$, $p<\infty$, si $u_0\in L^p$).</p>
<p>Pour $p=\infty$, c’est faux en général. Mais si $u_0\in C_0$, elle est uniformément continue et bornée : la convergence est <b>uniforme</b>.</p>`},
{n:'TD4, exercice 10 : l’équation des ondes',min:30,
e:R`<p>Soit $c>0$. On étudie $u_{tt}-c^2u_{xx}=0$ sur $\mathbb R$, avec $u(0,x)=\varphi(x)$ et $u_t(0,x)=\psi(x)$, où $\varphi\in L^1\cap C^2$ et $\psi\in L^1\cap C^1$.</p>
<ol><li>Écrire l’équation que vérifie $\hat u(t,\xi)$, et la résoudre.</li>
<li>Pour $t>0$, montrer que $\dfrac12\widehat{\mathbf 1_{[-ct,ct]}}(\xi)=\dfrac{\sin(ct\xi)}\xi$ si $\xi\ne0$, et calculer sa valeur en $0$.</li>
<li>En déduire $u$ en fonction de $\varphi$ et $\psi$ (formule de D’Alembert).</li>
<li>Vérifier que cette fonction est $C^2$ et solution de l’équation.</li></ol>`,
c:R`<h4>1. L’équation transformée</h4>
$$\hat u_{tt}+(c\xi)^2\hat u=0,\quad\hat u(0,\xi)=\hat\varphi(\xi),\quad\hat u_t(0,\xi)=\hat\psi(\xi)$$
<p>À $\xi\ne0$ fixé, c’est un oscillateur : $\hat u=A\cos(c\xi t)+B\sin(c\xi t)$. Les conditions initiales donnent $A=\hat\varphi$ et $c\xi B=\hat\psi$ :</p>
$$\hat u(t,\xi)=\hat\varphi(\xi)\cos(c\xi t)+\hat\psi(\xi)\frac{\sin(c\xi t)}{c\xi}$$
<h4>2. L’indicatrice</h4>
$$\frac12\int_{-ct}^{ct}e^{-i\xi x}dx=\frac12\cdot\frac{e^{ict\xi}-e^{-ict\xi}}{i\xi}=\frac{\sin(ct\xi)}\xi$$
<p>En $\xi=0$, on trouve $\frac12\times2ct=ct$ : c’est aussi la limite.</p>
<h4>3. D’Alembert</h4>
<p><b>Premier terme.</b> $\cos(c\xi t)=\frac12(e^{ic\xi t}+e^{-ic\xi t})$. Une exponentielle devant $\hat\varphi$, c’est une translation : on obtient $\frac12[\varphi(x+ct)+\varphi(x-ct)]$.</p>
<p><b>Second terme.</b> $\dfrac{\sin(c\xi t)}{c\xi}\hat\psi=\dfrac1{2c}\widehat{\mathbf 1_{[-ct,ct]}}\,\hat\psi$ : c’est la transformée de $\frac1{2c}\mathbf 1_{[-ct,ct]}*\psi$. Donc</p>
$$u(t,x)=\frac{\varphi(x+ct)+\varphi(x-ct)}2+\frac1{2c}\int_{x-ct}^{x+ct}\psi(s)\,ds$$
<h4>4. Vérification</h4>
<p>$\varphi\in C^2$ et $\psi\in C^1$, donc la primitive de $\psi$ est $C^2$ : $u\in C^2$. Soit $\Psi$ cette primitive. $u$ est de la forme $F(x+ct)+G(x-ct)$, avec $F=\frac\varphi2+\frac\Psi{2c}$ et $G=\frac\varphi2-\frac\Psi{2c}$. Alors $u_{tt}=c^2(F''+G'')=c^2u_{xx}$.</p>
<p>En $t=0$ : $u=\varphi$, et $u_t=c(F'-G')=\psi$.</p>
<p><b>L’image.</b> L’onde se sépare en deux moitiés qui partent à gauche et à droite, à la vitesse $c$.</p>`}]};

S.f7={id:'f7',plus:1,sans:1,src:'Examen final de mai 2024, sujet complet, 1 h 30, sans documents ni calculatrice. Le corrigé reprend le plan du corrigé officiel, avec toutes les étapes.',
no:R`<ul><li>$L^1\cap L^\infty\subset L^p$ pour tout $p$.</li><li>$C_0$ : continue et tend vers 0 à l’infini.</li><li>$\mathcal F(\mathcal Fg)(x)=2\pi\,g(-x)$ quand $g$ et $\hat g$ sont dans $L^1$.</li></ul>`,
ex:[
{n:'Partie A (10 points)',min:45,
e:R`<p>Soit $\lambda>0$ et $H_\lambda(x)=e^{-\lambda|x|}$ pour $x\in\mathbb R$. On note $H=H_1$.</p>
<ol><li>(a) Montrer que $H_\lambda\in L^p(\mathbb R)\cap C_0(\mathbb R)$ pour tout $1\le p\le+\infty$.<br>(b) Dire pourquoi $H_\lambda*H_\lambda\in L^p(\mathbb R)\cap C_0(\mathbb R)$ pour tout $1\le p\le+\infty$.<br>(c) Montrer que $H*H(x)=H(x)(1+|x|)$ pour tout $x$.</li>
<li>(a) Montrer que $\hat H(\xi)=\dfrac2{1+\xi^2}$, et en déduire $\mathcal F\big(H(x)(1+|x|)\big)$.<br>(b) Montrer que $\hat H_\lambda(\xi)=\dfrac{2\lambda}{\lambda^2+\xi^2}$.</li>
<li>Soit $h(x)=\dfrac1{(1+x^2)^2}$. Montrer que $h\in L^1(\mathbb R)$ et calculer sa transformée de Fourier. (On pourra utiliser la question 2.)</li></ol>`,
c:R`<h4>1. (a) Dans quels espaces</h4>
<p>$H_\lambda$ est continue et $e^{-\lambda|x|}\to0$ : $H_\lambda\in C_0$, donc aussi dans $L^\infty$. Pour $p<\infty$ :</p>
$$\int|H_\lambda|^p=2\int_0^{+\infty}e^{-p\lambda x}dx=\frac2{p\lambda}<+\infty$$
<h4>1. (b) La convolée</h4>
<p>$H_\lambda\in L^1$ et $H_\lambda\in L^p$ : Young donne $H_\lambda*H_\lambda\in L^p$. De plus $H_\lambda\in L^1$ et $H_\lambda\in C_0$, donc la convolée est dans $C_0$ (ou bien : $L^2*L^2\subset C_0$).</p>
<h4>1. (c) Le calcul</h4>
<p>$H$ est paire, donc $H*H$ aussi : on prend $x\ge0$. On coupe en $0$ et en $x$ :</p>
$$\begin{aligned}\int_{-\infty}^0e^{-(x-y)}e^{y}dy&=e^{-x}\int_{-\infty}^0e^{2y}dy=\tfrac12e^{-x}\\\int_0^xe^{-(x-y)}e^{-y}dy&=x\,e^{-x}\\\int_x^{+\infty}e^{-(y-x)}e^{-y}dy&=e^x\cdot\tfrac12e^{-2x}=\tfrac12e^{-x}\end{aligned}$$
<p>La somme vaut $(1+x)e^{-x}$. Par parité, $H*H(x)=(1+|x|)e^{-|x|}$.</p>
<h4>2. (a) La transformée de H</h4>
$$\hat H(\xi)=\int_{-\infty}^0e^{(1-i\xi)x}dx+\int_0^{+\infty}e^{-(1+i\xi)x}dx=\frac1{1-i\xi}+\frac1{1+i\xi}=\frac2{1+\xi^2}$$
<p>$H\in L^1$, donc $\widehat{H*H}=\hat H^2$ : $\mathcal F\big(H(x)(1+|x|)\big)=\dfrac4{(1+\xi^2)^2}$.</p>
<h4>2. (b) Avec λ</h4>
<p>$H_\lambda(x)=H(\lambda x)$, donc $\hat H_\lambda(\xi)=\dfrac1\lambda\hat H\Big(\dfrac\xi\lambda\Big)=\dfrac1\lambda\cdot\dfrac{2\lambda^2}{\lambda^2+\xi^2}=\dfrac{2\lambda}{\lambda^2+\xi^2}$.</p>
<h4>3. La fonction h</h4>
<p>$h$ est continue et $0\le h(x)\le\dfrac1{1+x^2}$, intégrable : $h\in L^1$.</p>
<p>On pose $g(x)=(1+|x|)e^{-|x|}$. D’après 2 (a), $\hat g=4h$. $g$ est continue, $g$ et $\hat g$ sont dans $L^1$ : le <b>théorème d’inversion</b> s’applique et donne $\mathcal F(\hat g)(\xi)=2\pi\,g(-\xi)$. Donc</p>
$$\hat h(\xi)=\frac14\cdot2\pi\,g(-\xi)=\frac\pi2(1+|\xi|)e^{-|\xi|}$$
<p><b>Vérification</b> : en $\xi=0$, on retrouve $\int\frac{dx}{(1+x^2)^2}=\frac\pi2$.</p>`},
{n:'Partie B (10 points)',min:45,
e:R`<p>Soit $f\in L^1(\mathbb R)$ et $\lambda>0$. On cherche $u$ solution de</p>$$-u''(x)+\lambda^2u(x)=f(x)\;\;\forall x\in\mathbb R,\qquad\lim_{|x|\to+\infty}u(x)=0.\quad(1)$$
<ol><li>(a) Montrer que si $u\in L^1\cap C^2$, avec $u''\in L^1$, est solution de (1), alors $\xi^2\hat u(\xi)+\lambda^2\hat u(\xi)=\hat f(\xi)$.<br>(b) En déduire que $\hat u(\xi)=\dfrac1{2\lambda}\hat H_\lambda(\xi)\hat f(\xi)$.<br>(c) En déduire que $u(x)=\dfrac1{2\lambda}(H_\lambda*f)(x)$. (3)</li>
<li>(a) Montrer que $u\in L^p(\mathbb R)\cap C_b(\mathbb R)$ pour tout $1\le p\le+\infty$.<br>(b) Montrer de plus que $u\in C_0(\mathbb R)$.</li>
<li>On suppose $f\in L^1(\mathbb R)\cap C_b^2(\mathbb R)$.<br>(a) Montrer que $u\in C_b^2(\mathbb R)$ et exprimer $u''$ en fonction de $f''$.<br>(b) Montrer que $u$, donnée par (3), est solution de (1), et que $u\in C^4(\mathbb R)$.</li></ol>`,
c:R`<h4>1. (a) Transformer l’équation</h4>
<p>$u,u''\in L^1$, donc $\widehat{u''}(\xi)=(i\xi)^2\hat u(\xi)=-\xi^2\hat u(\xi)$. En transformant (1) : $\xi^2\hat u+\lambda^2\hat u=\hat f$.</p>
<h4>1. (b) Isoler</h4>
$$\hat u(\xi)=\frac{\hat f(\xi)}{\xi^2+\lambda^2}=\frac1{2\lambda}\cdot\frac{2\lambda}{\lambda^2+\xi^2}\hat f(\xi)=\frac1{2\lambda}\hat H_\lambda(\xi)\hat f(\xi)$$
<h4>1. (c) Revenir à u</h4>
<p>$H_\lambda,f\in L^1$, donc $H_\lambda*f\in L^1$ et $\widehat{H_\lambda*f}=\hat H_\lambda\hat f$. Ainsi $\hat u=\mathcal F\big(\frac1{2\lambda}H_\lambda*f\big)$. $\mathcal F$ est <b>injective</b> sur $L^1$ : $u=\frac1{2\lambda}H_\lambda*f$, presque partout, puis partout car les deux sont continues.</p>
<h4>2. (a) Les espaces</h4>
<p>$H_\lambda\in L^p$ et $f\in L^1$ : Young donne $\|u\|_p\le\frac1{2\lambda}\|H_\lambda\|_p\|f\|_1$. $H_\lambda\in C_b$ et $f\in L^1$ : $u\in C_b$.</p>
<h4>2. (b) La limite</h4>
<p>$u(x)=\frac1{2\lambda}\int e^{-\lambda|x-y|}f(y)\,dy$. Pour chaque $y$, $e^{-\lambda|x-y|}f(y)\to0$ quand $|x|\to\infty$. Et $|e^{-\lambda|x-y|}f(y)|\le|f(y)|$, intégrable et indépendante de $x$. Le <b>théorème de convergence dominée</b> donne $u(x)\to0$.</p>
<h4>3. (a) Deux dérivées</h4>
<p>$H_\lambda\in L^1$ et $f\in C^2_b$ : on dérive $f$. Donc $u\in C_b^2$, avec $u'=\frac1{2\lambda}H_\lambda*f'$ et</p>
$$u''=\frac1{2\lambda}H_\lambda*f''$$
<h4>3. (b) C’est bien une solution</h4>
<p>On coupe l’intégrale en $y=x$ : $u=\frac1{2\lambda}(P+Q)$, avec</p>
$$P(x)=e^{-\lambda x}\int_{-\infty}^xe^{\lambda y}f(y)\,dy,\qquad Q(x)=e^{\lambda x}\int_x^{+\infty}e^{-\lambda y}f(y)\,dy$$
<p>On a $P'=-\lambda P+f$ et $Q'=\lambda Q-f$. Donc $u'=\frac12(-P+Q)$, puis</p>
$$u''=\frac12(\lambda P-f+\lambda Q-f)=\frac\lambda2(P+Q)-f=\lambda^2u-f$$
<p>C’est (1). La limite 0 vient de la question 2 (b).</p>
<p>Enfin $u''=\lambda^2u-f$, où $u$ et $f$ sont $C^2$. Donc $u''\in C^2$, c’est-à-dire $u\in C^4$.</p>`}]};

S.f9={id:'f9',plus:1,sans:1,src:'Examen final de janvier 2026, sujet complet, 1 h 30, sans documents ni calculatrice. D’après le corrigé officiel.',no:'',
ex:[
{n:'Questions de cours (4 points)',min:15,
e:R`<ol><li>Énoncer le théorème d’inversion de Fourier dans $L^1(\mathbb R^N)$. Préciser soigneusement les hypothèses et le sens de l’égalité obtenue.</li>
<li>Énoncer le théorème d’inversion de Fourier dans $L^2(\mathbb R^N)$ et la formule de Plancherel.</li></ol>`,
c:R`<p><b>1.</b> Soit $f\in L^1(\mathbb R^N)$ telle que $\hat f\in L^1(\mathbb R^N)$. Alors $f$ est continue et tend vers 0 à l’infini (quitte à la modifier sur un ensemble de mesure nulle), et pour tout $x$ :</p>
$$f(x)=\frac1{(2\pi)^N}\int_{\mathbb R^N}\hat f(\xi)\,e^{ix\cdot\xi}\,d\xi$$
<p>L’intégrale converge absolument.</p>
<p><b>2.</b> $(2\pi)^{-N/2}\mathcal F$ se prolonge en un isomorphisme isométrique de $L^2(\mathbb R^N)$ dans lui-même. Pour $f,g\in L^2$ :</p>
$$(2\pi)^{-N}\int\hat f(\xi)\overline{\hat g(\xi)}\,d\xi=\int f(x)\overline{g(x)}\,dx,\qquad\|\hat f\|_2^2=(2\pi)^N\|f\|_2^2$$`},
{n:'Exercice 1 : transformée de Fourier (5 points)',min:25,
e:R`<p>Soit $f(x)=\begin{cases}(1-|x|)^2&\text{si }|x|\le1\\0&\text{si }|x|>1.\end{cases}$</p>
<ol><li>Montrer que $f\in L^1(\mathbb R)$ et que $f$ est paire.</li><li>Montrer que $\hat f$ est réelle et paire.</li>
<li>En effectuant deux intégrations par parties, montrer que, pour $\xi\ne0$, $\hat f(\xi)=\dfrac{4(\xi-\sin\xi)}{\xi^3}$.</li>
<li>Montrer que $\hat f\in L^1(\mathbb R)$ et écrire la formule d’inversion de Fourier pour $f$.</li>
<li>En déduire la valeur de $\displaystyle\int_{\mathbb R}\frac{\xi-\sin\xi}{\xi^3}\cos\Big(\frac\xi3\Big)d\xi$.</li></ol>`,
c:R`<h4>1. Intégrable et paire</h4>
<p>$f$ est continue à support compact $[-1,1]$, donc $f\in L^1$. Elle ne dépend que de $|x|$ : elle est paire.</p>
<h4>2. Réelle et paire</h4>
<p>$e^{-i\xi x}=\cos(\xi x)-i\sin(\xi x)$. La partie en sinus est impaire, son intégrale est nulle :</p>
$$\hat f(\xi)=2\int_0^1(1-x)^2\cos(\xi x)\,dx$$
<p>C’est réel, et le cosinus est pair en $\xi$.</p>
<h4>3. Deux intégrations par parties</h4>
<p>On note $I=\int_0^1(1-x)^2\cos(\xi x)\,dx$. On dérive $(1-x)^2$ et on intègre le cosinus :</p>
$$I=\Big[(1-x)^2\frac{\sin\xi x}\xi\Big]_0^1+\frac2\xi\int_0^1(1-x)\sin(\xi x)\,dx=\frac2\xi J$$
<p>Le crochet est nul aux deux bouts. On recommence sur $J$ :</p>
$$J=\Big[-(1-x)\frac{\cos\xi x}\xi\Big]_0^1-\frac1\xi\int_0^1\cos(\xi x)\,dx=\frac1\xi-\frac{\sin\xi}{\xi^2}$$
<p>Donc $\hat f(\xi)=2I=\dfrac4\xi\cdot\dfrac{\xi-\sin\xi}{\xi^2}=\dfrac{4(\xi-\sin\xi)}{\xi^3}$.</p>
<h4>4. Inversion</h4>
<p>$\hat f$ est continue (car $f\in L^1$), avec $\hat f(0)=\frac23$. À l’infini, $|\hat f(\xi)|\le\dfrac{4(|\xi|+1)}{|\xi|^3}=O\Big(\dfrac1{\xi^2}\Big)$. Donc $\hat f\in L^1$. Comme $f$ est continue, l’égalité est vraie pour <b>tout</b> $x$ :</p>
$$f(x)=\frac1{2\pi}\int\hat f(\xi)e^{ix\xi}d\xi=\frac1{2\pi}\int\hat f(\xi)\cos(x\xi)\,d\xi$$
<h4>5. L’intégrale</h4>
<p>On prend $x=\frac13$ : $f\big(\frac13\big)=\big(\frac23\big)^2=\frac49$. Donc $\dfrac49=\dfrac4{2\pi}\displaystyle\int\frac{\xi-\sin\xi}{\xi^3}\cos\frac\xi3\,d\xi$, et l’intégrale vaut $\dfrac{2\pi}9$.</p>`},
{n:'Exercice 2 : convolution (5 points)',min:20,
e:R`<p>Soit $f\in L^1(\mathbb R)$ et, pour $a>0$, $h_a(x)=e^{-a|x|}$.</p>
<ol><li>Montrer que $h_a\in L^1(\mathbb R)$ et calculer sa transformée de Fourier.</li>
<li>Justifier que $\widehat{f*h_a}(\xi)=\hat f(\xi)\,\hat h_a(\xi)$.</li>
<li>Soit $f(x)=\cos(\omega x)$, $\omega>0$. Calculer $(f*h_a)(x)$. (Penser à l’expression complexe du cosinus.)</li>
<li>Commenter l’effet du paramètre $a$ sur le résultat.</li></ol>`,
c:R`<h4>1. La transformée</h4>
<p>$h_a$ est continue et $\int h_a=\frac2a$ : $h_a\in L^1$.</p>
$$\hat h_a(\xi)=\frac1{a-i\xi}+\frac1{a+i\xi}=\frac{2a}{a^2+\xi^2}$$
<h4>2. Le produit</h4>
<p>$f$ et $h_a$ sont dans $L^1$ : c’est le théorème du cours, qui se démontre avec Fubini.</p>
<h4>3. Avec un cosinus</h4>
<p>$\cos$ n’est pas dans $L^1$, mais il est borné et $h_a\in L^1$ : la convolution existe. On calcule d’abord</p>
$$(e^{i\omega\cdot}*h_a)(x)=\int e^{i\omega(x-y)}h_a(y)\,dy=e^{i\omega x}\,\hat h_a(\omega)$$
<p>De même avec $-\omega$, et $\hat h_a$ est paire. Avec $\cos(\omega x)=\frac12(e^{i\omega x}+e^{-i\omega x})$ :</p>
$$(f*h_a)(x)=\frac{2a}{a^2+\omega^2}\cos(\omega x)$$
<h4>4. L’effet de a</h4>
<p>Le cosinus garde sa fréquence, seule son amplitude change : c’est un <b>filtre</b>. À $a$ fixé, plus $\omega$ est grand, plus il est atténué : le filtre laisse passer les basses fréquences. À $\omega$ fixé, l’amplitude est maximale pour $a=\omega$, et tend vers 0 si $a$ devient très petit ou très grand.</p>`},
{n:'Exercice 3 : équation différentielle (8 points)',min:30,
e:R`<p>Soit $a>0$. On considère $g''-a^2g=f$, où $f\in L^1(\mathbb R)$. On suppose que $g,g',g''\in L^1(\mathbb R)$.</p>
<ol><li>En prenant la transformée de Fourier, exprimer $\hat g$ en fonction de $\hat f$.</li>
<li>Montrer que $\hat g(\xi)=-\dfrac{\hat f(\xi)}{\xi^2+a^2}$.</li>
<li>Déterminer une fonction $k\in L^1(\mathbb R)$ telle que $\hat k(\xi)=\dfrac1{\xi^2+a^2}$.</li>
<li>En déduire que $g=-(k*f)$.</li>
<li>Montrer que $g\in L^p(\mathbb R)$ pour $p=1$ et $p=+\infty$. En déduire que $g\in L^p(\mathbb R)$ pour tout $1\le p\le+\infty$.</li>
<li>Calculer $g$ lorsque $f=\mathbf 1_{[-1,1]}$.</li></ol>`,
c:R`<h4>1 et 2. Transformer</h4>
<p>$\widehat{g''}=-\xi^2\hat g$, donc $-\xi^2\hat g-a^2\hat g=\hat f$, et $\hat g(\xi)=-\dfrac{\hat f(\xi)}{\xi^2+a^2}$.</p>
<h4>3. Le noyau</h4>
<p>D’après l’exercice 2, $\widehat{e^{-a|x|}}=\dfrac{2a}{a^2+\xi^2}$. Donc $k(x)=\dfrac1{2a}e^{-a|x|}$.</p>
<h4>4. La solution</h4>
<p>$\hat g=-\hat k\hat f=-\widehat{k*f}$. $\mathcal F$ est injective sur $L^1$, donc</p>
$$g(x)=-(k*f)(x)=-\frac1{2a}\int_{\mathbb R}e^{-a|x-s|}f(s)\,ds$$
<h4>5. Les espaces Lᵖ</h4>
<p>Young : $\|g\|_1\le\|k\|_1\|f\|_1$ et $\|g\|_\infty\le\|k\|_\infty\|f\|_1$. Et $L^1\cap L^\infty\subset L^p$, car $\int|g|^p\le\|g\|_\infty^{p-1}\|g\|_1$.</p>
<h4>6. Avec l’indicatrice</h4>
<p>$g(x)=-\frac1{2a}\int_{-1}^1e^{-a|x-s|}ds$. On distingue trois cas.</p>
<ul><li><b>$x\ge1$</b> : $|x-s|=x-s$, l’intégrale vaut $e^{-ax}\,\dfrac{e^a-e^{-a}}a$. Donc $g(x)=-\dfrac{\sinh a}{a^2}\,e^{-ax}$.</li>
<li><b>$x\le-1$</b> : par parité, $g(x)=-\dfrac{\sinh a}{a^2}\,e^{ax}$.</li>
<li><b>$-1\le x\le1$</b> : on coupe en $s=x$, l’intégrale vaut $\dfrac{1-e^{-a(x+1)}}a+\dfrac{1-e^{-a(1-x)}}a$. Donc
$$g(x)=-\frac1{a^2}\big(1-e^{-a}\cosh(ax)\big)$$</li></ul>
<p><b>Vérification en $x=1$</b> : $1-e^{-a}\cosh a=\frac{1-e^{-2a}}2=e^{-a}\sinh a$. Les deux expressions se raccordent.</p>`}]};

S.f11a={id:'f11a',plus:1,src:'Exercice créé par l’appli, sur le modèle de l’exercice 1 du final de janvier 2026 et de l’exercice 2 du TD4. Il n’est pas dans ton dossier ; les valeurs sont vérifiées par calcul numérique.',
no:R`<ul><li><b>Inversion</b> : si $f\in L^1$ et $\hat f\in L^1$, alors $f(x)=\frac1{2\pi}\int\hat f(\xi)e^{ix\xi}d\xi$ presque partout, et partout si $f$ est continue.</li><li>$\mathcal F(\mathcal Ff)(x)=2\pi f(-x)$.</li><li>$g(x)=f(\lambda x)\Rightarrow\hat g(\xi)=\frac1{|\lambda|}\hat f\big(\frac\xi\lambda\big)$.</li></ul>`,
ex:[{n:'Inversion de Fourier avec la fonction triangle',min:30,
e:R`<p>Soit $f(x)=1-|x|$ si $|x|\le1$, et $f(x)=0$ sinon.</p>
<ol><li>Montrer que $\hat f(\xi)=\dfrac{2(1-\cos\xi)}{\xi^2}$ pour $\xi\ne0$. Que vaut $\hat f(0)$ ?</li>
<li>Montrer que $\hat f\in L^1(\mathbb R)$, puis écrire la formule d’inversion en justifiant qu’elle est vraie pour tout $x$.</li>
<li>En déduire $\displaystyle\int_{\mathbb R}\frac{1-\cos\xi}{\xi^2}d\xi$ et $\displaystyle\int_{\mathbb R}\frac{1-\cos\xi}{\xi^2}\cos\Big(\frac\xi2\Big)d\xi$.</li>
<li>Calculer la transformée de Fourier de $g(x)=\Big(\dfrac{\sin x}x\Big)^2$.</li></ol>`,
c:R`<h4>1. Le calcul direct</h4>
<p>$f$ est paire, donc $\hat f(\xi)=2\int_0^1(1-x)\cos(\xi x)\,dx$. On intègre par parties :</p>
$$\hat f(\xi)=2\Big[(1-x)\frac{\sin\xi x}\xi\Big]_0^1+\frac2\xi\int_0^1\sin(\xi x)\,dx=\frac2\xi\cdot\frac{1-\cos\xi}\xi$$
<p>En 0 : $\hat f(0)=\int f=1$, l’aire du triangle.</p>
<h4>2. Inversion</h4>
<p>$\hat f$ est continue car $f\in L^1$. À l’infini, $0\le\hat f(\xi)\le\dfrac4{\xi^2}$. Donc $\hat f\in L^1$. Le théorème d’inversion donne l’égalité presque partout. Les deux membres sont continus : elle est vraie <b>partout</b>.</p>
$$f(x)=\frac1{2\pi}\int_{\mathbb R}\frac{2(1-\cos\xi)}{\xi^2}\cos(x\xi)\,d\xi=\frac1\pi\int_{\mathbb R}\frac{1-\cos\xi}{\xi^2}\cos(x\xi)\,d\xi$$
<h4>3. Deux intégrales</h4>
<p>En $x=0$ : $f(0)=1$, la première vaut $\pi$. En $x=\frac12$ : $f\big(\frac12\big)=\frac12$, la seconde vaut $\dfrac\pi2$.</p>
<h4>4. Le sinus cardinal au carré</h4>
<p>$1-\cos(2x)=2\sin^2x$, donc $\hat f(2x)=\dfrac{2(1-\cos2x)}{4x^2}=\Big(\dfrac{\sin x}x\Big)^2=g(x)$.</p>
<p>$g(x)=\hat f(2x)$ : on applique la règle de changement d’échelle, puis l’inversion.</p>
$$\hat g(\xi)=\frac12\,\mathcal F(\hat f)\Big(\frac\xi2\Big)=\frac12\cdot2\pi f\Big(-\frac\xi2\Big)=\begin{cases}\pi\Big(1-\dfrac{|\xi|}2\Big)&\text{si }|\xi|\le2\\0&\text{sinon}\end{cases}$$
<p>En $\xi=0$, on retrouve $\int\big(\frac{\sin x}x\big)^2dx=\pi$.</p>`}]};

S.f11b={id:'f11b',plus:1,sans:1,src:'Exercice 3 du final de janvier 2026 (8 points), à refaire sans aide.',no:'',ex:[{...S.f9.ex[3],n:'Résoudre $g’’-a^2g=f$ par Fourier'.replace('’’',"''"),min:30}]};

S.f11c={id:'f11c',plus:1,src:'Questions 1 (a), 1 (b) et 2 de l’exercice 9 du TD4, en dimension 1, avec une température de départ choisie par l’appli pour aller au bout du calcul.',
no:R`<ul><li>$\widehat{\partial_{xx}u}=-\xi^2\hat u$, et $\widehat{\partial_tu}=\partial_t\hat u$.</li><li>$\widehat{e^{-\mu x^2}}=\sqrt{\dfrac\pi\mu}\,e^{-\frac{\xi^2}{4\mu}}$.</li><li>$y'+cy=b(t)$ a pour solution $y(t)=y(0)e^{-ct}+\int_0^te^{-c(t-s)}b(s)\,ds$.</li></ul>`,
ex:[{n:'L’équation de la chaleur, sans aide',min:30,
e:R`<p>Soit $\lambda>0$ et $u_0\in L^1(\mathbb R)$. On considère $\partial_tu-\lambda\,\partial_{xx}u=0$ pour $t>0$, avec $u(0,x)=u_0(x)$.</p>
<ol><li>Écrire l’équation vérifiée par $\hat u(t,\xi)$ et la résoudre.</li>
<li>En déduire $u(t,x)$ comme une convolution avec $u_0$.</li>
<li>Calculer $u$ lorsque $u_0(x)=e^{-x^2}$.</li>
<li>Dans ce cas, que valent $\int_{\mathbb R}u(t,x)\,dx$ et $\lim_{t\to\infty}u(t,0)$ ? Interpréter.</li>
<li>On ajoute une source : $\partial_tu-\lambda\,\partial_{xx}u=f(t,x)$. Donner $\hat u$, puis $u$.</li></ol>`,
c:R`<h4>1. En fréquence</h4>
$$\partial_t\hat u+\lambda\xi^2\hat u=0,\quad\hat u(0,\xi)=\hat u_0(\xi)\;\Rightarrow\;\hat u(t,\xi)=\hat u_0(\xi)\,e^{-\lambda t\xi^2}$$
<h4>2. Le noyau</h4>
<p>On veut $\hat G_t=e^{-\lambda t\xi^2}$. Il faut $\frac1{4\mu}=\lambda t$, soit $\mu=\frac1{4\lambda t}$ :</p>
$$G_t(x)=\frac1{\sqrt{4\pi\lambda t}}e^{-\frac{x^2}{4\lambda t}},\qquad u(t,x)=(G_t*u_0)(x)$$
<h4>3. Départ gaussien</h4>
<p>$\hat u_0(\xi)=\sqrt\pi\,e^{-\xi^2/4}$, donc $\hat u(t,\xi)=\sqrt\pi\,e^{-\xi^2\left(\frac14+\lambda t\right)}$. On cherche $\mu$ avec $\frac1{4\mu}=\frac14+\lambda t$, soit $\mu=\dfrac1{1+4\lambda t}$. Alors $\widehat{e^{-\mu x^2}}=\sqrt{\frac\pi\mu}\,e^{-\frac{\xi^2}{4\mu}}$, d’où</p>
$$u(t,x)=\sqrt\mu\,e^{-\mu x^2}=\frac1{\sqrt{1+4\lambda t}}\,e^{-\frac{x^2}{1+4\lambda t}}$$
<p>En $t=0$, on retrouve bien $e^{-x^2}$.</p>
<h4>4. Interprétation</h4>
<p>$\int u(t,x)\,dx=\hat u(t,0)=\sqrt\pi$ : la chaleur totale est <b>conservée</b>. Et $u(t,0)=\frac1{\sqrt{1+4\lambda t}}\to0$ : elle s’étale, le sommet baisse.</p>
<h4>5. Avec une source</h4>
<p>$\partial_t\hat u+\lambda\xi^2\hat u=\hat f(t,\xi)$, une équation du premier ordre avec second membre :</p>
$$\hat u(t,\xi)=\hat u_0(\xi)e^{-\lambda t\xi^2}+\int_0^te^{-\lambda(t-s)\xi^2}\hat f(s,\xi)\,ds$$
<p>Chaque exponentielle est la transformée d’un noyau $G$ :</p>
$$u(t,x)=(G_t*u_0)(x)+\int_0^t\big(G_{t-s}*f(s,\cdot)\big)(x)\,ds$$`}]};

S.f11d={id:'f11d',plus:1,src:'Exercice 11 du TD4. Le dossier ne contient pas de corrigé du TD4 : il est de moi, vérifié par calcul numérique.',
no:R`<ul><li>L’intégrale est une <b>convolution</b> : $\int e^{-|x-s|}u(s)\,ds=(e^{-|\cdot|}*u)(x)$.</li><li>$\widehat{e^{-a|x|}}=\dfrac{2a}{a^2+\xi^2}$.</li><li>La transformée d’une fonction de $L^1$ est continue et bornée.</li></ul>`,
ex:[{n:'Une équation intégrale',min:30,
e:R`<p>Soit $\beta>0$. On considère</p>$$u(x)=e^{-|x|}+\beta\int_{-\infty}^{+\infty}e^{-|x-s|}u(s)\,ds.\quad(7)$$
<ol><li>Montrer que si (7) admet une solution dans $L^1(\mathbb R)$, alors cette solution est unique et $0<\beta<\frac12$.</li>
<li>Résoudre (7) dans $L^1(\mathbb R)$.</li></ol>`,
c:R`<h4>1. En fréquence</h4>
<p>On note $H(x)=e^{-|x|}$. L’équation s’écrit $u=H+\beta\,H*u$. Avec $u\in L^1$, on transforme :</p>
$$\hat u=\hat H+\beta\hat H\hat u=\frac2{1+\xi^2}+\frac{2\beta}{1+\xi^2}\hat u\;\iff\;(1-2\beta+\xi^2)\,\hat u(\xi)=2\quad\forall\xi$$
<p><b>Condition sur $\beta$.</b> Si $\beta\ge\frac12$, on prend $\xi_0=\sqrt{2\beta-1}$. Le membre de gauche vaut 0 (car $\hat u(\xi_0)$ est un nombre fini) et celui de droite vaut 2 : impossible. Donc $\beta<\frac12$.</p>
<p><b>Unicité.</b> Pour $\beta<\frac12$, le facteur n’est jamais nul, et $\hat u(\xi)=\dfrac2{\xi^2+1-2\beta}$ est imposé. $\mathcal F$ est injective sur $L^1$ : il n’y a qu’une solution possible.</p>
<h4>2. La solution</h4>
<p>On pose $a=\sqrt{1-2\beta}>0$ :</p>
$$\hat u(\xi)=\frac2{a^2+\xi^2}=\frac1a\cdot\frac{2a}{a^2+\xi^2}\;\Rightarrow\;u(x)=\frac1{\sqrt{1-2\beta}}\,e^{-\sqrt{1-2\beta}\,|x|}$$
<p><b>Réciproque.</b> Cette fonction est dans $L^1$ et sa transformée vérifie l’équation. En remontant les équivalences et par injectivité, $u=H+\beta H*u$ presque partout, puis partout par continuité. C’est donc bien la solution.</p>
<p><b>Le piège.</b> Ne divise pas par $1-2\beta+\xi^2$ avant d’avoir montré qu’il ne s’annule pas.</p>`}]};

S.f13={id:'f13',plus:1,sans:1,src:'Exercice 1 du final de janvier 2026 (5 points), à refaire sans aide.',no:'',ex:[{...S.f9.ex[1],n:'Transformée de Fourier et inversion',min:30}]};
}
