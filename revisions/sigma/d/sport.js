/* Sport : programmes sans matériel (≈10 min) selon l'objectif choisi, séance salle, coach IA. Données : « sport-v1 » (synchronisées). */
(function(){
const KEY='sport-v1',DAY=864e5;
/* ---------- exercices : variantes de la plus facile à la plus dure ---------- */
const EX={
  pompes:{n:'Pompes',m:['pecs','triceps'],v:['Pompes sur les genoux','Pompes classiques','Pompes lentes (3 s en descente)','Pompes pieds sur une chaise'],c:'Corps gainé et bien droit, mains un peu plus larges que les épaules, la poitrine descend près du sol.'},
  diamant:{n:'Pompes serrées',m:['triceps'],v:['Pompes serrées sur les genoux','Pompes serrées (mains sous la poitrine)','Pompes diamant (pouces et index collés)','Pompes diamant lentes (3 s en descente)'],c:'Coudes collés au corps : ce sont les triceps qui poussent.'},
  dips:{n:'Dips sur une chaise',m:['triceps'],v:['Dips jambes pliées','Dips jambes tendues','Dips lents (3 s en descente)','Dips pieds sur une 2e chaise'],c:'Chaise contre un mur. Dos près du siège, descends jusqu’à ce que les coudes fassent un angle droit.'},
  sphinx:{n:'Pompes sphinx',m:['triceps'],v:['Sphinx sur les genoux','Sphinx sur les pieds','Sphinx lents','Sphinx pieds surélevés'],c:'Sur les avant-bras en planche, pousse avec les paumes pour tendre les bras, puis reviens sur les avant-bras.'},
  pike:{n:'Pompes piquées',m:['epaules','triceps'],v:['Pompes piquées sur les genoux','Pompes piquées','Pompes piquées lentes','Pompes piquées pieds sur une chaise'],c:'Fesses en l’air (forme de V), la tête descend entre les mains. Ça vise les épaules.'},
  tirage:{n:'Tirage sous une table',m:['dos','biceps'],v:['Tirage genoux pliés','Tirage jambes tendues','Tirage paumes vers toi (biceps)','Tirage lent, 2 s en haut'],c:'Allongé sous une table bien solide, attrape le bord et tire la poitrine vers la table. Teste d’abord que la table ne bascule pas.'},
  curlsac:{n:'Curls avec un sac à dos',m:['biceps'],v:['Sac léger (2-3 livres)','Sac moyen (livres + 1 bouteille)','Sac lourd (bouteilles d’eau)','Sac lourd, 3 s en descente'],c:'Tiens le sac par la poignée ou les bretelles, coudes collés, monte sans balancer le dos.'},
  marteau:{n:'Curls marteau au sac',m:['biceps','avant-bras'],v:['Sac léger','Sac moyen','Sac lourd','Sac lourd, 3 s en descente'],c:'Pouce vers le haut comme si tu tenais un marteau. Travaille le côté du bras et l’avant-bras.'},
  serviette:{n:'Curl serviette en force',m:['biceps'],v:['5 s de poussée, 5 s de pause','8 s de poussée','10 s de poussée max','Monte et descends lentement contre la serviette'],c:'Assis, serviette sous le pied, tiens les deux bouts et tire vers le haut aussi fort que possible : le pied résiste.'},
  porte:{n:'Curl au cadre de porte',m:['biceps'],v:['Pieds proches de la porte','Pieds plus loin','Un bras à la fois','Un bras, 3 s en descente'],c:'Attrape le cadre d’une porte, penche-toi en arrière bras tendus, puis tire-toi en pliant les coudes.'},
  poignets:{n:'Poignets au sac',m:['avant-bras'],v:['Sac léger','Sac moyen','Sac lourd','Sac lourd + maintien 30 s'],c:'Avant-bras posés sur les cuisses, seuls les poignets bougent pour monter le sac.'},
  essore:{n:'Essorer la serviette',m:['avant-bras'],v:['Serviette sèche','Serviette pliée en deux','Serviette épaisse','Tours lents et à fond'],c:'Tords une serviette comme pour l’essorer, dans un sens puis dans l’autre.'},
  larges:{n:'Pompes larges',m:['pecs'],v:['Pompes larges sur les genoux','Pompes larges','Pompes larges lentes (3 s)','Pompes larges pieds surélevés'],c:'Mains bien plus larges que les épaules : ce sont les pecs qui travaillent le plus.'},
  declinees:{n:'Pompes déclinées',m:['pecs','epaules'],v:['Pieds sur une marche','Pieds sur une chaise','Pieds sur une chaise, lentes','Pieds sur une chaise, pause en bas'],c:'Pieds posés sur une chaise, corps bien droit : ça vise le haut des pecs.'},
  crunch:{n:'Crunchs',m:['abdos'],v:['Mains sur la poitrine','Mains aux tempes','Pause 2 s en haut','Jambes levées à angle droit'],c:'Bas du dos collé au sol, enroule le haut du dos sans tirer sur la nuque.'},
  releves:{n:'Relevés de jambes',m:['abdos'],v:['Genoux pliés','Jambes tendues','Lents, 3 s pour descendre','Sans toucher le sol en bas'],c:'Mains au sol, bas du dos plaqué : monte les jambes jusqu’à la verticale.'},
  velo:{n:'Crunch vélo',m:['abdos'],v:['Lent','Rythme normal','Pause 1 s de chaque côté','Rapide mais contrôlé'],c:'Coude vers le genou opposé pendant que l’autre jambe se tend, puis change.'},
  laterale:{n:'Planche latérale',m:['abdos','gainage'],v:['Sur les genoux','Jambes tendues','Hanches qui montent et descendent','Bras du dessus tendu vers le ciel'],c:'Sur l’avant-bras, corps aligné de la tête aux pieds, monte les hanches. Change de côté au 2e tour.'},
  climber:{n:'Mountain climbers',m:['abdos','cardio'],v:['Lents','Rythme normal','Rapides','Genou vers le coude opposé'],c:'En planche bras tendus, ramène les genoux vers la poitrine l’un après l’autre.'},
  twist:{n:'Russian twist',m:['abdos'],v:['Pieds au sol','Pieds décollés','Avec une bouteille d’eau','Bouteille et pieds décollés'],c:'Assis, buste penché en arrière, tourne les épaules d’un côté puis de l’autre.'},
  squat:{n:'Squats',m:['jambes'],v:['Squat jusqu’à une chaise','Squats','Squats lents (3 s pour descendre)','Squats avec pause en bas'],c:'Pieds largeur d’épaules, descends comme pour t’asseoir, talons au sol et dos droit.'},
  fente:{n:'Fentes',m:['jambes'],v:['Fentes avec une main sur un mur','Fentes alternées','Fentes lentes','Fentes sautées'],c:'Grand pas en avant, descends jusqu’à ce que les deux genoux fassent un angle droit.'},
  pont:{n:'Pont fessier',m:['jambes'],v:['Pont classique','Pause 2 s en haut','Une jambe à la fois','Pieds sur une chaise'],c:'Allongé, pieds à plat : pousse dans les talons pour monter les hanches, serre les fessiers.'},
  chaisemur:{n:'Chaise contre le mur',m:['jambes'],v:['Cuisses un peu au-dessus de l’horizontale','Cuisses à l’horizontale','À l’horizontale, talons décollés','Sur une jambe, en alternant'],c:'Dos collé au mur, genoux à angle droit : tiens la position sans bouger.'},
  mollets:{n:'Mollets',m:['jambes'],v:['Deux pieds au sol','Deux pieds sur une marche','Un pied à la fois','Un pied, sur une marche'],c:'Monte sur la pointe des pieds le plus haut possible, redescends lentement.'},
  jsquat:{n:'Squats sautés',m:['jambes','cardio'],v:['Squat puis montée sur la pointe des pieds','Petits sauts','Grands sauts','Sauts enchaînés'],c:'Descends en squat puis saute ; reçois-toi en douceur en pliant les genoux.'},
  jacks:{n:'Jumping jacks',m:['cardio'],v:['Pas sur le côté, sans sauter','Jumping jacks','Jumping jacks rapides','Avec un squat à chaque fois'],c:'Saute en écartant les jambes et en levant les bras, puis reviens.'},
  genoux:{n:'Montées de genoux',m:['cardio','jambes'],v:['En marchant sur place','Rythme normal','Rapides','Genoux à hauteur des hanches'],c:'Cours sur place en montant les genoux, les bras suivent le mouvement.'},
  burpee:{n:'Burpees',m:['cardio','jambes','pecs'],v:['Sans sauter (en marchant les pieds)','Sans pompe','Avec pompe','Rapides'],c:'Accroupi, mains au sol, pieds en arrière en planche, reviens et saute bras en l’air.'},
  superman:{n:'Superman',m:['dos'],v:['Bras seulement','Bras et jambes','Pause 2 s en haut','Mouvements de nage'],c:'À plat ventre, lève en même temps les bras et les jambes, regard vers le sol.'},
  planche:{n:'Planche épaules',m:['epaules','gainage'],v:['Planche sur les genoux','Planche bras tendus','Planche en touchant les épaules','Planche en marchant sur les mains'],c:'Bras tendus, corps droit. Ne laisse pas tomber les hanches.'}
};
const WARM={n:'Échauffement',d:60,c:'Grands cercles de bras, puis quelques squats légers et montées de genoux pour chauffer tout le corps.'};
const COOL={n:'Étirements',d:60,c:'Étire les pecs contre un cadre de porte, puis les triceps (main dans le dos) et les biceps (bras tendu, paume contre le mur).'};
const KINDS={
  A:{n:'Triceps et pecs',s:'Poussée',ex:['pompes','diamant','dips','sphinx'],m:['triceps','pecs']},
  B:{n:'Biceps et dos',s:'Tirage',ex:['tirage','curlsac','serviette','poignets'],m:['biceps','dos','avant-bras']},
  C:{n:'Épaules et bras complets',s:'Mixte',ex:['pike','marteau','diamant','porte'],m:['epaules','biceps','triceps']},
  L:{n:'Récupération active',s:'Léger',ex:['essore','planche','poignets','porte'],m:['avant-bras'],light:true}
};
Object.assign(KINDS,{
  AB1:{n:'Abdos',s:'Abdos',ex:['crunch','releves','planche','velo'],m:['abdos']},
  AB2:{n:'Gainage',s:'Gainage',ex:['planche','laterale','climber','twist'],m:['abdos','gainage']},
  AB3:{n:'Ventre plat',s:'Ventre plat',ex:['climber','velo','releves','laterale'],m:['abdos','cardio']},
  PE1:{n:'Pectoraux',s:'Pecs',ex:['pompes','larges','declinees','dips'],m:['pecs','triceps']},
  PE2:{n:'Pecs et épaules',s:'Pecs + épaules',ex:['larges','pike','diamant','planche'],m:['pecs','epaules']},
  J1:{n:'Jambes et fessiers',s:'Jambes',ex:['squat','fente','pont','chaisemur'],m:['jambes']},
  J2:{n:'Jambes explosives',s:'Explosif',ex:['jsquat','fente','mollets','pont'],m:['jambes','cardio']},
  CA1:{n:'Cardio',s:'Cardio',ex:['jacks','genoux','burpee','climber'],m:['cardio']},
  CA2:{n:'Cardio et jambes',s:'Cardio + jambes',ex:['jsquat','jacks','burpee','genoux'],m:['cardio','jambes']},
  DO1:{n:'Dos et posture',s:'Dos',ex:['superman','tirage','laterale','porte'],m:['dos']},
  DO2:{n:'Dos et épaules',s:'Dos + épaules',ex:['superman','pike','tirage','planche'],m:['dos','epaules']},
  FU1:{n:'Corps complet',s:'Complet 1',ex:['burpee','squat','pompes','planche'],m:['jambes','pecs','abdos','cardio']},
  FU2:{n:'Corps complet 2',s:'Complet 2',ex:['fente','tirage','crunch','jacks'],m:['jambes','dos','abdos','cardio']}
});
/* objectifs proposés à l'arrivée */
const GOALS={
  bras:{n:'Gros bras',d:'Biceps, triceps, épaules',ic:'curlsac',kinds:['A','B','C'],c:'#ff5a36'},
  abdos:{n:'Abdos',d:'Ventre plat et gainage',ic:'crunch',kinds:['AB1','AB2','AB3'],c:'#ff9f0a'},
  pecs:{n:'Pectoraux',d:'Un torse plus large',ic:'larges',kinds:['PE1','PE2'],c:'#e0243c'},
  jambes:{n:'Jambes et fessiers',d:'Cuisses, fessiers, mollets',ic:'squat',kinds:['J1','J2'],c:'#30b158'},
  cardio:{n:'Cardio',d:'Endurance et perte de gras',ic:'jacks',kinds:['CA1','CA2'],c:'#2f6df0'},
  dos:{n:'Dos et posture',d:'Se tenir droit, dos solide',ic:'superman',kinds:['DO1','DO2'],c:'#bf5af2'},
  complet:{n:'Corps complet',d:'Un peu de tout',ic:'burpee',kinds:['FU1','FU2'],c:'#13a0b5'}
};
const goal=()=>GOALS[S.goal]?S.goal:'bras';
const rot=()=>GOALS[goal()].kinds;
const GYM=[
  {n:'Développé couché (barre ou haltères)',s:'3 × 8-10',m:['pecs','triceps']},
  {n:'Tirage vertical, prise serrée paumes vers toi',s:'3 × 10',m:['dos','biceps']},
  {n:'Curl haltères sur banc incliné',s:'3 × 10',m:['biceps']},
  {n:'Extension triceps à la poulie (corde)',s:'3 × 12',m:['triceps']},
  {n:'Curl marteau',s:'3 × 12',m:['biceps','avant-bras']},
  {n:'Dips (assistés si besoin)',s:'3 × max',m:['triceps','pecs']}
];
const GYMS={
  bras:null,
  abdos:[{n:'Crunch à la poulie haute',s:'3 × 12',m:['abdos']},{n:'Relevés de jambes suspendu',s:'3 × 10',m:['abdos']},{n:'Planche lestée',s:'3 × 40 s',m:['abdos','gainage']},{n:'Rotation au câble (woodchop)',s:'3 × 12 par côté',m:['abdos']}],
  pecs:[{n:'Développé couché',s:'4 × 8',m:['pecs','triceps']},{n:'Développé incliné haltères',s:'3 × 10',m:['pecs','epaules']},{n:'Écarté à la poulie',s:'3 × 12',m:['pecs']},{n:'Dips',s:'3 × max',m:['pecs','triceps']}],
  jambes:[{n:'Squat (barre ou presse)',s:'4 × 8',m:['jambes']},{n:'Soulevé de terre jambes tendues',s:'3 × 10',m:['jambes','dos']},{n:'Fentes marchées haltères',s:'3 × 10 par jambe',m:['jambes']},{n:'Mollets à la machine',s:'3 × 15',m:['jambes']}],
  cardio:[{n:'Rameur',s:'10 min',m:['cardio','dos']},{n:'Vélo en fractionné (30 s vite / 30 s calme)',s:'10 min',m:['cardio','jambes']},{n:'Tapis incliné en marche rapide',s:'10 min',m:['cardio']}],
  dos:[{n:'Tirage vertical',s:'4 × 10',m:['dos','biceps']},{n:'Rowing haltère',s:'3 × 10 par bras',m:['dos']},{n:'Face pull à la poulie',s:'3 × 15',m:['dos','epaules']},{n:'Extensions lombaires',s:'3 × 12',m:['dos']}],
  complet:[{n:'Squat',s:'3 × 10',m:['jambes']},{n:'Développé couché',s:'3 × 10',m:['pecs','triceps']},{n:'Tirage vertical',s:'3 × 10',m:['dos','biceps']},{n:'Planche',s:'3 × 45 s',m:['abdos']}]
};
const WORK=40,REST=20,ROUNDS=2;
/* ---------- état ---------- */
const today=(o=0)=>{const d=new Date(Date.now()+o*DAY);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const diff=(a,b)=>Math.round((new Date(a)-new Date(b))/DAY);
function load(){let s;try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}s=s||{};s.lv=s.lv||{};s.log=s.log||[];s.plan=s.plan||[];s.gym=s.gym||null;s.goal=s.goal||'bras';s.meas=s.meas||[];if(s.obj===undefined)s.obj=1;return s}
let S=load();
function save(){S.at=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}window.REVSYNC?.dirty?.()}
addEventListener('revsync:updated',e=>{if(e.detail?.keys?.includes(KEY)){S=load();dispatchEvent(new Event('sport:changed'))}});
addEventListener('storage',e=>{if(e.key===KEY){S=load();dispatchEvent(new Event('sport:changed'))}});
const lv=id=>S.lv[id]?.l??1;
function setLv(id,d){const l=Math.max(0,Math.min(EX[id].v.length-1,lv(id)+d));S.lv[id]={l,u:Date.now()}}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function addLog(e){const x={id:uid(),d:today(),t:Date.now(),...e};S.log.push(x);S.log.sort((a,b)=>a.t-b.t);save();return x}
function delLog(id){const x=S.log.find(l=>l.id===id);if(x){x.del=1;x.u=Date.now();save()}}
const logs=()=>S.log.filter(l=>!l.del);
const musclesOf=l=>l.m||(KINDS[l.kind]?.m)||[];
/* ---------- prochaine séance ---------- */
function next(){
  const t=today(),p=S.plan.find(x=>x.d===t);
  const L=logs(),done=L.filter(l=>l.d===t&&KINDS[l.kind]);
  if(p&&p.kind==='repos')return{kind:'repos',why:p.why||'Jour de repos prévu par ton coach.',src:'ia'};
  if(p&&KINDS[p.kind]&&!done.some(l=>l.kind===p.kind))return{kind:p.kind,why:p.why||'Prévu par ton coach.',src:'ia'};
  const ROT=rot(),last=[...L].reverse().find(l=>ROT.includes(l.kind));
  let k=last?ROT[(ROT.indexOf(last.kind)+1)%ROT.length]:ROT[0];
  if(done.length)return{kind:'L',why:'Tu as déjà fait ta séance aujourd’hui. Bonus léger si tu veux.',src:'auto',bonus:true};
  /* si un muscle a déjà beaucoup travaillé hier ou aujourd'hui (salle, autre sport…), on change de séance */
  const recent=L.filter(l=>diff(t,l.d)<=1&&!KINDS[l.kind]);
  const hit=new Set(recent.flatMap(musclesOf));
  const heavy=recent.some(l=>l.int==='forte');
  if(hit.size){const ok=ROT.filter(r=>!KINDS[r].m.some(m=>hit.has(m)));
    if(ok.length)return{kind:ok.includes(k)?k:ok[0],why:'Tu as déjà travaillé '+[...hit].map(nom).join(', ')+' récemment : on fait travailler autre chose.',src:'auto'};
    return{kind:'L',why:'Tes bras ont déjà bien travaillé'+(heavy?' (séance intense)':'')+' : séance légère pour récupérer.',src:'auto'}}
  return{kind:k,why:last?'Suite de ton cycle '+ROT.map(r=>KINDS[r].s).join(' → ')+'.':'Première séance de ton programme « '+GOALS[goal()].n+' ».',src:'auto'};
}
const NOMS={abdos:'les abdos',biceps:'les biceps',triceps:'les triceps',pecs:'les pecs',epaules:'les épaules',dos:'le dos','avant-bras':'les avant-bras',jambes:'les jambes',cardio:'le cardio',gainage:'le gainage'};
function nom(m){return NOMS[m]||m}
/* déroulé minuté d'une séance (≈10 min) */
function steps(kind){
  const K=KINDS[kind],out=[{...WARM,type:'warm'}];
  const RN=K.light?2:rounds();
  for(let r=0;r<RN;r++)K.ex.forEach((id,i)=>{
    out.push({type:'work',id,n:EX[id].n,v:EX[id].v[lv(id)],c:EX[id].c,d:K.light?35:WORK,round:r+1});
    if(!(r===RN-1&&i===K.ex.length-1))out.push({type:'rest',d:K.light?25:REST});
  });
  out.push({...COOL,type:'cool'});
  return out;
}
const total=k=>steps(k).reduce((a,s)=>a+s.d,0);
function week(){const t=today();return logs().filter(l=>diff(t,l.d)<7)}
function streak(){const days=new Set(logs().map(l=>l.d));let n=0;for(let i=days.has(today())?0:1;;i++){if(days.has(today(-i)))n++;else break}return n}
/* ---------- coach IA (Gemini) ---------- */
function context(){
  const t=today();
  return {aujourdhui:t,jour:new Date().toLocaleDateString('fr-FR',{weekday:'long'}),
    objectif:'Objectif choisi : '+GOALS[goal()].n+' ('+GOALS[goal()].d+'). Pas de matériel à la maison, séances de '+Math.round(total(rot()[0])/60)+' minutes ('+rounds()+' tours). Va rarement à la salle.',
    progression:(()=>{const p=progress();return{seances_qui_comptent:p.n,cible_resultats_visibles:p.goal,seances_par_semaine:p.rate,semaines_restantes_estimees:p.eta}})(),
    mesures:meas().slice(-6).map(m=>({date:m.d,tour_de_bras_cm:m.bras,pompes_max:m.pompes})),
    seances_maison:Object.fromEntries([...rot(),'L'].map(k=>[k,KINDS[k].n+' : '+KINDS[k].ex.map(id=>EX[id].n).join(', ')])),
    exercices:Object.fromEntries(Object.entries(EX).filter(([id])=>[...rot(),'L'].some(k=>KINDS[k].ex.includes(id))).map(([id,e])=>[id,{nom:e.n,niveau_actuel:e.v[lv(id)],niveau:lv(id),max:e.v.length-1}])),
    historique_14_jours:logs().filter(l=>diff(t,l.d)<=14).map(l=>({date:l.d,quoi:l.label||KINDS[l.kind]?.n||l.kind,type:KINDS[l.kind]?'maison':l.kind,minutes:l.min,muscles:musclesOf(l),intensite:l.int,ressenti:l.rate})),
    plan_actuel:S.plan.filter(p=>p.d>=t),
    conversation_recente:(S.chat||[]).slice(-8).map(m=>(m.r==='u'?'Utilisateur : ':'Coach : ')+m.t)};
}
const SCHEMA0=`Réponds uniquement avec un objet JSON de cette forme :
{"reponse":"2 à 6 phrases en français, tutoiement, concrètes et encourageantes (réponds aussi aux questions générales : technique, nutrition, récupération, motivation)",
 "activite":null ou {"date":"AAAA-MM-JJ","type":"salle|sport|autre","titre":"...","minutes":nombre,"muscles":["biceps","triceps","pecs","epaules","dos","avant-bras","jambes","cardio","gainage"],"intensite":"faible|moyenne|forte"},
 "plan":[{"date":"AAAA-MM-JJ","seance":"une des séances_maison (ex. ${'${KEYS}'}) ou repos","pourquoi":"phrase courte"}],
 "niveaux":{"id_exercice":-1 ou 1}}
Règles : si la personne veut juste un conseil, "plan" peut être une liste vide. "activite" seulement si la personne raconte un effort qu'elle a fait (sinon null). "plan" couvre les 7 prochains jours à partir d'aujourd'hui (au moins 4 séances maison par semaine, pas deux fois les mêmes muscles deux jours de suite, repos ou séance L après un gros effort des bras). "niveaux" seulement si un exercice doit devenir plus dur (1) ou plus facile (-1). Pas de conseil médical : en cas de douleur, dis d'arrêter et de consulter.`;
const SCHEMA=()=>SCHEMA0.replace('${KEYS}',[...rot(),'L'].join(', '));
async function coach(text){
  if(!window.REVIA?.getKey())throw new Error('Ajoute ta clé Gemini dans les Réglages pour utiliser le coach.');
  const body={contents:[{role:'user',parts:[{text:'Tu es le coach sportif personnel de l’utilisateur dans son appli. Contexte (JSON) :\n'+JSON.stringify(context())+'\n\n'+SCHEMA()+'\n\nMessage de l’utilisateur : '+text}]}],
    generationConfig:{responseMimeType:'application/json',maxOutputTokens:2000,temperature:.5}};
  const {j}=await REVIA.generate(body);
  const raw=(j.candidates?.[0]?.content?.parts||[]).map(p=>p.text||'').join('');
  let r;try{r=JSON.parse(raw.replace(/^```(json)?|```$/g,'').trim())}catch(e){throw new Error('Réponse du coach illisible, réessaie.')}
  return apply(r,text);
}
function apply(r,text){
  const t=today(),applied={};
  if(r.activite&&r.activite.titre){const a=r.activite;
    const x={id:uid(),d:/^\d{4}-\d\d-\d\d$/.test(a.date||'')?a.date:t,t:Date.now(),kind:['salle','sport','autre'].includes(a.type)?a.type:'autre',label:String(a.titre).slice(0,80),min:+a.minutes||0,m:(a.muscles||[]).filter(m=>NOMS[m]),int:a.intensite,src:'ia'};
    S.log.push(x);S.log.sort((a,b)=>a.d.localeCompare(b.d)||a.t-b.t);applied.activite=x}
  if(Array.isArray(r.plan)&&r.plan.length){
    const p=r.plan.filter(x=>/^\d{4}-\d\d-\d\d$/.test(x.date)&&x.date>=t&&(KINDS[x.seance]||x.seance==='repos')).slice(0,10).map(x=>({d:x.date,kind:x.seance,why:String(x.pourquoi||'').slice(0,140)}));
    if(p.length){S.plan=[...S.plan.filter(x=>x.d<t),...p];applied.plan=p}}
  if(r.niveaux&&typeof r.niveaux==='object'){applied.niveaux={};for(const[id,d]of Object.entries(r.niveaux))if(EX[id]&&(d===1||d===-1)){setLv(id,d);applied.niveaux[id]=d}}
  S.coach={q:text,r:String(r.reponse||'').slice(0,1500),at:Date.now()};
  const tags=[];if(applied.activite)tags.push('Activité ajoutée : '+applied.activite.label);if(applied.plan)tags.push('Planning mis à jour ('+applied.plan.length+' jours)');
  if(applied.niveaux)for(const[id,d]of Object.entries(applied.niveaux))tags.push(EX[id].n+(d>0?' : plus dur':' : plus facile'));
  S.chat=[...(S.chat||[]),{r:'u',t:String(text).slice(0,600),at:Date.now()},{r:'c',t:S.coach.r,tags,at:Date.now()}].slice(-40);
  save();return{reponse:S.coach.r,tags,...applied};
}
/* sans IA : on enregistre l'activité, la prochaine séance s'adapte toute seule (règles) */
function manual(a){return addLog({kind:a.kind,label:a.label,min:a.min,m:a.m,int:a.int,src:'manuel'})}
/* réglages : nombre de tours (2 ≈ 11 min, 3 ≈ 15 min, 4 ≈ 19 min) et séance ajoutée aux objectifs du jour */
const rounds=()=>[2,3,4].includes(S.rounds)?S.rounds:ROUNDS;
function setCfg(p){Object.assign(S,p,{cfgU:Date.now()});save();syncObj()}
/* ---------- objectifs du jour : la séance du programme devient un objectif obligatoire, cochée toute seule une fois faite ---------- */
function syncObj(){const O=window.OBJ;if(!O||!S.obj)return;
  const t=today(),id='sp-'+t,st=O.state(),cur=st.d?.[t]?.items?.[id];
  const done=logs().some(l=>l.d===t&&(KINDS[l.kind]||l.kind==='salle'));
  const lab=()=>{const n=next(),k=KINDS[n.kind];return n.kind==='repos'?null:'Sport · '+GOALS[goal()].n+' : séance '+(n.kind==='L'||!k?'du jour':k.s.toLowerCase())+' ('+Math.round(total(k?n.kind:'L')/60)+' min)'};
  if(!cur){const L=lab();if(L)O.add(t,L,1,id)}
  else if(!cur.del&&!cur.x&&!done){const L=lab();if(L&&L!==cur.t)O.upd(t,id,{t:L})}
  const it=O.state().d?.[t]?.items?.[id];
  if(it&&!it.del&&done&&!it.x)O.upd(t,id,{x:1})}
/* ---------- mesures et progression ---------- */
function addMeas(m){const x={id:uid(),d:today(),u:Date.now(),...m};S.meas.push(x);save();return x}
function delMeas(id){const x=S.meas.find(m=>m.id===id);if(x){x.del=1;x.u=Date.now();save()}}
const meas=()=>S.meas.filter(m=>!m.del).sort((a,b)=>a.d.localeCompare(b.d)||a.u-b.u);
/* séances « qui comptent » pour l'objectif : celles du programme (pas les légères) et la salle */
const GOAL_N=36; /* ≈ 12 semaines à 3 séances : le moment où un débutant régulier voit d'habitude la différence */
/* points de progression : 1 point par exercice fait (un exercice × un tour), +2 par niveau gagné */
function exOf(l){if(l.ex>=0)return l.ex;const K=KINDS[l.kind];return K?K.ex.length*2:l.kind==='salle'?10:0}
function progress(){
  const ROT=rot(),L=logs().filter(l=>ROT.includes(l.kind)||l.kind==='salle');
  const first=L[0]?.d||null,t=today(),n=L.length;
  const r14=L.filter(l=>diff(t,l.d)<14).length/2;
  const weeks=first?Math.floor(diff(t,first)/7)+1:0;
  const ups=Object.keys(S.lv).filter(id=>ROT.some(k=>KINDS[k].ex.includes(id))).reduce((a,id)=>a+Math.max(0,lv(id)-1),0);
  const ps=Math.round(ROT.reduce((a,k)=>a+KINDS[k].ex.length,0)/Math.max(1,ROT.length)*2)||8;
  const goalPts=GOAL_N*ps,exN=L.reduce((a,l)=>a+exOf(l),0),pts=exN+ups*2;
  const p14=L.filter(l=>diff(t,l.d)<14).reduce((a,l)=>a+exOf(l),0)/2,p7=L.filter(l=>diff(t,l.d)<7).reduce((a,l)=>a+exOf(l),0);
  const left=Math.max(0,goalPts-pts),eta=left&&p14>0?Math.ceil(left/p14):null;
  const days=first?diff(t,first)+1:0,tPct=Math.min(1,days/(GOAL_N/3*7));
  const wk=[];for(let i=11;i>=0;i--)wk.push(L.filter(l=>{const d=diff(t,l.d);return d>=i*7&&d<i*7+7}).reduce((a,l)=>a+exOf(l),0));
  return{n,goal:GOAL_N,first,weeks,rate:r14,eta,ups,ps,pts,exN,goalPts,p7,p14,days,tPct,wk,pct:Math.min(1,pts/goalPts)}}
function clearChat(){S.chat=[];S.chatU=Date.now();save()}
function setGoal(g){if(GOALS[g]){S.goal=g;S.goalU=Date.now();S.obj=1;S.cfgU=Date.now();S.plan=S.plan.filter(p=>p.kind==='repos'||rot().includes(p.kind)||p.kind==='L');save();syncObj()}}
function merge(A,B){if(!A||!B)return A||B;
  const lvl={...A.lv};for(const k in B.lv||{})if(!lvl[k]||(B.lv[k].u||0)>(lvl[k].u||0))lvl[k]=B.lv[k];
  const byId=new Map();for(const l of [...(A.log||[]),...(B.log||[])]){const o=byId.get(l.id);if(!o||(l.u||0)>(o.u||0)||l.del)byId.set(l.id,o&&o.del&&!l.del?o:l)}
  const newer=(A.at||0)>=(B.at||0)?A:B;
  const gA=(A.goalU||0)>=(B.goalU||0)?A:B,cA=(A.cfgU||0)>=(B.cfgU||0)?A:B;
  const mm=new Map();for(const m of [...(A.meas||[]),...(B.meas||[])]){const o=mm.get(m.id);if(!o||(m.u||0)>(o.u||0))mm.set(m.id,m)}
  return{meas:[...mm.values()],rounds:cA.rounds,obj:cA.obj,cfgU:cA.cfgU,lv:lvl,log:[...byId.values()].sort((a,b)=>a.d.localeCompare(b.d)||a.t-b.t),plan:newer.plan||[],coach:newer.coach,gym:newer.gym,goal:gA.goal,goalU:gA.goalU,chat:(((A.chat||[]).at(-1)?.at||A.chatU||0)>=((B.chat||[]).at(-1)?.at||B.chatU||0)?A.chat:B.chat)||[],chatU:Math.max(A.chatU||0,B.chatU||0),at:Math.max(A.at||0,B.at||0)}}
window.SPORT={exOf,rounds,setCfg,syncObj,addMeas,delMeas,meas,progress,clearChat,KEY,EX,KINDS,GOALS,goal,rot,setGoal,gym:()=>GYMS[goal()]||GYM,GYM,WARM,COOL,state:()=>S,save,lv,setLv,addLog,delLog,logs,next,steps,total,week,streak,coach,manual,merge,today,diff,nom,NOMS};
})();
