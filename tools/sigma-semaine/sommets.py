# python sommets.py dossier_des_montagnes : écrit revisions/{sigma,mirage}/sommets.js pour les montagnes dont les neuf images sont là, dans l'ordre des semaines
import sys,json,pathlib
R=pathlib.Path(__file__).resolve().parents[2]/'revisions';M=pathlib.Path(sys.argv[1])
# ordre des semaines : la première est celle du lundi 28 décembre 2026
L=[('anglais','Pic du Midi d’Ossau','le Pic du Midi d’Ossau',2884),('python','Mont Aiguille','le Mont Aiguille',2087),('fourier','Aiguilles d’Arves','les Aiguilles d’Arves',3514),('methodes','La Meije','la Meije',3983),('marches','Cirque de Gavarnie','le cirque de Gavarnie',3200),('structures','Barre des Écrins','la Barre des Écrins',4102),('eco','Dent de Crolles','la Dent de Crolles',2062),('bdd','Vignemale','le Vignemale',3298),('sport','Grande Casse','la Grande Casse',3855)]
# longues falaises : sur ordinateur, le sommet est posé plus bas pour ne pas passer sous le texte de gauche (part de la hauteur du décor)
YL=dict(methodes=.35,marches=.42,eco=.4)
K='aube matin midi gouter soir veille nuit fa fb'.split();S=[]
for i,n,v,a in L:
    f=M/i/'ch.json'
    if not f.exists() or not all((R/f'decor/sommets/{i}/{k}2.webp').exists() for k in K): print('pas encore',i);continue
    c=json.loads(f.read_text());assert c['b']<a,(i,c['b'],a);S.append(dict(id=i,n=n,v=v,a=a,**({'yl':YL[i]} if i in YL else {}),**{k:c[k] for k in('b','r','sx','sy','ch')}))
for x in('sigma','mirage'): (R/x/'sommets.js').write_text('/* Écrit par tools/sigma-semaine/sommets.py */\nwindow.SEM='+json.dumps(S,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(S),'montagnes')
