/* Sport : programme bras sans matériel (≈10 min), séance salle, coach IA. Données : « sport-v1 » (synchronisées). */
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
  planche:{n:'Planche épaules',m:['epaules','gainage'],v:['Planche sur les genoux','Planche bras tendus','Planche en touchant les épaules','Planche en marchant sur les mains'],c:'Bras tendus, corps droit. Ne laisse pas tomber les hanches.'}
};
const WARM={n:'Échauffement',d:60,c:'Grands cercles de bras vers l’avant puis vers l’arrière, puis quelques pompes contre un mur.'};
const COOL={n:'Étirements',d:60,c:'Étire les pecs contre un cadre de porte, puis les triceps (main dans le dos) et les biceps (bras tendu, paume contre le mur).'};
const KINDS={
  A:{n:'Triceps et pecs',s:'Poussée',ex:['pompes','diamant','dips','sphinx'],m:['triceps','pecs']},
  B:{n:'Biceps et dos',s:'Tirage',ex:['tirage','curlsac','serviette','poignets'],m:['biceps','dos','avant-bras']},
  C:{n:'Épaules et bras complets',s:'Mixte',ex:['pike','marteau','diamant','porte'],m:['epaules','biceps','triceps']},
  L:{n:'Récupération active',s:'Léger',ex:['essore','planche','poignets','porte'],m:['avant-bras'],light:true}
};
const ROT=['A','B','C'];
const GYM=[
  {n:'Développé couché (barre ou haltères)',s:'3 × 8-10',m:['pecs','triceps']},
  {n:'Tirage vertical, prise serrée paumes vers toi',s:'3 × 10',m:['dos','biceps']},
  {n:'Curl haltères sur banc incliné',s:'3 × 10',m:['biceps']},
  {n:'Extension triceps à la poulie (corde)',s:'3 × 12',m:['triceps']},
  {n:'Curl marteau',s:'3 × 12',m:['biceps','avant-bras']},
  {n:'Dips (assistés si besoin)',s:'3 × max',m:['triceps','pecs']}
];
const WORK=40,REST=20,ROUNDS=2;
/* ---------- état ---------- */
const today=(o=0)=>{const d=new Date(Date.now()+o*DAY);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const diff=(a,b)=>Math.round((new Date(a)-new Date(b))/DAY);
function load(){let s;try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}s=s||{};s.lv=s.lv||{};s.log=s.log||[];s.plan=s.plan||[];s.gym=s.gym||null;return s}
let S=load();
function save(){S.at=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}window.REVSYNC?.dirty?.()}
addEventListener('revsync:updated',e=>{if(e.detail?.keys?.includes(KEY)){S=load();dispatchEvent(new Event('sport:changed'))}});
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
  const last=[...L].reverse().find(l=>ROT.includes(l.kind));
  let k=last?ROT[(ROT.indexOf(last.kind)+1)%3]:'A';
  if(done.length)return{kind:'L',why:'Tu as déjà fait ta séance aujourd’hui. Bonus léger si tu veux.',src:'auto',bonus:true};
  /* si un muscle a déjà beaucoup travaillé hier ou aujourd'hui (salle, autre sport…), on change de séance */
  const recent=L.filter(l=>diff(t,l.d)<=1&&!KINDS[l.kind]);
  const hit=new Set(recent.flatMap(musclesOf));
  const heavy=recent.some(l=>l.int==='forte');
  if(hit.size){const ok=ROT.filter(r=>!KINDS[r].m.some(m=>hit.has(m)));
    if(ok.length)return{kind:ok.includes(k)?k:ok[0],why:'Tu as déjà travaillé '+[...hit].map(nom).join(', ')+' récemment : on fait travailler autre chose.',src:'auto'};
    return{kind:'L',why:'Tes bras ont déjà bien travaillé'+(heavy?' (séance intense)':'')+' : séance légère pour récupérer.',src:'auto'}}
  return{kind:k,why:last?'Suite de ton cycle Poussée → Tirage → Mixte.':'Première séance : on commence par la poussée.',src:'auto'};
}
const NOMS={biceps:'les biceps',triceps:'les triceps',pecs:'les pecs',epaules:'les épaules',dos:'le dos','avant-bras':'les avant-bras',jambes:'les jambes',cardio:'le cardio',gainage:'le gainage'};
function nom(m){return NOMS[m]||m}
/* déroulé minuté d'une séance (≈10 min) */
function steps(kind){
  const K=KINDS[kind],out=[{...WARM,type:'warm'}];
  for(let r=0;r<ROUNDS;r++)K.ex.forEach((id,i)=>{
    out.push({type:'work',id,n:EX[id].n,v:EX[id].v[lv(id)],c:EX[id].c,d:K.light?35:WORK,round:r+1});
    if(!(r===ROUNDS-1&&i===K.ex.length-1))out.push({type:'rest',d:K.light?25:REST});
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
    objectif:'Avoir des bras plus imposants (biceps, triceps, épaules). Pas de matériel à la maison, séances d’environ 10 minutes. Va rarement à la salle.',
    seances_maison:Object.fromEntries(Object.entries(KINDS).map(([k,v])=>[k,v.n+' : '+v.ex.map(id=>EX[id].n).join(', ')])),
    exercices:Object.fromEntries(Object.entries(EX).map(([id,e])=>[id,{nom:e.n,niveau_actuel:e.v[lv(id)],niveau:lv(id),max:e.v.length-1}])),
    historique_14_jours:logs().filter(l=>diff(t,l.d)<=14).map(l=>({date:l.d,quoi:l.label||KINDS[l.kind]?.n||l.kind,type:KINDS[l.kind]?'maison':l.kind,minutes:l.min,muscles:musclesOf(l),intensite:l.int,ressenti:l.rate})),
    plan_actuel:S.plan.filter(p=>p.d>=t)};
}
const SCHEMA=`Réponds uniquement avec un objet JSON de cette forme :
{"reponse":"2 à 5 phrases en français, tutoiement, concrètes et encourageantes",
 "activite":null ou {"date":"AAAA-MM-JJ","type":"salle|sport|autre","titre":"...","minutes":nombre,"muscles":["biceps","triceps","pecs","epaules","dos","avant-bras","jambes","cardio","gainage"],"intensite":"faible|moyenne|forte"},
 "plan":[{"date":"AAAA-MM-JJ","seance":"A|B|C|L|repos","pourquoi":"phrase courte"}],
 "niveaux":{"id_exercice":-1 ou 1}}
Règles : "activite" seulement si la personne raconte un effort qu'elle a fait (sinon null). "plan" couvre les 7 prochains jours à partir d'aujourd'hui (au moins 4 séances maison par semaine, pas deux fois les mêmes muscles deux jours de suite, repos ou séance L après un gros effort des bras). "niveaux" seulement si un exercice doit devenir plus dur (1) ou plus facile (-1). Pas de conseil médical : en cas de douleur, dis d'arrêter et de consulter.`;
async function coach(text){
  if(!window.REVIA?.getKey())throw new Error('Ajoute ta clé Gemini dans les Réglages pour utiliser le coach.');
  const body={contents:[{role:'user',parts:[{text:'Tu es le coach sportif personnel de l’utilisateur dans son appli. Contexte (JSON) :\n'+JSON.stringify(context())+'\n\n'+SCHEMA+'\n\nMessage de l’utilisateur : '+text}]}],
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
  S.coach={q:text,r:String(r.reponse||'').slice(0,1200),at:Date.now()};
  save();return{reponse:S.coach.r,...applied};
}
/* sans IA : on enregistre l'activité, la prochaine séance s'adapte toute seule (règles) */
function manual(a){return addLog({kind:a.kind,label:a.label,min:a.min,m:a.m,int:a.int,src:'manuel'})}
function merge(A,B){if(!A||!B)return A||B;
  const lvl={...A.lv};for(const k in B.lv||{})if(!lvl[k]||(B.lv[k].u||0)>(lvl[k].u||0))lvl[k]=B.lv[k];
  const byId=new Map();for(const l of [...(A.log||[]),...(B.log||[])]){const o=byId.get(l.id);if(!o||(l.u||0)>(o.u||0)||l.del)byId.set(l.id,o&&o.del&&!l.del?o:l)}
  const newer=(A.at||0)>=(B.at||0)?A:B;
  return{lv:lvl,log:[...byId.values()].sort((a,b)=>a.d.localeCompare(b.d)||a.t-b.t),plan:newer.plan||[],coach:newer.coach,gym:newer.gym,at:Math.max(A.at||0,B.at||0)}}
window.SPORT={KEY,EX,KINDS,GYM,WARM,COOL,state:()=>S,save,lv,setLv,addLog,delLog,logs,next,steps,total,week,streak,coach,manual,merge,today,diff,nom,NOMS};
})();
