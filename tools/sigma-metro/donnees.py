# stations et lignes de métro -> metro-data.js. Paris : Île-de-France Mobilités (stations par ligne) ; autres villes : IGN (BD TOPO) ; ordre des stations écrit à la main et vérifié par les distances
import json,math,re,unicodedata as U,collections as C,sys
nn=lambda s:re.sub(r'[^a-z0-9]+',' ',U.normalize('NFD',re.sub('[–’]',' ',s).lower()).encode('ascii','ignore').decode()).strip()
PARIS='''1 FFCE00 la defense,esplanade,pont de neuilly,sablons,porte maillot,argentine,charles de gaulle etoile,george v,franklin,champs elysees,concorde,tuileries,palais royal,louvre rivoli,chatelet,hotel de ville,saint paul,bastille,gare de lyon,reuilly,nation,porte de vincennes,saint mande,berault,chateau de vincennes
2 0064B0 porte dauphine,victor hugo,charles de gaulle etoile,ternes,courcelles,monceau,villiers,rome,place de clichy,blanche,pigalle,anvers,barbes,la chapelle,stalingrad,jaures,colonel fabien,belleville,couronnes,menilmontant,pere lachaise,philippe auguste,alexandre dumas,avron,nation
3 9F9825 pont de levallois,anatole france,louise michel,porte de champerret,pereire,wagram,malesherbes,villiers,europe,saint lazare,havre,opera,quatre septembre,bourse,sentier,reaumur,arts et metiers,temple,republique,parmentier,rue saint maur,pere lachaise,gambetta,porte de bagnolet,gallieni
3b 98D4E2 porte des lilas,saint fargeau,pelleport,gambetta
4 C04191 porte de clignancourt,simplon,marcadet,chateau rouge,barbes,gare du nord,gare de l est,chateau d eau,strasbourg,reaumur,etienne marcel,les halles,chatelet,cite,saint michel,odeon,saint germain,saint sulpice,saint placide,montparnasse,vavin,raspail,denfert,mouton,alesia,porte d orleans,mairie de montrouge,barbara,bagneux
5 F28E42 bobigny pablo,bobigny pantin,eglise de pantin,hoche,porte de pantin,ourcq,laumiere,jaures,stalingrad,gare du nord,gare de l est,jacques bonsergent,republique,oberkampf,richard lenoir,breguet,bastille,quai de la rapee,gare d austerlitz,saint marcel,campo,place d italie
6 83C491 charles de gaulle etoile,kleber,boissiere,trocadero,passy,bir hakeim,dupleix,la motte,cambronne,sevres lecourbe,pasteur,montparnasse,edgar quinet,raspail,denfert,saint jacques,glaciere,corvisart,place d italie,nationale,chevaleret,quai de la gare,bercy,dugommier,daumesnil,bel air,picpus,nation
7 F3A4BA la courneuve,fort d aubervilliers,aubervilliers pantin,porte de la villette,corentin cariou,crimee,riquet,stalingrad,louis blanc,chateau landon,gare de l est,poissonniere,cadet,le peletier,chaussee d antin,opera,pyramides,palais royal,pont neuf,chatelet,pont marie,sully,jussieu,place monge,censier,les gobelins,place d italie,tolbiac,maison blanche,le kremlin,villejuif leo,villejuif paul,villejuif louis/maison blanche,porte d italie,porte de choisy,porte d ivry,pierre et marie,mairie d ivry
7b 83C491 louis blanc,jaures,bolivar,buttes chaumont,botzaris,place des fetes,pre saint gervais,danube,botzaris
8 CEADD2 balard,lourmel,boucicaut,felix faure,commerce,la motte,ecole militaire,la tour maubourg,invalides,concorde,madeleine,opera,richelieu,grands boulevards,bonne nouvelle,strasbourg,republique,filles du calvaire,saint sebastien,chemin vert,bastille,ledru,faidherbe,reuilly,montgallet,daumesnil,michel bizot,porte doree,porte de charenton,liberte,charenton ecoles,ecole veterinaire,maisons alfort stade,maisons alfort les,creteil l echat,creteil universite,creteil prefecture,creteil pointe
9 D5C900 pont de sevres,billancourt,marcel sembat,porte de saint cloud,exelmans,michel ange molitor,michel ange auteuil,jasmin,ranelagh,la muette,rue de la pompe,trocadero,iena,alma,franklin,saint philippe,miromesnil,saint augustin,havre,chaussee d antin,richelieu,grands boulevards,bonne nouvelle,strasbourg,republique,oberkampf,saint ambroise,voltaire,charonne,rue des boulets,nation,buzenval,maraichers,porte de montreuil,robespierre,croix de chavaux,mairie de montreuil
10 E3B32A boulogne pont,boulogne jean,porte d auteuil,michel ange auteuil,eglise d auteuil,javel,charles michels,avenue emile zola,la motte,segur,duroc,vaneau,sevres babylone,mabillon,odeon,cluny,maubert,cardinal lemoine,jussieu,gare d austerlitz/boulogne jean,michel ange molitor,chardon lagache,mirabeau,javel
11 8D5E2A chatelet,hotel de ville,rambuteau,arts et metiers,republique,goncourt,belleville,pyrenees,jourdain,place des fetes,telegraphe,porte des lilas,mairie des lilas,serge gainsbourg,romainville,montreuil hopital,la dhuys,coteaux,rosny
12 00814F mairie d aubervilliers,aime cesaire,front populaire,porte de la chapelle,marx dormoy,marcadet,jules joffrin,lamarck,abbesses,pigalle,saint georges,notre dame de lorette,trinite,saint lazare,madeleine,concorde,assemblee,solferino,rue du bac,sevres babylone,rennes,notre dame des champs,montparnasse,falguiere,pasteur,volontaires,vaugirard,convention,porte de versailles,corentin celton,mairie d issy
13 98D4E2 saint denis universite,basilique,saint denis porte,carrefour pleyel,mairie de saint ouen,garibaldi,porte de saint ouen,guy moquet,la fourche,place de clichy,liege,saint lazare,miromesnil,champs elysees,invalides,varenne,saint francois,duroc,montparnasse,gaite,pernety,plaisance,porte de vanves,malakoff plateau,malakoff rue,chatillon/les courtilles,les agnettes,gabriel peri,mairie de clichy,porte de clichy,brochant,la fourche
14 662483 saint denis pleyel,mairie de saint ouen,saint ouen,porte de clichy,pont cardinet,saint lazare,madeleine,pyramides,chatelet,gare de lyon,bercy,cour saint emilion,bibliotheque,olympiades,maison blanche,hopital bicetre,villejuif gustave,l hay,chevilly,thiais,aeroport'''
V=dict(lyon=('69','''A EE3897 perrache,ampere,bellecour,cordeliers,hotel de ville,foch,massena,charpennes,republique,gratte,flachet,cusset,bonnevay,vaulx
B 0075BF charpennes,brotteaux,part dieu,guichard,saxe,jean mace,jean jaures,debourg,gerland,oullins gare,oullins centre,genis
C F99D1D hotel de ville,croix paquet,croix rousse,henon,cuire
D 00954A vaise,valmy,gorge,vieux lyon,bellecour,guillotiere,saxe,garibaldi,sans souci,lumiere,grange,laennec,mermoz,parilly,venissieux'''),
marseille=('13','''M1 0089C4 fourragere,barnabe,louis armand,blancarde,timone,baille,castellane,estrangin,vieux port,colbert,charles,reformes,cinq avenues,chartreux,saint just,malpasse,frais vallon,la rose
M2 E2001A geze,bougainville,national,desiree,joliette,guesde,charles,noailles,mont,castellane,perier,rond point,dromel'''),
toulouse=('31','''A E3002B gramont,argoulets,roseraie,jolimont,marengo,jean jaures,capitole,esquirol,cyprien,patte d oie,arenes,lestang,mermoz,bagatelle,mirail,reynerie,bellefontaine,basso
B FFD500 borderouge,trois cocus,la vache,barriere,minimes,canal du midi,compans,jeanne,jean jaures,verdier,carmes,palais,saint michel,empalot,agne,saouzelong,rangueil,pharmacie,sabatier,ramonville'''),
lille=('59','''1 FFC20E 4 cantons,cite scientifique,triolo,villeneuve,pont de bois,square flandres,hellemmes,marbrerie,fives,caulier,lille flandres,rihour,republique,gambetta,wazemmes,des postes,lambret,eurasante
2 E2001A philibert,bourg,des enfants,mitterie,pont superieur,lambersart,canteleu,bois blanc,port de lille,cormontaigne,montebello,des postes,d arras,de douai,valenciennes,grand palais,mairie de lille,lille flandres,lille europe,pellevoisin,mons sarts,mairie de mons,fort de mons,les pres,jean jaures,wasquehal pave,wasquehal hotel,croix centre,mairie de croix,epeule,charles de gaulle,eurotele,grand place,lebas,alsace,mercure,carliers,sebastopol,tourcoing centre,colbert,phalempins,neuville,bourgogne,dron'''),
rennes=('35','''a E2001A kennedy,villejean,pontchaillou,anatole,sainte anne,republique,charles de gaulle,gares,cartier,clemenceau,freville,italie,triangle,blosne,poterie
b 00963F saint jacques,courrouze,cleunay,mabilais,colombier,gares,saint germain,sainte anne,ferry,gros chene,gayeulles,curie,beaulieu,atalante,viasilva'''))
BEAU={'charles de gaulle etoile':'Charles de Gaulle – Étoile','aeroport d orly':'Aéroport d’Orly','l hay les roses':'L’Haÿ-les-Roses','thiais orly':'Thiais – Orly','reaumur sebastopol':'Réaumur – Sébastopol','ledru rollin':'Ledru-Rollin','faidherbe chaligny':'Faidherbe – Chaligny','la motte picquet grenelle':'La Motte-Picquet – Grenelle','la tour maubourg':'La Tour-Maubourg','campo formio':'Campo-Formio','aubervilliers pantin quatre chemins':'Aubervilliers – Pantin – Quatre Chemins','bobigny pablo picasso':'Bobigny – Pablo Picasso','pereire levallois':'Pereire','trinite d estienne d orves':'Trinité – d’Estienne d’Orves','villejuif paul vaillant couturier':'Villejuif – Paul Vaillant-Couturier','avenue emile zola':'Avenue Émile-Zola',
'gare part dieu vivier merle':'Gare Part-Dieu','gare de vaise gerard collomb':'Gare de Vaise','henon':'Hénon','gratte ciel':'Gratte-Ciel','ampere victor hugo':'Ampère – Victor Hugo','saxe gambetta':'Saxe – Gambetta','place guichard':'Place Guichard','perier':'Périer','estrangin':'Estrangin – Préfecture','reformes canebiere':'Réformés – Canebière','cinq avenues longchamp':'Cinq-Avenues – Longchamp','flachet alain gilles':'Flachet','hotel de ville louis pradel':'Hôtel de Ville – Louis Pradel','montplaisir lumiere':'Monplaisir – Lumière','saint jean vieux lyon':'Vieux Lyon','stade de gerland le lou':'Stade de Gerland','saint genis laval hopital lyon sud':'Saint-Genis-Laval – Hôpital Lyon Sud','oullins gare':'Gare d’Oullins','minimes claude nougaro':'Minimes','saint michel marcel langer':'Saint-Michel – Marcel-Langer','gare jean lebas':'Gare Jean Lebas','metro saint philibert':'Saint-Philibert','bois blanc':'Bois Blancs','maisons des enfants':'Maison des Enfants','4 cantons stade pierre mauroy':'4 Cantons – Stade Pierre-Mauroy','cite scientifique professeur gabillard':'Cité scientifique','c h u centre oscar lambret':'CHU – Centre Oscar-Lambret','c h u eurasante':'CHU – Eurasanté','c h dron':'CH Dron','henry freville':'Henri Fréville','les pres edgard pisani':'Les Prés – Edgard Pisani','gares':'Gares','irene joliot curie':'Joliot-Curie – Chateaubriand','j f kennedy':'J. F. Kennedy','marengo':'Marengo – SNCF','charles de gaulle':'Charles de Gaulle','eurotéleport':'Eurotéléport','tourcoing sebastopol':'Tourcoing Sébastopol','patte d oie':'Patte d’Oie','atalante':'Atalante'}
def beau(n):
    n=re.sub(r'^Station de Métro ','',n);b=BEAU.get(nn(n))
    if b: return b
    n=n.replace("'",'’').replace(' - ',' – ');n=re.sub(r'(?<=[a-zéÉ])–(?=[A-ZL])',' – ',n);return n[0].upper()+n[1:]
