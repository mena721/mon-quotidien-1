/* Révisions Mirage : les matières prioritaires. Un accès direct depuis l'accueil, une seule chose à faire maintenant, puis le chemin dans l'ordre de ce qui rapporte.
   Le choix des priorités est rangé dans la progression (pr:cfg), donc synchronisé. */
(function(){
'use strict';
const {V,P,D,$,$$,E,esp,hm,s,maj,dt,auj,ecart,ic,tuile,ligne,groupe,val,fait,tache,teinte,nomM,prochain,feuille,A,MID,rafraichit,perime,haut,calme,ligneS,rond,dire}=RV,{cote}=MV;
const DEF=['structures','python'],L=RV.prio=()=>{const l=(val('pr:cfg')?.l||DEF).filter(x=>MID.includes(x));return l.length?l:[...DEF]};
/* le chemin : titre, pourquoi, cours, séances, types d'exercices, défis. Les points sont ceux du sujet de janvier 2026 */
const PAR={structures:[
  ['Les poutres','Exercices 1 et 4 de janvier 2026 : 12 points sur 20',['s-base','s-flex'],['s1a','s2a','s3','s1b'],['point','unif','cons','etapes','flex']],
  ['La vis et l’arbre','Exercices 2 et 3 de janvier 2026 : 8 points sur 20',['s-cont'],['s2b'],['trac']],
  ['Les sections','Un moment quadratique faux fausse toute la contrainte',[],['s5b'],['inert']],
  ['Comme le jour J','Le sujet complet, puis des poutres sans aide',[],['s4','s5a','s5c','s6'],['tri','tors','treil']]],
 python:[
  ['Les bases','Listes, chaînes, boucles : tout le reste s’appuie dessus',['y-base'],['y1','y1b','y2'],['tranche','compr','ref','boucle'],['pairs','maxi','inv']],
  ['Les classes','Une grosse partie du programme',['y-plus'],['y4'],['classe'],['compte','point','herit']],
  ['Dictionnaires et fichiers','TD2, parties 1 à 3',[],['y3'],['dict','ens','tri','except'],['freq','uniq','invd','exc']],
  ['NumPy et pandas','Cours pandas, TP5, TP6 et TD7',['y-data'],['y5','y6a','y6b','y7'],[],['npgrille','npfiltre','npcentre']],
  ['Comme le jour J','Sans aide, avec le temps compté',[],['y8a','y8b','y9','y11','y12'],['gene']]]};
/* une séance ajoutée plus tard au planning se range dans la dernière étape : rien ne se perd */
const chemin=id=>{const p=PAR[id]||[['Les séances','Dans l’ordre de ton planning',COURS.C.filter(c=>c.sid===id).map(c=>c.id),[],GEN.types(id).map(t=>t.k)]],vues=new Set(p.flatMap(x=>x[3])),r=P.tasks.filter(x=>x.sid===id&&!vues.has(x.id)).sort((a,b)=>a.date.localeCompare(b.date)).map(x=>x.id);
  return p.map((x,i)=>({t:x[0],w:x[1],c:x[2].filter(k=>COURS.get(k)),s:[...x[3],...(i===p.length-1?r:[])].map(tache).filter(Boolean),n:x[4].filter(k=>GEN.types(id).some(t=>t.k===k)),d:(x[5]||[]).filter(k=>DEFIS.some(q=>q.k===k))})).map(e=>({...e,k:e.s.filter(fait).length,ok:!!e.s.length&&e.s.every(fait)}))};
/* le nom court d'une séance : celui de sa feuille d'exercices */
const nom=x=>{const f=(window.FEUILLES||[]).find(q=>q[0]===x.id);return E(f?f[1]:esp(x.t.split(/ : |\. |, puis| \(/)[0]))};
const suiv=id=>{for(const e of chemin(id)){const x=e.s.find(y=>!fait(y));if(x)return{x,e}}return null};
const reste=id=>P.tasks.filter(x=>x.sid===id&&!fait(x)).reduce((q,x)=>q+x.min,0);
/* ---------- sur l'accueil : une ligne par priorité, et un bouton qui lance tout de suite ---------- */
RV.prioH=()=>{const l=L().filter(id=>prochain(id));if(!l.length)return'';return groupe(l.length>1?'Tes priorités':'Ta priorité',l.map(id=>{const n=suiv(id);return`<div class="li rs pri_"><a class="la" href="#prio/${id}">${tuile(id)}<span class="lt"><b>${E(nomM(id))}</b><small>${n?`${nom(n.x)}, ${hm(n.x.min)}`:'Toutes les séances sont faites'}</small></span></a>${n?`<a class="go_ t" href="#s/${n.x.id}" aria-label="Commencer : ${E(nomM(id))}, ${nom(n.x)}">${ic('lecture_')}</a>`:''}</div>`}))};
/* ---------- la page ---------- */
const typ=(id,k)=>GEN.types(id).find(t=>t.k===k),su=(id,k)=>RV.xo(id,k).s>=2;
const maintenant=id=>{const n=suiv(id),e=prochain(id),j=e?ecart(auj(),e.d):0,r=reste(id);
  if(!n)return`<section class="prn"><p class="prs">Tout est coché</p><h2>Toutes les séances sont faites</h2><p>Garde la main avec des exercices qui changent à chaque fois.</p><div><a class="bt" href="#n/${id}">5 exercices</a></div></section>`;
  const k=n.e.n.find(q=>!su(id,q))||n.e.n[0];
  return`<section class="prn"><p class="prs">À faire maintenant</p><h2>${nom(n.x)}</h2><p>${hm(n.x.min)}, étape « ${E(n.e.t)} »</p><div><a class="bt" href="#s/${n.x.id}">Commencer</a><button class="bt s" data-a="cinq" data-id="${n.x.id}">Juste 5 min</button></div>${k?`<a class="prl" href="#n/${id}/${k}">Ou un petit exercice : ${E(typ(id,k).n)}${ic('d','chv')}</a>`:''}${j>1?`<p class="prr">Il reste ${hm(r)} de séances, soit environ ${hm(Math.max(5,Math.ceil(r/j/5)*5))} par jour jusqu’à l’examen.</p>`:''}</section>`};
const etape=(id,e,i,act)=>{const q=e.n.filter(k=>su(id,k)).length;
  return`<details class="pre${e.ok?' ok':act?' act':''}"${act?' open':''}><summary><span class="prp">${e.ok?ic('ok'):i+1}</span><span class="lt"><b>${E(e.t)}</b><small>${E(e.w)}</small></span><em>${e.k} sur ${e.s.length}</em></summary><div class="prc"><div class="ca">${e.s.map(x=>ligneS(x,{sans:1,t:nom(x),s:fait(x)?'Faite':maj(dt(x.date,{weekday:'long',day:'numeric',month:'long'}))})).join('')}${e.c.map(k=>{const c=COURS.get(k);return ligne({h:'#c/'+k,ic:ic('livre'),t:E(esp(c.n)),s:'Cours, '+c.min+' min'})}).join('')}</div>${e.n.length?`<p class="pru">S’entraîner, avec de nouveaux nombres à chaque fois${q?` (${q} sur ${e.n.length} acquis)`:''}</p><div class="puces">${e.n.map(k=>`<a class="${su(id,k)?'ok':''}" href="#n/${id}/${k}">${su(id,k)?ic('ok'):''}${E(typ(id,k).n)}</a>`).join('')}</div>`:''}${e.d.length?`<p class="pru">Écrire du code, testé pour de vrai</p><div class="puces">${e.d.map(k=>{const o=!!val('df:'+k);return`<a class="${o?'ok':''}" href="#df/${k}">${o?ic('ok'):''}${E(DEFIS.find(x=>x.k===k).n)}</a>`}).join('')}</div>`:''}</div></details>`};
const lx=(at,i,t,x)=>`<${at[0]==='h'?'a':'button'} class="lx t" ${at}><span class="pj">${ic(i)}</span><span><span>${t}</span><small>${x}</small></span></${at[0]==='h'?'a':'button'}>`;
const corps=id=>{const C=chemin(id),a=C.findIndex(e=>!e.ok),f=(window.FEUILLES_M||{})[id];
  return`<div class="prg"><div>${maintenant(id)}</div><div><h2 class="prh">Le chemin, dans l’ordre</h2>${C.map((e,i)=>etape(id,e,i,i===a)).join('')}${id==='python'?'<p class="pi_">Il n’y a aucun ancien sujet de Python dans ton dossier : l’ordre vient de ton programme et de tes TD.</p>':''}</div></div>
  <div class="lsg prx">${lx(`href="#fo/${id}"`,'formule',id==='python'?'Le code à connaître':'Formulaire',id==='python'?'Tous les modèles':'Toutes les formules')}${f?lx(`href="#o/feuilles/${id}"`,'imprime','Feuilles à imprimer',`${f[0]} pages, et les corrigés`):''}${lx(`href="#m/${id}"`,'mat','Toute la matière','Cours, séances, examen')}${lx('data-a="priC"','etoile','Changer mes priorités',L().map(x=>E(nomM(x))).join(', '))}</div>`};
V.prio=id=>{const l=L();id=MID.includes(id)?id:l[0];if(!l.includes(id))l.push(id);const e=prochain(id),j=e?ecart(auj(),e.d):null;
  return{t:'Priorités',r:'Aujourd’hui',c:'mtr prio',photo:id,petit:1,st:teinte(id),entre:RV.entrePh,
   h:`${RV.tetePh(id,e?`${maj(dt(e.d))}, ${E(e.h)}`:'Examen passé',j,j===0?'c’est aujourd’hui':'jour'+s(j||0))}<nav class="fi" data-pil aria-label="Mes priorités">${l.map(x=>`<button class="t" data-a="priV" data-v="${x}" aria-pressed="${x===id}">${E(nomM(x))}</button>`).join('')}</nav>${corps(id)}`}};
const liste=()=>{const l=L();return`<p class="intro">Elles sont en premier sur l’accueil et dans Matières. Trois au plus.</p><div class="ca">${MID.map(id=>`<button class="li" data-a="priT" data-v="${id}" role="checkbox" aria-checked="${l.includes(id)}">${tuile(id)}<span class="lt"><b>${E(nomM(id))}</b></span>${rond(l.includes(id))}</button>`).join('')}</div>`};
Object.assign(A,{
 priV(b){const e=haut(),v=b.dataset.v;if(b.getAttribute('aria-pressed')==='true')return;const g=$$('.fi>button',e.el),sens=g.indexOf(b)>g.findIndex(x=>x.getAttribute('aria-pressed')==='true')?1:-1;history.replaceState(history.state,'','#prio/'+v);e.h='prio/'+v;rafraichit();if(!calme())cote($$('.prn,.prh,.pre,.prx>*',e.el).slice(0,9),40*sens,0,22)},
 priC(){feuille('Mes priorités',liste(),{fin(){rafraichit()}})},
 priT(b){const l=[...L()],v=b.dataset.v,i=l.indexOf(v);if(i>=0){if(l.length<2)return dire('Garde au moins une priorité');l.splice(i,1)}else{if(l.length>2)return dire('Trois au plus : enlève-en une d’abord');l.push(v)}P.set('pr:cfg',{l});perime();$('#feuille .fc').innerHTML=liste()}});
})();
