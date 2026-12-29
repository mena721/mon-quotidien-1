/* Partiels janvier 2027 : données reprises du formulaire « Formulaire – Partiels janvier 2027 » (artifact Claude).
   Pour mettre à jour : remplacer le bloc entre DEBUT et FIN par les constantes R, S et P du formulaire
   (tools/partiels2app.py le fait automatiquement à partir du HTML du formulaire). */
window.PARTIELS=(function(){
/* DEBUT */
const R=String.raw;
const S=[
{id:"methodes",n:"Méthodes num.",exam:"Lundi 18/01, 8h30. Chapitres 4 (schémas pour les EDO) et 5 (analyse des erreurs). Sans calculatrice.",sec:[
["Cadre",[
["Problème de Cauchy",R`y'(t)=f\big(t,y(t)\big),\quad t\in[a,b],\qquad y(a)=\alpha \qquad h=\frac{b-a}{N},\quad t_i=a+ih`],
["f lipschitzienne en y",R`|f(t,y_1)-f(t,y_2)|\le L\,|y_1-y_2|\qquad\forall t,\,y_1,\,y_2`,"Cauchy-Lipschitz (th. 4.3) : f continue et lipschitzienne en y ⇒ solution unique de classe C¹."],
["Schéma à un pas et erreur de troncature",R`y_{i+1}=y_i+h\,\Phi(t_i,y_i,h) \qquad \varepsilon_i=\frac{y(t_{i+1})-y(t_i)}{h}-\Phi\big(t_i,y(t_i),h\big)`]
]],
["Théorèmes",[
["Consistance (th. 5.2)",R`\text{consistant}\iff\Phi(t,y,0)=f(t,y)\quad\forall t,y`],
["Stabilité (th. 5.4)",R`\max_i|z_i-y_i|\le M_1|\beta-\alpha|+M_2\max_i|\varepsilon_i|,\qquad M_1=e^{(b-a)L},\quad M_2=\frac{e^{(b-a)L}-1}{L}`,"Vrai dès que Φ est L-lipschitzienne en y pour h ∈ ]0, h₀]."],
["Convergence (th. 5.6–5.7)",R`\text{consistant}+\text{stable}\;\Longrightarrow\;\max_i|y_i-y(t_i)|\xrightarrow[h\to0]{}0`],
["Ordre (th. 5.9)",R`\max_i|\varepsilon_i|=O(h^p)\;\Longrightarrow\;\max_i|y_i-y(t_i)|=O(h^p)`],
["Erreur d'Euler",R`|y(t_i)-y_i|\le\frac{hM}{2L}\left(e^{L(t_i-a)}-1\right)\qquad (|y''|\le M)`,"Preuve : Taylor-Lagrange, eᵢ₊₁ ≤ (1 + hL)eᵢ + h²M/2, récurrence, puis 1 + x ≤ eˣ."],
["A-stabilité d'Euler",R`y'=-Ay:\quad y_i=(1-Ah)^i y_0\to0\iff 0<Ah<2`,"Rayon de stabilité 2 : Euler n'est pas A-stable."]
]],
["Schémas à un pas",[
["Euler (ordre 1)",R`y_{i+1}=y_i+h\,f(t_i,y_i)`],
["Taylor 2 (ordre 2)",R`y_{i+1}=y_i+h\,f+\frac{h^2}{2}\left(\frac{\partial f}{\partial t}+\frac{\partial f}{\partial y}f\right)\Big|_{(t_i,y_i)}`],
["Heun / RK2 (ordre 2)",R`y_{i+1}=y_i+\frac{h}{2}\Big[f(t_i,y_i)+f\big(t_{i+1},\,y_i+h f(t_i,y_i)\big)\Big]`],
["Φ de Heun",R`\Phi(t,y,h)=\tfrac12\Big[f(t,y)+f\big(t+h,\,y+h f(t,y)\big)\Big]`],
["RK4 (ordre 4)",R`y_{i+1}=y_i+\frac h6\left(K_1+2K_2+2K_3+K_4\right)`],
["Coefficients RK4",R`\begin{aligned}K_1&=f(t_i,y_i)&K_2&=f\!\left(t_i+\tfrac h2,\,y_i+\tfrac h2K_1\right)\\K_3&=f\!\left(t_i+\tfrac h2,\,y_i+\tfrac h2K_2\right)&K_4&=f(t_{i+1},\,y_i+hK_3)\end{aligned}`]
]],
["Schémas à pas multiples",[
["Point de départ",R`y(t_{i+1})=y(t_i)+\int_{t_i}^{t_{i+1}}f\big(s,y(s)\big)\,ds`,"On remplace f par son polynôme de Lagrange, puis s = tᵢ + u·h."],
["Adams-Bashforth 2 pas (explicite, ordre 2)",R`y_{i+2}=y_{i+1}+\frac h2\left(3f_{i+1}-f_i\right)`],
["Adams-Moulton 2 pas (implicite, ordre 3)",R`y_{i+2}=y_{i+1}+\frac h{12}\left(5f_{i+2}+8f_{i+1}-f_i\right)`],
["Crank-Nicolson / trapèzes (implicite, ordre 2)",R`y_{i+1}=y_i+\frac h2\left(f_i+f_{i+1}\right)`],
["Nyström 2 pas (explicite, ordre 2)",R`y_{i+2}=y_i+2h\,f_{i+1}`],
["Règles d'ordre",R`\text{AB à }k\text{ pas}:\ \text{ordre }k\qquad \text{AM à }k\text{ pas}:\ \text{ordre }k+1`,"Prédicteur-correcteur : un prédicteur d'ordre k suffit pour garder l'ordre k + 1 du correcteur."],
["Système / ordre n",R`Y'=F(t,Y),\qquad Y=\big(y,\,y',\dots,y^{(n-1)}\big)`,"Python : y[i+1,:] = y[i,:] + h*F(t[i], y[i,:])"]
]]
]},
{id:"fourier",n:"Fourier",exam:"Mardi 19/01, 8h30. Tout doit être justifié : nom du théorème et hypothèses. Sans calculatrice.",sec:[
["Outils de Lebesgue",[
["Convergence dominée",R`f_n\to f\ \text{p.p.},\quad |f_n|\le g\in L^1\;\Longrightarrow\;\int f_n\to\int f`],
["Fubini-Tonelli",R`F\ge0\ \text{ou}\ F\in L^1(\mathbb R^N\times\mathbb R^N)\;\Longrightarrow\;\iint F\,dx\,dy=\iint F\,dy\,dx`],
["Hölder",R`\int|fg|\le\|f\|_p\,\|g\|_q,\qquad \frac1p+\frac1q=1`],
["Dérivation sous l'intégrale",R`\Big|\frac{\partial f}{\partial\lambda}(x,\lambda)\Big|\le h(x)\in L^1\;\Longrightarrow\;\frac{d}{d\lambda}\int f(x,\lambda)\,dx=\int\frac{\partial f}{\partial\lambda}(x,\lambda)\,dx`],
["Continuité des translations",R`\|\tau_hf-f\|_p\xrightarrow[h\to0]{}0,\qquad \tau_hf(x)=f(x-h),\quad 1\le p<\infty`]
]],
["Convolution",[
["Définition",R`(f*g)(x)=\int_{\mathbb R^N}f(x-y)\,g(y)\,dy=(g*f)(x)`],
["Support",R`\operatorname{supp}(f*g)\subset\overline{\operatorname{supp}f+\operatorname{supp}g}`],
["Lᵖ ∗ Lᵠ conjugués",R`\frac1p+\frac1q=1:\quad f*g\in C_b,\qquad \|f*g\|_\infty\le\|f\|_p\|g\|_q`,"Et f ∗ g ∈ C₀ si 1 < p < ∞."],
["L¹ ∗ Lᵖ",R`\|f*g\|_p\le\|f\|_1\,\|g\|_p`],
["Young",R`\frac1p+\frac1q=1+\frac1r:\quad \|f*g\|_r\le\|f\|_p\,\|g\|_q`],
["Dérivée",R`f\in L^1,\ g\in C^k_b:\quad \partial^\alpha(f*g)=f*\partial^\alpha g`],
["Approximation de l'identité",R`f_\varepsilon\ge0,\quad\int f_\varepsilon=1,\quad\int_{|x|\ge\delta}f_\varepsilon\xrightarrow[\varepsilon\to0]{}0 \qquad f_\varepsilon(x)=\frac{c}{\varepsilon^N}f\!\left(\frac x\varepsilon\right)`,"fε ∗ f → f uniformément sur tout compact (f ∈ C_b), et dans Lᵖ (p < ∞)."]
]],
["Transformée de Fourier",[
["Définition et inverse",R`\hat f(\xi)=\int_{\mathbb R^N}f(x)\,e^{-ix\cdot\xi}\,dx\qquad \mathcal F^{-1}g(x)=\frac1{(2\pi)^N}\int_{\mathbb R^N}g(\xi)\,e^{ix\cdot\xi}\,d\xi`],
["Riemann-Lebesgue",R`f\in L^1\;\Longrightarrow\;\hat f\in C_0,\qquad\|\hat f\|_\infty\le\|f\|_1`],
["Convolution",R`f,g\in L^1:\quad\widehat{f*g}=\hat f\,\hat g`,"Preuve : Tonelli, Fubini, puis u = x − y."],
["Formule d'échange",R`\int\hat f\,g=\int f\,\hat g`],
["Inversion dans L¹",R`f,\ \hat f\in L^1:\quad f(x)=\frac1{(2\pi)^N}\int\hat f(\xi)\,e^{ix\cdot\xi}\,d\xi\ \ \text{p.p.}`,"Partout si f est continue. Injectivité : f̂ = ĝ ⇒ f = g p.p."],
["Plancherel",R`\|\hat f\|_2=(2\pi)^{N/2}\|f\|_2\qquad\int\hat f\,\overline{\hat g}=(2\pi)^N\int f\,\bar g`],
["Produit dans L²",R`\widehat{fg}=\frac1{(2\pi)^N}\,\hat f*\hat g`],
["Parité",R`f\ \text{paire}:\ \hat f(\xi)=2\int_0^\infty f(x)\cos(x\xi)\,dx\qquad f\ \text{impaire}:\ \hat f(\xi)=-2i\int_0^\infty f(x)\sin(x\xi)\,dx`]
]],
["Table des transformées",[
["Règles",R`\begin{array}{l|l}f(x)&\hat f(\xi)\\\hline e^{i\alpha x}f(x)&\hat f(\xi-\alpha)\\ f(x-\alpha)&e^{-i\alpha\xi}\hat f(\xi)\\ f(\lambda x)&\dfrac1{|\lambda|^N}\hat f\!\left(\dfrac\xi\lambda\right)\\ f'(x)&i\xi\,\hat f(\xi)\\ -ix\,f(x)&(\hat f)'(\xi)\end{array}`],
["Transformées usuelles",R`\begin{array}{l|l}f(x)&\hat f(\xi)\\\hline e^{-a|x|}&\dfrac{2a}{a^2+\xi^2}\\ \dfrac1{1+x^2}&\pi e^{-|\xi|}\\ e^{-x^2/2}&\sqrt{2\pi}\,e^{-\xi^2/2}\\ e^{-\lambda|x|^2}\ (\mathbb R^N)&\left(\dfrac\pi\lambda\right)^{N/2}e^{-|\xi|^2/4\lambda}\\ \mathbf 1_{[-a,a]}&\dfrac{2\sin(a\xi)}{\xi}\\ (1-|x|)\mathbf 1_{[-1,1]}&\dfrac{2(1-\cos\xi)}{\xi^2}\\ (1-|x|)^2\mathbf 1_{[-1,1]}&\dfrac{4(\xi-\sin\xi)}{\xi^3}\end{array}`],
["Intégrales utiles",R`\int_{\mathbb R}e^{-x^2/2}\,dx=\sqrt{2\pi}\qquad\int_{\mathbb R}\frac{\cos x}{1+x^2}\,dx=\frac\pi e`]
]],
["Exercices types",[
["Inversion (janv. 2026)",R`\int_{\mathbb R}\frac{\xi-\sin\xi}{\xi^3}\cos\frac\xi3\,d\xi=\frac{2\pi}9`,"f = (1 − |x|)² est continue et f̂ ~ 4/ξ² est intégrable, donc l'inversion vaut partout ; on prend x = 1/3."],
["Deux indicatrices (a ≥ 1)",R`\mathbf 1_{[-1,1]}*\mathbf 1_{[-a,a]}(x)=\begin{cases}2&|x|\le a-1\\a+1-|x|&a-1\le|x|\le a+1\\0&|x|\ge a+1\end{cases}`],
["Filtre",R`\cos(\omega\,\cdot)*e^{-a|\cdot|}\,(x)=\frac{2a}{a^2+\omega^2}\cos(\omega x)`],
["g'' − a²g = f",R`\hat g=-\frac{\hat f}{\xi^2+a^2}\;\Longrightarrow\;g=-k*f,\qquad k(x)=\frac{e^{-a|x|}}{2a}`],
["Cas f = 1_{[−1,1]}",R`g(x)=\begin{cases}-\dfrac{1-e^{-a}\cosh(ax)}{a^2}&|x|\le1\\[2mm]-\dfrac{\sinh(a)\,e^{-a|x|}}{a^2}&|x|>1\end{cases}`],
["−λu'' + u = f",R`\hat u=\frac{\hat f}{1+\lambda\xi^2}\;\Longrightarrow\;u=\frac1{2\sqrt\lambda}\,f*e^{-|x|/\sqrt\lambda}`],
["Équation intégrale",R`u=e^{-|x|}+\beta\,e^{-|\cdot|}*u\;\Longrightarrow\;\hat u=\frac2{1-2\beta+\xi^2},\quad u(x)=\frac{e^{-c|x|}}c,\ c=\sqrt{1-2\beta}`,"Il faut β < 1/2."],
["Chaleur",R`\hat u(t,\xi)=e^{-\lambda t|\xi|^2}\hat u_0(\xi)\;\Longrightarrow\;u(t,\cdot)=\frac1{(4\pi\lambda t)^{N/2}}\,e^{-|x|^2/4\lambda t}*u_0`],
["Ondes (d'Alembert)",R`u(t,x)=\tfrac12\big[\varphi(x+ct)+\varphi(x-ct)\big]+\frac1{2c}\int_{x-ct}^{x+ct}\psi(s)\,ds`]
]]
]},
{id:"bdd",n:"BDD",exam:"Lundi 18/01, 10h30. QCM de 22 questions, tout ou rien par question.",sec:[
["Règles",[
["Conflit",R`\text{conflit}\iff T_i\ne T_j,\ \text{même donnée},\ \text{au moins une écriture}`],
["Sérialisabilité",R`\text{sérialisable par conflits}\iff\text{graphe de précédence sans cycle}`],
["Interblocage",R`\text{interblocage}\iff\text{cycle dans le graphe d'attente}`],
["Estampille, lecture",R`T_i\text{ lit }X:\ ST(T_i)\ge E\_ST(X)\Rightarrow L\_ST(X)=\max\big(L\_ST(X),ST(T_i)\big),\ \text{sinon rollback}`],
["Estampille, écriture",R`T_i\text{ écrit }X:\ ST(T_i)\ge L\_ST(X)\ \text{et}\ ST(T_i)\ge E\_ST(X)\Rightarrow E\_ST(X)=ST(T_i),\ \text{sinon rollback}`],
["Validation",R`\text{Fin}(T_i)<\text{Début}(T_j)\quad\text{ou}\quad\big(\text{Fin}(T_i)<\text{Valid}(T_j)\ \text{et}\ \text{Écrit}(T_i)\cap\text{Lit}(T_j)=\varnothing\big)`]
]]
]},
{id:"python",n:"Python",exam:"Mercredi 20/01, 8h30. Pas d'annale : le programme couvre les TD1 à TD7. Le mieux est d'écrire le code soi-même.",sec:[
["Bases",[
["Chaînes et listes",`s[::-1]                                   # inverser
"".join(m[0].upper() for m in p.split())  # acronyme
[x**2 for x in l if x % 2 == 0]           # compréhension
m = a if a > b else b                     # ternaire
f"{v:.2f}"                                # 2 décimales`,"l[i:j] exclut j. round(2.5) = 2 et round(3.5) = 4 (arrondi bancaire).","py"],
["Trier un dict par valeur",`sorted(d.items(), key=lambda c: c[1], reverse=True)`,null,"py"],
["Dict et set",`d.get(k, 0)        # 0 si la clé manque (d[k] lève KeyError)
d1.update(d2)      # modifie d1
d1 | d2            # nouveau dict, d2 gagne
s.discard(x)       # pas d'erreur si x absent (remove en lève une)
set()              # set vide ({} est un dict)`,null,"py"],
["Ensembles d'étudiants",`a | b | c      # au moins une option
a & b & c      # les trois
py - web       # Python mais pas Web
py ^ web       # exactement une des deux
{"Bob"} <= web # inclusion`,null,"py"],
["Arguments optionnels",`def eleMax(l, debut=0, fin=None):
    if fin is None:
        fin = len(l)
eleMax(serie, fin=3, debut=1)`,null,"py"],
["Lire un fichier",`with open("f.txt", encoding="utf-8") as f:
    for ligne in f:
        ligne = ligne.strip()
        if not ligne:
            continue
        try:
            v = float(ligne)
        except ValueError:
            print("invalide :", ligne)`,null,"py"]
]],
["Classes",[
["Classe complète (Point3D)",`class Point3D:
    def __init__(self, x, y, z):
        self.x, self.y, self.z = x, y, z
    def __str__(self):
        return f"({self.x}, {self.y}, {self.z})"
    def __add__(self, o):
        return Point3D(self.x+o.x, self.y+o.y, self.z+o.z)
    def __mul__(self, k):
        return Point3D(k*self.x, k*self.y, k*self.z)
    __rmul__ = __mul__
    def __eq__(self, o):
        if not isinstance(o, Point3D):
            return NotImplemented
        return all(math.isclose(a, b) for a, b in zip(self, o))
    def __matmul__(self, o):      # produit scalaire
        return self.x*o.x + self.y*o.y + self.z*o.z
    def __getitem__(self, i):
        if not 0 <= i <= 2:
            raise IndexError
        return (self.x, self.y, self.z)[i]`,"__xor__ (^) : produit vectoriel. Piège : u ^ v + u vaut u ^ (v + u), car + passe avant ^. Définir __eq__ sans __hash__ rend l'objet non hashable.","py"],
["Héritage (Mass3D)",`class Mass3D(Point3D):
    def __init__(self, x, y, z, m):
        super().__init__(x, y, z)
        if m <= 0:
            raise ValueError("masse > 0")
        self.m = m`,"Centre de masse : Σ mᵢ·Pᵢ / Σ mᵢ.","py"],
["Variable de classe",`class C:
    cb_count = 0      # partagée
c1.cb_count = 10      # crée une variable d'instance de c1
C.cb_count            # toujours 0`,"2 * u : Python essaie int.__mul__, qui échoue, puis u.__rmul__(2).","py"]
]],
["NumPy et pandas",[
["Lire et écrire un CSV",`pd.read_csv(f, sep=";", decimal=",", na_values=["abs"], index_col="name")
df.to_csv(f, index=False)`,null,"py"],
["Explorer et sélectionner",`df.head(); df.shape; df.info(); df.describe()
df["col"]            # Series
df[["a", "b"]]       # DataFrame
df.loc["a":"c"]      # fin INCLUSE
df.iloc[0:3]         # fin exclue`,null,"py"],
["Filtrer",`df[(df["py"] >= 10) & (df["ma"] >= 10)]
df[df["g"].isin(["A", "C"])]`,"Avec & | ~, chaque condition doit être entre parenthèses.","py"],
["Nettoyer",`df.isna().sum()
df.dropna(subset=["col"])
df.fillna({"col": v})
df.drop_duplicates(subset=["col"], keep="first")
df.sort_values("col", ascending=False)`,"inplace=True renvoie None : écris plutôt df = df.methode().","py"],
["Regrouper et compter",`df.groupby("g")["col"].mean()
df.groupby("g").agg(best=("py", "max"))
df["g"].value_counts(normalize=True)`,"size() compte les lignes, count() les valeurs non NaN.","py"],
["Nouvelle colonne",`df["res"] = np.where(df["note"] >= 10, "pass", "fail")
df["init"] = df["nom"].str[0]
df = df.rename(columns={"a": "b"}).drop(columns=["c"])`,null,"py"],
["NumPy",`m.sum(axis=0)        # par colonne
m.sum(axis=1)        # par ligne
marks[marks >= 10]   # filtre`,null,"py"],
["Graphiques",`s.plot.bar()
df["col"].plot.hist(bins=10)
df.plot.scatter(x="a", y="b")
df.boxplot(column="note", by="g")`,null,"py"]
]],
["JSON et scraping",[
["JSON et dates",`data = json.loads(requests.get(url).content)   # dict
datetime.strptime("2026-11-26 19:00:00", "%Y-%m-%d %H:%M:%S")
json.dumps(obj); pickle.dump(obj, f); pickle.load(f)`,null,"py"],
["BeautifulSoup",`soup = BeautifulSoup(r.text, "html.parser")
books = soup.find_all("article", class_="product_pod")
titre = book.h3.a["title"]
prix = float(book.find("p", class_="price_color").get_text().replace("£", ""))
note = book.find("p").get("class")[1]   # "Three"`,null,"py"],
["Algorithme génétique (8 reines)",`# conflit si l1 == l2 ou |c1 - c2| == |l1 - l2|
evaluate = lambda pop: sorted(pop, key=lambda i: i.fitness())`,"Ensuite : sélection (les meilleurs et quelques pires), croisement, mutation, ajout d'individus aléatoires.","py"]
]]
]},
{id:"structures",n:"Structures",exam:"Lundi 18/01, 14h. Calculatrice non programmable autorisée.",sec:[
["Théorèmes",[
["Statique (PFS)",R`\sum F_x=0\qquad\sum F_y=0\qquad\sum M_A=0`],
["Relations charge – effort – moment",R`T(x)=-\frac{dM_f}{dx}\qquad q(x)=-\frac{dT}{dx}=\frac{d^2M_f}{dx^2}`,"|M_f| est maximal là où T s'annule."],
["Navier",R`\sigma=-\frac{M_f}{I_{Gz}}\,y\qquad\sigma_{max}=\frac{|M_f|_{max}\,y_{max}}{I_{Gz}}`]
]],
["Formules",[
["Traction",R`\sigma=\frac NS\qquad\sigma=E\varepsilon\qquad\varepsilon=\frac{\Delta L}{L_0}\qquad\Delta L=\frac{N\,L_0}{E\,S}`],
["Résistance",R`\sigma\le\sigma_{adm}=\frac{\sigma_e}{s}\qquad\sigma_{max}=K_t\,\sigma_{nom}`,"σ_nom se calcule sur la petite section."],
["Moments quadratiques",R`I^{\text{rect}}_{Gz}=\frac{bh^3}{12}\qquad I^{\text{cercle}}_{Gz}=\frac{\pi d^4}{64}\qquad I_\Delta=I_G+S\,d^2`],
["Déformée",R`EI\,v''=M_f\;\Rightarrow\;EI\,v'=\int M_f+C_1\;\Rightarrow\;EI\,v=\iint M_f+C_1x+C_2`,"Appui : v = 0. Encastrement : v = 0 et v' = 0."],
["Charges réparties",R`F_{\text{unif}}=qL\ \ (\text{au milieu})\qquad F_{\text{tri}}=\frac{q_{max}L}2\ \ \left(\text{à }\tfrac{2L}{3}\text{ de la pointe}\right)`]
]],
["Exercices types",[
["Vis en traction",R`\sigma=\frac{4F}{\pi d^2}=49{,}7\ \text{MPa}\qquad\Delta L=\frac{\sigma L}E=0{,}037\ \text{mm}\qquad\sigma_e\ge4\sigma\approx199\ \text{MPa}`],
["Poutre 2 appuis (janv. 2026)",R`M_f=-5x^2+23{,}75x-15\ \text{sur }[2,4],\quad M_{max}=13{,}2\ \text{kN·m en }x=2{,}375`],
["Section en I",R`I=\frac{10\cdot10^3}{12}-2\cdot\frac{4\cdot6^3}{12}=689{,}33\ \text{cm}^4\qquad\sigma_{max}=95{,}8\ \text{MPa}`],
["Charge triangulaire",R`T=-20000+\frac{625}2x^2\qquad M_f=20000x-\frac{625}6x^3`],
["Console",R`M_f=-F(L-x)\qquad v_{max}=\frac{FL^3}{3EI}`]
]]
]},
{id:"optimisation",n:"Optimisation",exam:"Mardi 19/01, 10h30. Calculatrice autorisée.",sec:[
["Programmation linéaire",[
["Dual d'un max",R`\max\,c^Tx\ \text{s.c.}\ Ax\le b,\ x\ge0\quad\Longleftrightarrow\quad\min\,b^Tu\ \text{s.c.}\ A^Tu\ge c,\ u\ge0`],
["Dualité forte",R`\max(\text{primal})=\min(\text{dual})`,"Écarts complémentaires : xⱼ > 0 ⇒ contrainte duale j saturée ; eᵢ > 0 ⇒ uᵢ = 0."],
["Sensibilité sur un stock",R`b'=b+\Delta\cdot(\text{colonne de }e_i)\qquad Z'=Z+u_i\,\Delta`,"Valable tant que tous les b restent ≥ 0."],
["Exemple 2025",R`(x,y,z)=(20,60,40),\quad Z=1640,\quad u=(1{,}4\,;\,2\,;\,2{,}4)`]
]],
["Transport",[
["Potentiels",R`c_{ij}=U_i+V_j\ (\text{base})\qquad CM_{ij}=U_i+V_j-c_{ij}\ (\text{hors base})\qquad\text{optimal}\iff CM_{ij}\le0`],
["Solution de base",R`n+p-1\ \text{cases non nulles},\qquad\sum\text{offres}=\sum\text{demandes}`]
]],
["Optimisation non linéaire",[
["Gradient et hessienne",R`\nabla f=\begin{pmatrix}\partial_{x_1}f\\\vdots\\\partial_{x_n}f\end{pmatrix}\qquad H=\begin{pmatrix}f''_{xx}&f''_{xy}\\f''_{yx}&f''_{yy}\end{pmatrix}`],
["Nature (2 variables)",R`\det H>0,\ \operatorname{tr}H>0:\ \min\qquad\det H>0,\ \operatorname{tr}H<0:\ \max\qquad\det H<0:\ \text{selle}`,"det H = 0 : on ne peut pas conclure localement."],
["Lagrangien",R`\mathcal L(x,\lambda)=f(x)-\sum_j\lambda_jg_j(x)\qquad\frac{\partial\mathcal L}{\partial x_i}=0,\quad g_j(x)=0`],
["Hessienne bordée",R`H_B=\begin{pmatrix}0&J_g\\J_g^T&D_x^2\mathcal L\end{pmatrix}`,"n − p derniers mineurs : alternés, dernier du signe de (−1)ⁿ ⇒ max ; tous du signe de (−1)ᵖ ⇒ min."],
["Exemple du cours",R`f=3xy-x^3-y^3:\quad H(1,1)=\begin{pmatrix}-6&3\\3&-6\end{pmatrix},\ \det=27>0,\ \operatorname{tr}<0\Rightarrow\max\text{ local}`]
]]
]},
{id:"marches",n:"Marché fin. / Quantique",exam:"Mardi 19/01, 14h. La partie marchés financiers est un QCM.",sec:[
["Finance",[
["Capitalisation",R`\text{simple}:\ C(1+rt)\qquad\text{composé}:\ C(1+r)^t\qquad\text{continu}:\ Ce^{rt}`],
["Taux équivalents",R`1+r_{an}=(1+r_{trim})^4=(1+r_{mois})^{12}`],
["Valeur présente",R`\frac C{1+rT}\qquad\frac C{(1+r)^T}\qquad Ce^{-rT}`],
["Obligation",R`P=\sum_{i=1}^T\frac c{(1+r)^i}+\frac R{(1+r)^T}`],
["Forward",R`f_0=S_0-Ke^{-rT}\qquad f_T=S_T-K\ (\text{achat})\qquad f_T=K-S_T\ (\text{vente})`],
["Options",R`(S_T-K)^+\ (\text{call})\qquad(K-S_T)^+\ (\text{put})\qquad P\&L=(S_T-K)^+-C_0`]
]],
["Quantique",[
["Qubit et mesure",R`|\psi\rangle=\alpha|0\rangle+\beta|1\rangle\qquad P(0)=\frac{|\alpha|^2}{|\alpha|^2+|\beta|^2},\quad P(1)=\frac{|\beta|^2}{|\alpha|^2+|\beta|^2}`],
["Produit scalaire",R`\langle u|v\rangle=\sum_i\overline{u_i}\,v_i\qquad\|v\|=\sqrt{\langle v|v\rangle}`],
["Produit tensoriel",R`(a|0\rangle+b|1\rangle)\otimes(c|0\rangle+d|1\rangle)=ac|00\rangle+ad|01\rangle+bc|10\rangle+bd|11\rangle`],
["Intrication",R`a|00\rangle+b|01\rangle+c|10\rangle+d|11\rangle\ \text{produit}\iff ad-bc=0`],
["Pauli",R`\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix}\ \ \sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix}\ \ \sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}\qquad\sigma^2=I`],
["Exponentielle de Pauli",R`e^{\theta\sigma}=\cosh\theta\,I+\sinh\theta\,\sigma`],
["Portes",R`S=\begin{pmatrix}1&0\\0&i\end{pmatrix}\qquad R_z(\theta)=\begin{pmatrix}e^{-i\theta/2}&0\\0&e^{i\theta/2}\end{pmatrix}\qquad S^2=\sigma_z`],
["Sphère de Bloch",R`\cos\tfrac\theta2|0\rangle+e^{i\varphi}\sin\tfrac\theta2|1\rangle\longmapsto(\sin\theta\cos\varphi,\ \sin\theta\sin\varphi,\ \cos\theta)`]
]]
]},
{id:"eco",n:"Éco-conception",exam:"Mercredi 20/01, 10h30. QCM d'1h, sans formule à proprement parler.",sec:[
["Méthodes",[
["Inventaire",R`\text{Émissions}_{\text{processus}}=\text{quantité d'intrant}\times\text{facteur d'émission}\qquad\text{Total}=\sum_{\text{processus}}\text{Émissions}`,"Exemple : 80 km × 1,174 g/km = 93,92 g de CO."],
["Unité fonctionnelle",R`[\text{verbe}]+[\text{objet}]+[\text{quantité, unité, durée}]+[\text{précision}]`,"« Couvrir 1 m² de mur en plâtre avec une opacité de 0,98 pendant 10 ans »."]
]]
]}
];
const P={
methodes:{warn:"Cette année, les sujets ne ressemblent pas aux annales : elles servent à s'entraîner au format, ce sont le cours et les TD qui comptent.",d:[
["2026-12-21","Lun 21/12","4h","Survol des slides ch. 4 et 5 (1h30), puis annale 2022 en s'aidant du corrigé."],
["2026-12-26","Sam 26/12","4h","Annale 2024, puis retravailler ce qui a coincé."],
["2027-01-04","Lun 04/01","2h","Annale 2025 chronométrée (1h30), puis correction."],
["2027-01-13","Mer 13/01","2h","Feuilles de TD du chapitre 5 : consistance, stabilité, ordre, preuve de l'erreur d'Euler."],
["2027-01-17","Dim 17/01","4h","Relire ce formulaire, refaire sans aide : consistance, stabilité, erreur d'Euler, construction d'un Adams, prédicteur-correcteur à la main."],
["2027-01-18","Lun 18/01, 8h30","","Examen.",1]]},
fourier:{warn:"Cette année, les sujets ne ressemblent pas aux annales : il faut surtout maîtriser les théorèmes et savoir les justifier, comme en TD.",d:[
["2026-12-22","Mar 22/12","4h","Outils de Lebesgue (convergence dominée, Fubini, dérivation sous l'intégrale), chapitre 3 sur la convolution, corrigé du TD2."],
["2026-12-28","Lun 28/12","4h","Chapitre 4 (transformée de Fourier), TD3 et TD4, puis le final de mai 2024."],
["2027-01-05","Mar 05/01","2h","Refaire le TD4 en écrivant à chaque étape le nom du théorème et ses hypothèses."],
["2027-01-10","Dim 10/01","4h","Final de janvier 2026 chronométré, puis correction."],
["2027-01-18","Lun 18/01 au soir","30 min","Relire ce formulaire : table des transformées, Plancherel, inversion."],
["2027-01-19","Mar 19/01, 8h30","","Examen.",1]]},
bdd:{d:[
["2026-12-23","Mer 23/12","4h","Transactions et concurrence : conflits, graphe de précédence, verrous, estampilles. Examen blanc questions 1 à 15, puis TD5."],
["2026-12-29","Mar 29/12","4h","Récupération (journal, undo / redo, points de reprise), TD4, document « Système de récupération », puis examen blanc complet."],
["2027-01-06","Mer 06/01","2h","Refaire l'examen blanc sans aide."],
["2027-01-14","Jeu 14/01","2h","Retravailler les points faibles repérés à l'examen blanc."],
["2027-01-17","Dim 17/01","30 min","Relire les règles de ce formulaire."],
["2027-01-18","Lun 18/01, 10h30","","Examen (QCM de 22 questions).",1]]},
python:{d:[
["2026-12-24","Jeu 24/12","4h","Cours d'intro, puis TD1, TD2 et TD3 : listes, dict / set, fichiers, classes (Point3D, Mass3D)."],
["2026-12-30","Mer 30/12","4h","Cours pandas, puis TP5, TP6 et TD7 (étude covid) : NumPy, pandas, JSON, scraping."],
["2027-01-08","Ven 08/01","2h","Exercices de type examen, sans aide."],
["2027-01-16","Sam 16/01","4h","Refaire 2 ou 3 TP de A à Z, sans regarder le corrigé."],
["2027-01-19","Mar 19/01 au soir","30 min","Relire cet onglet (pièges et méthodes spéciales)."],
["2027-01-20","Mer 20/01, 8h30","","Examen.",1]]},
structures:{d:[
["2027-01-02","Sam 02/01","4h","Chapitres 1 à 3 (traction, flexion, Navier, déformée), puis l'examen de janvier 2026."],
["2027-01-12","Mar 12/01","2h","TD3, puis refaire l'examen 2026 sans le corrigé."],
["2027-01-17","Dim 17/01","30 min","Relire les formules de ce formulaire."],
["2027-01-18","Lun 18/01, 14h","","Examen (calculatrice non programmable).",1]]},
optimisation:{d:[
["2026-12-31","Jeu 31/12","4h","CM1 à CM4 (programmation linéaire, dual, transport, non linéaire), puis l'examen 2025 corrigé."],
["2027-01-09","Sam 09/01","2h","Examens 2020 et 2021."],
["2027-01-15","Ven 15/01","2h","Examen 2022."],
["2027-01-18","Lun 18/01 au soir","30 min","Relire ce formulaire."],
["2027-01-19","Mar 19/01, 10h30","","Examen (calculatrice autorisée).",1]]},
marches:{d:[
["2027-01-03","Dim 03/01","4h","Marchés financiers (cours IMF : capitalisation, obligations, forwards, options), puis quantique (qubits, mesure, produit tensoriel, Pauli)."],
["2027-01-11","Lun 11/01","2h","Exercices de quantique et QCM de finance."],
["2027-01-18","Lun 18/01 au soir","30 min","Relire ce formulaire."],
["2027-01-19","Mar 19/01, 14h","","Examen.",1]]},
eco:{d:[
["2026-12-27","Dim 27/12","2h","Cours 1 à 4 et consignes du QCM (« Que réviser »)."],
["2027-01-19","Mar 19/01 au soir","30 min","Relire les notions clés des cours."],
["2027-01-20","Mer 20/01, 10h30","","Examen (QCM d'1h).",1]]}
};
/* FIN */
return {S,P,until:'2027-01-20',src:'https://claude.ai/artifact/756oLNhSsMW3gyE4YteKKf'};
})();
/* Visible jusqu'au 20/01/2027 inclus (date du téléphone), puis masqué partout. */
window.PARTIELS.visible=function(){const d=new Date(),p=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`<=window.PARTIELS.until};
