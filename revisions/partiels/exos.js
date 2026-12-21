/* Exercices complets (énoncé + corrigé) affichés dans la séance. Clé = id de la tâche du planning.
   Dire d'où vient l'exercice dans src ; ne jamais présenter un exercice inventé comme un vrai sujet.
   Texte : $…$ = maths en ligne, $$…$$ = maths centrées, ~~~…~~~ = code. q : [question, indice, corrigé, figure facultative]. no : « À savoir » en HTML, comme dans jours.js */
const LOGLOG=(()=>{const X=v=>44+(v-2)*118,Y=v=>8+(-4-v)*38;let g='';
  for(let i=0;i<=5;i++){const v=2+i*.4;g+=`<path d="M${X(v)} 8V179" class="g"/><text x="${X(v)}" y="194" text-anchor="middle">${String(+v.toFixed(1)).replace('.',',')}</text>`}
  for(let v=-4;v>=-8;v--)g+=`<path d="M44 ${Y(v)}H280" class="g"/><text x="38" y="${Y(v)+4}" text-anchor="end">${v}</text>`;
  return`<svg viewBox="0 0 290 214" role="img" aria-label="Droite décroissante passant environ par les points (2 ; −4,2) et (4 ; −8,2)">${g}<path d="M${X(2)} ${Y(-4.2)}L${X(4)} ${Y(-8.2)}" class="l"/><text x="162" y="210" text-anchor="middle">log(N)</text></svg><div class="xm">En ordonnée : log(max |erreur|). Courbe redessinée d’après le sujet.</div>`})();
