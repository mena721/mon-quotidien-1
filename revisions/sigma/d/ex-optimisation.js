/* Exercices des séances qui n'avaient que leur titre : Optimisation. Voir ex-methodes.js pour le format.
   Les tableaux du simplexe sont calculés ici, en fractions exactes : SX(noms, base, lignes [...a, b], z, pivots [colonne, ligne]). */
if(window.JOURS_S){
const S=window.JOURS_S,R=String.raw;
const pg=(a,b)=>b?pg(b,a%b):Math.abs(a)||1,f=(n,d=1)=>{if(d<0){n=-n;d=-d}const g=pg(n,d);return[n/g,d/g]},mu=(a,b)=>f(a[0]*b[0],a[1]*b[1]),su=(a,b)=>f(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),di=(a,b)=>f(a[0]*b[1],a[1]*b[0]),ec=([n,d])=>(n<0?'−':'')+Math.abs(n)+(d>1?'/'+d:''),val=a=>a[0]/a[1],q=x=>Array.isArray(x)?f(...x):f(x);
const tb=(N,B,L,Z,p)=>{const no=v=>'$'+v.replace(/(\d)/,'_$1')+'$';return`<div class="tw"><table><tr><th></th>${N.map(n=>`<th>${no(n)}</th>`).join('')}<th>$b$</th>${p?'<th>$b/a_i$</th>':''}</tr>${L.map((l,i)=>`<tr><td>${p&&p[1]===i?'<b>'+no(B[i])+'</b>':no(B[i])}</td>${l.map((x,j)=>`<td>${p&&p[1]===i&&p[0]===j?'<b>['+ec(x)+']</b>':ec(x)}</td>`).join('')}${p?`<td>${val(l[p[0]])>0?ec(di(l[l.length-1],l[p[0]])):'–'}</td>`:''}</tr>`).join('')}<tr><td>$Z$</td>${Z.map(x=>`<td>${ec(x)}</td>`).join('')}${p?'<td></td>':''}</tr></table></div>`};
const SX=(N,B,L,Z,P)=>{B=[...B];L=L.map(l=>l.map(q));Z=Z.map(q);let h='';P.forEach((p,k)=>{const[c,r]=p,no=v=>'$'+v.replace(/(\d)/,'_$1')+'$';
  h+=`<p><b>Tableau ${k+1}.</b> ${no(N[c])} entre, ${no(B[r])} sort.</p>`+tb(N,B,L,Z,p);
  const v=L[r][c];L[r]=L[r].map(x=>di(x,v));L.forEach((l,i)=>{if(i!==r){const m=l[c];L[i]=l.map((x,j)=>su(x,mu(m,L[r][j])))}});const m=Z[c];Z=Z.map((x,j)=>su(x,mu(m,L[r][j])));B[r]=N[c]});
  return h+`<p><b>Tableau final.</b> Tous les coefficients de $Z$ sont négatifs ou nuls : c’est l’optimum.</p>`+tb(N,B,L,Z)};
window.SX=SX;
const TR=(co,q)=>`<div class="tw"><table><tr><th></th><th>M1</th><th>M2</th><th>M3</th><th>M4</th></tr>${co.map((l,i)=>`<tr><td>E${i+1}</td>${l.map(x=>`<td>${x===''?'':x}</td>`).join('')}</tr>`).join('')}</table></div>`;
const no=R`<ul>
<li><b>Simplexe</b> : entre la variable au plus grand coefficient positif de $Z$ ; sort celle au plus petit $b/a_i$, avec $a_i>0$. On s’arrête quand tous les coefficients de $Z$ sont $\le0$. La case de $Z$ dans la colonne $b$ vaut <b>moins</b> le profit.</li>
<li><b>Unicité</b> : la solution est unique si tous les coefficients de $Z$ des variables hors base sont strictement négatifs.</li>
<li><b>Dual</b> : max avec $\le$ ↔ min avec $\ge$. Les $b$ deviennent les coûts, et les colonnes deviennent des lignes.</li>
<li><b>Écarts complémentaires</b> : $x_i\ne0$ ⟹ la contrainte duale $i$ est saturée ; $e_j\ne0$ ⟹ $u_j=0$.</li>
<li><b>Lecture directe</b> : $u_j$ est l’opposé du coefficient de $e_j$ dans la ligne $Z$ finale.</li>
<li><b>Changer un stock de $\Delta$</b> : nouvelle colonne $b=b+\Delta\times$ (colonne de $e_j$). C’est valable tant que tout reste $\ge0$.</li>
</ul>`;
const TP=TR([[8,6,10,9],[9,12,13,7],[14,9,16,5]]),D25=R`$$\max\,16x+12y+15z\quad\text{s.c.}\begin{cases}2x+4y+3z\le400\\3x+2y+3z\le300\\3x+y+2z\le200\\x,y,z\ge0\end{cases}$$`;

S.o2={id:'o2',plus:1,src:'Examen de janvier 2025, sujet complet, d’après le corrigé officiel. Le corrigé officiel a trois erreurs de calcul ou de frappe, vérifiées par ordinateur : elles sont signalées dans le corrigé ci-dessous.',no:no+R`<ul><li><b>Transport</b> : une solution de base a $n+p-1$ cases remplies. On pose $U_1=0$, puis $c_{ij}=U_i+V_j$ sur les cases remplies. Pour les autres, $CM_{ij}=U_i+V_j-c_{ij}$ : si tous sont $\le0$, c’est optimal.</li></ul>`,
ex:[
{n:'Exercice 1 : problème de transport',min:30,
e:R`<p>Trois entrepôts livrent quatre magasins. Demandes : M1 : 450, M2 : 200, M3 : 300, M4 : 300. Capacités : E1 : 350, E2 : 500, E3 : 400.</p><p>Coûts unitaires :</p>`+TP+`<p>Programme de transport proposé :</p>`+TR([[250,100,'',''],[200,'',300,''],['',100,'',300]])+R`<ol><li>Le problème est-il bien posé pour utiliser les méthodes du cours ?</li><li>Vérifier que la proposition est une solution de base. Donner son coût.</li><li>Trouver la solution optimale et son coût.</li><li>Est-elle unique ? Sinon, donner une autre solution de base optimale.</li></ol>`,
c:R`<h4>1. Bien posé ?</h4>
<p>Demande : $450+200+300+300=1250$. Offre : $350+500+400=1250$. C’est égal : le problème est équilibré.</p>
<h4>2. Solution de base</h4>
<p>Il faut $n+p-1=3+4-1=6$ cases remplies : c’est le cas. Les lignes et les colonnes donnent bien les offres et les demandes.</p>
$$8\times250+6\times100+9\times200+13\times300+9\times100+5\times300=10\,700$$
<h4>3. Améliorer</h4>
<p>On pose $U_1=0$. Avec les cases remplies : $V_1=8$, $V_2=6$, puis $U_2=9-8=1$, $V_3=13-1=12$, $U_3=9-6=3$, $V_4=5-3=2$. Coûts marginaux des cases vides :</p>
<div class="tw"><table><tr><th>Case</th><th>E1M3</th><th>E1M4</th><th>E2M2</th><th>E2M4</th><th>E3M1</th><th>E3M3</th></tr><tr><td>$U+V-c$</td><td><b>2</b></td><td>−7</td><td>−5</td><td>−4</td><td>−3</td><td>−1</td></tr></table></div>
<p>E1M3 entre. Cycle : E1M3 (+), E1M1 (−), E2M1 (+), E2M3 (−). On peut déplacer $\min(250\,;300)=250$ :</p>`+TR([['',100,250,''],[450,'',50,''],['',100,'',300]])+R`<p>On recommence : $U_1=0$, $V_2=6$, $V_3=10$, $U_2=3$, $V_1=6$, $U_3=3$, $V_4=2$. Coûts marginaux : E1M1 −2, E1M4 −7, E2M2 −3, E2M4 −2, E3M1 −5, E3M3 −3. Tous négatifs : c’est optimal.</p>
$$6\times100+10\times250+9\times450+13\times50+9\times100+5\times300=10\,200$$
<p>Contrôle : on gagne 2 par unité sur 250 unités, soit $10\,700-500=10\,200$. <i>Le corrigé officiel écrit 10 500, mais sa propre somme donne 10 200.</i></p>
<h4>4. Unicité</h4>
<p>Aucun coût marginal n’est nul : la solution est unique.</p>`},
{n:'Exercice 2 : simplexe, dual et sensibilité',min:60,
e:R`<p>On maximise un profit qui dépend des quantités $x$, $y$, $z$ de trois produits. Chaque contrainte est un stock de composants.</p>`+D25+R`<ol><li>Résoudre par le simplexe, en rappelant le choix des variables entrantes et sortantes.</li><li>Donner la solution optimale et le profit maximal. Analyser.</li><li>La solution est-elle unique ?</li><li>Écrire le dual.</li><li>Résoudre le dual avec les relations de dualité. Vérifier de deux façons.</li></ol>
<p>Les questions suivantes sont indépendantes et partent du tableau optimal.</p>
<ol start="6"><li>Le profit unitaire de $y$ augmente de 3. Nouvelle production et nouveau profit ?</li><li>On peut ajouter 10 à l’un des stocks. Lequel choisir ? Nouvelle solution ?</li><li>Le deuxième stock diminue de 40. Nouvelle solution et nouveau profit ?</li></ol>`,
c:`<h4>1. Le simplexe</h4><p>On ajoute une variable d’écart par contrainte. Le pivot est entre crochets.</p>`+SX(['x','y','z','e1','e2','e3'],['e1','e2','e3'],[[2,4,3,1,0,0,400],[3,2,3,0,1,0,300],[3,1,2,0,0,1,200]],[16,12,15,0,0,0,0],[[0,2],[1,0],[2,1]])+R`<p>Dans le troisième tableau, les rapports sont 160, 40 et 80 : le plus petit est 40, $e_2$ sort.</p>
<h4>2. La solution</h4>
<p>$(x,y,z)=(20\,;60\,;40)$, écarts nuls : les trois stocks sont épuisés. Profit : $16\times20+12\times60+15\times40=1640$.</p>
<h4>3. Unicité</h4>
<p>Les coefficients de $e_1,e_2,e_3$ sont tous strictement négatifs : solution unique.</p>
<h4>4. Le dual</h4>
$$\min\,400u_1+300u_2+200u_3\quad\text{s.c.}\begin{cases}2u_1+3u_2+3u_3\ge16\\4u_1+2u_2+u_3\ge12\\3u_1+3u_2+2u_3\ge15\\u_1,u_2,u_3\ge0\end{cases}$$
<h4>5. La solution duale</h4>
<p>$x,y,z$ sont non nuls : les trois contraintes du dual sont des égalités. On résout : $(u_1,u_2,u_3)=\big(\tfrac75\,;2\,;\tfrac{12}5\big)$.</p>
<ul><li>Première vérification : $400\times\frac75+300\times2+200\times\frac{12}5=560+600+480=1640$, le même optimum.</li><li>Deuxième : ce sont les opposés des coefficients de $e_1,e_2,e_3$ dans la ligne $Z$. <i>(Le corrigé officiel affiche −2 au lieu de −2,4 dans son tableau 4 ; il utilise bien 2,4 ensuite.)</i></li></ul>
<h4>6. Profit de y : +3</h4>
<p>On ajoute 3 à $Z$ dans la colonne $y$. Mais $y$ est en base : son coefficient doit être 0. On fait $L_Z-3L_y$ :</p>
$$e_1:-\tfrac75-\tfrac95=-\tfrac{16}5\qquad e_2:-2+3=\mathbf{+1}\qquad e_3:-\tfrac{12}5-\tfrac95=-\tfrac{21}5\qquad b:-1820$$
<p>$e_2$ devient positif : on refait un pivot. Seule la ligne de $z$ a un coefficient positif (2), donc $z$ sort et $e_2=20$. On obtient $x=20+20=40$, $y=60+20=80$, $z=0$.</p>
<p>Profit : $16\times40+15\times80=640+1200=\mathbf{1840}$. On arrête de fabriquer $z$. <i>Le corrigé officiel donne bien 1840, mais son tableau s’arrête une étape trop tôt.</i></p>
<h4>7. Ajouter 10</h4>
<p>On choisit le stock 3, car $\frac{12}5>2>\frac75$. Nouvelle colonne $b$ :</p>
$$y=60+10\times\tfrac35=66,\quad z=40-10\times\tfrac85=24,\quad x=20+10\times\tfrac65=32$$
<p>Tout reste positif, donc la base ne change pas. Profit : $1640+10\times\frac{12}5=1664$.</p>
<h4>8. Stock 2 : −40</h4>
<p>Avec la colonne de $e_2$ : $y=60+40=100$, $z=40-80=-40$, $x=20+40=60$. $z$ est <b>négatif</b> : ce n’est plus réalisable. On fait un pivot dual : $z$ sort.</p>
<p>Qui entre ? On regarde les coefficients négatifs de la ligne de $z$ : $e_1$ ($-\frac35$) et $e_3$ ($-\frac85$). On compare $\frac{7/5}{3/5}=\frac73$ et $\frac{12/5}{8/5}=\frac32$. Le plus petit gagne : $e_3$ entre, avec $e_3=\frac{-40}{-8/5}=25$.</p>
$$x=60-\tfrac65\times25=30,\qquad y=100-\tfrac35\times25=85,\qquad z=0$$
<p>Profit : $16\times30+12\times85=480+1020=\mathbf{1500}$. Il reste 25 dans le stock 3.</p>`}]};

S.o3={id:'o3',plus:1,src:'Examen de mai 2020, sujet complet (45 min), d’après le corrigé officiel.',no:no+R`<ul><li><b>Contrainte $\ge$</b> : on retire un écart $e$ et on ajoute une variable artificielle $a$, avec un coût $-M$ énorme. On annule d’abord le $-M$ dans la ligne $Z$. Dès que $a$ sort, on supprime sa colonne.</li></ul>`,
ex:[
{n:'Exercice 1 : modéliser un élevage',min:25,
e:R`<p>Un agriculteur veut élever des poulets, des pintades, des canards et des dindes. Alimentation par animal :</p>
<div class="tw"><table><tr><th></th><th>Grains</th><th>Maïs</th><th>Poudre de poisson</th><th>Orties pilées</th></tr><tr><td>Poulet</td><td>100 g</td><td>40 g</td><td>10 g</td><td>5 g</td></tr><tr><td>Pintade</td><td>60 g</td><td>40 g</td><td>50 g</td><td>2 g</td></tr><tr><td>Canard</td><td>20 g</td><td>30 g</td><td>80 g</td><td>–</td></tr><tr><td>Dinde</td><td>80 g</td><td>80 g</td><td>30 g</td><td>20 g</td></tr></table></div>
<ul><li>Avec sa couveuse, un petit coûte 0,50 €. Il peut aussi acheter des poussins à 1 € et des canetons à 1,50 €.</li><li>Par semaine, au plus 500 kg de grains, 300 kg de maïs, 200 kg de poudre de poisson, 10 kg d’orties.</li><li>Chiffre d’affaires : 5 € par poulet, 6 € par pintade, 3 € par canard, 8 € par dinde, sans compter le prix des petits.</li><li>Il peut vendre au plus 500 poulets, 300 pintades, 200 canards et 150 dindes par période.</li></ul>
<p>On suppose que le temps d’élevage est le même pour tous. Écrire le programme linéaire, sous forme canonique, qui maximise son bénéfice par période. Ne pas le résoudre.</p>`,
c:R`<h4>1. Les variables</h4>
<p>Un poulet couvé et un poulet acheté ne rapportent pas pareil : il faut deux variables.</p>
<ul><li>$x_1$ : poulets couvés ; $x_2$ : poulets achetés poussins ; $x_3$ : pintades ;</li><li>$x_4$ : canards couvés ; $x_5$ : canards achetés canetons ; $x_6$ : dindes.</li></ul>
<h4>2. L’objectif</h4>
<p>Bénéfice = vente − prix du petit : $5-0{,}5$ ; $5-1$ ; $6-0{,}5$ ; $3-0{,}5$ ; $3-1{,}5$ ; $8-0{,}5$.</p>
$$\max\,4{,}5x_1+4x_2+5{,}5x_3+2{,}5x_4+1{,}5x_5+7{,}5x_6$$
<h4>3. Les contraintes, en grammes</h4>
$$\begin{cases}100x_1+100x_2+60x_3+20x_4+20x_5+80x_6\le500\,000\\40x_1+40x_2+40x_3+30x_4+30x_5+80x_6\le300\,000\\10x_1+10x_2+50x_3+80x_4+80x_5+30x_6\le200\,000\\5x_1+5x_2+2x_3+20x_6\le10\,000\\x_1+x_2\le500,\quad x_3\le300,\quad x_4+x_5\le200,\quad x_6\le150\\x_i\ge0\end{cases}$$
<p><b>Les pièges.</b> Convertir les kilos en grammes, et ne pas oublier que la limite de vente porte sur la <b>somme</b> $x_1+x_2$.</p>`},
{n:'Exercice 2 : méthode du grand M et sensibilité',min:70,
e:R`$$\max\,10x+30y+20z\quad\text{s.c.}\begin{cases}5x+2y+z\le90\\2x+y+2z\le120\\x+y+z\ge20\\x,y,z\ge0\end{cases}$$<ol><li>Résoudre avec la méthode du « grand M ».</li><li>Donner la solution et le profit maximal. Est-elle unique ?</li><li>Un produit n’est pas fabriqué : à partir de quel profit marginal le fabriquerait-on ?</li><li>Écrire le dual.</li><li>Résoudre le dual avec les relations de dualité, et vérifier de deux façons.</li><li>On peut ajouter 30 au premier ou au deuxième stock. Que choisir ? Nouvelle solution ?</li><li>La troisième contrainte devient $x+y+z\ge60$. Nouvel optimum ?</li><li>L’objectif devient $20x+50y+20z$. Nouvel optimum ?</li></ol>`,
c:R`<h4>1. Le grand M</h4>
<p>La troisième contrainte est un $\ge$ : $x+y+z-e_3+a_3=20$, et on ajoute $-Ma_3$ à l’objectif. On annule $-M$ dans la ligne $Z$ en ajoutant $M\times$ la ligne de $a_3$ :</p>
$$Z:\quad10+M\quad30+M\quad20+M\quad0\quad0\quad-M\quad0\;\Big|\;20M$$
<p>$y$ entre ($30+M$ est le plus grand). Rapports : $\frac{90}2=45$, $\frac{120}1=120$, $\frac{20}1=20$ : $a_3$ sort. Sa colonne ne sert plus, on la supprime.</p>`+SX(['x','y','z','e1','e2','e3'],['e1','e2','y'],[[3,0,-1,1,0,2,50],[1,0,1,0,1,1,100],[1,1,1,0,0,-1,20]],[-20,0,-10,0,0,30,-600],[[5,0],[2,1]])+R`
<h4>2. La solution</h4>
<p>$(x,y,z)=(0\,;20\,;50)$, $(e_1,e_2,e_3)=(0\,;0\,;50)$. Profit : $30\times20+20\times50=1600$. Les coefficients de $x$, $e_1$, $e_2$ sont tous non nuls : solution unique.</p>
<h4>3. Fabriquer x</h4>
<p>Le coefficient de $x$ est $-\frac{190}3$. Il faut l’augmenter d’au moins $\frac{190}3$ : profit marginal $10+\frac{190}3=\frac{220}3\approx73{,}3$.</p>
<h4>4. Le dual</h4>
<p>On met d’abord tout en $\le$ : $-x-y-z\le-20$.</p>
$$\min\,90u_1+120u_2-20u_3\quad\text{s.c.}\begin{cases}5u_1+2u_2-u_3\ge10\\2u_1+u_2-u_3\ge30\\u_1+2u_2-u_3\ge20\\u_1,u_2,u_3\ge0\end{cases}$$
<h4>5. Solution duale</h4>
<p>$e_3\ne0$ donne $u_3=0$. $y\ne0$ et $z\ne0$ donnent $2u_1+u_2=30$ et $u_1+2u_2=20$. Donc $u=\big(\frac{40}3\,;\frac{10}3\,;0\big)$.</p>
<p>Vérifications : $90\times\frac{40}3+120\times\frac{10}3=1200+400=1600$, et ce sont les opposés des coefficients de $Z$.</p>
<h4>6. Ajouter 30</h4>
<p>$\frac{40}3>\frac{10}3$ : on choisit le premier stock. $e_3=50+30\times\frac13=60$, $z=50-30\times\frac13=40$, $y=20+30\times\frac23=40$. Tout est positif : $(0\,;40\,;40)$ pour un profit de $1600+30\times\frac{40}3=2000$.</p>
<h4>7. Au moins 60</h4>
<p>On relève la contrainte de 40, et $e_3=50>40$ : elle est encore respectée ($20+50=70\ge60$). L’optimum <b>ne change pas</b>.</p>
<h4>8. Nouvel objectif</h4>
<p>On ajoute 10 au coefficient de $x$ et 20 à celui de $y$, puis on annule $y$ avec $L_Z-20L_y$ :</p>`+SX(['x','y','z','e1','e2','e3'],['e3','z','y'],[[[4,3],0,0,[1,3],[1,3],1,50],[[-1,3],0,1,[-1,3],[2,3],0,50],[[8,3],1,0,[2,3],[-1,3],0,20]],[[-320,3],0,0,[-80,3],[10,3],0,-2000],[[4,1]])+R`<p>Nouvel optimum : $(x,y,z)=(0\,;45\,;0)$, avec $e_2=75$ et $e_3=25$. Profit : $50\times45=2250$.</p>`}]};

S.o4={id:'o4',plus:1,src:'Examen de mai 2021, sujet complet, d’après le corrigé officiel.',no,
ex:[
{n:'Exercice 1 : les packs d’alarme',min:60,
e:R`<p>Une entreprise a 1200 alarmes A, 900 détecteurs B et 600 caméras C. Elle vend trois packs :</p>
<ul><li>$P_1$ : un A et un B, marge 15 € ;</li><li>$P_2$ : trois A, un B et deux C, marge 30 € ;</li><li>$P_3$ : un pack $P_2$ et trois B de plus, marge 60 €.</li></ul>
<ol><li>Écrire le programme qui maximise la marge totale.</li><li>Le résoudre par le simplexe.</li><li>Donner la production optimale et la marge. Est-elle unique ?</li></ol><p>Les questions suivantes sont indépendantes et partent du tableau optimal.</p><ol start="4"><li>On propose 10 unités de plus de A, de B ou de C. Laquelle choisir ? Nouvelle solution ?</li><li>Jusqu’où augmenter le stock de A, puis celui de C, en fabriquant toujours les trois packs ?</li><li>Un pack $P_4$ contient deux A, deux B et deux C. À partir de quelle marge est-il intéressant ?</li><li>Écrire le dual.</li><li>Résoudre le dual avec les relations de dualité, et vérifier de deux façons.</li></ol>`,
c:R`<h4>1. Le programme</h4>
<p>$P_3$ contient $3$ A, $1+3=4$ B et $2$ C.</p>
$$\max\,15x_1+30x_2+60x_3\quad\text{s.c.}\begin{cases}x_1+3x_2+3x_3\le1200\\x_1+x_2+4x_3\le900\\2x_2+2x_3\le600\\x_1,x_2,x_3\ge0\end{cases}$$
<h4>2. Le simplexe</h4>`+SX(['x1','x2','x3','e1','e2','e3'],['e1','e2','e3'],[[1,3,3,1,0,0,1200],[1,1,4,0,1,0,900],[0,2,2,0,0,1,600]],[15,30,60,0,0,0,0],[[2,1],[1,2],[0,0]])+R`
<h4>3. La production</h4>
<p>$(x_1,x_2,x_3)=(300\,;200\,;100)$. Marge : $15\times300+30\times200+60\times100=16\,500$ €. Les écarts sont nuls : tout le stock est utilisé. Les coefficients de $e_1,e_2,e_3$ sont strictement négatifs : solution unique.</p>
<h4>4. Dix unités de plus</h4>
<p>On choisit B, car $10>5>\frac52$. Avec la colonne de $e_2$ : $x_1=300$, $x_3=100+\frac{10}3=\frac{310}3$, $x_2=200-\frac{10}3=\frac{590}3$. Marge : $16\,500+100=16\,600$ €.</p>
<h4>5. Les seuils</h4>
<ul><li><b>A</b> (colonne de $e_1$) : $x_1=300+s$, $x_3=100-\frac s3$, $x_2=200+\frac s3$. Il faut $s<300$ : le stock de A peut monter jusqu’à 1500.</li><li><b>C</b> (colonne de $e_3$) : $x_1=300-\frac32s$, les deux autres augmentent. Il faut $s<200$ : le stock de C peut monter jusqu’à 800.</li></ul>
<h4>6. Le pack P4</h4>
<p>Les composants utilisés valent $2\times5+2\times10+2\times\frac52=35$. La marge de $P_4$ doit dépasser <b>35 €</b>.</p>
<h4>7. Le dual</h4>
$$\min\,1200u_1+900u_2+600u_3\quad\text{s.c.}\begin{cases}u_1+u_2\ge15\\3u_1+u_2+2u_3\ge30\\3u_1+4u_2+2u_3\ge60\\u_1,u_2,u_3\ge0\end{cases}$$
<h4>8. Solution duale</h4>
<p>Les trois $x_i$ sont non nuls : trois égalités. La troisième moins la deuxième : $3u_2=30$, donc $u_2=10$, $u_1=5$, puis $u_3=\frac{30-15-10}2=\frac52$.</p>
<p>Vérifications : $1200\times5+900\times10+600\times\frac52=16\,500$, et ce sont les opposés des coefficients de $Z$.</p>`},
{n:'Exercice 2 : résolution graphique',min:30,
e:R`<p>Pour chaque programme, dessiner le domaine et dire dans quel cas on est : pas de solution admissible, pas de solution optimale, une seule solution admissible, une seule solution optimale, ou une infinité de solutions optimales. Répondre pour l’objectif demandé, puis pour l’objectif contraire (min au lieu de max, ou l’inverse). Toutes les variables sont $\ge0$.</p>
<ol><li>$\max\,3x_1+5x_2$ avec $x_1+x_2\le4$ et $x_1\ge5$.</li><li>$\max\,3x_1+5x_2$ avec $x_2\le4$ et $x_1+x_2\ge5$.</li><li>$\min\,5x_1+5x_2$ avec $x_1+x_2\ge2$ et $x_2\le3$.</li><li>$\min\,3x_1+5x_2$ avec $x_1+x_2\le2$, $x_1\ge1$ et $x_2\ge1$.</li></ol>`,
c:R`<p><b>1.</b> $x_1\ge5$ et $x_1+x_2\le4$ sont incompatibles : <b>pas de solution admissible</b>, ni pour le max, ni pour le min.</p>
<p><b>2.</b> Le domaine s’étend à l’infini vers la droite. Max : <b>pas de solution optimale</b>, l’objectif est non borné. Min : <b>une seule solution</b>, on compare les sommets $(5,0)$ qui donne 15 et $(1,4)$ qui donne 23. C’est $(5,0)$, valeur 15.</p>
<p><b>3.</b> L’objectif vaut $5(x_1+x_2)$, parallèle à la droite $x_1+x_2=2$. Min : <b>une infinité de solutions</b>, tout le segment de $(0,2)$ à $(2,0)$, valeur 10. Max : <b>pas de solution optimale</b>, non borné.</p>
<p><b>4.</b> $x_1\ge1$, $x_2\ge1$ et $x_1+x_2\le2$ imposent $x_1=x_2=1$ : <b>une seule solution admissible</b>, $(1,1)$. Le min et le max valent tous les deux 8.</p>`}]};

S.o5={id:'o5',plus:1,sans:1,src:'Examen de mai 2022, sujet complet, 1 h 30, calculatrice autorisée. D’après le corrigé officiel ; deux erreurs de frappe y sont corrigées.',no,
ex:[
{n:'Exercice 1 : le camion de crêpes',min:80,
e:R`<p>Un crêpier utilise quatre ingrédients. Quantités par crêpe :</p>
<div class="tw"><table><tr><th></th><th>$I_1$ (pâte)</th><th>$I_2$</th><th>$I_3$</th><th>$I_4$</th><th>Prix de vente</th></tr><tr><td>$C_1$</td><td>1</td><td>2</td><td>3</td><td>1</td><td>9 €</td></tr><tr><td>$C_2$</td><td>1</td><td>3</td><td>3</td><td>2</td><td>12 €</td></tr><tr><td>$C_3$</td><td>1</td><td>1</td><td>2</td><td>2</td><td>6,25 €</td></tr><tr><td>Coût unitaire</td><td>0,25 €</td><td>0,50 €</td><td>0,75 €</td><td>0,50 €</td><td></td></tr><tr><td>Stock</td><td>100</td><td>150</td><td>210</td><td>140</td><td></td></tr></table></div>
<ol><li>Écrire le programme qui maximise la marge totale.</li><li>Le résoudre par le simplexe.</li><li>Donner la production et la marge optimales. Est-ce unique ?</li></ol><p>Les questions suivantes sont indépendantes et partent du tableau optimal.</p><ol start="4"><li>On propose 10 unités de plus d’un ingrédient. Lequel choisir ? Nouvelle solution ?</li><li>Une crêpe $C_4$ demande 1 $I_1$, 3 $I_2$, 2 $I_3$ et 2 $I_4$. À partir de quel prix de vente la produire ?</li><li>Écrire le dual.</li><li>Résoudre le dual avec les relations de dualité, et vérifier de deux façons.</li></ol>`,
c:R`<h4>1. Les marges, puis le programme</h4>
<ul><li>$C_1$ : $9-(0{,}25+1+2{,}25+0{,}5)=5$ € ;</li><li>$C_2$ : $12-(0{,}25+1{,}5+2{,}25+1)=7$ € ;</li><li>$C_3$ : $6{,}25-(0{,}25+0{,}5+1{,}5+1)=3$ €.</li></ul>
$$\max\,5x_1+7x_2+3x_3\quad\text{s.c.}\begin{cases}x_1+x_2+x_3\le100\\2x_1+3x_2+x_3\le150\\3x_1+3x_2+2x_3\le210\\x_1+2x_2+2x_3\le140\\x_1,x_2,x_3\ge0\end{cases}$$
<h4>2. Le simplexe</h4>`+SX(['x1','x2','x3','e1','e2','e3','e4'],['e1','e2','e3','e4'],[[1,1,1,1,0,0,0,100],[2,3,1,0,1,0,0,150],[3,3,2,0,0,1,0,210],[1,2,2,0,0,0,1,140]],[5,7,3,0,0,0,0,0],[[1,1],[2,3],[0,2]])+R`
<h4>3. La production</h4>
<p>$(x_1,x_2,x_3)=(24\,;22\,;36)$. Marge : $5\times24+7\times22+3\times36=382$ €. Il reste $e_1=18$ unités de pâte, tout le reste est utilisé. Les coefficients de $e_2,e_3,e_4$ sont strictement négatifs : solution unique.</p>
<h4>4. Dix unités de plus</h4>
<p>On choisit $I_2$ : $\frac95>\frac25>\frac15$. Avec la colonne de $e_2$ : $e_1=20$, $x_2=30$, $x_1=20$, $x_3=30$. Tout est positif. Marge : $382+18=400$ €.</p>
<h4>5. La crêpe C4</h4>
<p>Les ingrédients utilisés valent, en marge perdue ailleurs, $1\times0+3\times\frac95+2\times\frac25+2\times\frac15=6{,}60$ €. Ils coûtent $0{,}25+1{,}5+1{,}5+1=4{,}25$ €. Prix minimal : $6{,}60+4{,}25=\mathbf{10{,}85}$ €.</p>
<h4>6. Le dual</h4>
$$\min\,100u_1+150u_2+210u_3+140u_4\quad\text{s.c.}\begin{cases}u_1+2u_2+3u_3+u_4\ge5\\u_1+3u_2+3u_3+2u_4\ge7\\u_1+u_2+2u_3+2u_4\ge3\\u_i\ge0\end{cases}$$
<h4>7. Solution duale</h4>
<p>$e_1\ne0$ donne $u_1=0$. Les trois $x_i$ sont non nuls : trois égalités, d’où $u=\big(0\,;\frac95\,;\frac25\,;\frac15\big)$.</p>
<p>Vérifications : $150\times\frac95+210\times\frac25+140\times\frac15=270+84+28=382$, et ce sont les opposés des coefficients de $Z$.</p>`},
{n:'Exercice 2 : modéliser un achat d’eau',min:40,
e:R`<p>Un syndicat achète de l’eau. Le débit est fixé pour chaque trimestre : trimestre 1 = été (juillet à septembre), trimestres 2, 3 et 4 = hiver.</p>
<ul><li>Débit entre 30 et 50 m³/h l’été, entre 30 et 130 m³/h l’hiver.</li><li>Pour les trimestres 3 et 4, le syndicat se limite à 70 m³/h.</li><li>Part fixe, par m³/h souscrit et par trimestre : 1050 € l’été, 750 € l’hiver.</li><li>Part variable : 1,95 €/m³ l’été, 1,40 €/m³ l’hiver.</li><li>Un trimestre compte 3 mois de 30 jours de 24 h.</li><li>Au plus 648 000 m³ dans l’année.</li></ul>
<p>Construire le programme d’optimisation, avec $x_i$ le débit du trimestre $i$ en m³/h. Ne pas le résoudre.</p>`,
c:R`<h4>1. Du débit au volume</h4>
<p>Un trimestre dure $24\times30\times3=2160$ h. Un débit $x_i$ donne un volume de $2160x_i$ m³.</p>
<h4>2. L’objectif</h4>
<ul><li>Été : $1050x_1+1{,}95\times2160x_1=5262x_1$.</li><li>Hiver : $750x_i+1{,}40\times2160x_i=3774x_i$.</li></ul>
<h4>3. Le programme</h4>
$$\min\,5262x_1+3774x_2+3774x_3+3774x_4\quad\text{s.c.}\begin{cases}30\le x_1\le50\\30\le x_2\le130\\30\le x_3\le70\\30\le x_4\le70\\2160(x_1+x_2+x_3+x_4)\le648\,000\end{cases}$$
<p>La dernière contrainte s’écrit aussi $x_1+x_2+x_3+x_4\le300$.</p>
<p><b>Le piège.</b> La part fixe est en € par m³/h, la part variable en € par m³ : seule la deuxième se multiplie par les heures.</p>`}]};

S.o6={id:'o6',plus:1,sans:1,src:'Examen de janvier 2025, sujet complet, 1 h 30, calculatrice autorisée. Tu l’as déjà travaillé avec le corrigé le 30 décembre : ici, fais-le en temps réel. Les 30 minutes restantes servent à corriger.',no,
ex:[{...S.o2.ex[0]},{...S.o2.ex[1]}]};

S.o8={id:'o8',plus:1,src:'Fascicule de TD, volet 3, exercice 8 (questions 1 à 5). Le fascicule n’a pas de corrigé : il est de moi, vérifié par ordinateur.',no,
ex:[{n:'La lanoline et la glycérine',min:30,
e:R`<p>Un cycle de fabrication demande au moins 120 g de lanoline et 90 g de glycérine. Trois fournisseurs vendent des lots :</p>
<div class="tw"><table><tr><th>Fournisseur</th><th>Prix du lot</th><th>Lanoline</th><th>Glycérine</th></tr><tr><td>F1</td><td>120</td><td>6 g</td><td>2 g</td></tr><tr><td>F2</td><td>132</td><td>6 g</td><td>4 g</td></tr><tr><td>F3</td><td>60</td><td>2 g</td><td>2 g</td></tr></table></div>
<ol><li>Écrire le programme qui minimise le prix d’achat.</li><li>Pourquoi ne peut-on pas le résoudre directement par le simplexe ?</li><li>Écrire le dual, le résoudre graphiquement, et en déduire la solution du primal.</li><li>À quel prix maximum acheter 1 gramme de lanoline de plus ?</li><li>Que coûterait 1 gramme de glycérine nécessaire en plus ?</li></ol>`,
c:R`<h4>1. Le primal</h4>
$$\min\,120x_1+132x_2+60x_3\quad\text{s.c.}\begin{cases}6x_1+6x_2+2x_3\ge120\\2x_1+4x_2+2x_3\ge90\\x_1,x_2,x_3\ge0\end{cases}$$
<h4>2. Pourquoi pas directement</h4>
<p>Avec des $\ge$, la solution nulle n’est pas réalisable (0 g ne suffit pas) : il n’y a pas de base de départ évidente. Et il a trois variables, donc pas de graphique. Le dual, lui, n’en a que deux.</p>
<h4>3. Le dual</h4>
$$\max\,120u_1+90u_2\quad\text{s.c.}\begin{cases}6u_1+2u_2\le120\\6u_1+4u_2\le132\\2u_1+2u_2\le60\\u_1,u_2\ge0\end{cases}$$
<p>On calcule l’objectif aux sommets du domaine :</p>
<div class="tw"><table><tr><th>Sommet</th><th>$(0\,;0)$</th><th>$(20\,;0)$</th><th>$(18\,;6)$</th><th>$(6\,;24)$</th><th>$(0\,;30)$</th></tr><tr><td>Valeur</td><td>0</td><td>2400</td><td>2700</td><td><b>2880</b></td><td>2700</td></tr></table></div>
<p>Optimum : $u=(6\,;24)$. On revient au primal :</p>
<ul><li>première contrainte duale : $36+48=84<120$, pas saturée, donc $x_1=0$ ;</li><li>$u_1\ne0$ et $u_2\ne0$ : les deux contraintes du primal sont saturées, $6x_2+2x_3=120$ et $4x_2+2x_3=90$.</li></ul>
<p>On soustrait : $x_2=15$, puis $x_3=15$. Prix : $132\times15+60\times15=2880$. C’est bien la valeur du dual.</p>
<h4>4. La lanoline</h4>
<p>$u_1=6$ : au plus <b>6</b> par gramme. Au-delà, il vaut mieux acheter des lots.</p>
<h4>5. La glycérine</h4>
<p>$u_2=24$ : le coût total augmente de <b>24</b>, tant que la base ne change pas.</p>`}]};
}