def dist(a,b): return math.hypot((a[0]-b[0])*111195,(a[1]-b[1])*111195*math.cos(math.radians(a[0])))
S=[];LI=[];ix={}
def ville(v,txt,src):  # src[ligne ou None] -> [(nom,lat,lon)]
    for l in txt.split('\n'):
        k,c,r=l.split(' ',2);use=set();T=[]
        for br in r.split('/'):
            t=[]
            for w in br.split(','):
                q=[s for s in (src.get(k) or src[None]) if nn(s[0])==w] or [s for s in (src.get(k) or src[None]) if (' '+nn(s[0])).find(' '+w)==0] or [s for s in (src.get(k) or src[None]) if (' '+nn(s[0])+' ').find(' '+w)>=0]
                if len({s[0] for s in q})!=1: print('??',v,k,w,[s[0] for s in q]);continue
                s=q[0]
                if len(q)>1 and t: s=min(q,key=lambda z:dist(z[1:],S[t[-1]][1:3]))
                use.add(s[0]);key=(v,nn(beau(s[0])))
                if key not in ix: ix[key]=len(S);S.append([beau(s[0]),0,0,[],[]])
                i=ix[key]
                if k not in S[i][3]: S[i][3].append(k);S[i][4].append(s[1:]);S[i][1]=round(sum(p[0] for p in S[i][4])/len(S[i][4]),5);S[i][2]=round(sum(p[1] for p in S[i][4])/len(S[i][4]),5)
                t.append(i)
            d=[(round(dist(S[a][1:3],S[b][1:3])),S[a][0],S[b][0]) for a,b in zip(t,t[1:])];m=[z for z in d if z[0]>2300 or z[0]<180]
            if m: print(v,k,m)
            T.append(t)
        rest=[s[0] for s in src.get(k,[]) if s[0] not in use]
        if rest: print('oubliées',v,k,rest)
        LI.append([v,k,c,T])
