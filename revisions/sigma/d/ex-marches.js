/* Exercices des séances qui n'avaient que leur titre : Marchés financiers et quantique. Voir ex-methodes.js pour le format. */
if(window.JOURS_S){
const S=window.JOURS_S,R=String.raw;

S.q4a={id:'q4a',plus:1,src:'QCM créé par l’appli à partir de ton cours (IMF partie 1 et CM3 à CM5), car il n’y a pas d’exercice de finance dans ton dossier. Les calculs sont refaits par ordinateur.',
no:R`<ul>
<li><b>Valeur présente</b> de $C$ dans $T$ ans : $\dfrac C{1+rT}$ (simple), $\dfrac C{(1+r)^T}$ (composé), $Ce^{-rT}$ (continu).</li>
<li><b>P&amp;L</b> : call acheté $(S_T-K)^+-C_0$, put acheté $(K-S_T)^+-P_0$. Pour le vendeur, on change tous les signes.</li>
<li><b>CPPI</b> : plancher $P_t=Ge^{-r(T-t)}$, coussin $C_t=V_t-P_t$, exposition risquée $E_t=mC_t$, avec $m\le1/\xi$.</li>
<li><b>Risque à deux actifs</b> : $\sigma^2=\omega_1^2\sigma_1^2+\omega_2^2\sigma_2^2+2\omega_1\omega_2\rho\,\sigma_1\sigma_2$.</li></ul>`,
ex:[{n:'QCM de finance chronométré : 12 questions',min:30,qcm:[
['Taux d’intérêt équivalents :',[['Un taux trimestriel composé de 3 % équivaut à environ 12,55 % par an',1],['Un taux annuel composé de 10 % équivaut à environ 0,80 % par mois',1],['Pour un emprunt à 10 % par an, la banque applique plutôt 0,83 % par mois',1],['Un taux mensuel de 1 % équivaut exactement à 12 % par an, en composé',0]],'$1{,}03^4-1=12{,}55\\,\\%$ et $1{,}1^{1/12}-1=0{,}80\\,\\%$. Sur une fraction d’année, les prêts utilisent les intérêts <b>simples</b> : $10/12=0{,}83\\,\\%$. Et $1{,}01^{12}-1=12{,}68\\,\\%$.'],
['On recevra 1 000 € dans 2 ans. Le taux annuel est de 5 %.',[['Valeur présente en composé : 907,03 €',1],['Valeur présente en simple : 909,09 €',1],['Valeur présente en continu : 904,84 €',1],['Plus le taux monte, plus la valeur présente monte',0]],'$\\frac{1000}{1{,}05^2}$, $\\frac{1000}{1{,}1}$ et $1000e^{-0{,}1}$. Un taux plus haut <b>réduit</b> la valeur d’un argent futur.'],
['Une obligation de nominal 100 € verse 5 € par an pendant 10 ans, remboursée au pair. Le taux d’actualisation composé est r.',[['Si r = 5 %, elle vaut 100 €',1],['Si r = 3 %, elle vaut plus de 100 €',1],['L’investisseur touche 105 € la dernière année',1],['Si r monte, son prix monte',0]],'Quand le coupon est égal au taux, l’obligation vaut le pair. À 3 %, elle vaut 117,06 €. Prix et taux vont en sens inverse.'],
['On <b>vend</b> un call de strike 100 €, avec une prime de 5 €.',[['Le gain maximal est de 5 €',1],['Si S<sub>T</sub> = 110 €, on perd 5 €',1],['La perte est limitée à la prime',0],['On joue plutôt une baisse ou une stabilité',1]],'P&L du vendeur : $5-(S_T-100)^+$. À 110, cela fait $5-10=-5$. Sa perte peut être illimitée : c’est l’acheteur qui ne risque que la prime.'],
['On <b>achète</b> un put de strike 70 €, avec une prime de 7 €.',[['On gagne de l’argent dès que S<sub>T</sub> < 63 €',1],['Le gain maximal est de 63 €',1],['Si S<sub>T</sub> = 65 €, il vaut mieux ne pas exercer',0],['Si S<sub>T</sub> = 60 €, le P&L est de 3 €',1]],'Seuil : $70-7=63$. Le sous-jacent ne descend pas sous 0 : au mieux $70-7=63$. À 65, exercer rapporte 5 : on perd 2 au lieu de 7.'],
['On possède une action achetée 100 €, et on achète un put de strike 95 € à 4 €.',[['C’est une assurance de portefeuille',1],['La perte maximale est de 9 €',1],['Si S<sub>T</sub> = 120 €, le P&L est de 16 €',1],['Le gain est limité à 5 €',0]],'P&L : $S_T+(95-S_T)^+-104$. Au pire $95-104=-9$, et à 120 : $120-104=16$. La hausse n’est pas limitée, on perd juste la prime.'],
['On possède une action achetée 100 €, et on vend un call de strike 110 € à 3 €.',[['Le gain maximal est de 13 €',1],['On est protégé contre une forte baisse',0],['Si S<sub>T</sub> = 90 €, le P&L est de −7 €',1],['Le cours l’appelle <i>yield enhancement</i>',1]],'Au-dessus de 110, le gain s’arrête : $110-100+3=13$. À 90 : $-10+3=-7$. La prime amortit un peu, mais ne protège pas.'],
['Une action vaut S<sub>0</sub>, sans dividende. Un forward d’achat s’échange à f<sub>0</sub> < S<sub>0</sub> − Ke<sup>−rT</sup>. Comment gagner sans risque ?',[['Acheter le forward',1],['Vendre l’action à découvert',1],['Placer S<sub>0</sub> − f<sub>0</sub> au taux r',1],['Attendre : l’AOA dit qu’il n’y a rien à faire',0]],'À l’échéance, on a $(S_0-f_0)e^{rT}$, on paie $K$ et on rend l’action. Le gain $(S_0-f_0)e^{rT}-K$ est positif. C’est ce genre d’opérations qui ramène le prix à $S_0-Ke^{-rT}$.'],
['CPPI : V<sub>0</sub> = 100, garantie G = 100 dans 5 ans, taux continu 3 %, multiple m = 4.',[['Le plancher vaut environ 86,07',1],['Le coussin vaut environ 13,93',1],['On place environ 55,72 dans l’actif risqué',1],['Si l’actif risqué peut perdre 25 % entre deux ajustements, m = 6 est prudent',0]],'$100e^{-0{,}15}=86{,}07$, coussin $13{,}93$, exposition $4\\times13{,}93=55{,}72$. Il faut $m\\le\\frac1{0{,}25}=4$. Avec 6, le coussin peut devenir négatif : c’est le <b>risque de gap</b>.'],
['Sur 100 rendements quotidiens, les six plus bas sont −6 %, −5 %, −4,5 %, −4 %, −3,2 % et −3 %.',[['La VaR empirique à 95 % vaut 3,2 %',1],['La VaR empirique à 99 % vaut 6 %',1],['On ne perdra jamais plus que la VaR à 95 %',0],['Une bonne VaR à 95 % est dépassée environ 5 % du temps',1]],'On prend le rendement trié numéro $100\\times5\\,\\%=5$, puis on change le signe. La VaR ne dit <b>rien</b> de la taille des pertes au-delà.'],
['Un portefeuille contient 50 % d’un actif de volatilité 20 % et 50 % d’un actif de volatilité 10 %.',[['Si ρ = 1, sa volatilité est de 15 %',1],['Si ρ = 0, elle est d’environ 11,2 %',1],['Si ρ = −1, elle est de 5 %',1],['Si ρ = −1, aucun choix de poids ne peut annuler le risque',0]],'$\\rho=0$ : $\\sqrt{0{,}01+0{,}0025}=11{,}2\\,\\%$. $\\rho=-1$ : $|10-5|=5\\,\\%$. Avec $\\omega_1=\\frac13$ et $\\omega_2=\\frac23$, le risque devient nul.'],
['Gestion d’actifs et crises :',[['La gestion passive ne cherche pas à battre un indice',1],['Le biais du survivant vient des titres disparus qu’on oublie dans un backtest',1],['Les coupe-circuits sont apparus après le krach de 1987',1],['La volatilité est l’écart type des prix',0]],'La volatilité est l’écart type des <b>rendements</b>. Le 19 octobre 1987, le Dow Jones a perdu 22,6 % en un jour.']]}]};

S.q4b={id:'q4b',plus:1,src:'Exercices 8, 10, 11, 14 (suite), 16 et 18 de ta feuille d’exercices de quantique : ceux que tu n’as pas encore faits. Pas de corrigé dans ton dossier : les réponses sont de moi, vérifiées par ordinateur. S’il te reste du temps, refais ceux que tu avais ratés.',
no:R`<ul>
<li>$\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix}$, $\sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$.</li>
<li><b>Exponentielle</b> : si $\sigma^2=I$, alors $e^\sigma=\cosh(1)\,I+\sinh(1)\,\sigma$.</li>
<li><b>Unitaire</b> : $U^\dagger U=I$. $U^\dagger$ est la transposée conjuguée.</li>
<li><b>Mesure</b> : probabilité $|\alpha|^2$ de lire $|0\rangle$, et l’état devient $|0\rangle$. <b>Matrice densité</b> : $\rho=|\psi\rangle\langle\psi|$.</li></ul>`,
ex:[
{n:'Exercice 8 : Pauli et la base canonique',min:7,
e:R`<p>$E_{11}=\begin{pmatrix}1&0\\0&0\end{pmatrix}$, $E_{12}=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $E_{21}=\begin{pmatrix}0&0\\1&0\end{pmatrix}$, $E_{22}=\begin{pmatrix}0&0\\0&1\end{pmatrix}$.</p><p>Écrire $I$, $\sigma_x$, $\sigma_y$ et $\sigma_z$ avec ces matrices, puis faire l’inverse.</p>`,
c:R`<p>On lit les coefficients un par un :</p>$$I=E_{11}+E_{22},\quad\sigma_z=E_{11}-E_{22},\quad\sigma_x=E_{12}+E_{21},\quad\sigma_y=-iE_{12}+iE_{21}$$
<p>La demi-somme et la demi-différence de $I$ et $\sigma_z$ donnent</p>$$E_{11}=\tfrac12(I+\sigma_z),\qquad E_{22}=\tfrac12(I-\sigma_z)$$
<p>Et $i\sigma_y=E_{12}-E_{21}$, donc</p>$$E_{12}=\tfrac12(\sigma_x+i\sigma_y),\qquad E_{21}=\tfrac12(\sigma_x-i\sigma_y)$$
<p>Conclusion : $(I,\sigma_x,\sigma_y,\sigma_z)$ est aussi une base des matrices $2\times2$.</p>`},
{n:'Exercices 10 et 11 : produits des matrices de Pauli',min:8,
e:R`<ol><li>Calculer $\sigma_x^2$, $\sigma_y^2$ et $\sigma_z^2$.</li><li>Montrer que $\sigma_x\sigma_y+\sigma_y\sigma_x=0$, et de même pour $\sigma_x\sigma_z$ et $\sigma_y\sigma_z$.</li></ol>`,
c:R`<p><b>1.</b> Les trois carrés valent $I$. Par exemple $\sigma_y^2=\begin{pmatrix}(-i)i&0\\0&i(-i)\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}$.</p>
<p><b>2.</b> On calcule les deux produits :</p>
$$\sigma_x\sigma_y=\begin{pmatrix}i&0\\0&-i\end{pmatrix},\quad\sigma_y\sigma_x=\begin{pmatrix}-i&0\\0&i\end{pmatrix}\;\Rightarrow\;\text{somme nulle}$$
$$\sigma_x\sigma_z=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\quad\sigma_z\sigma_x=\begin{pmatrix}0&1\\-1&0\end{pmatrix}\;\Rightarrow\;\text{somme nulle}$$
$$\sigma_y\sigma_z=\begin{pmatrix}0&i\\i&0\end{pmatrix},\quad\sigma_z\sigma_y=\begin{pmatrix}0&-i\\-i&0\end{pmatrix}\;\Rightarrow\;\text{somme nulle}$$
<p>On dit qu’elles <b>anticommutent</b>. Au passage, $\sigma_x\sigma_y=i\sigma_z$.</p>`},
{n:'Exercice 14, suite : exponentielles de $\\sigma_y$ et $\\sigma_z$',min:7,
e:R`<p>Tu as déjà calculé $e^{\sigma_x}$. Calculer $e^{\sigma_y}$ et $e^{\sigma_z}$.</p>`,
c:R`<p>$\sigma_y^2=I$, donc les puissances paires valent $I$ et les impaires $\sigma_y$. On sépare la série :</p>
$$e^{\sigma_y}=\sum_k\frac1{(2k)!}\,I+\sum_k\frac1{(2k+1)!}\,\sigma_y=\cosh(1)\,I+\sinh(1)\,\sigma_y=\begin{pmatrix}\cosh1&-i\sinh1\\i\sinh1&\cosh1\end{pmatrix}$$
<p>$\sigma_z$ est diagonale : on prend l’exponentielle de chaque terme.</p>
$$e^{\sigma_z}=\begin{pmatrix}e&0\\0&e^{-1}\end{pmatrix}$$
<p>La formule donne la même chose : $\cosh1+\sinh1=e$ et $\cosh1-\sinh1=e^{-1}$.</p>`},
{n:'Exercices 16 et 18 : porte de phase et mesure',min:8,
e:R`<ol><li>$S=\begin{pmatrix}1&0\\0&i\end{pmatrix}$. L’appliquer à $|\psi\rangle=\alpha|0\rangle+\beta|1\rangle$. Montrer que $S$ est unitaire. Que se passe-t-il si on l’applique deux fois ?</li><li>$|\psi\rangle=\frac1{\sqrt2}(|0\rangle+|1\rangle)$, mesuré dans la base $\{|0\rangle,|1\rangle\}$. Donner les probabilités, l’état après la mesure, et la matrice densité avant et après.</li></ol>`,
c:R`<p><b>1.</b> $S|\psi\rangle=\alpha|0\rangle+i\beta|1\rangle$. Les probabilités ne changent pas, car $|i\beta|=|\beta|$.</p>
$$S^\dagger S=\begin{pmatrix}1&0\\0&-i\end{pmatrix}\begin{pmatrix}1&0\\0&i\end{pmatrix}=I,\qquad S^2=\begin{pmatrix}1&0\\0&-1\end{pmatrix}=\sigma_z$$
<p>Appliquée deux fois, elle change le signe de $\beta$ : c’est $\sigma_z$.</p>
<p><b>2.</b> Chaque probabilité vaut $\big|\frac1{\sqrt2}\big|^2=\frac12$. Après la mesure, l’état est $|0\rangle$ si on a lu 0, et $|1\rangle$ si on a lu 1.</p>
$$\rho_{avant}=|\psi\rangle\langle\psi|=\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$$
<p>Après, si on connaît le résultat : $|0\rangle\langle0|=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ ou $|1\rangle\langle1|=\begin{pmatrix}0&0\\0&1\end{pmatrix}$. Si on ne l’a pas lu : $\frac12I$. Les termes hors diagonale ont disparu : la mesure a détruit la superposition.</p>`}]};
}
