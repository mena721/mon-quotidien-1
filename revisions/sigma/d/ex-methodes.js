/* Exercices des séances qui n'avaient que leur titre : Méthodes numériques (même format que jours.js).
   plus:1 = les cours condensés et les formules restent après les exercices. EXR(id, n) reprend un exercice d'une autre séance, avec son corrigé détaillé. */
window.EXR=(id,i,o)=>({...window.JOURS_S[id].ex[i],d:id+'.'+i,...o});
window.PYC=s=>'<pre tabindex="0">'+s.replace(/^\n+|\s+$/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</pre>';
if(window.JOURS_S){
const S=window.JOURS_S,R=String.raw;

S.m2b={id:'m2b',plus:1,src:'Annale 2022, exercice I (8 points), d’après le corrigé officiel. Le corrigé détaille les étapes à savoir refaire.',
no:R`<h4>Approcher une dérivée avec plusieurs points</h4>
<ul>
<li><b>Taylor</b> en $x_0$ : $f(x_0+kh)=f+kh\,f'+\dfrac{(kh)^2}2f''+\dfrac{(kh)^3}6f'''+\dfrac{(kh)^4}{24}f^{(4)}+O(h^5)$.</li>
<li><b>Recette</b> : multiplier chaque ligne par un coefficient, additionner, et choisir les coefficients pour que $f''$ et $f'''$ disparaissent. On isole ensuite $f'$.</li>
<li><b>Ordre $p$</b> : l’erreur est en $O(h^p)$. Le premier terme qui n’a pas disparu donne l’erreur.</li>
<li>Le $h$ qu’on fait passer au dénominateur fait <b>perdre un degré</b> à l’erreur.</li>
</ul>`,
ex:[{n:'Dérivée en $x_0$ avec quatre points (8 points)',min:30,
e:R`<p>Soient $f\in C^\infty(\mathbb R)$, $x_0\in\mathbb R$ et $h$ petit.</p>
<ol><li>Proposer une formule d’approximation d’ordre 3 de $f'(x_0)$ qui utilise les quatre points $x_0$, $x_0+h$, $x_0+2h$ et $x_0+3h$.</li>
<li>Établir une estimation de l’erreur pour la formule obtenue.</li></ol>`,
c:R`<h4>1. Les développements de Taylor</h4>
<p>On écrit $f$, $f'$, … pour les valeurs en $x_0$.</p>
$$\begin{aligned}
(1)\;&f(x_0+h)=f+hf'+\tfrac{h^2}2f''+\tfrac{h^3}6f'''+\tfrac{h^4}{24}f^{(4)}+O(h^5)\\
(2)\;&f(x_0+2h)=f+2hf'+\tfrac{4h^2}2f''+\tfrac{8h^3}6f'''+\tfrac{16h^4}{24}f^{(4)}+O(h^5)\\
(3)\;&f(x_0+3h)=f+3hf'+\tfrac{9h^2}2f''+\tfrac{27h^3}6f'''+\tfrac{81h^4}{24}f^{(4)}+O(h^5)
\end{aligned}$$
<h4>2. Faire disparaître f″ et f‴</h4>
<p>On calcule $a\,(1)+b\,(2)+c\,(3)$. Il faut</p>
$$\begin{cases}a+4b+9c=0\\a+8b+27c=0\end{cases}$$
<p>En soustrayant : $4b+18c=0$, donc $b=-\tfrac92c$, puis $a=9c$. On prend $c=2$ pour éviter les fractions : $a=18$, $b=-9$, $c=2$.</p>
<h4>3. Additionner</h4>
$$18f(x_0+h)-9f(x_0+2h)+2f(x_0+3h)=11f+6h\,f'+36\,\tfrac{h^4}{24}f^{(4)}+O(h^5)$$
<p>Les coefficients : $18-9+2=11$ ; $18-18+6=6$ ; $18-9\times16+2\times81=36$.</p>
<h4>4. Isoler f′</h4>
$$f'(x_0)\approx\frac{-11f(x_0)+18f(x_0+h)-9f(x_0+2h)+2f(x_0+3h)}{6h}$$
<h4>5. L’erreur</h4>
<p>Le terme $36\,\tfrac{h^4}{24}f^{(4)}$ est divisé par $6h$ :</p>
$$\text{erreur}=-\frac{h^3}4f^{(4)}(x_0)+O(h^4)$$
<p>Elle est en $O(h^3)$ : la formule est bien d’ordre 3.</p>
<p><b>Vérification rapide</b> : avec $f=1$, on trouve $-11+18-9+2=0$. Avec $f(x)=x$ et $x_0=0$, on trouve $\frac{18h-18h+6h}{6h}=1$.</p>`}]};

S.m5={id:'m5',plus:1,src:'TD 13 et 14 de ta feuille de TD, exercices II, III et IV (l’exercice I, le point milieu, est dans la séance des schémas). Le dossier ne contient pas de corrigé de ces TD : il est de moi, vérifié pas à pas.',
no:R`<h4>Les trois idées du chapitre 5</h4>
<ul>
<li><b>Erreur de troncature</b> : ce qui reste quand on met la vraie solution dans le schéma. <b>Ordre $p$</b> : elle est en $O(h^p)$.</li>
<li><b>$f$ lipschitzienne</b> : $|f(t,y_1)-f(t,y_2)|\le L|y_1-y_2|$. C’est ce qui empêche les erreurs d’exploser.</li>
<li><b>Récurrence type</b> : si $e_{i+1}\le(1+a)e_i+B$ avec $a>0$, alors $e_i\le(1+a)^ie_0+\dfrac Ba\big((1+a)^i-1\big)$.</li>
<li><b>Le majorant utile</b> : $1+a\le e^a$, donc $(1+a)^i\le e^{ia}$.</li>
</ul>
<h4>Point fixe</h4>
<ul><li>Si $|G(z_1)-G(z_2)|\le k|z_1-z_2|$ avec $k<1$, l’équation $z=G(z)$ a une solution, et une seule.</li></ul>`,
ex:[
EXR('m6',1,{n:'TD 13-14, exercice II : l’erreur de la méthode d’Euler',min:35}),
{n:'TD 13-14, exercice III : le schéma du trapèze',min:50,
e:R`<p>Soit $f$ régulière et $L$-lipschitzienne en $y$. On pose $h=\frac{b-a}N$, $t_i=a+ih$, et on étudie le schéma implicite</p>
$$y_{i+1}=y_i+\frac h2\big[f(t_i,y_i)+f(t_{i+1},y_{i+1})\big],\qquad y_0=\alpha.$$
<ol><li>Montrer que le schéma est bien défini si $h<2/L$.</li>
<li>Déterminer l’ordre de ce schéma.</li>
<li>Montrer que, pour $h<h_0<2/L$, on a
$$|y(t_{i+1})-y_{i+1}|\le\Big(1+\frac{hL}{1-hL/2}\Big)|y(t_i)-y_i|+\frac{c\,h^3}{1-hL/2}$$
où $c$ est une constante positive.</li>
<li>En déduire que $\displaystyle\max_{0\le i\le N}|y(t_i)-y_i|\le C\,h^2$.</li></ol>`,
c:R`<h4>1. Le schéma est bien défini</h4>
<p>$y_{i+1}$ est aussi à droite. Il faut donc montrer que l’équation $z=G(z)$ a une seule solution, avec</p>
$$G(z)=y_i+\frac h2\big[f(t_i,y_i)+f(t_{i+1},z)\big]$$
<p>On prend deux valeurs $z_1,z_2$. Tout se simplifie sauf le dernier terme :</p>
$$|G(z_1)-G(z_2)|=\frac h2|f(t_{i+1},z_1)-f(t_{i+1},z_2)|\le\frac{hL}2|z_1-z_2|$$
<p>Si $h<2/L$, alors $\frac{hL}2<1$ : $G$ est contractante. D’après le théorème du point fixe, $y_{i+1}$ existe et est unique.</p>
<h4>2. L’ordre</h4>
<p>On met la vraie solution dans le schéma, avec $f(t,y(t))=y'(t)$ :</p>
$$\varepsilon_i=\frac{y(t_{i+1})-y(t_i)}h-\frac12\big[y'(t_i)+y'(t_{i+1})\big]$$
<p>Taylor en $t_i$, pour chaque morceau :</p>
$$\begin{aligned}\frac{y(t_{i+1})-y(t_i)}h&=y'+\frac h2y''+\frac{h^2}6y'''+O(h^3)\\\frac12\big[y'(t_i)+y'(t_{i+1})\big]&=y'+\frac h2y''+\frac{h^2}4y'''+O(h^3)\end{aligned}$$
<p>La différence vaut $\varepsilon_i=-\dfrac{h^2}{12}y'''(t_i)+O(h^3)$. Le schéma est <b>d’ordre 2</b>.</p>
<h4>3. L’erreur d’un pas au suivant</h4>
<p>On note $e_i=|y(t_i)-y_i|$. D’après la question 2, il existe $c>0$ tel que</p>
$$y(t_{i+1})=y(t_i)+\frac h2\big[f(t_i,y(t_i))+f(t_{i+1},y(t_{i+1}))\big]+h\varepsilon_i,\qquad|h\varepsilon_i|\le c\,h^3$$
<p>On soustrait le schéma, puis on utilise l’inégalité triangulaire et la condition de Lipschitz deux fois :</p>
$$e_{i+1}\le e_i+\frac{hL}2(e_i+e_{i+1})+c\,h^3$$
<p>On regroupe $e_{i+1}$ à gauche :</p>
$$\Big(1-\frac{hL}2\Big)e_{i+1}\le\Big(1+\frac{hL}2\Big)e_i+c\,h^3$$
<p>On divise par $1-\frac{hL}2$, qui est positif. Il reste à remarquer que</p>
$$\frac{1+hL/2}{1-hL/2}=\frac{(1-hL/2)+hL}{1-hL/2}=1+\frac{hL}{1-hL/2}$$
<h4>4. L’erreur totale</h4>
<p>On pose $a=\dfrac{hL}{1-hL/2}$ et $B=\dfrac{c\,h^3}{1-hL/2}$. On a $e_{i+1}\le(1+a)e_i+B$ et $e_0=0$. En déroulant :</p>
$$e_i\le B\big[1+(1+a)+\dots+(1+a)^{i-1}\big]=\frac Ba\big[(1+a)^i-1\big]\le\frac Ba\big(e^{ia}-1\big)$$
<p>Or $\dfrac Ba=\dfrac{c\,h^2}L$. Et comme $i\le N$, $Nh=b-a$ et $h<h_0$ :</p>
$$ia\le\frac{L(b-a)}{1-h_0L/2}$$
<p>Donc $e_i\le C\,h^2$, avec $C=\dfrac cL\Big(e^{\frac{L(b-a)}{1-h_0L/2}}-1\Big)$, qui ne dépend pas de $h$.</p>
<p><b>Le piège.</b> Dis toujours que la constante ne dépend pas de $h$ : c’est là que sert $h_0$.</p>`},
{n:'TD 13-14, exercice IV : stabilité d’Adams-Bashforth à 2 pas',min:35,
e:R`<p>On considère $y'=f(t,y)$ sur $[a,b]$, avec $f$ $L$-lipschitzienne en $y$, et le schéma</p>
$$y_0=\alpha,\quad y_1=\beta,\qquad y_{i+1}=y_i+h\Big[\tfrac32f(t_i,y_i)-\tfrac12f(t_{i-1},y_{i-1})\Big],\;1\le i\le N-1.$$
<p>Son problème perturbé est</p>
$$z_0=\tilde\alpha,\quad z_1=\tilde\beta,\qquad z_{i+1}=z_i+h\Big[\tfrac32f(t_i,z_i)-\tfrac12f(t_{i-1},z_{i-1})+\varepsilon_i\Big].$$
<p>Le schéma est <b>théoriquement stable</b> s’il existe $M_1$ et $M_2$, indépendantes de $h$, telles que</p>
$$\max_{0\le i\le N}|z_i-y_i|\le M_1\max\big(|\tilde\alpha-\alpha|,|\tilde\beta-\beta|\big)+M_2\max_{1\le i\le N-1}|\varepsilon_i|.$$
<p>Montrer que le schéma est théoriquement stable.</p>`,
c:R`<h4>1. Soustraire les deux schémas</h4>
<p>On note $\delta_i=|z_i-y_i|$ et $\varepsilon=\max|\varepsilon_i|$. La condition de Lipschitz donne</p>
$$\delta_{i+1}\le\delta_i+hL\Big(\tfrac32\delta_i+\tfrac12\delta_{i-1}\Big)+h\varepsilon$$
<h4>2. L’astuce : prendre le plus grand écart</h4>
<p>Le schéma regarde deux pas en arrière. On pose donc $m_i=\max(\delta_0,\dots,\delta_i)$. Alors $\delta_i\le m_i$ et $\delta_{i-1}\le m_i$ :</p>
$$\delta_{i+1}\le(1+2hL)\,m_i+h\varepsilon$$
<p>Le membre de droite est aussi plus grand que $m_i$. Donc $m_{i+1}\le(1+2hL)m_i+h\varepsilon$.</p>
<h4>3. Dérouler la récurrence</h4>
<p>De $m_1$ à $m_N$, il y a $N-1$ pas, et chaque facteur $(1+2hL)$ est plus petit que $e^{2hL}$ :</p>
$$m_N\le e^{2L(N-1)h}\,m_1+(N-1)h\,e^{2L(N-1)h}\,\varepsilon$$
<p>Comme $(N-1)h\le b-a$ :</p>
$$\max_i|z_i-y_i|\le e^{2L(b-a)}\max\big(|\tilde\alpha-\alpha|,|\tilde\beta-\beta|\big)+(b-a)e^{2L(b-a)}\max_i|\varepsilon_i|$$
<p>On a trouvé $M_1=e^{2L(b-a)}$ et $M_2=(b-a)e^{2L(b-a)}$. Elles ne dépendent pas de $h$ : le schéma est stable.</p>
<p><b>À retenir.</b> Pour un schéma à plusieurs pas, on travaille avec le maximum des écarts passés, pas avec un seul écart.</p>`}]};

S.m3b={id:'m3b',plus:1,src:'Annale de janvier 2024 : questions 1 et 2, exercices 1 et 2 (la question 3 est dans une autre séance). D’après le corrigé officiel. Interpolation, quadrature et différences finies ne font pas partie des chapitres 4 et 5 annoncés pour l’examen.',
no:R`<h4>À connaître</h4>
<ul>
<li><b>Erreur d’interpolation</b> : $f(x)-P_n(x)=\dfrac{f^{(n+1)}(\xi)}{(n+1)!}\displaystyle\prod_{i=0}^n(x-x_i)$.</li>
<li><b>Dérivée centrée</b> : $f'(x)\approx\dfrac{f(x+h)-f(x-h)}{2h}$, ordre 2.</li>
<li><b>Dérivée seconde</b> : $u''(x)\approx\dfrac{u(x+h)-2u(x)+u(x-h)}{h^2}$, ordre 2.</li>
<li><b>Degré de précision $d$</b> d’une quadrature : exacte pour $1,x,\dots,x^d$, fausse pour $x^{d+1}$.</li>
<li><b>Changer d’intervalle</b> : $t=\dfrac{b-a}2x+\dfrac{a+b}2$ envoie $[-1,1]$ sur $[a,b]$.</li>
</ul>`,
ex:[
{n:'Question 1 : l’erreur d’interpolation (2 points)',min:8,
e:R`<p>Soient $f\in C^{n+1}(\mathbb R)$ et $P_n$ le polynôme d’interpolation lié aux $n+1$ points $(x_i,f(x_i))$, où les $x_i$ sont deux à deux distincts. Compléter :</p>$$|f(x)-P_n(x)|\le\;?$$`,
c:R`$$|f(x)-P_n(x)|\le\frac{|(x-x_0)(x-x_1)\cdots(x-x_n)|}{(n+1)!}\max_{\xi\in[a,b]}|f^{(n+1)}(\xi)|$$<p>où $[a,b]$ est le plus petit intervalle qui contient $x$ et les $x_i$. Préciser cet intervalle vaut un demi-point.</p>`},
{n:'Question 2 : le schéma centré à 3 points (2 points)',min:7,
e:R`<p>Soient $f$ de classe $C^3$, $x\in\mathbb R$ et $h$ petit. Donner le schéma centré à 3 points pour approcher $f'(x)$, et l’estimation de son erreur. La démonstration n’est pas demandée.</p>`,
c:R`$$f'(x)\approx\frac{f(x+h)-f(x-h)}{2h},\qquad\text{erreur}=-\frac{h^2}6f^{(3)}(\xi),\;\xi\in[x-h,x+h]$$<p>On la retrouve en soustrayant les développements de Taylor de $f(x+h)$ et de $f(x-h)$ : les termes pairs disparaissent.</p>`},
EXR('m3a',3,{n:'Exercice 1 : une formule de quadrature (7 points)',min:45}),
{n:'Exercice 2 : différences finies (7 points)',min:60,
e:R`<p>On considère, avec $f$, $\alpha$ et $\beta$ donnés, le problème</p>
$$u''(x)=u(x)+f(x),\;x\in[0,1],\qquad u(0)=\alpha,\;u(1)=\beta.$$
<p>On pose $h=\frac1{N+1}$, $x_i=ih$ pour $i=0,\dots,N+1$, et $u_i$ la valeur approchée de $u(x_i)$.</p>
<ol><li>Établir une formule d’approximation d’ordre 2 de $u''(x_i)$ avec les points $x_{i-1}$, $x_i$ et $x_{i+1}$. Donner une estimation de l’erreur.</li>
<li>En déduire un schéma qui approche l’équation au point $x_i$.</li>
<li>L’écrire sous la forme $Au=F$, avec $A$ une matrice $N\times N$ et $u=(u_1,\dots,u_N)^T$. Donner $A$ et $F$.</li>
<li>On remplace les conditions aux limites par $u(0)=\alpha$ et $u'(1)=c$. Écrire le nouveau système, avec $A$ de taille $(N+1)\times(N+1)$ et $u=(u_1,\dots,u_{N+1})^T$.</li></ol>`,
c:R`<h4>1. La dérivée seconde</h4>
$$\begin{aligned}u(x_i+h)&=u+hu'+\tfrac{h^2}2u''+\tfrac{h^3}6u'''+\tfrac{h^4}{24}u^{(4)}+O(h^5)\\u(x_i-h)&=u-hu'+\tfrac{h^2}2u''-\tfrac{h^3}6u'''+\tfrac{h^4}{24}u^{(4)}+O(h^5)\end{aligned}$$
<p>On additionne : les termes impairs disparaissent.</p>
$$u''(x_i)=\frac{u(x_{i+1})-2u(x_i)+u(x_{i-1})}{h^2}-\frac{h^2}{12}u^{(4)}(x_i)+O(h^3)$$
<p>L’erreur est majorée par $\dfrac{h^2}{12}|u^{(4)}|$ : ordre 2.</p>
<h4>2. Le schéma</h4>
$$\frac{u_{i+1}-2u_i+u_{i-1}}{h^2}=u_i+f(x_i),\qquad i=1,\dots,N$$
<h4>3. Le système</h4>
<p>On met les inconnues à gauche : $\dfrac1{h^2}u_{i-1}+\Big(-\dfrac2{h^2}-1\Big)u_i+\dfrac1{h^2}u_{i+1}=f(x_i)$.</p>
<p>Pour $i=1$, $u_0=\alpha$ est connu, il passe à droite. Pour $i=N$, c’est $u_{N+1}=\beta$.</p>
$$A=\begin{pmatrix}-\frac2{h^2}-1&\frac1{h^2}&&0\\\frac1{h^2}&-\frac2{h^2}-1&\ddots&\\&\ddots&\ddots&\frac1{h^2}\\0&&\frac1{h^2}&-\frac2{h^2}-1\end{pmatrix},\quad F=\begin{pmatrix}f(x_1)-\frac\alpha{h^2}\\f(x_2)\\\vdots\\f(x_{N-1})\\f(x_N)-\frac\beta{h^2}\end{pmatrix}$$
<h4>4. Avec une dérivée au bord</h4>
<p>$u_{N+1}$ devient une inconnue : il manque une équation. On développe $u(x_N)=u(1-h)$ :</p>
$$u(x_N)=u(1)-h\,u'(1)+\frac{h^2}2u''(1)+O(h^3)$$
<p>On remplace $u'(1)=c$, et $u''(1)=u(1)+f(1)$ grâce à l’équation :</p>
$$u_N-\Big(1+\frac{h^2}2\Big)u_{N+1}=-hc+\frac{h^2}2f(1)$$
<p>On multiplie par $\frac2{h^2}$ pour ressembler aux autres lignes :</p>
$$\frac2{h^2}u_N-\Big(\frac2{h^2}+1\Big)u_{N+1}=f(1)-\frac{2c}h$$
<p>La matrice est la même qu’avant avec une ligne et une colonne de plus. Seule la <b>dernière ligne</b> change : $\Big(0,\dots,0,\frac2{h^2},-\frac2{h^2}-1\Big)$. Et $F=\Big(f(x_1)-\frac\alpha{h^2},f(x_2),\dots,f(x_N),f(1)-\frac{2c}h\Big)^T$.</p>
<p><b>Le piège.</b> Écrire simplement $\frac{u_{N+1}-u_N}h=c$ marcherait, mais ce n’est que d’ordre 1 : on perdrait la précision du reste.</p>`}]};

S.m7a={id:'m7a',plus:1,src:'Exercice créé par l’appli, sur le modèle de l’exercice I du TD 13-14. Il n’est pas dans ton dossier.',
no:R`<ul><li><b>Consistant</b> : $\Phi(t,y,0)=f(t,y)$.</li><li><b>Ordre 2</b> : $\varepsilon_i=\dfrac{y(t_{i+1})-y(t_i)}h-\Phi(t_i,y(t_i),h)=O(h^2)$.</li><li>$y''=f_t+f\,f_y$, et $f(t+a,y+b)=f+a\,f_t+b\,f_y+O(h^2)$.</li></ul>`,
ex:[{n:'Consistance et ordre d’un schéma',min:30,
e:R`<p>Soit $f$ de classe $C^2$ et $L$-lipschitzienne en $y$. On considère le schéma</p>
$$y_{i+1}=y_i+\frac h4\Big[f(t_i,y_i)+3f\Big(t_i+\tfrac{2h}3,\;y_i+\tfrac{2h}3f(t_i,y_i)\Big)\Big].$$
<ol><li>Donner la fonction $\Phi$. Le schéma est-il explicite ?</li>
<li>Montrer que le schéma est consistant.</li>
<li>Montrer qu’il est d’ordre 2 au moins.</li>
<li>On remplace les poids $\frac14$ et $\frac34$ par $\frac12$ et $\frac12$, sans toucher au reste. Le schéma est-il encore consistant ? Encore d’ordre 2 ?</li></ol>`,
c:R`<h4>1. La fonction Φ</h4>
$$\Phi(t,y,h)=\frac14f(t,y)+\frac34f\Big(t+\tfrac{2h}3,\;y+\tfrac{2h}3f(t,y)\Big)$$
<p>$y_{i+1}$ n’apparaît pas à droite : le schéma est <b>explicite</b>.</p>
<h4>2. Consistance</h4>
<p>On met $h=0$ : $\Phi(t,y,0)=\frac14f(t,y)+\frac34f(t,y)=f(t,y)$. Il est consistant.</p>
<h4>3. Ordre 2</h4>
<p><b>La vraie solution.</b> Par Taylor, avec $y'=f$ et $y''=f_t+f\,f_y$ :</p>
$$\frac{y(t_{i+1})-y(t_i)}h=f+\frac h2(f_t+f\,f_y)+O(h^2)$$
<p><b>Le schéma.</b> Taylor à deux variables avec $a=\frac{2h}3$ et $b=\frac{2h}3f$ :</p>
$$\Phi=\frac14f+\frac34\Big[f+\frac{2h}3f_t+\frac{2h}3f\,f_y\Big]+O(h^2)=f+\frac h2(f_t+f\,f_y)+O(h^2)$$
<p>Les deux sont égaux jusqu’à $h$. La différence $\varepsilon_i$ est en $O(h^2)$ : ordre 2 au moins.</p>
<h4>4. Avec les poids ½ et ½</h4>
<p>À $h=0$, on trouve encore $\frac12f+\frac12f=f$ : <b>toujours consistant</b>. Mais le terme en $h$ devient $\frac12\cdot\frac{2h}3=\frac h3$ au lieu de $\frac h2$ :</p>
$$\varepsilon_i=\Big(\frac h2-\frac h3\Big)(f_t+f\,f_y)+O(h^2)=\frac h6\,y''+O(h^2)$$
<p>Il n’est plus que d’<b>ordre 1</b>.</p>
<p><b>À retenir.</b> La somme des poids doit faire 1 pour la consistance. Et la somme « poids × décalage » doit faire ½ pour l’ordre 2.</p>`}]};

S.m7b={id:'m7b',plus:1,src:'Exercice créé par l’appli, sur le modèle de l’exercice I du TD 13-14. Il n’est pas dans ton dossier.',
no:R`<ul><li><b>Stable</b> : $|\Phi(t,y_1,h)-\Phi(t,y_2,h)|\le K|y_1-y_2|$, avec $K$ indépendante de $h\in\,]0,h_0]$.</li><li><b>Consistant et stable</b> $\Rightarrow$ convergent.</li><li><b>A-stabilité</b> : sur $y'=-Ay$, écrire $y_{i+1}=r\,y_i$ et résoudre $|r|<1$.</li></ul>`,
ex:[{n:'Stabilité du schéma de Heun',min:30,
e:R`<p>Soit $f$ $L$-lipschitzienne en $y$. On considère le schéma de Heun</p>
$$y_{i+1}=y_i+\frac h2\big[f(t_i,y_i)+f(t_{i+1},\;y_i+hf(t_i,y_i))\big].$$
<ol><li>Donner $\Phi$ et montrer que le schéma est stable, pour $h\in\,]0,h_0]$.</li>
<li>En déduire qu’il est convergent.</li>
<li>On l’applique à $y'=-Ay$, avec $A>0$. Écrire $y_{i+1}=r\,y_i$ et donner $r$ en fonction de $z=Ah$.</li>
<li>Pour quels $h$ a-t-on $y_i\to0$ ? Le schéma est-il A-stable ?</li>
<li>Si $A=20$, peut-on prendre $h=0{,}05$ ? Et $h=0{,}2$ ?</li></ol>`,
c:R`<h4>1. Stabilité</h4>
$$\Phi(t,y,h)=\frac12\big[f(t,y)+f(t+h,\;y+hf(t,y))\big]$$
<p>On prend deux valeurs $y_1,y_2$ et on utilise Lipschitz sur chaque morceau.</p>
<ul><li>Premier morceau : $|f(t,y_1)-f(t,y_2)|\le L|y_1-y_2|$.</li>
<li>Second morceau : $\le L\,\big|y_1-y_2+h\big(f(t,y_1)-f(t,y_2)\big)\big|\le L(1+hL)|y_1-y_2|$.</li></ul>
<p>On additionne et on multiplie par $\frac12$ :</p>
$$|\Phi(t,y_1,h)-\Phi(t,y_2,h)|\le L\Big(1+\frac{hL}2\Big)|y_1-y_2|\le K|y_1-y_2|,\quad K=L\Big(1+\frac{h_0L}2\Big)$$
<p>$K$ ne dépend pas de $h$ : le schéma est stable.</p>
<h4>2. Convergence</h4>
<p>$\Phi(t,y,0)=\frac12[f+f]=f(t,y)$ : il est consistant. Consistant et stable, donc <b>convergent</b>.</p>
<h4>3. Sur y′ = −Ay</h4>
<p>$f(t,y)=-Ay$. Donc $y_i+hf(t_i,y_i)=(1-z)y_i$, et</p>
$$y_{i+1}=y_i+\frac h2\big[-Ay_i-A(1-z)y_i\big]=\Big(1-z+\frac{z^2}2\Big)y_i$$
<h4>4. Quand a-t-on |r| &lt; 1 ?</h4>
<p>$r=1-z+\frac{z^2}2=\frac12\big[(z-1)^2+1\big]$, toujours positif. Il reste $r<1$ :</p>
$$-z+\frac{z^2}2<0\iff z\Big(\frac z2-1\Big)<0\iff0<z<2$$
<p>Il faut $h<\dfrac2A$. Ce n’est pas vrai pour tout $h$ : Heun n’est <b>pas A-stable</b>.</p>
<h4>5. Application</h4>
<p>Pour $A=20$, il faut $h<0{,}1$. Avec $h=0{,}05$ : $z=1$, $r=0{,}5$, tout va bien. Avec $h=0{,}2$ : $z=4$, $r=1-4+8=5$, la solution est multipliée par 5 à chaque pas : elle explose.</p>`}]};

S.m7c={id:'m7c',plus:1,sans:1,src:'Exercice II du TD 13-14. La même preuve est tombée à l’examen de janvier 2025 (exercice 2, 5 points).',no:R`<ul><li>$y(t_{i+1})=y(t_i)+hf(t_i,y(t_i))+\dfrac{h^2}2y''(\xi_i)$.</li><li>Si $e_{i+1}\le(1+hL)e_i+B$ et $e_0=0$, alors $e_i\le\dfrac B{hL}\big((1+hL)^i-1\big)$.</li></ul>`,
ex:[EXR('m6',1,{n:'La preuve de l’erreur d’Euler',min:30})]};

S.m8a={id:'m8a',plus:1,src:'Exercice II du TD 11-12. Le dossier ne contient pas de corrigé de ce TD : il est de moi, vérifié par le calcul.',
no:R`<ul><li><b>Ordre 3</b> : le schéma doit être exact quand $y'$ vaut $1$, $s$ et $s^2$ (on pose $s=t-t_i$).</li><li>Ou bien : intégrer le polynôme de Lagrange de $f$ aux trois points connus.</li></ul>`,
ex:[{n:'Construire Adams-Bashforth à 3 pas',min:30,
e:R`<p>On considère $y'=f(t,y)$ sur $[a,b]$, $y(a)=\alpha$, avec des points équidistants $t_i$ de pas $h$. On cherche un schéma explicite à 3 pas</p>
$$y_{i+1}=y_i+h\big(a\,f(t_i,y_i)+b\,f(t_{i-1},y_{i-1})+c\,f(t_{i-2},y_{i-2})\big),\quad i\ge2.$$
<ol><li>Écrire l’erreur de troncature $\varepsilon_i$ en fonction de $y$ et de $y'$.</li>
<li>Développer chaque terme autour de $t_i$. En déduire trois équations sur $a$, $b$ et $c$ pour que la méthode soit d’ordre 3.</li>
<li>Résoudre le système et écrire le schéma.</li>
<li>De quelles valeurs a-t-on besoin pour démarrer ? Comment les obtenir ?</li></ol>`,
c:R`<h4>1. L’erreur de troncature</h4>
<p>Avec la vraie solution, $f(t_k,y(t_k))=y'(t_k)$ :</p>
$$\varepsilon_i=\frac{y(t_{i+1})-y(t_i)}h-\big[a\,y'(t_i)+b\,y'(t_i-h)+c\,y'(t_i-2h)\big]$$
<h4>2. Taylor autour de tᵢ</h4>
$$\begin{aligned}\frac{y(t_i+h)-y(t_i)}h&=y'+\frac h2y''+\frac{h^2}6y'''+O(h^3)\\y'(t_i-h)&=y'-hy''+\frac{h^2}2y'''+O(h^3)\\y'(t_i-2h)&=y'-2hy''+2h^2y'''+O(h^3)\end{aligned}$$
<p>On veut que tout disparaisse jusqu’à $h^2$ :</p>
$$\begin{cases}a+b+c=1&(y')\\-b-2c=\frac12&(y'')\\\frac b2+2c=\frac16&(y''')\end{cases}$$
<h4>3. Résolution</h4>
<p>La deuxième donne $b=-\frac12-2c$. Dans la troisième : $-\frac14-c+2c=\frac16$, donc $c=\frac5{12}$. Puis $b=-\frac12-\frac{10}{12}=-\frac{16}{12}$ et $a=1+\frac{16}{12}-\frac5{12}=\frac{23}{12}$.</p>
$$y_{i+1}=y_i+\frac h{12}\big[23f(t_i,y_i)-16f(t_{i-1},y_{i-1})+5f(t_{i-2},y_{i-2})\big]$$
<p><b>Vérification</b> : $23-16+5=12$.</p>
<h4>4. Le démarrage</h4>
<p>Il faut $y_0$, $y_1$ et $y_2$. $y_0=\alpha$ est donné. On calcule $y_1$ et $y_2$ avec un schéma à un pas assez précis, par exemple Runge-Kutta 4 : un démarrage trop grossier gâcherait l’ordre 3.</p>`}]};

S.m8b={id:'m8b',plus:1,src:'Exercice IV du TD 11-12. Le dossier ne contient pas de corrigé de ce TD : il est de moi, et les nombres sont vérifiés par ordinateur.',
no:R`<ul><li><b>Prédicteur</b> : un schéma explicite donne une valeur provisoire $y^*$.</li><li><b>Correcteur</b> : on met $y^*$ à droite dans le schéma implicite.</li><li>Un correcteur d’ordre $p$ demande un prédicteur d’ordre $p-1$ au moins.</li></ul>`,
ex:[{n:'Un prédicteur-correcteur, avec Euler puis Simpson',min:30,
e:R`<p>On considère $y'=f(t,y)$, $y(a)=\alpha$, avec un pas $h$, et le schéma implicite</p>
$$y_0=\alpha,\;y_1=\beta,\qquad y_{i+2}=y_i+\frac h3\big[f(t_{i+2},y_{i+2})+4f(t_{i+1},y_{i+1})+f(t_i,y_i)\big].$$
<ol><li>D’où vient ce schéma ? Répondre en deux phrases (la démonstration complète est dans l’annale 2022).</li>
<li>On prend le schéma d’Euler comme prédicteur. Écrire l’algorithme.</li>
<li>Le schéma ci-dessus est d’ordre 4. Pourquoi Euler n’est-il pas un bon choix de prédicteur ?</li>
<li>Appliquer la méthode à $y'=-y+t+1$ sur $[0,2]$, $y(0)=1$, avec $h=\frac12$. Calculer $y_1$ avec Euler.</li></ol>`,
c:R`<h4>1. L’origine</h4>
<p>On intègre $y'=f(t,y)$ entre $t_i$ et $t_{i+2}$. On remplace $f$ par son polynôme d’interpolation aux points $t_i$, $t_{i+1}$ et $t_{i+2}$ : c’est la formule de Simpson.</p>
<h4>2. L’algorithme</h4>
<p>On pose $y_0=\alpha$, $y_1=\beta$. Pour $i=0,\dots,N-2$ :</p>
$$\begin{aligned}\text{prédiction :}\quad y^*_{i+2}&=y_{i+1}+h\,f(t_{i+1},y_{i+1})\\\text{correction :}\quad y_{i+2}&=y_i+\frac h3\big[f(t_{i+2},y^*_{i+2})+4f(t_{i+1},y_{i+1})+f(t_i,y_i)\big]\end{aligned}$$
<h4>3. Le mauvais choix</h4>
<p>Euler est d’ordre 1. L’erreur de $y^*$ passe dans le correcteur, qui ne peut plus rester d’ordre 4. Il faudrait un prédicteur d’ordre 3.</p>
<h4>4. Le calcul</h4>
<p>$f(t,y)=-y+t+1$ et $\frac h3=\frac16$. Euler donne $y_1=1+\frac12\times0=1$. On note $f_i=f(t_i,y_i)$ : $f_0=0$, $f_1=0{,}5$.</p>
<ul>
<li><b>$t_2=1$.</b> $y^*=1+\frac12\times0{,}5=1{,}25$, donc $f=0{,}75$. $y_2=1+\frac16(0{,}75+4\times0{,}5+0)=\frac{35}{24}\approx1{,}4583$. $f_2\approx0{,}5417$.</li>
<li><b>$t_3=1{,}5$.</b> $y^*\approx1{,}4583+0{,}2708=1{,}7292$, donc $f\approx0{,}7708$. $y_3=1+\frac16(0{,}7708+4\times0{,}5417+0{,}5)\approx1{,}5729$. $f_3\approx0{,}9271$.</li>
<li><b>$t_4=2$.</b> $y^*\approx1{,}5729+0{,}4635=2{,}0365$, donc $f\approx0{,}9635$. $y_4=1{,}4583+\frac16(0{,}9635+4\times0{,}9271+0{,}5417)\approx2{,}3273$.</li>
</ul>
<table><tr><th>$t_i$</th><td>0</td><td>0,5</td><td>1</td><td>1,5</td><td>2</td></tr><tr><th>Méthode</th><td>1</td><td>1</td><td>1,458</td><td>1,573</td><td>2,327</td></tr><tr><th>$y=t+e^{-t}$</th><td>1</td><td>1,107</td><td>1,368</td><td>1,723</td><td>2,135</td></tr></table>
<p>Les valeurs passent une fois au-dessus, une fois en dessous. Le départ avec Euler, trop grossier, se retrouve un pas sur deux.</p>`}]};

S.m9={id:'m9',plus:1,sans:1,src:'Annale 2022, sujet complet. Fais-la en 1 h 30, sans calculatrice, puis corrige.',no:'',
ex:[EXR('m2b',0,{n:'Exercice I (8 points)',min:35}),
{n:'Exercice II (12 points)',min:55,d:'m9.1',e:S.m2a.ex.map((x,i)=>(i?`<h4>Question ${i+1}</h4>`:'')+x.e.replace(/<details>[\s\S]*?<\/details>/g,'')).join(''),
c:S.m2a.ex.map((x,i)=>`<h4>Question ${i+1}</h4>`+x.c).join('')}]};
const D=window.DETAIL;if(D)D['m9.1']=S.m2a.ex.map((x,i)=>`<h3>Question ${i+1}</h3>`+(D['m2a.'+i]||x.c)).join('');
}
