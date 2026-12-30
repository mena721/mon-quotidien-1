/* Exercices des séances qui n'avaient que leur titre : Calcul des structures. Voir ex-methodes.js pour le format. */
if(window.JOURS_S){
const S=window.JOURS_S,R=String.raw,P=window.POUTRE,F='stroke="var(--c,currentColor)"';
const nb=v=>String(+v.toFixed(2)).replace('.',',').replace('-','−');
/* diagrammes : L longueur, c = coupures, T et M fonctions de x, tv et mv = valeurs à écrire [x, valeur, dx] */
const DG=(L,c,T,M,tv,mv,u='')=>{const X=x=>30+x/L*250,e=1e-6;let g='';const pl=(f,y0,h,v,n)=>{let lo=0,hi=0,pts=[];for(let i=0;i<c.length-1;i++)for(let k=0;k<=40;k++){const x=c[i]+(c[i+1]-c[i])*k/40,xx=Math.min(c[i+1]-e,Math.max(c[i]+e,x)),y=f(xx);lo=Math.min(lo,y);hi=Math.max(hi,y);pts.push([x,y])}
  const k=h/(hi-lo),Y=y=>y0+(hi-y)*k;g+=`<path d="M${X(0)} ${Y(0)}L${pts.map(([x,y])=>X(x).toFixed(1)+' '+Y(y).toFixed(1)).join('L')}L${X(L)} ${Y(0)}Z" fill="currentColor" fill-opacity=".08" ${F} stroke-width="1.7"/><path d="M${X(0)} ${Y(0)}H${X(L)}" stroke="currentColor" stroke-width=".8"/><text x="4" y="${y0+4}">${n}</text>`;for(const[x,y,dx=0,dy=0]of v)g+=`<text x="${X(x)+dx}" y="${Y(y)+(y<0?12:-4)+dy}" text-anchor="middle">${nb(y)}</text>`};
  pl(T,20,62,tv,'T');pl(M,118,70,mv,'M');return`<svg viewBox="0 0 300 210" role="img" aria-label="Diagrammes de l’effort tranchant et du moment fléchissant"><g fill="currentColor" font-size="11" stroke="none">${g}</g></svg>`};
const ARBRE=`<svg viewBox="0 0 300 118" role="img" aria-label="Arbre à épaulements tiré par une force F à chaque bout"><g fill="none" stroke="currentColor" stroke-width="1.6"><path d="M50 42H92Q96 42 96 34H204Q204 42 208 42H250V72H208Q204 72 204 80H96Q96 72 92 72H50Z"/><path d="M36 57H264" stroke-width=".7" stroke-dasharray="9 3 2 3"/><path ${F} d="M50 57H16m8 -5l-8 5l8 5M250 57h34m-8 -5l8 5l-8 5" stroke-width="1.8"/><path d="M50 26H96M96 26H204M204 26H250M50 22v8M96 22v8M204 22v8M250 22v8" stroke-width=".7"/></g><g fill="currentColor" font-size="10.5" text-anchor="middle"><text x="73" y="18">50 mm</text><text x="150" y="18">250 mm</text><text x="227" y="18">50 mm</text><text x="22" y="48">F</text><text x="278" y="48">F</text><text x="72" y="92">section 1, d</text><text x="150" y="98">section 2, D</text></g></svg>`;
const ABAQUE=(()=>{const X=v=>40+v/.3*220,Y=k=>14+(2.6-k)*110,p=[[.047,2.6],[.05,2.5],[.0625,2.28],[.075,2.12],[.0875,2],[.1,1.9],[.125,1.78],[.15,1.68],[.175,1.61],[.2,1.55],[.225,1.49],[.25,1.46],[.275,1.44],[.3,1.42]];let g='';for(let i=0;i<=12;i++)g+=`<path class="g" stroke="currentColor" stroke-opacity=".3" stroke-width=".7" d="M${X(i*.025)} ${Y(2.6)}V${Y(1.2)}"/>`+(i%2?'':`<text x="${X(i*.025)}" y="${Y(1.2)+14}">${nb(i*.025)}</text>`);for(let k=12;k<=26;k+=2)g+=`<path class="g" stroke="currentColor" stroke-opacity=".3" stroke-width=".7" d="M40 ${Y(k/10)}H260"/><text x="26" y="${Y(k/10)+4}">${nb(k/10)}</text>`;
  return`<svg viewBox="0 0 300 200" role="img" aria-label="Abaque : Kt en fonction de r sur d, pour D sur d égal à 1,5"><g fill="currentColor" font-size="10" text-anchor="middle" stroke="none">${g}<path d="M${p.map(([a,b])=>X(a).toFixed(1)+' '+Y(b).toFixed(1)).join('L')}" fill="none" ${F} stroke-width="1.9"/><text x="190" y="60">D/d = 1,5</text><text x="276" y="${Y(1.2)+4}">r/d</text><text x="26" y="6">Kt</text></g></svg>`})();
const TE=`<svg viewBox="0 0 300 150" role="img" aria-label="Section en T : semelle de 6t sur 2t en haut, âme d’épaisseur t, hauteur totale 10t"><path d="M110 24H182V48H152V144H140V48H110Z" fill="currentColor" fill-opacity=".08" stroke="currentColor" stroke-width="1.6"/><g fill="none" stroke="currentColor" stroke-width=".7"><path d="M110 14H182M110 10v8M182 10v8M194 24V48M190 24h8M190 48h8M222 24V144M218 24h8M218 144h8M140 120h-14M152 120h14"/></g><g fill="currentColor" font-size="11" text-anchor="middle"><text x="146" y="9">6t</text><text x="207" y="40">2t</text><text x="238" y="88">10t</text><text x="119" y="124">t</text></g></svg>`;
const PORT=`<svg viewBox="0 0 300 160" role="img" aria-label="Portique : A articulé en bas à gauche, B en haut, C sur appui à rouleau"><path d="M50 128L150 60H250" fill="none" stroke="currentColor" stroke-width="4"/><path d="M150 34H250M150 34V56m-4 -6l4 6l4 -6M175 34V56m-4 -6l4 6l4 -6M200 34V56m-4 -6l4 6l4 -6M225 34V56m-4 -6l4 6l4 -6M250 34V56m-4 -6l4 6l4 -6" fill="none" ${F} stroke-width="1.8"/><g fill="none" stroke="currentColor" stroke-width="1.6"><path d="M50 131l-8 13h16zM250 64l-8 13h16z"/><circle cx="246" cy="81" r="3"/><circle cx="254" cy="81" r="3"/><path d="M36 146h28M238 86h24"/></g><g fill="none" stroke="currentColor" stroke-width=".7"><path d="M50 152H150M150 152H250M50 148v8M150 148v8M250 148v8M276 60V128M272 60h8M272 128h8"/></g><g fill="currentColor" font-size="11.5" text-anchor="middle"><text x="36" y="124" font-weight="700">A</text><text x="140" y="54" font-weight="700">B</text><text x="263" y="56" font-weight="700">C</text><text x="200" y="27">q = 5 kN/m</text><text x="100" y="148">L</text><text x="200" y="148">L</text><text x="286" y="98">L</text></g></svg>`;
const SECT=`<svg viewBox="0 0 300 178" role="img" aria-label="Rectangle de 80 par 60 mm, sans un quart de disque de rayon 30 en haut à gauche ni un triangle de 40 par 30 en bas à droite"><path d="M70 150V90A60 60 0 0 0 130 30H230V90L150 150Z" fill="currentColor" fill-opacity=".08" stroke="currentColor" stroke-width="1.6"/><g fill="none" stroke="currentColor" stroke-width=".7"><path d="M70 90V14M70 30H130M150 150H262" stroke-dasharray="5 3"/><path d="M66 22l4 -9l4 9M254 146l9 4l-9 4M70 164H150M150 164H230M70 160v8M150 160v8M230 160v8M246 30V90M246 90V150M242 30h8M242 90h8M242 150h8M70 30L112 72"/></g><g fill="currentColor" font-size="11" text-anchor="middle"><text x="58" y="156">O</text><text x="82" y="14">y</text><text x="272" y="154">x</text><text x="110" y="177">40 mm</text><text x="190" y="177">40 mm</text><text x="268" y="64">30 mm</text><text x="268" y="124">30 mm</text><text x="104" y="48">30 mm</text></g></svg>`;

S.s2b={id:'s2b',plus:1,src:'Examen de janvier 2026, exercices 2 et 3, d’après le corrigé officiel, puis les exercices 2 et 3 de ton TD1. Le TD1 n’a pas de corrigé : les calculs sont de moi, refaits par ordinateur. L’abaque et les figures sont redessinés d’après tes sujets.',
no:R`<ul>
<li><b>Traction</b> : $\sigma=\dfrac FS$, $\Delta L=\dfrac{\sigma L}E$. Disque plein : $S=\dfrac{\pi d^2}4$.</li>
<li><b>Coefficient de sécurité $s$</b> : $\sigma\le\dfrac{\sigma_e}s$, donc $\sigma_e\ge s\,\sigma$.</li>
<li><b>Concentration de contraintes</b> : $\sigma_{max}=K_t\,\sigma_{nom}$, avec $\sigma_{nom}$ dans la <b>petite</b> section.</li>
<li><b>Centre de gravité</b> d’une section découpée : $x_G=\dfrac{\sum\pm A_ix_i}{\sum\pm A_i}$, avec un signe moins pour ce qu’on enlève.</li>
<li><b>Huygens</b> : $I_{O}=I_G+A\,d^2$. Quart de disque de rayon $R$ : $G$ est à $\dfrac{4R}{3\pi}$ de chaque bord droit, et $I=\dfrac{\pi R^4}{16}$ autour d’un bord droit.</li>
</ul>`,
ex:[
EXR('s2a',2,{n:'Examen 2026, exercice 2 : la vis (4 points)',min:12}),
{n:'Examen 2026, exercice 3 : l’arbre à épaulements (4 points)',min:13,
e:R`<p>Un arbre à épaulements est tiré par une force $F=2000$ N à chaque bout. On donne $d=20$ mm, $D=30$ mm et un rayon de congé $r=2$ mm.</p>`+ARBRE+R`<ol><li>Calculer la contrainte $\sigma_1$ dans la section 1.</li><li>Calculer la contrainte $\sigma_2$ dans la section 2.</li><li>Calculer la contrainte maximale dans l’arbre, avec l’abaque.</li></ol>`+ABAQUE,
c:R`<h4>1. Dans la petite section</h4>
$$S_1=\frac{\pi\times20^2}4=314{,}16\text{ mm}^2,\qquad\sigma_1=\frac{2000}{314{,}16}=6{,}37\text{ MPa}$$
<h4>2. Dans la grande section</h4>
$$S_2=\frac{\pi\times30^2}4=706{,}86\text{ mm}^2,\qquad\sigma_2=\frac{2000}{706{,}86}=2{,}83\text{ MPa}$$
<h4>3. Au changement de section</h4>
<p>On calcule les deux rapports de l’abaque : $\dfrac Dd=1{,}5$ et $\dfrac rd=\dfrac2{20}=0{,}1$. On lit $K_t\approx1{,}9$.</p>
$$\sigma_{max}=K_t\,\sigma_1=1{,}9\times6{,}37=12{,}1\text{ MPa}$$
<p><b>Le piège.</b> On multiplie la contrainte de la <b>petite</b> section, pas celle de la grande.</p>`},
{n:'TD1, exercice 2 : le portique',min:15,
e:R`<p>On donne $q=5$ kN/m et $L=2$ m. $A$ est une articulation, $C$ un appui à rouleau.</p>`+PORT+R`<ol><li>Quel est le degré d’hyperstaticité de la structure ?</li><li>Déterminer les réactions aux appuis.</li></ol>`,
c:R`<h4>1. Le degré</h4>
<p>Inconnues : $R_{Ax}$ et $R_{Ay}$ pour l’articulation, $R_{Cy}$ pour le rouleau, soit 3. Équations d’équilibre dans le plan : 3. Le degré est $3-3=0$ : la structure est <b>isostatique</b>.</p>
<h4>2. Les réactions</h4>
<p>La charge vaut $qL=10$ kN, appliquée au milieu de $BC$, à $2+1=3$ m de $A$. $C$ est à $2L=4$ m de $A$.</p>
<ul><li>Horizontal : $R_{Ax}=0$.</li><li>Moments en $A$ : $4R_{Cy}=10\times3$, donc $R_{Cy}=7{,}5$ kN.</li><li>Vertical : $R_{Ay}=10-7{,}5=2{,}5$ kN.</li></ul>
<p>Toutes les réactions sont vers le haut. La hauteur $L$ ne sert pas : il n’y a aucune force horizontale.</p>`},
{n:'TD1, exercice 3 : une section découpée',min:20,
e:R`<p>Calculer le centre de gravité de cette section, puis ses moments quadratiques autour des axes $(O,x)$ et $(O,y)$.</p>`+SECT,
c:R`<h4>1. Découper</h4>
<p>On prend le rectangle plein $80\times60$, et on <b>enlève</b> le quart de disque et le triangle.</p>
<table><tr><th>Morceau</th><th>Aire (mm²)</th><th>$x_i$ (mm)</th><th>$y_i$ (mm)</th></tr>
<tr><td>Rectangle</td><td>4800</td><td>40</td><td>30</td></tr>
<tr><td>Quart de disque (−)</td><td>706,86</td><td>12,73</td><td>60 − 12,73 = 47,27</td></tr>
<tr><td>Triangle (−)</td><td>600</td><td>40 + ⅔ × 40 = 66,67</td><td>⅓ × 30 = 10</td></tr></table>
<p>Avec $\dfrac{4R}{3\pi}=\dfrac{120}{3\pi}=12{,}73$ mm. L’aire totale est $A=4800-706{,}86-600=3493{,}14$ mm².</p>
<h4>2. Centre de gravité</h4>
$$x_G=\frac{4800\times40-706{,}86\times12{,}73-600\times66{,}67}{3493{,}14}=40{,}9\text{ mm}$$
$$y_G=\frac{4800\times30-706{,}86\times47{,}27-600\times10}{3493{,}14}=29{,}9\text{ mm}$$
<h4>3. Autour de (O, x)</h4>
<ul><li>Rectangle : $\dfrac{bh^3}3=\dfrac{80\times60^3}3=5{,}76\cdot10^6$ mm⁴.</li>
<li>Quart de disque : autour de son bord droit $y=60$, $\dfrac{\pi R^4}{16}=159\,043$. On revient à son centre de gravité, puis on va en $O$ : $159\,043-706{,}86\times12{,}73^2+706{,}86\times47{,}27^2=1{,}624\cdot10^6$ mm⁴.</li>
<li>Triangle : sa base de 40 mm est sur $(O,x)$ : $\dfrac{bh^3}{12}=\dfrac{40\times30^3}{12}=90\,000$ mm⁴.</li></ul>
$$I_{Ox}=(5{,}76-1{,}624-0{,}09)\cdot10^6=4{,}05\cdot10^6\text{ mm}^4$$
<h4>4. Autour de (O, y)</h4>
<ul><li>Rectangle : $\dfrac{60\times80^3}3=10{,}24\cdot10^6$ mm⁴.</li>
<li>Quart de disque : son bord droit est sur $(O,y)$, donc directement $159\,043$ mm⁴.</li>
<li>Triangle, avec Huygens : $\dfrac{30\times40^3}{36}+600\times66{,}67^2=2{,}72\cdot10^6$ mm⁴.</li></ul>
$$I_{Oy}=(10{,}24-0{,}159-2{,}72)\cdot10^6=7{,}36\cdot10^6\text{ mm}^4$$
<p><b>Le piège.</b> Avec Huygens, on passe toujours par le centre de gravité. On ne va jamais directement d’un axe quelconque à un autre.</p>`}]};

S.s3={id:'s3',plus:1,src:'TD3 (simulation avec le logiciel RDM7). Ici, tu fais la partie théorique à la main : c’est elle qui sert à l’examen, et le TD demande de la comparer au logiciel. Calculs de moi, refaits par ordinateur. Dans l’exercice 1, le sujet donne un diamètre de 10 mm : les contraintes trouvées sont énormes, c’est le sujet qui est ainsi.',
no:R`<ul>
<li><b>Effort tranchant</b> (signe de ton cours) : $T$ = forces vers le bas − forces vers le haut, à gauche de la coupe.</li>
<li><b>Moment fléchissant</b> : force × distance à la coupe, $+$ vers le haut, $-$ vers le bas. Et $T=-\dfrac{dM_f}{dx}$.</li>
<li><b>Point le plus sollicité</b> : là où $|M_f|$ est maximal.</li>
<li><b>Contrainte</b> : $\sigma=\dfrac{|M_f|\,y}I$. Disque plein : $I=\dfrac{\pi d^4}{64}$, donc $\sigma_{max}=\dfrac{32\,|M_f|}{\pi d^3}$.</li>
<li><b>Unités</b> : 1 daN = 10 N ; 1 kN·m = $10^6$ N·mm.</li></ul>`,
ex:[
{n:'Exercice 1, cas (a) : poutre avec un porte-à-faux',min:22,
e:R`<p>Poutre en acier de section circulaire, $d=10$ mm. Elle repose sur deux appuis $A$ et $B$ et porte 20 kN/m sur toute sa longueur.</p>`+P(8,{ap:[0,5],Q:[[0,8,'20 kN/m']],pts:[[0,'A'],[5,'B'],[8,'C']]})+R`<ol><li>Calculer les réactions en $A$ et $B$.</li><li>Donner $T(x)$ et $M_f(x)$, et tracer les diagrammes.</li><li>Quel est le point le plus sollicité ?</li><li>Calculer la contrainte normale maximale en ce point.</li></ol>`,
c:R`<h4>1. Réactions</h4>
<p>Charge totale : $20\times8=160$ kN, au milieu, à 4 m de $A$. Moments en $A$ : $5R_B=160\times4$, donc $R_B=128$ kN. Vertical : $R_A=160-128=32$ kN.</p>
<h4>2. Efforts</h4>
<p><b>De A à B</b> ($0<x<5$) :</p>$$T=20x-32,\qquad M_f=32x-10x^2$$
<p><b>De B à C</b> ($5<x<8$), le plus simple est de regarder à droite, où il reste une longueur $8-x$ :</p>$$T=20x-160,\qquad M_f=-10(8-x)^2$$
<ul><li>$T$ s’annule en $x=1{,}6$ m : $M_f=32\times1{,}6-10\times1{,}6^2=25{,}6$ kN·m.</li><li>En $B$ : $M_f=160-250=-90$ kN·m, et de l’autre côté $-10\times3^2=-90$. Ça se raccorde.</li></ul>`
+DG(8,[0,5,8],x=>x<5?20*x-32:20*x-160,x=>x<5?32*x-10*x*x:-10*(8-x)**2,[[0,-32,10],[5,68,-8],[5,-60,14]],[[1.6,25.6],[5,-90]])+R`
<h4>3. Le point le plus sollicité</h4>
<p>On compare en valeur absolue : $90>25{,}6$. C’est <b>l’appui $B$</b>.</p>
<h4>4. La contrainte</h4>
$$\sigma_{max}=\frac{32\times90\cdot10^6}{\pi\times10^3}\approx917\,000\text{ MPa}$$
<p>L’acier casse vers 400 MPa : une tige de 10 mm ne tiendrait jamais. Avec $d=100$ mm, on divise par 1000 et on trouve 917 MPa.</p>
<p><b>Le piège.</b> Ne prends pas le premier endroit où $T=0$. Sur un porte-à-faux, le plus grand moment est souvent sur l’appui.</p>`},
{n:'Exercice 1, cas (b) : poutre encastrée',min:16,
e:R`<p>Même section, $d=10$ mm. La poutre est encastrée en $A$, porte 1500 daN/m sur toute sa longueur, et une force de 5 kN en $B$.</p>`+P(3.85,{enc:1,Q:[[0,3.85,'15 kN/m']],P:[[3.85,'5 kN']],pts:[[0,'A'],[3.85,'B']]})+R`<ol><li>Convertir la charge en kN/m et calculer les réactions en $A$.</li><li>Donner $T(x)$ et $M_f(x)$.</li><li>Trouver le point le plus sollicité et la contrainte maximale.</li></ol>`,
c:R`<h4>1. Réactions</h4>
<p>1500 daN/m = 15 000 N/m = 15 kN/m. La charge totale vaut $15\times3{,}85=57{,}75$ kN, à $1{,}925$ m de $A$.</p>
$$R_A=57{,}75+5=62{,}75\text{ kN},\qquad M_A=57{,}75\times1{,}925+5\times3{,}85=130{,}4\text{ kN·m}$$
<h4>2. Efforts</h4>
<p>On regarde à droite de la coupe : il reste une longueur $3{,}85-x$, et la force de 5 kN au bout.</p>
$$T=-15(3{,}85-x)-5,\qquad M_f=-\frac{15(3{,}85-x)^2}2-5(3{,}85-x)$$
<p>En $x=0$ : $T=-62{,}75$ kN et $M_f=-130{,}4$ kN·m, l’opposé des réactions. En $B$ : $M_f=0$.</p>`+DG(3.85,[0,3.85],x=>-15*(3.85-x)-5,x=>-7.5*(3.85-x)**2-5*(3.85-x),[[0,-62.75,16],[3.85,-5,-4]],[[0,-130.42,18]])+R`
<h4>3. Contrainte</h4>
<p>Le point le plus sollicité est <b>l’encastrement</b>.</p>
$$\sigma_{max}=\frac{32\times130{,}4\cdot10^6}{\pi\times10^3}\approx1{,}33\cdot10^6\text{ MPa}$$
<p>Même remarque qu’au cas (a) : le diamètre du sujet n’est pas réaliste.</p>`},
{n:'Exercice 2 : section en T',min:22,
e:R`<p>Une poutre de longueur $L=1$ m est encastrée en $A$. Sa section est un T, avec $t=10$ mm. Elle porte 1000 daN/m vers le bas sur toute sa longueur. $E=200$ GPa.</p>`+TE+R`<ol><li>Donner les réactions à l’encastrement.</li><li>Où est le point le plus sollicité ? Que valent $T$ et $M_f$ ?</li><li>Trouver le centre de gravité de la section et son moment quadratique $I_{Gz}$.</li><li>Calculer la contrainte maximale en traction et en compression.</li></ol>`,
c:R`<h4>1. Réactions</h4>
<p>1000 daN/m = 10 kN/m. $R_A=10\times1=10$ kN et $M_A=10\times0{,}5=5$ kN·m.</p>
<h4>2. Le point le plus sollicité</h4>
<p>L’encastrement : $|T|=10$ kN, $|M_f|=\dfrac{pL^2}2=5$ kN·m.</p>
<h4>3. La section</h4>
<p>On coupe en deux rectangles et on mesure les hauteurs depuis le bas.</p>
<table><tr><th>Morceau</th><th>Aire (mm²)</th><th>Hauteur du centre (mm)</th></tr><tr><td>Semelle 60 × 20</td><td>1200</td><td>90</td></tr><tr><td>Âme 10 × 80</td><td>800</td><td>40</td></tr></table>
$$y_G=\frac{1200\times90+800\times40}{2000}=70\text{ mm}$$
<p>On applique Huygens à chaque rectangle, à 20 mm et 30 mm de $G$ :</p>
$$I_{Gz}=\frac{60\times20^3}{12}+1200\times20^2+\frac{10\times80^3}{12}+800\times30^2=1{,}667\cdot10^6\text{ mm}^4$$
<h4>4. Les contraintes</h4>
<p>$G$ n’est pas au milieu : la fibre du haut est à 30 mm, celle du bas à 70 mm. La charge tire la poutre vers le bas, donc à l’encastrement le <b>haut est tendu</b> et le bas comprimé.</p>
$$\sigma_{haut}=\frac{5\cdot10^6\times30}{1{,}667\cdot10^6}=90\text{ MPa (traction)},\qquad\sigma_{bas}=\frac{5\cdot10^6\times70}{1{,}667\cdot10^6}=210\text{ MPa (compression)}$$
<p>La contrainte maximale est <b>210 MPa</b>, en bas de l’âme.</p>
<p><b>Le piège.</b> Dans un T, $y_{max}$ n’est pas la demi-hauteur. Il faut d’abord trouver $G$.</p>`}]};

S.s4={id:'s4',plus:1,sans:1,src:'Examen de janvier 2026, sujet complet (20 points). Documents interdits, calculatrice non programmable autorisée, 1 h 30. D’après le corrigé officiel.',no:'',
ex:[EXR('s2a',0,{n:'Exercice 1 : réactions d’une poutre encastrée (4 points)',min:15}),EXR('s2a',2,{n:'Exercice 2 : la vis (4 points)',min:15}),{...S.s2b.ex[1],n:'Exercice 3 : l’arbre à épaulements (4 points)',min:15},EXR('s2a',1,{n:'Exercice 4 : poutre sur deux appuis (8 points)',min:45})]};

S.s5a={id:'s5a',plus:1,src:'TD1, exercice 1, poutres (d) et (b). Le TD ne demande que les réactions : l’effort tranchant et le moment sont ajoutés, comme à l’examen. Calculs de moi, refaits par ordinateur.',
no:R`<ul><li>Réactions : $\sum F_x=0$, $\sum F_y=0$, $\sum M_A=0$.</li><li>Une coupe par changement de charge.</li><li>$T$ = bas − haut à gauche de la coupe, $T=-\dfrac{dM_f}{dx}$, et $M_f=0$ sur un appui de bout.</li></ul>`,
ex:[{n:'Une poutre sur deux appuis, en entier',min:22,
e:P(4,{P:[[1,'2 kN'],[2,'5 kN']],Q:[[3,4,'4 kN/m']],pts:[[0,'A'],[1,'B'],[2,'C'],[3,'D'],[4,'E']]})+R`<ol><li>Calculer les réactions en $A$ et en $E$.</li><li>Donner $T(x)$ et $M_f(x)$ sur chaque tronçon.</li><li>Tracer les deux diagrammes.</li><li>Où est la section critique ? Que vaut le moment ?</li></ol>`,
c:R`<h4>1. Réactions</h4>
<p>La charge répartie vaut 4 kN, à 3,5 m de $A$. Moments en $A$ : $4R_E=2\times1+5\times2+4\times3{,}5=26$, donc $R_E=6{,}5$ kN. Vertical : $R_A=11-6{,}5=4{,}5$ kN.</p>
<h4>2. Efforts</h4>
<table><tr><th>Tronçon</th><th>$T$ (kN)</th><th>$M_f$ (kN·m)</th></tr>
<tr><td>$0<x<1$</td><td>$-4{,}5$</td><td>$4{,}5x$</td></tr>
<tr><td>$1<x<2$</td><td>$-2{,}5$</td><td>$2{,}5x+2$</td></tr>
<tr><td>$2<x<3$</td><td>$2{,}5$</td><td>$-2{,}5x+12$</td></tr>
<tr><td>$3<x<4$</td><td>$4x-9{,}5$</td><td>$-2x^2+9{,}5x-6$</td></tr></table>
<p>Dernier tronçon : $M_f=4{,}5x-2(x-1)-5(x-2)-4\frac{(x-3)^2}2$. En $x=4$ : $-32+38-6=0$, normal sur un appui de bout.</p>
<h4>3. Diagrammes</h4>`+DG(4,[0,1,2,3,4],x=>x<1?-4.5:x<2?-2.5:x<3?2.5:4*x-9.5,x=>x<1?4.5*x:x<2?2.5*x+2:x<3?-2.5*x+12:-2*x*x+9.5*x-6,[[.5,-4.5],[1.5,-2.5],[2.5,2.5],[4,6.5,-6]],[[1,4.5,-10],[2,7],[3,4.5,10]])+R`
<h4>4. Section critique</h4>
<p>$T$ change de signe en $C$ : la section critique est à $x=2$ m, avec $M_f=7$ kN·m.</p>`},
{n:'Bonus facultatif : trois forces, dont deux inclinées',min:12,
e:R`<p>$A$ est une articulation, $B$ un appui à rouleau. La force de 7 kN fait 60° avec la poutre, celle de 8 kN fait 45°. Calculer les réactions.</p>`+P(20,{P:[[4,'3 kN']],J:[[10,'7 kN'],[15,'8 kN']],pts:[[0,'A'],[4,''],[10,''],[15,''],[20,'B']]}),
c:R`<p><b>Composantes.</b> 7 kN : $7\sin60°=6{,}06$ vers le bas et $7\cos60°=3{,}5$ vers la droite. 8 kN : $8\sin45°=5{,}66$ vers le bas et $5{,}66$ vers la droite.</p>
<p><b>Horizontal.</b> $R_{Ax}=3{,}5+5{,}66=9{,}16$ kN, vers la <b>gauche</b>. Le rouleau en $B$ ne retient rien.</p>
<p><b>Moments en $A$.</b> $20R_B=3\times4+6{,}06\times10+5{,}66\times15=157{,}5$, donc $R_B=7{,}87$ kN.</p>
<p><b>Vertical.</b> $R_{Ay}=3+6{,}06+5{,}66-7{,}87=6{,}85$ kN.</p>`}]};

S.s5b={id:'s5b',plus:1,src:'Exercice créé par l’appli, sur le modèle de l’exercice 4 de l’examen de janvier 2026. Il n’est pas dans ton dossier ; calculs refaits par ordinateur.',
no:R`<ul><li>Rectangle : $I_{Gz}=\dfrac{bh^3}{12}$, avec $h$ la dimension <b>perpendiculaire</b> à l’axe.</li><li>Section en I : grand rectangle moins les deux vides, si tout est centré sur le même axe.</li><li>$\sigma_{max}=\dfrac{|M_f|\,y_{max}}I$.</li></ul>`,
ex:[{n:'Une section en I',min:30,
e:`<svg viewBox="0 -12 300 172" role="img" aria-label="Section en I : semelles 120 sur 15 mm, âme de 10 mm, hauteur totale 200 mm"><path d="M90 14H186V26H142V142H186V154H90V142H134V26H90Z" fill="currentColor" fill-opacity=".08" stroke="currentColor" stroke-width="1.6"/><g fill="none" stroke="currentColor" stroke-width=".7"><path d="M90 6H186M90 2v8M186 2v8M206 14V26M202 14h8M202 26h8M240 14V154M236 14h8M236 154h8M134 84h-16M142 84h16"/><path d="M60 84H222" stroke-dasharray="9 3 2 3"/></g><g fill="currentColor" font-size="11" text-anchor="middle"><text x="138" y="-1">120 mm</text><text x="198" y="42">15 mm</text><text x="265" y="98">200 mm</text><text x="104" y="79">10 mm</text><text x="54" y="88">z</text></g></svg>`+R`<p>Une poutre en acier a cette section. Le moment fléchissant maximal vaut 25 kN·m. La limite d’élasticité est $\sigma_e=235$ MPa.</p>
<ol><li>Calculer $I_{Gz}$ en enlevant les vides du grand rectangle.</li><li>Retrouver le même résultat avec Huygens, en additionnant les deux semelles et l’âme.</li><li>Calculer la contrainte normale maximale.</li><li>Quel est le coefficient de sécurité ? Quel moment maximal cette section accepte-t-elle avec un coefficient de 2 ?</li></ol>`,
c:R`<h4>1. Par soustraction</h4>
<p>Les deux vides font ensemble $120-10=110$ mm de large et $200-2\times15=170$ mm de haut. Ils ont le même axe que le grand rectangle :</p>
$$I_{Gz}=\frac{120\times200^3}{12}-\frac{110\times170^3}{12}=80{,}00\cdot10^6-45{,}04\cdot10^6=34{,}96\cdot10^6\text{ mm}^4$$
<h4>2. Par addition</h4>
<ul><li>Âme : $\dfrac{10\times170^3}{12}=4{,}094\cdot10^6$ mm⁴.</li>
<li>Une semelle, dont le centre est à $100-7{,}5=92{,}5$ mm de l’axe : $\dfrac{120\times15^3}{12}+1800\times92{,}5^2=0{,}034\cdot10^6+15{,}401\cdot10^6=15{,}435\cdot10^6$ mm⁴.</li></ul>
<p>Total : $4{,}094+2\times15{,}435=34{,}96\cdot10^6$ mm⁴. C’est pareil.</p>
<p>Les semelles portent 88 % du total : c’est pour ça qu’on fait des poutres en I.</p>
<h4>3. La contrainte</h4>
$$\sigma_{max}=\frac{25\cdot10^6\times100}{34{,}96\cdot10^6}=71{,}5\text{ MPa}$$
<h4>4. La sécurité</h4>
<p>$s=\dfrac{235}{71{,}5}=3{,}3$. Avec $s=2$, on accepte $\sigma=117{,}5$ MPa :</p>
$$M_f=\frac{\sigma I}{y_{max}}=\frac{117{,}5\times34{,}96\cdot10^6}{100}=41{,}1\cdot10^6\text{ N·mm}=41{,}1\text{ kN·m}$$
<p><b>Le piège.</b> Calculer la contrainte avec les vides en oubliant le cube : c’est la <b>hauteur</b> qui est au cube, pas la largeur.</p>`}]};

S.s5c={id:'s5c',plus:1,src:'Exercice créé par l’appli. Il n’est pas dans ton dossier ; calculs refaits par ordinateur.',
no:R`<ul><li>Charge en triangle de longueur $L$ et de maximum $q_0$ : force totale $\dfrac{q_0L}2$, appliquée à $\dfrac L3$ du <b>côté le plus chargé</b>.</li><li>À la distance $x$ du côté nul, la charge vaut $q(x)=q_0\dfrac xL$.</li></ul>`,
ex:[{n:'Poutre avec une charge triangulaire',min:30,
e:R`<p>Une poutre de 6 m repose sur deux appuis. La charge est nulle en $A$ et augmente jusqu’à 12 kN/m en $B$.</p>`+P(6,{TR:[[0,6,'12 kN/m']],pts:[[0,'A'],[6,'B']]})+R`<ol><li>Remplacer la charge par une force équivalente. Où s’applique-t-elle ?</li><li>Calculer les réactions en $A$ et $B$.</li><li>Donner $q(x)$, puis $T(x)$ et $M_f(x)$.</li><li>Où le moment est-il maximal ? Combien vaut-il ?</li><li>Tracer les diagrammes.</li></ol>`,
c:R`<h4>1. La force équivalente</h4>
<p>C’est l’aire du triangle : $\dfrac{12\times6}2=36$ kN. Elle passe par le centre du triangle, à $\frac13$ du côté chargé : à 2 m de $B$, donc à 4 m de $A$.</p>
<h4>2. Réactions</h4>
<p>Moments en $A$ : $6R_B=36\times4$, donc $R_B=24$ kN et $R_A=12$ kN. L’appui du côté chargé porte deux fois plus.</p>
<h4>3. Efforts</h4>
<p>$q(x)=\dfrac{12}6x=2x$. À gauche de la coupe, il y a un <b>petit triangle</b> de longueur $x$ et de hauteur $2x$ : sa force vaut $\dfrac{x\times2x}2=x^2$, à $\dfrac x3$ de la coupe.</p>
$$T=x^2-12,\qquad M_f=12x-x^2\cdot\frac x3=12x-\frac{x^3}3$$
<p>Vérifications : $-\dfrac{dM_f}{dx}=x^2-12=T$. En $x=6$ : $M_f=72-72=0$.</p>
<h4>4. Le maximum</h4>
<p>$T=0$ pour $x=\sqrt{12}=3{,}46$ m. Alors</p>
$$M_{f,max}=12\times3{,}464-\frac{3{,}464^3}3=41{,}57-13{,}86=27{,}7\text{ kN·m}$$
<h4>5. Diagrammes</h4>`+DG(6,[0,6],x=>x*x-12,x=>12*x-x**3/3,[[0,-12,14],[6,24,-8]],[[3.464,27.71]])+R`
<p>$T$ est une parabole, $M_f$ une courbe du troisième degré.</p>
<p><b>Le piège.</b> La force équivalente à 4 m ne sert qu’aux réactions. Pour une coupe, on recompte la charge <b>déjà passée</b>.</p>`}]};
}
