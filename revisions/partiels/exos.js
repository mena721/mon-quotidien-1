/* Exercices complets (énoncé + corrigé) affichés dans la séance. Clé = id de la tâche du planning.
   Exercices rédigés pour l'appli, dans le style des examens : ce ne sont pas les sujets officiels.
   Texte : $…$ = maths en ligne, $$…$$ = maths centrées. q : [question, indice, corrigé] */
window.EXOS={
m2a:{t:'Étude complète d’un schéma à un pas',m:'Sans calculatrice · environ 30 min',
intro:String.raw`On considère le problème de Cauchy $y'(t)=f(t,y(t))$ sur $[a,b]$, $y(a)=\alpha$, avec $f$ de classe $C^2$ et $L$-lipschitzienne en $y$. On pose $h=\frac{b-a}{N}$, $t_i=a+ih$, et on étudie le schéma :
$$\begin{aligned}K_1&=f(t_i,y_i)\\K_2&=f\left(t_i+\tfrac{2h}{3},\;y_i+\tfrac{2h}{3}K_1\right)\\y_{i+1}&=y_i+\tfrac h4\left(K_1+3K_2\right)\end{aligned}$$`,
q:[
[String.raw`Écrire le schéma sous la forme $y_{i+1}=y_i+h\,\Phi(t_i,y_i,h)$, puis montrer qu’il est consistant.`,
 String.raw`Il suffit de comparer $\Phi(t,y,0)$ et $f(t,y)$.`,
 String.raw`On lit directement :
$$\begin{aligned}\Phi(t,y,h)&=\tfrac14 f(t,y)\\&\;+\tfrac34 f\left(t+\tfrac{2h}3,\;y+\tfrac{2h}3f(t,y)\right)\end{aligned}$$
En $h=0$ : $\Phi(t,y,0)=\tfrac14f(t,y)+\tfrac34f(t,y)=f(t,y)$ pour tous $t,y$.
D’après le théorème 5.2, le schéma est **consistant**.`],
[String.raw`Montrer que $\Phi$ est lipschitzienne en $y$ pour $h\in\,]0,h_0]$. Que peut-on en conclure ?`,
 String.raw`Écrire $|\Phi(t,y,h)-\Phi(t,z,h)|$ et utiliser deux fois que $f$ est $L$-lipschitzienne.`,
 String.raw`Soient $y,z$ réels. Comme $f$ est $L$-lipschitzienne en $y$ :
$$\begin{aligned}|\Phi(t,y,h)-\Phi(t,z,h)|&\le\tfrac L4|y-z|\\&\;+\tfrac{3L}4\left|y-z+\tfrac{2h}3\big(f(t,y)-f(t,z)\big)\right|\end{aligned}$$
Or $\left|y-z+\tfrac{2h}3(f(t,y)-f(t,z))\right|\le\left(1+\tfrac{2hL}3\right)|y-z|$, donc :
$$|\Phi(t,y,h)-\Phi(t,z,h)|\le L\left(1+\tfrac{hL}2\right)|y-z|$$
Pour $h\le h_0$, la constante $L'=L\left(1+\tfrac{h_0L}2\right)$ convient et ne dépend pas de $h$. Le schéma est donc **stable** (th. 5.4).
Consistant et stable : il est **convergent** (th. 5.6–5.7).`],
[String.raw`Montrer que le schéma est d’ordre au moins 2.`,
 String.raw`Développer $\Phi(t,y(t),h)$ et $\frac{y(t+h)-y(t)}h$ jusqu’au terme en $h$. Rappel : $y''=\frac{\partial f}{\partial t}+\frac{\partial f}{\partial y}f$.`,
 String.raw`Toutes les dérivées sont prises en $(t,y(t))$.
**La solution exacte.** Comme $f$ est $C^2$, $y$ est $C^3$ et :
$$\begin{aligned}\frac{y(t+h)-y(t)}h&=y'(t)+\tfrac h2y''(t)+O(h^2)\\&=f+\tfrac h2\left(\tfrac{\partial f}{\partial t}+f\tfrac{\partial f}{\partial y}\right)+O(h^2)\end{aligned}$$
**Le schéma.** Par la formule de Taylor à deux variables :
$$\begin{aligned}&f\left(t+\tfrac{2h}3,y+\tfrac{2h}3f\right)\\&=f+\tfrac{2h}3\left(\tfrac{\partial f}{\partial t}+f\tfrac{\partial f}{\partial y}\right)+O(h^2)\end{aligned}$$
Comme $\tfrac34\times\tfrac23=\tfrac12$ :
$$\Phi(t,y(t),h)=f+\tfrac h2\left(\tfrac{\partial f}{\partial t}+f\tfrac{\partial f}{\partial y}\right)+O(h^2)$$
**Différence.** Les termes en $1$ et en $h$ se compensent : $\varepsilon_i=O(h^2)$, uniformément en $i$ car les dérivées sont bornées sur $[a,b]$. Le schéma étant stable, l’erreur globale est aussi en $O(h^2)$ (th. 5.9) : il est **d’ordre au moins 2**.`],
[String.raw`Application : $y'(t)=t-y(t)$, $y(0)=1$, $h=\frac12$. Calculer $y_1$ avec ce schéma, puis avec Euler. Comparer à $y(\tfrac12)$, sachant que $y(t)=t-1+2e^{-t}$ et $e^{-1/2}\approx0{,}607$.`,
 String.raw`Ici $f(t,y)=t-y$ et $\frac{2h}3=\frac13$.`,
 String.raw`$K_1=f(0,1)=0-1=-1$.
$K_2=f\left(\tfrac13,\;1-\tfrac13\right)=\tfrac13-\tfrac23=-\tfrac13$.
$$y_1=1+\tfrac18\left(-1+3\times\left(-\tfrac13\right)\right)=1-\tfrac14=\mathbf{0{,}75}$$
Euler : $y_1=1+\tfrac12\times(-1)=\mathbf{0{,}5}$.
Valeur exacte : $y(\tfrac12)=-\tfrac12+2\times0{,}607\approx0{,}714$.
Erreurs : environ $0{,}04$ pour notre schéma contre $0{,}21$ pour Euler. C’est cohérent avec un ordre 2 contre un ordre 1.`],
[String.raw`On applique le schéma à $y'=-Ay$ avec $A>0$. Pour quelles valeurs de $h$ a-t-on $y_i\to0$ ? Le schéma est-il A-stable ?`,
 String.raw`Poser $x=Ah$ et écrire $y_{i+1}=R(x)\,y_i$. Il faut $|R(x)|<1$.`,
 String.raw`$K_1=-Ay_i$ et $K_2=-A\left(y_i-\tfrac{2h}3Ay_i\right)=-Ay_i\left(1-\tfrac{2x}3\right)$, avec $x=Ah$. Donc :
$$y_{i+1}=y_i-\tfrac x4\left(1+3-2x\right)y_i=\left(1-x+\tfrac{x^2}2\right)y_i$$
On veut $|R(x)|<1$ avec $R(x)=1-x+\tfrac{x^2}2$.
$R(x)>-1$ : $x^2-2x+4>0$, toujours vrai car le discriminant vaut $4-16<0$.
$R(x)<1$ : $\tfrac{x^2}2-x<0$, soit $x(x-2)<0$, donc $0<x<2$.
Pour $y_0\neq0$, $y_i\to0$ si et seulement si $\mathbf{0<h<\tfrac2A}$. La condition porte sur $h$, donc le schéma **n’est pas A-stable**.`]],
fin:'À retenir : consistance avec Φ(t, y, 0) = f ; stabilité avec Φ lipschitzienne ; ordre avec Taylor ; A-stabilité en testant y′ = −Ay.'}
};
