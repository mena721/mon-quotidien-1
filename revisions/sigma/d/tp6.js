/* Python, suite : les séances du TP6 (JSON, scraping) et du TD7, et des défis NumPy et pandas. Tout marche sans internet :
   ce que le TP va chercher sur un site est fourni ici en fichier, avec la même forme et des valeurs inventées.
   s = solution, exécutée contre ses vérifications avant publication (tools/essai-python.py). */
(function(){
const R=String.raw,py=s=>'<pre tabindex="0">'+s.replace(/^\n+|\s+$/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</pre>';
const p2=n=>String(n).padStart(2,'0'),X={};

/* ---------- les fichiers ---------- */
/* même forme que la réponse d'Infoclimat dans le TP6. La première date est celle de l'énoncé, avec ses valeurs */
const METEO=(()=>{const o={request_state:200,request_key:'exemple',message:'OK',model_run:'12',source:'internal:exemple'};
  for(let i=0;i<24;i++){const h=19+3*i,d=26+Math.floor(h/24),hh=h%24,j=Math.cos((hh-15)/24*2*Math.PI),r=v=>Math.round(v*10)/10,a=i?r(279.6+2.6*j-.03*i):279.3;
    const k=`2026-${d>30?'12-'+p2(d-30):'11-'+p2(d)} ${p2(hh)}:00:00`;
    o[k]={temperature:{'2m':a,sol:i?r(a+.8-1.1*j):279.8,'500hPa':r(250.2+.05*i),'850hPa':r(273.7-.04*i)},pression:{niveau_de_la_mer:101860-20*i},pluie:i%9===4?1.2:0,pluie_convective:0,humidite:{'2m':i?Math.round(80-9*j):80},vent_moyen:{'10m':r(11.9+(i*7)%5)},vent_rafales:{'10m':r(24.5+(i*11)%9)},vent_direction:{'10m':(357+12*i)%360},iso_zero:1060-5*i,risque_neige:'non',cape:10,nebulosite:{haute:27,moyenne:0,basse:0,totale:28}}}
  return JSON.stringify(o)})();
/* même structure que Books to Scrape : article.product_pod, p.star-rating, h3 > a[title], p.price_color, p.instock */
const page=(n,l)=>`<!DOCTYPE html>\n<html>\n<head><title>Tous les livres | Librairie d'exemple</title></head>\n<body>\n<h1>Livres, page ${n}</h1>\n<section>\n${l.map(([t,p,e])=>`<article class="product_pod">\n  <p class="star-rating ${e}"></p>\n  <h3><a href="livre.html" title="${t}">${t.length>16?t.slice(0,14)+'...':t}</a></h3>\n  <div class="product_price">\n    <p class="price_color">£${p}</p>\n    <p class="instock availability">\n      In stock\n    </p>\n  </div>\n</article>`).join('\n')}\n</section>\n</body>\n</html>\n`;
const LIVRES=page(1,[['Le Refuge du col blanc','51.77','Three'],['Marée basse','20.50','One'],['Une histoire des nombres','35.10','Four'],['La Dernière Cordée','47.82','Five'],['Nuit','12.40','One'],['Le Jardin sous la neige','28.90','Three'],['Cartes et boussoles','17.46','Four'],['Trois hivers','52.15','Five']]),
LIVRES2=page(2,[['Le Phare','22.60','Two'],['Petite musique du soir','13.99','Three'],['Les Heures lentes','33.05','Five'],['Glacier','45.30','Two']]);
const COVID='date;region;total_cas\n'+[['Nord',[100,130,190,260,300,420,500]],['Sud',[40,55,55,90,140,150,210]]].flatMap(([r,l])=>l.map((v,i)=>`2020-10-0${i+1};${r};${v}`)).join('\n')+'\n',POP='region;habitants\nNord;2000\nSud;1500\n';

/* ---------- TP6 ---------- */
X['y6b.0']={f:{'meteo.json':METEO},d:`import json

# sans internet, la réponse du site est déjà dans meteo.json
with open("meteo.json", encoding="utf-8") as f:
    data = json.load(f)

# d. le type de data, puis ses clés


# e et f. les 5 clés qui ne sont pas des dates : regarde, puis supprime


# g, h et i. la mesure du 26 novembre à 19 h
mesure =
t2m =
tsol =
hum =
`,s:`import json
with open("meteo.json", encoding="utf-8") as f:
    data = json.load(f)
print(type(data))
for k in ["request_state", "request_key", "message", "model_run", "source"]:
    print(k, ":", data[k])
    del data[k]
print(list(data)[:3])
mesure = data["2026-11-26 19:00:00"]
t2m = mesure["temperature"]["2m"]
tsol = mesure["temperature"]["sol"]
hum = mesure["humidite"]["2m"]
`,t:[['"message" in data','False','les clés inutiles sont supprimées'],['len(data)','24'],['t2m','279.3'],['tsol','279.8'],['hum','80']]};
X['y6b.1']={f:{'meteo.json':METEO},d:`import json
from datetime import datetime
import matplotlib.pyplot as plt

with open("meteo.json", encoding="utf-8") as f:
    data = json.load(f)
for k in ["request_state", "request_key", "message", "model_run", "source"]:
    del data[k]

# k. quatre listes en compréhension (températures en °C)
lesDates = []
lesTempA2m = []
lesTempAuSol = []
lesHumiditesA2m = []

# m. le tracé
`,s:`import json
from datetime import datetime
import matplotlib.pyplot as plt

with open("meteo.json", encoding="utf-8") as f:
    data = json.load(f)
for k in ["request_state", "request_key", "message", "model_run", "source"]:
    del data[k]

lesDates = [datetime.strptime(k, "%Y-%m-%d %H:%M:%S") for k in data]
lesTempA2m = [v["temperature"]["2m"] - 273.15 for v in data.values()]
lesTempAuSol = [v["temperature"]["sol"] - 273.15 for v in data.values()]
lesHumiditesA2m = [v["humidite"]["2m"] for v in data.values()]

plt.plot(lesDates, lesTempA2m, label="Air, 2 m (°C)")
plt.plot(lesDates, lesTempAuSol, label="Sol (°C)")
plt.plot(lesDates, lesHumiditesA2m, label="Humidité (%)")
plt.legend()
plt.show()
`,t:[['len(lesDates)','24'],['type(lesDates[0]).__name__','"datetime"'],['lesDates[0].hour','19'],['round(lesTempA2m[0], 2)','6.15'],['round(lesTempAuSol[0], 2)','6.65'],['lesHumiditesA2m[0]','80']]};
X['y6b.2']={f:{'livres.html':LIVRES},d:`from bs4 import BeautifulSoup

# sans internet, la page est déjà dans livres.html
with open("livres.html", encoding="utf-8") as f:
    html = f.read()

# 3 et 4. la soupe, son titre, le nombre d'articles
soup =

# 5. tous les livres
books =

# 6 à 9. le premier livre
book = books[0]
titre =
prix =
dispo =
note =
`,s:`from bs4 import BeautifulSoup
with open("livres.html", encoding="utf-8") as f:
    html = f.read()
soup = BeautifulSoup(html, "html.parser")
print(soup.title.text, len(soup.find_all("article")))
books = soup.find_all("article", class_="product_pod")
book = books[0]
titre = book.find("h3").find("a")["title"]
prix = float(book.find("p", class_="price_color").get_text().replace("£", ""))
dispo = book.find("p", class_="instock availability").get_text(strip=True)
note = book.find("p").get("class")[1]
print(titre, prix, dispo, note)
`,t:[['len(books)','8'],['titre','"Le Refuge du col blanc"'],['prix','51.77'],['dispo','"In stock"'],['note','"Three"']]};
X['y6b.3']={f:{'page-1.html':LIVRES,'page-2.html':LIVRES2},d:`from bs4 import BeautifulSoup
import pandas as pd
import matplotlib.pyplot as plt

def extract_books_from_page(nom):
    with open(nom, encoding="utf-8") as f:
        soup = BeautifulSoup(f.read(), "html.parser")
    titres, prix, dispos, notes = [], [], [], []
    # 10. remplis les quatre listes

    # 11. le DataFrame : colonnes Title, Price, Availability, Rating
    return pd.DataFrame({})


df = extract_books_from_page("page-1.html")
print(df)

# 12 à 14. prix, notes, histogramme


# 15. les deux pages ensemble, dans grand
grand = df
`,s:`from bs4 import BeautifulSoup
import pandas as pd
import matplotlib.pyplot as plt

def extract_books_from_page(nom):
    with open(nom, encoding="utf-8") as f:
        soup = BeautifulSoup(f.read(), "html.parser")
    titres, prix, dispos, notes = [], [], [], []
    for book in soup.find_all("article", class_="product_pod"):
        titres.append(book.find("h3").find("a")["title"])
        prix.append(float(book.find("p", class_="price_color").get_text().replace("£", "")))
        dispos.append(book.find("p", class_="instock availability").get_text(strip=True))
        notes.append(book.find("p").get("class")[1])
    return pd.DataFrame({"Title": titres, "Price": prix,
                         "Availability": dispos, "Rating": notes})

df = extract_books_from_page("page-1.html")
print(df["Price"].describe())
print(df.loc[df["Price"].idxmax(), "Title"])
print(df["Rating"].value_counts())
print(df.groupby("Rating")["Price"].mean())

df["Price"].hist()
plt.title("Prix des livres")
plt.xlabel("Prix")
plt.ylabel("Nombre de livres")
plt.show()

pages = [extract_books_from_page(f"page-{n}.html") for n in range(1, 3)]
grand = pd.concat(pages, ignore_index=True)
`,t:[['df.shape','(8, 4)'],['list(df.columns)','["Title", "Price", "Availability", "Rating"]'],['round(float(df["Price"].mean()), 2)','33.26'],['df.loc[df["Price"].idxmax(), "Title"]','"Trois hivers"'],['int(df["Rating"].value_counts()["Five"])','2'],['len(grand)','12']]};
X['y6b.4']={f:{'meteo.json':METEO},d:`import pandas as pd

df = pd.read_json("meteo.json", orient="index")
print(df.head(7))
# enlève les 5 lignes inutiles, puis passe l'index en dates


# sépare les dictionnaires en colonnes, dans propre
propre = df
`,s:`import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_json("meteo.json", orient="index")
df = df.drop(["request_state", "request_key", "message",
              "model_run", "source"], axis=0)
index = pd.to_datetime(df.index)
propre = pd.json_normalize(df[0].tolist()) if 0 in df.columns else pd.json_normalize(df.to_dict("records"))
propre.index = index
(propre["temperature.2m"] - 273.15).plot()
plt.show()
`,t:[['len(propre)','24'],['"temperature.2m" in propre.columns','True'],['float(propre["temperature.2m"].iloc[0])','279.3'],['int(propre.index[0].hour)','19']]};

const S=window.JOURS_S;if(S){
S.y6b={id:'y6b',src:'Les questions sont celles de ton TP6. Il n’a pas de corrigé dans ton dossier : le code est de moi, et je l’ai exécuté. Pour que tout marche sans internet, les réponses des deux sites sont remplacées par des fichiers de même forme, avec des valeurs inventées.',
no:R`<h4>JSON</h4>
<ul>
<li><code>json.load(fichier)</code> lit un <b>fichier</b>, <code>json.loads(texte)</code> lit une <b>chaîne</b>. Pour écrire : <code>dump</code> et <code>dumps</code>. Le <b>s</b> veut dire « string ».</li>
<li>Un objet JSON devient un <code>dict</code>, un tableau devient une <code>list</code>. On descend de clé en clé : <code>d["temperature"]["2m"]</code>.</li>
<li>Avec internet : <code>requests.get(url)</code>, puis <code>.status_code</code> (200 = réussi), <code>.text</code> ou <code>.json()</code>.</li>
</ul>
<h4>Dates</h4>
<ul>
<li><code>datetime.strptime("2026-11-26 19:00:00", "%Y-%m-%d %H:%M:%S")</code> : texte → date. <code>strftime</code> fait l’inverse.</li>
<li>Kelvin → Celsius : on enlève <b>273,15</b>.</li>
</ul>
<h4>BeautifulSoup</h4>
<ul>
<li><code>soup = BeautifulSoup(html, "html.parser")</code>.</li>
<li><code>find</code> donne la <b>première</b> balise, <code>find_all</code> les donne <b>toutes</b>. Par classe : <code>class_="price_color"</code>, avec un <b>tiret bas</b>.</li>
<li><code>balise["title"]</code> lit un attribut, <code>balise.get_text(strip=True)</code> lit le texte sans les espaces du bord.</li>
<li><code>balise.get("class")</code> renvoie une <b>liste</b>, car une balise peut avoir plusieurs classes.</li>
</ul>`,
ex:[
{n:'Exercice 1 : explorer le JSON (questions d à i)',min:15,
e:R`<p>Les prévisions de Paris sont dans <code>meteo.json</code>.</p><ol type="a" start="4"><li>Vérifier <code>type(data)</code> : c’est un dictionnaire. Explorer <code>data</code>.</li><li>Regarder les clés <code>request_state</code>, <code>request_key</code>, <code>message</code>, <code>model_run</code> et <code>source</code>.</li><li>Les supprimer du dictionnaire.</li><li>Explorer la valeur d’une clé, une date en texte : c’est aussi un dictionnaire.</li><li>Comment accéder à la température à 2 m à cette date ? Et à celle du sol ?</li><li>Et à l’humidité ?</li></ol>`,
c:`${py(X['y6b.0'].s)}<p><code>del data[k]</code> enlève une clé. Après, il ne reste que des dates : on pourra boucler sur <b>tout</b> le dictionnaire sans cas particulier.</p><p class="pi">Le piège : ne supprime pas une clé pendant un <code>for k in data</code>. Python lève <code>RuntimeError</code>. Ici on boucle sur une liste à part.</p>`},
{n:'Exercice 1 : les listes et le tracé (questions j à m)',min:15,
e:R`<ol type="a" start="10"><li>Importer <code>datetime</code> du module <code>datetime</code>.</li><li>Avec des <b>compréhensions de listes</b>, calculer <code>lesDates</code> (des objets <code>datetime</code>, pas des chaînes), <code>lesTempA2m</code> et <code>lesTempAuSol</code> (en °C) et <code>lesHumiditesA2m</code>.</li><li>Importer <code>matplotlib.pyplot</code>.</li><li>Tracer les trois listes en fonction de <code>lesDates</code>.</li></ol>`,
c:`${py(X['y6b.1'].s)}<p><code>data.values()</code> donne les mesures dans le même ordre que les clés : les listes vont donc bien ensemble.</p>`},
{n:'Partie 2 : la page et le premier livre (étapes 3 à 9)',min:15,
e:R`<p>La page est dans <code>livres.html</code>, avec la même structure que Books to Scrape.</p><ol start="3"><li>Transformer le HTML en objet BeautifulSoup, afficher le titre de la page.</li><li>Compter quelques balises : <code>article</code>, <code>h3</code>, <code>p</code>.</li><li>Récupérer tous les livres : <code>article</code> de classe <code>product_pod</code>.</li><li>Le titre complet du premier livre.</li><li>Son prix, en nombre.</li><li>Sa disponibilité.</li><li>Sa note, à partir de la classe CSS de l’étoile.</li></ol>`,
c:`${py(X['y6b.2'].s)}<p>Le texte du lien est coupé (« Le Refuge du … ») : le titre complet est dans l’<b>attribut</b> <code>title</code>.</p><p><code>get("class")</code> renvoie <code>["star-rating", "Three"]</code> : la note est à l’indice <b>1</b>.</p>`},
{n:'Partie 2 : tous les livres, puis pandas (étapes 10 à 15)',min:15,
e:R`<ol start="10"><li>Parcourir tous les livres et construire quatre listes : titres, prix, disponibilités, notes.</li><li>En faire un DataFrame : <code>Title</code>, <code>Price</code>, <code>Availability</code>, <code>Rating</code>.</li><li>Analyser les prix : <code>describe()</code>, <code>mean()</code>, <code>min()</code>, <code>max()</code>, <code>idxmax()</code>.</li><li>Compter les livres par note, puis le prix moyen par note.</li><li>Tracer l’histogramme des prix.</li><li>Bonus : récupérer plusieurs pages (<code>page-1.html</code>, <code>page-2.html</code>) dans un DataFrame plus grand, <code>grand</code>.</li></ol>`,
c:`${py(X['y6b.3'].s)}<p><code>idxmax()</code> renvoie l’<b>étiquette de la ligne</b> du plus cher, pas son prix. <code>ignore_index=True</code> renumérote les lignes de 0 à 11.</p>`},
{n:'Infoclimat avec pandas (optionnel)',min:15,
e:R`<p>Refaire le même travail avec pandas : <code>pd.read_json</code> pour lire, <code>drop</code> pour nettoyer, <code>pd.json_normalize</code> pour séparer les informations en colonnes.</p>`,
c:`${py(`df = pd.read_json("meteo.json", orient="index")
print(df.shape)   # les dates sont en lignes

df = df.drop(["request_state", "request_key", "message",
              "model_run", "source"], axis=0)
index = pd.to_datetime(df.index)

propre = pd.json_normalize(df.to_dict("records"))
propre.index = index
(propre["temperature.2m"] - 273.15).plot()`)}<p><code>orient="index"</code> met les clés du JSON en <b>lignes</b>. Après <code>json_normalize</code>, les noms sont collés par un point : <code>temperature.2m</code>.</p>`}
]};
X['y7.0']={f:{'covid.csv':COVID},d:`import pandas as pd

# 1. charge covid.csv (séparateur ;), avec la colonne date en vraies dates
df =

# 2. nouveaux : les cas du jour, région par région

# 3. moy3 : la moyenne glissante sur 3 jours de nouveaux, région par région
`,s:`import pandas as pd
df = pd.read_csv("covid.csv", sep=";", parse_dates=["date"])
df = df.sort_values(["region", "date"])
df["nouveaux"] = df.groupby("region")["total_cas"].diff()
df["moy3"] = df.groupby("region")["nouveaux"].transform(lambda s: s.rolling(3).mean())
print(df)
`,t:[['df.shape[0]','14'],['df["date"].dt.year.unique().tolist()','[2020]'],['df.loc[df["region"] == "Nord", "nouveaux"].dropna().tolist()','[30.0, 60.0, 70.0, 40.0, 120.0, 80.0]'],['int(df["nouveaux"].isna().sum())','2'],['float(df.loc[df["region"] == "Sud", "moy3"].iloc[-1])','40.0']]};
X['y7.1']={f:{'covid.csv':COVID,'population.csv':POP},d:`import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("covid.csv", sep=";", parse_dates=["date"])
pop = pd.read_csv("population.csv", sep=";")

# 1. dernier : le total le plus haut de chaque région


# 2. joins les habitants, puis calcule taux (cas pour 1000 habitants)
res = pop

# 3. un tableau croisé (dates en lignes, régions en colonnes), puis le tracé
croise = df
`,s:`import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("covid.csv", sep=";", parse_dates=["date"])
pop = pd.read_csv("population.csv", sep=";")
dernier = df.groupby("region")["total_cas"].max().reset_index()
res = dernier.merge(pop, on="region")
res["taux"] = res["total_cas"] / res["habitants"] * 1000
print(res.sort_values("taux", ascending=False))

croise = df.pivot(index="date", columns="region", values="total_cas")
croise.plot()
plt.ylabel("Total des cas")
plt.show()
`,t:[['res.shape[0]','2'],['float(res.loc[res["region"] == "Nord", "taux"].iloc[0])','250.0'],['float(res.loc[res["region"] == "Sud", "taux"].iloc[0])','140.0'],['croise.shape','(7, 2)'],['list(croise.columns)','["Nord", "Sud"]']]};
S.y7={id:'y7',src:'Ton TD7 est une séance libre, sans questions précises. Ces exercices sont créés par l’appli pour travailler ce qu’il demande : pandas avec plusieurs sources de données, et des graphiques. Les chiffres sont inventés.',
no:R`<h4>Des données dans le temps</h4>
<ul>
<li><code>pd.read_csv("f.csv", sep=";", parse_dates=["date"])</code> : la colonne devient une vraie date. Ensuite : <code>df["date"].dt.year</code>.</li>
<li>Un <b>total cumulé</b> → les valeurs du jour : <code>diff()</code>. Le premier jour donne <b>NaN</b>, car il n’a pas de veille.</li>
<li><b>Moyenne glissante</b> : <code>s.rolling(7).mean()</code>. Elle lisse les creux du week-end.</li>
</ul>
<h4>Plusieurs sources</h4>
<ul>
<li><code>a.merge(b, on="region")</code> colle deux tableaux qui ont une colonne en commun.</li>
<li><code>how="inner"</code> (par défaut) garde seulement les clés présentes des <b>deux</b> côtés, <code>how="left"</code> garde tout le tableau de gauche.</li>
<li><code>df.pivot(index=…, columns=…, values=…)</code> : un tableau croisé, prêt à tracer avec <code>.plot()</code>.</li>
</ul>`,
ex:[
{n:'Du total cumulé aux cas du jour',min:30,
e:R`<p><code>covid.csv</code> contient le total cumulé des cas, jour par jour, pour deux régions.</p><ol><li>Charger le fichier, avec de vraies dates.</li><li>Ajouter <code>nouveaux</code> : les cas du jour, <b>région par région</b>.</li><li>Ajouter <code>moy3</code> : la moyenne glissante de <code>nouveaux</code> sur 3 jours.</li></ol>`,
c:`${py(X['y7.0'].s)}<p>Sans <code>groupby</code>, le premier jour du Sud serait comparé au dernier jour du Nord : on aurait 40 − 500 = −460 cas.</p>`},
{n:'Croiser deux sources, puis tracer',min:30,
e:R`<p><code>population.csv</code> donne le nombre d’habitants.</p><ol><li>Trouver le total le plus haut de chaque région.</li><li>Joindre les habitants et calculer <code>taux</code>, les cas pour 1000 habitants, dans <code>res</code>.</li><li>Faire <code>croise</code> (dates en lignes, régions en colonnes) et tracer les deux courbes.</li></ol>`,
c:`${py(X['y7.1'].s)}<p>Nord : 500 / 2000 × 1000 = <b>250</b>. Sud : 210 / 1500 × 1000 = <b>140</b>. On compare des taux, pas des totaux : les régions n’ont pas la même taille.</p>`}
]};
for(const id of ['y6b','y7'])S[id].ex.forEach((x,n)=>x.e+=`<div class="pyb" data-py="${id}.${n}"></div>`);
window.PLAN2?.group?.();
}

/* ---------- défis ---------- */
const L=window.DEFIS||[],d=(k,g,th,n,q,dep,t,i,s,c)=>L.push({k,g,th,n,q,d:dep,t,i,s,c}),NP='import numpy as np\n\n',PD='import pandas as pd\n\ndf = pd.DataFrame({\n    "nom": ["Ana", "Bob", "Chloé", "Dan"],\n    "ville": ["Paris", "Lyon", "Paris", "Lyon"],\n    "note": [15, 9, 12, 14]})\n\n';
d('npgrille',1,'NumPy','Des points réguliers',R`Écris <code>grille(a, b, n)</code>, qui renvoie <b>n</b> points réguliers de a à b, <b>b inclus</b>.`,NP+`def grille(a, b, n):\n    pass\n\n\nprint(grille(0, 1, 5))`,
[['grille(0, 1, 5).tolist()','[0.0, 0.25, 0.5, 0.75, 1.0]'],['len(grille(0, 10, 101))','101'],['float(grille(-1, 1, 3)[1])','0.0']],
R`On choisit le <b>nombre</b> de points : <code>linspace</code>. Avec <code>arange</code>, on choisit le pas.`,NP+`def grille(a, b, n):\n    return np.linspace(a, b, n)`,R`<code>np.arange(0, 1, 0.25)</code> s’arrête à 0,75 : la borne de fin est exclue.`);
d('npcarre',1,'NumPy','Sans boucle',R`Écris <code>somme_carres(v)</code>, la somme des carrés d’un tableau NumPy, sans écrire de boucle.`,NP+`def somme_carres(v):\n    pass\n\n\nprint(somme_carres(np.array([1, 2, 3])))`,
[['int(somme_carres(np.array([1, 2, 3])))','14'],['int(somme_carres(np.array([0, 0])))','0'],['float(somme_carres(np.array([0.5, 0.5])))','0.5']],
R`<code>v ** 2</code> s’applique à tout le tableau.`,NP+`def somme_carres(v):\n    return (v ** 2).sum()`,R`C’est la <b>vectorisation</b> de ton TP5. <code>v @ v</code> marche aussi.`);
d('npfiltre',2,'NumPy','Filtrer un tableau',R`Écris <code>positifs(a)</code>, qui renvoie seulement les valeurs strictement positives, dans l’ordre.`,NP+`def positifs(a):\n    pass\n\n\nprint(positifs(np.array([3, -1, 0, 7])))`,
[['positifs(np.array([3, -1, 0, 7])).tolist()','[3, 7]'],['positifs(np.array([-2, -5])).tolist()','[]'],['positifs(np.array([1.5])).tolist()','[1.5]']],
R`<code>a &gt; 0</code> donne un tableau de vrais et de faux. Mets-le entre crochets.`,NP+`def positifs(a):\n    return a[a > 0]`,R`C’est un <b>masque booléen</b>, la même idée que <code>df.loc[condition]</code>.`);
d('npcentre',2,'NumPy','Centrer les colonnes',R`Écris <code>centre(M)</code>, qui enlève à chaque colonne sa moyenne.`,NP+`def centre(M):\n    pass\n\n\nprint(centre(np.array([[1., 10.], [3., 30.]])))`,
[['centre(np.array([[1., 10.], [3., 30.]])).tolist()','[[-1.0, -10.0], [1.0, 10.0]]'],['bool(np.allclose(centre(np.array([[1., 2.], [5., 9.], [6., 1.]])).mean(axis=0), 0))','True']],
R`<code>axis=0</code> donne une moyenne par colonne.`,NP+`def centre(M):\n    return M - M.mean(axis=0)`,R`NumPy étend tout seul la ligne des moyennes à toutes les lignes : c’est le <b>broadcasting</b>.`);
d('npcov',3,'NumPy','La covariance à la main',R`<code>X</code> est déjà centré : n lignes, une colonne par variable. Écris <code>covariance(X)</code> avec un produit matriciel, divisé par n.`,NP+`def covariance(X):\n    pass\n\n\nprint(covariance(np.array([[-1., -2.], [1., 2.]])))`,
[['covariance(np.array([[-1., -2.], [1., 2.]])).tolist()','[[1.0, 2.0], [2.0, 4.0]]'],['covariance(np.array([[-1., 0., 2.], [1., 0., -2.]])).shape','(3, 3)']],
R`$C=\frac1nX^TX$. La transposée s’écrit <code>X.T</code>.`,NP+`def covariance(X):\n    return X.T @ X / len(X)`,R`C’est la question 7 de ton TP5. <code>*</code> ferait un produit terme à terme : il faut <code>@</code>.`);
d('pdfiltre',1,'pandas','Filtrer avec loc',R`Écris <code>recus(df)</code>, la <b>liste</b> des noms qui ont au moins 10.`,PD+`def recus(df):\n    pass\n\n\nprint(recus(df))`,
[['recus(df)','["Ana", "Chloé", "Dan"]'],['recus(df.iloc[1:2])','[]']],
R`<code>df.loc[condition, "colonne"]</code>, puis <code>.tolist()</code>.`,PD+`def recus(df):\n    return df.loc[df["note"] >= 10, "nom"].tolist()`,R`La condition est elle-même une colonne de vrais et de faux.`);
d('pdgroupe',2,'pandas','Une moyenne par groupe',R`Écris <code>par_ville(df)</code>, un <b>dictionnaire</b> ville → note moyenne.`,PD+`def par_ville(df):\n    pass\n\n\nprint(par_ville(df))`,
[['par_ville(df)','{"Lyon": 11.5, "Paris": 13.5}'],['par_ville(df.iloc[:1])','{"Paris": 15.0}']],
R`<code>groupby("ville")["note"]</code>, puis la moyenne, puis <code>.to_dict()</code>.`,PD+`def par_ville(df):\n    return df.groupby("ville")["note"].mean().to_dict()`,R`<code>groupby</code> range les groupes par ordre alphabétique.`);
d('pdmanque',2,'pandas','Boucher les trous',R`Écris <code>bouche(s)</code> : elle remplace les valeurs manquantes d’une colonne par sa moyenne.`,`import pandas as pd, numpy as np\n\ndef bouche(s):\n    pass\n\n\nprint(bouche(pd.Series([10, np.nan, 14])))`,
[['bouche(pd.Series([10, np.nan, 14])).tolist()','[10.0, 12.0, 14.0]'],['int(bouche(pd.Series([1, np.nan, np.nan])).isna().sum())','0']],
R`<code>mean()</code> ignore déjà les valeurs manquantes.`,`import pandas as pd, numpy as np\n\ndef bouche(s):\n    return s.fillna(s.mean())`,R`<code>fillna</code> renvoie une <b>nouvelle</b> colonne : pour garder le résultat, écris <code>df["a"] = df["a"].fillna(…)</code>.`);
d('pdjoint',3,'pandas','Joindre deux tableaux',R`<code>ventes</code> a les colonnes <code>produit</code> et <code>qte</code>, <code>prix</code> a <code>produit</code> et <code>pu</code>. Écris <code>chiffre(ventes, prix)</code>, le total encaissé.`,`import pandas as pd\n\nventes = pd.DataFrame({"produit": ["stylo", "cahier", "stylo"], "qte": [3, 2, 1]})\nprix = pd.DataFrame({"produit": ["cahier", "stylo"], "pu": [4, 2]})\n\ndef chiffre(ventes, prix):\n    pass\n\n\nprint(chiffre(ventes, prix))`,
[['float(chiffre(ventes, prix))','16.0'],['float(chiffre(ventes.iloc[:1], prix))','6.0']],
R`Un <code>merge</code> sur <code>produit</code>, puis quantité × prix.`,`import pandas as pd\n\nventes = pd.DataFrame({"produit": ["stylo", "cahier", "stylo"], "qte": [3, 2, 1]})\nprix = pd.DataFrame({"produit": ["cahier", "stylo"], "pu": [4, 2]})\n\ndef chiffre(ventes, prix):\n    t = ventes.merge(prix, on="produit")\n    return (t["qte"] * t["pu"]).sum()`,R`C’est une jointure, comme en SQL.`);
d('pdclasse',3,'pandas','Le meilleur de chaque ville',R`Écris <code>premiers(df)</code>, un dictionnaire ville → nom de la meilleure note.`,PD+`def premiers(df):\n    pass\n\n\nprint(premiers(df))`,
[['premiers(df)','{"Lyon": "Dan", "Paris": "Ana"}'],['premiers(df.iloc[1:3])','{"Lyon": "Bob", "Paris": "Chloé"}']],
R`<code>idxmax()</code> après un <code>groupby</code> donne, pour chaque groupe, l’étiquette de la bonne ligne.`,PD+`def premiers(df):\n    lignes = df.loc[df.groupby("ville")["note"].idxmax()]\n    return dict(zip(lignes["ville"], lignes["nom"]))`,R`<code>max()</code> donnerait la note, pas la personne.`);
window.PY6=X;if(window.REVPY)Object.assign(REVPY.X,X);
})();