lm=C.defaultdict(list)
for s in json.load(open('gh/lm.json'))['stations']:
    if s['latitude'] is not None: lm[s['lineId'].replace('bis','b')].append((s['name'],s['latitude'],s['longitude']))
ville('paris',PARIS,lm)
ig=C.defaultdict(list)
for f in json.load(open('data/st.json'))['features']:
    p=f['properties'];c=f['geometry']['coordinates'][0][0]
    if p['etat_de_l_objet']=='En service': ig[p['insee_commune'][:2]].append((p['toponyme'] or 'sans nom',sum(q[1] for q in c)/len(c),sum(q[0] for q in c)/len(c)))
ig['59'].append(('Wasquehal – Pavé de Lille',50.6637,3.1305))   # absente de l'IGN : même place que l'arrêt de tram du même nom
for v,(dep,t) in V.items():
    ville(v,t,{None:ig[dep]});us={s[0] for s in S};print(v,'non prises :',[s for s in ig[dep] if beau(s[0]) not in us])
esp=[(s[0],round(max(dist(a,b) for a in s[4] for b in s[4]))) for s in S if len(s[4])>1];print('correspondances étalées',[e for e in esp if e[1]>260])
NV=dict(paris='Paris',lyon='Lyon',marseille='Marseille',toulouse='Toulouse',lille='Lille',rennes='Rennes')
f=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
open(sys.argv[1],'w').write("/* Révisions Σ : stations et lignes de métro, fait par tools/sigma-metro. Paris : données ouvertes d’Île-de-France Mobilités (mai 2026). Autres villes : IGN, BD TOPO.\n   S : nom, latitude, longitude. L : ville, numéro, couleur, branches (rangs dans S, dans l'ordre). */\nwindow.METRO={S:"+f([s[:3] for s in S])+",L:"+f([[NV[v],k,c,T] for v,k,c,T in LI])+"};\n");print(len(S),'stations',len(LI),'lignes',[len({i for t in l[3] for i in t}) for l in LI])
