/* Révisions Mirage : les feuilles à imprimer. Un PDF par séance, en trois sortes : les exercices, avec des lignes pour écrire, le corrigé.
   Fichiers : ../feuilles/<séance><sorte>.pdf, faits par tools/feuilles/fabrique.js ; la liste est dans d/feuilles.js.
   Sur un téléphone, la feuille passe par la fenêtre de partage (Imprimer, Fichiers, AirDrop) : l'appli ne la quitte jamais. Sur un ordinateur, elle s'ouvre dans un nouvel onglet. */
(function(){
'use strict';
const {P,$,$$,E,auj,plus,s,hm,dt,maj,fait,ic,tuile,nomM,teinte,ligne,groupe,rond,MID,A,dire,feuille}=RV,N='revsm-feuilles-1';
const FE=Object.fromEntries((window.FEUILLES||[]).map(([id,t,a,b,c,v])=>[id,{id,t,p:[a,b,c],v}])),DO=window.FEUILLES_M||{},SO=['','-place','-corrige'],NS=['Les exercices','Avec des lignes pour écrire','Le corrigé'];
const pg=n=>n+' page'+s(n),adr=(n,v)=>`../feuilles/${n}.pdf?v=${v}`,tel=()=>matchMedia('(pointer:coarse)').matches&&!!navigator.canShare;
RV.feuille_=id=>!!FE[id];
/* le fichier vient de l'appareil s'il y est déjà, sinon d'internet, et il y reste */
const EN={};
function prend(n,v){const u=adr(n,v);return EN[u]??=(async()=>{const c=window.caches?await caches.open(N).catch(()=>null):null;let r=await c?.match(u);if(!r){r=await fetch(u);if(!r.ok)throw Error(r.status);if(c){for(const k of await c.keys())if(k.url.includes(`/${n}.pdf?`))c.delete(k);await c.put(u,r.clone()).catch(()=>{})}}return new Blob([await r.arrayBuffer()],{type:'application/pdf'})})().catch(e=>{delete EN[u];throw e})}
const net=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,' ').trim();
const nomF=(sid,t,k)=>`${net(nomM(sid))} - ${net(t)}${['',' (a remplir)',' (corrige)'][k]}.pdf`;
/* le choix : trois lignes, une par sorte */
RV.imprime=id=>{const f=FE[id],x=RV.tache(id);if(!f||!x)return;feuille('Feuille à imprimer',`<p class="mu">${E(nomM(x.sid))}, ${E(f.t)}</p><div class="ca">${NS.map((n,k)=>rang(id+SO[k],f.v,n,pg(f.p[k]),nomF(x.sid,f.t,k))).join('')}</div>${mot()}`,{c:'pt'});if(tel())for(const k of SO)prend(id+k,f.v).catch(()=>{})};
const mot=()=>`<p class="pi_">${tel()?'Touche une feuille, puis Imprimer. Tu peux aussi l’enregistrer dans Fichiers ou l’envoyer.':'La feuille s’ouvre dans un nouvel onglet. Pour l’imprimer : Cmd + P.'}</p>`;
const rang=(n,v,t,s,nf)=>ligne({a:'feu',d:{n,v,nf},ic:ic('imprime'),t,s});
A.imp=b=>RV.imprime(b.dataset.id);
A.feu=async b=>{const {n,v,nf}=b.dataset,u=adr(n,v);
  if(!tel()){if(navigator.onLine){const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';a.click();return}
    try{const a=document.createElement('a');a.href=URL.createObjectURL(await prend(n,v));a.download=nf;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2e4);dire('Feuille enregistrée dans Téléchargements')}catch(e){dire('Cette feuille n’est pas encore sur ton appareil. Il faut internet une fois')}return}
  if(b.getAttribute('aria-busy'))return;b.setAttribute('aria-busy','true');let f;try{f=new File([await prend(n,v)],nf,{type:'application/pdf'})}catch(e){b.removeAttribute('aria-busy');return dire('Cette feuille n’est pas encore sur ton appareil. Il faut internet une fois')}b.removeAttribute('aria-busy');
  if(!b.isConnected)return;try{await navigator.share({files:[f]})}catch(e){if(e.name==='NotAllowedError')dire('C’est prêt. Touche encore une fois')}};
/* la page : cette semaine d'abord, puis les matières */
const jour=d=>d===auj()?'Aujourd’hui':d===plus(auj(),1)?'Demain':maj(dt(d,{weekday:'long',day:'numeric',month:'long'})),TA=()=>P.tasks.filter(x=>FE[x.id]);
const uneL=(x,d)=>ligne({a:'imp',d:{id:x.id},ic:d?tuile(x.sid):ic('imprime'),t:E(FE[x.id].t),s:`${d?E(nomM(x.sid))+', ':''}${jour(x.date).replace(/^./,c=>d?c.toLowerCase():c)}`,v:fait(x)?'Faite':''});
RV.feuillesP=sid=>{const T=TA();if(sid&&DO[sid]){const l=T.filter(x=>x.sid===sid).sort((a,b)=>a.date.localeCompare(b.date)),d=DO[sid];
    return{t:nomM(sid),r:'Feuilles',st:teinte(sid),c:'fep',h:groupe('Tout en un fichier',[rang('dossier-'+sid,d[2],'Tous les exercices',pg(d[0]),nomF(sid,'Tous les exercices',0)),rang('dossier-'+sid+'-corrige',d[2],'Tous les corrigés',pg(d[1]),nomF(sid,'Tous les corriges',0))],tel()?'Touche, puis Imprimer. Pratique pour tout imprimer d’un coup.':'Pratique pour tout imprimer d’un coup.')+groupe('Une feuille par séance',l.map(x=>uneL(x)))}}
  const w=T.filter(x=>!fait(x)&&x.date>=auj()&&x.date<=plus(auj(),6)).slice(0,5);
  return{t:'Feuilles à imprimer',c:'fep',h:`${groupe('Cette semaine',w.map(x=>uneL(x,1)))}<section class="gr"><div class="gh"><h2>Par matière</h2></div><div class="ogr">${MID.filter(m=>DO[m]).map(m=>{const n=T.filter(x=>x.sid===m).length;return`<a class="oc" href="#o/feuilles/${m}">${tuile(m)}<span><b>${E(nomM(m))}</b><small>${n} feuille${s(n)}</small></span></a>`}).join('')}</div></section>`}};
RV.feuillesN=()=>TA().length;
/* les feuilles des sept prochains jours sont rangées d'avance : elles s'impriment sans internet. Une à la fois, quand l'appli ne fait rien */
setTimeout(async()=>{if(!navigator.serviceWorker?.controller||!navigator.onLine||navigator.connection?.saveData)return;const c=await caches.open(N).catch(()=>null);if(!c)return;
  for(const x of TA().filter(x=>!fait(x)&&x.date>=auj()&&x.date<=plus(auj(),7)))for(const k of SO){const f=FE[x.id];try{if(!await c.match(adr(x.id+k,f.v))){await prend(x.id+k,f.v);await new Promise(r=>setTimeout(r,700))}}catch(e){return}finally{delete EN[adr(x.id+k,f.v)]}}},14e3);
})();