window.EXOS={
m2a:{t:'Annale 2022, exercice II : Simpson et prédicteur-correcteur',m:'12 points sur 20 · sans documents ni calculatrice · environ 30 min',
no:String.raw`<h4>Question 1 : construire le schéma</h4>
<ul>
<li><b>Intégrer</b> $y'=f(t,y)$ : $y(t_{i+2})-y(t_i)=\displaystyle\int_{t_i}^{t_{i+2}}f(s,y(s))\,ds$.</li>
<li><b>Remplacer $f$ par son polynôme de Lagrange</b> : $P(s)=\sum_kf_k\,\ell_k(s)$, avec $\ell_k(s)=\displaystyle\prod_{j\ne k}\frac{s-t_j}{t_k-t_j}$. Puis intégrer chaque $\ell_k$.</li>
<li><b>Pour simplifier</b> : poser $s=t_i+x$. Les trois points deviennent $0,h,2h$, et $x$ va de $0$ à $2h$.</li>
</ul>
<h4>Question 2 : prédiction-correction</h4>
<ul>
<li><b>Implicite</b> : l’inconnue apparaît aussi à droite, dans $f$. On ne peut pas la calculer directement.</li>
<li><b>Recette</b> : un schéma explicite donne une valeur provisoire $y^*$, puis on la met à droite dans le schéma implicite.</li>
<li><b>Démarrage</b> : un schéma à 2 pas a besoin de $y_0$ <b>et</b> $y_1$. On calcule $y_1$ avec un schéma à un pas.</li>
</ul>
<h4>Question 3 : Python</h4>
<ul>
<li><code>np.zeros(N+1)</code> crée les tableaux ; <code>range(n)</code> va de 0 à n − 1.</li>
</ul>
<h4>Question 4 : lire l’ordre</h4>
<ul>
<li><b>Ordre $k$</b> : erreur $\approx Ch^k$, avec $h=\frac{b-a}N$.</li>
<li><b>Logarithme</b> : $\log(ab)=\log a+\log b$ et $\log N^{-k}=-k\log N$. Pente d’une droite : $\frac{\Delta y}{\Delta x}$.</li>
</ul>`,
intro:String.raw`On considère le problème de Cauchy $y'=f(t,y)$ pour $t\in[a,b]$, avec $y(a)=\alpha$.
On découpe $[a,b]$ avec $N+1$ points équidistants $t_i$, de pas $h$, et on cherche à approcher les valeurs $y(t_i)$.`,
q:[
['**4 points.** '+String.raw`Expliquer comment on construit la méthode suivante, avec $y_0=\alpha$, $y_1=\beta$ et $i=0,\dots,N-2$ :
$$\begin{aligned}y_{i+2}=y_i+\tfrac h3\big[&f(t_{i+2},y_{i+2})\\&+4f(t_{i+1},y_{i+1})+f(t_i,y_i)\big]\end{aligned}$$`,
 String.raw`Intégrer $y'=f(t,y)$ entre $t_i$ et $t_{i+2}$, puis remplacer $f$ par son polynôme d’interpolation aux 3 points $t_i,t_{i+1},t_{i+2}$.`,
 String.raw`**1. On intègre l’équation** entre $t_i$ et $t_{i+2}$ :
$$y(t_{i+2})-y(t_i)=\int_{t_i}^{t_{i+2}}f(t,y(t))\,dt$$
**2. On approche** $f(t,y(t))$ par $P_2(t)$, son polynôme de Lagrange aux points $t_i,t_{i+1},t_{i+2}$. En notant $F_k=f(t_k,y(t_k))$ :
$$\begin{aligned}P_2(t)&=F_i\,\tfrac{(t-t_{i+1})(t-t_{i+2})}{(t_i-t_{i+1})(t_i-t_{i+2})}\\&+F_{i+1}\,\tfrac{(t-t_i)(t-t_{i+2})}{(t_{i+1}-t_i)(t_{i+1}-t_{i+2})}\\&+F_{i+2}\,\tfrac{(t-t_i)(t-t_{i+1})}{(t_{i+2}-t_i)(t_{i+2}-t_{i+1})}\end{aligned}$$
**3. On intègre terme à terme** avec $s=t-t_i$. Coefficient de $F_i$ :
$$\begin{aligned}\int_0^{2h}\tfrac{(s-h)(s-2h)}{2h^2}ds&=\tfrac1{2h^2}\left[\tfrac{s^3}3-\tfrac{3hs^2}2+2h^2s\right]_0^{2h}\\&=\tfrac h3\end{aligned}$$
Coefficient de $F_{i+1}$ :
$$\int_0^{2h}\tfrac{s(s-2h)}{-h^2}ds=-\tfrac1{h^2}\left(\tfrac{8h^3}3-4h^3\right)=\tfrac{4h}3$$
Coefficient de $F_{i+2}$ :
$$\int_0^{2h}\tfrac{s(s-h)}{2h^2}ds=\tfrac1{2h^2}\left(\tfrac{8h^3}3-2h^3\right)=\tfrac h3$$
**4. On obtient** $y(t_{i+2})\approx y(t_i)+\tfrac h3\left(F_{i+2}+4F_{i+1}+F_i\right)$. On remplace les valeurs exactes $y(t_k)$ par les valeurs approchées $y_k$ : c’est le schéma demandé.`],
['**3 points.** '+String.raw`Ce schéma est implicite : on l’utilise comme correcteur. Le prédicteur est le schéma du point milieu :
$$y_{i+1}=y_i+h f\left(t_i+\tfrac h2,\;y_i+\tfrac h2f(t_i,y_i)\right)$$
Écrire l’algorithme de prédiction-correction obtenu.`,
 String.raw`Le prédicteur doit donner une valeur approchée de $y_{i+2}$ : il faut donc le décaler d’un indice et partir de $y_{i+1}$.`,
 String.raw`**Initialisation**
$h=\frac{b-a}N$, $t_0=a$, $t_1=a+h$, $y_0=\alpha$, $y_1=\beta$.
En pratique, $\beta$ est calculé avec une méthode à un pas précise, par exemple RK4.
**Itération**, pour $i=0,\dots,N-2$ :
$t_{i+2}=t_{i+1}+h$
Prédiction :
$$\begin{aligned}y^{*}_{i+2}=y_{i+1}+hf\big(&t_{i+1}+\tfrac h2,\\&y_{i+1}+\tfrac h2f(t_{i+1},y_{i+1})\big)\end{aligned}$$
Correction :
$$\begin{aligned}y_{i+2}=y_i+\tfrac h3\big[&f(t_{i+2},y^{*}_{i+2})\\&+4f(t_{i+1},y_{i+1})+f(t_i,y_i)\big]\end{aligned}$$
La valeur prédite n’apparaît que dans $f(t_{i+2},\cdot)$ : le calcul est devenu explicite.`],
['**3 points.** '+String.raw`Programmer cet algorithme en Python dans une fonction de paramètres $(a,b,N,\alpha,\beta,f)$.`,
 String.raw`Deux tableaux de taille $N+1$, et une boucle qui remplit la case $i+2$ : le dernier $i$ vaut $N-2$, donc range(N-1).`,
 `~~~
import numpy as np

def pred_corr(a, b, N,
              alpha, beta, f):
  h = (b - a) / N
  t = np.zeros(N + 1)
  y = np.zeros(N + 1)
  t[0], t[1] = a, a + h
  y[0], y[1] = alpha, beta
  for i in range(N - 1):
    t[i+2] = t[i+1] + h
    # prédiction (point milieu)
    k0 = f(t[i], y[i])
    k1 = f(t[i+1], y[i+1])
    km = f(t[i+1] + h/2,
           y[i+1] + h/2*k1)
    yp = y[i+1] + h*km
    # correction (Simpson)
    k2 = f(t[i+2], yp)
    y[i+2] = y[i] + h/3*(
        k2 + 4*k1 + k0)
  return t, y
~~~
**Pièges :** les indices, et range(N-1) et non range(N), sinon la case y[N+1] n’existe pas.`],
['**2 points.** '+String.raw`On lance la méthode pour plusieurs valeurs de $N$ et on trace le maximum des erreurs en échelle log-log. En se basant uniquement sur la courbe, quel est l’ordre le plus probable ? Justifier.`,
 String.raw`Si l’ordre est $k$, l’erreur se comporte comme $C\,h^k$ avec $h=\frac{b-a}N$. Prendre le logarithme.`,
 String.raw`Si la méthode est d’ordre $k$ :
$$\max|\text{erreur}|\approx C\,h^k=\frac{C'}{N^k}$$
En passant au logarithme :
$$\log(\max|\text{erreur}|)\approx\log C'-k\log N$$
C’est une droite de pente $-k$, ce que montre bien la courbe. On lit deux points : environ $(2\,;-4{,}2)$ et $(4\,;-8{,}2)$.
$$-k\approx\frac{-8{,}2-(-4{,}2)}{4-2}=-2$$
L’ordre le plus probable est donc **2**.`,LOGLOG]],
fin:'À retenir : intégrer l’équation, interpoler f, intégrer le polynôme ; prédire puis corriger ; la pente en log-log donne l’ordre.'}
};
