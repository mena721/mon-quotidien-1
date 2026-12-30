/* Révisions Mirage : une montagne par semaine sur l'accueil, et l'ascension. Chaque séance finie fait monter le repère ; il ne redescend jamais.
   SEM (sommets.js) : id, n nom, v nom dans une phrase, a altitude, b altitude du départ, r hauteur sur largeur, sx sy le sommet, ch le chemin visible dans l'image (fractions). Images : ../decor/sommets/<id>/<moment>.webp, faites par tools/mirage-semaine. */
(function(){
'use strict';
const {P,$,$$,E,H,calme,large,auj,ecart,s,fait,EXAMS,lit,ecrit,A,MO,ic,maj,dt,plus,vibre}=RV,{an}=MV;
const K0='2026-12-28',CLE='rev-m-asc';
/* la semaine commence le lundi ; une montagne par entrée de SEM, puis on recommence */
const rang=d=>{const n=SEM.length;return((Math.floor(ecart(K0,d)/7)%n)+n)%n};
let ko=0;const choisie=()=>UI.mt!=='mb'&&window.SEM?.length;
RV.sem=(d=auj())=>choisie()&&!ko?SEM[rang(d)]:null;
/* ce qui oblige à redessiner l'accueil : la montagne, le temps */
RV.decorZ=()=>[RV.sem()?.id||'',RV.temps?.()||'',RV.tempsT?.()?1:0].join();
RV.semSrc=(m,k)=>`../decor/sommets/${m.id}/${k}2.webp`;
/* jamais vue et pas d'internet : on revient au Mont-Blanc, qui est déjà sur l'appareil */
RV.semKo=()=>{if(ko)return;ko=1;const e=RV.haut?.();if(e?.h==='jour')RV.rafraichit()};
addEventListener('online',()=>{if(ko){ko=0;const e=RV.haut?.();if(e?.h==='jour'&&RV.modal.hidden)RV.rafraichit()}});
/* où j'en suis : k séances faites, n en tout jusqu'aux examens. Un jour manqué ne compte pas contre toi */
RV.monte=()=>{const t=auj(),k=P.tasks.filter(fait).length,r=P.tasks.filter(x=>x.date>=t&&!fait(x)).length,n=k+r;let u=n?k/n:0;const m=lit(CLE,null)||{};
  if(m.u>u&&k>=(m.k||0))u=m.u;if(m.u!==u||m.k!==k)ecrit(CLE,{...m,u,k});return{k,n,r,u,vu:Math.min(m.vu??0,u)}};
const vue=u=>ecrit(CLE,{...lit(CLE,{}),vu:u}),but=()=>EXAMS.find(e=>e.d>=auj())?.d||EXAMS.at(-1)?.d;
RV.semAlt=(m,u)=>Math.round((m.b+(m.a-m.b)*u)/5)*5;
const mot=a=>!a.n?'Plus rien à réviser':!a.k?`${a.n} séance${s(a.n)} jusqu’au sommet`:!a.r?'Au sommet':`${a.k} séance${s(a.k)} sur ${a.n}`;
RV.semH=()=>{const m=RV.sem();if(!m)return'';const a=RV.monte();return`<button class="somn" data-a="som7" aria-label="${E(m.n)}, ${mot(a)}. Voir en 3D"><b>${E(m.n)}</b><small>${mot(a)}</small></button>`};
/* ---------- le chemin, posé sur la montagne ---------- */
const NS='http://www.w3.org/2000/svg';
RV.chemin=(g,m,w,h)=>{const L=m.ch.map(([x,y])=>[x*w,y*h]),b=large()?1.25:1;let d=`M${L[0].map(v=>v.toFixed(1))}`;for(let i=1;i<L.length-1;i++)d+=`Q${L[i].map(v=>v.toFixed(1))} ${((L[i][0]+L[i+1][0])/2).toFixed(1)},${((L[i][1]+L[i+1][1])/2).toFixed(1)}`;d+='L'+L.at(-1).map(v=>v.toFixed(1));
  const [x,y]=L.at(-1);g.setAttribute('viewBox',`0 0 ${w} ${h}`);g.style.width=w+'px';g.style.height=h+'px';
  g.innerHTML=`<path class="c00" d="${d}" stroke-width="${3.3*b}" stroke-dasharray=".1 ${5.6*b}"/><path class="c0" d="${d}" stroke-width="${2.1*b}" stroke-dasharray=".1 ${5.6*b}"/><path class="c1" d="${d}" stroke-width="${5.8*b}"/><path class="c2" d="${d}" stroke-width="${3.5*b}"/><g class="dr" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${b})"><path d="M0 1V-24"/><path d="M1-24C6-27 10-21 17-24V-13C10-10 6-16 1-13Z"/></g><g class="ici"><circle r="${8.5*b}"/><circle r="${5.4*b}"/></g>`;
  const [c1,c2]=$$('.c1,.c2',g),ici=$('.ici',g),T=c1.getTotalLength();for(const c of [c1,c2])c.style.strokeDasharray=`${T} ${T+20}`;
  const met=u=>{const q=c1.getPointAtLength(T*u);for(const c of [c1,c2]){c.style.strokeDashoffset=T*(1-u);c.style.opacity=u<.004?0:1}ici.setAttribute('transform',`translate(${q.x.toFixed(2)} ${q.y.toFixed(2)})`)};
  const a=RV.monte();met(a.vu);g._met=met;g._a=a;if(a.u-a.vu<.002)met(a.u)};
/* la montée se joue une fois, quand l'accueil est posé */
RV.grimpe=(g,q=900)=>{const a=g?._a;if(!a||g._j||a.u-a.vu<.002)return;g._j=1;if(calme()){g._met(a.u);return vue(a.u)}setTimeout(()=>{if(!g.isConnected||document.hidden){g._j=0;return}const t0=performance.now(),D=1500,f=t=>{if(!g.isConnected)return;const x=Math.min(1,(t-t0)/D),e=x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;g._met(a.vu+(a.u-a.vu)*e);if(x<1)requestAnimationFrame(f);else{vue(a.u);vibre(8)}};requestAnimationFrame(f)},q)};
/* fin de séance : où j'en suis, et la montée à voir en 3D */
RV.semAv=()=>{RV.semDe=RV.monte().u};
RV.semFin=()=>{const m=RV.sem();if(!m)return'';const a=RV.monte();return`<p class="mu">Tu es à ${RV.semAlt(m,a.u).toLocaleString('fr-FR')} m, ${a.r?`en route pour ${E(m.v||m.n)}`:`au sommet`}. ${maj(mot(a))}.</p><button class="bl_ vm7" data-a="som7f">Voir ma montée</button>`};
/* ---------- en vrai 3D ---------- */
A.som7=()=>{RV.semDe=null;RV.va('sommet')};A.som7f=()=>{RV.va('sommet')};
MO.sommet=()=>{const m=RV.sem()||SEM[rang(auj())],a=RV.monte(),R3=RV.r3,mt=R3.MT.find(x=>x.id===m.id),j=but(),sv=SEM[rang(plus(auj(),7))],de=RV.semDe;RV.semDe=null;
  const e=R3.grand3(mt,mt.n,{h:`<p>${RV.semAlt(m,a.u).toLocaleString('fr-FR')} m sur ${m.a.toLocaleString('fr-FR')}</p><h1>${E(m.n)}</h1><p>${!a.r&&a.k?'Tu es au sommet. Il n’y a plus qu’à montrer ce que tu sais.':!a.n?'Plus rien à réviser pour l’instant.':!a.k?`${a.n} séances jusqu’au sommet, ${E(dt(j,{weekday:'long',day:'numeric',month:'long'}))}. La première compte le plus.`:`${maj(mot(a))}. Encore ${a.r} pour le sommet, ${E(dt(j,{weekday:'long',day:'numeric',month:'long'}))}.`} Un jour sans travail ne te fait jamais redescendre.</p>${sv.id===m.id?'':`<p class="sv7">La semaine prochaine : ${E(sv.n)}</p>`}${RV.carnet().length?`<a class="cnl" href="#o/carnet">Mon carnet de sommets</a>`:''}`});
  R3.pose3(e,{plein:1,dy:-.16,re:1.1,n:1,k:a.u,de:de!=null&&de<a.u?de:null,haut:a.u>.86?'':`<b>${E(maj(dt(j,{weekday:'long',day:'numeric'})))}<small>${m.a.toLocaleString('fr-FR')} m</small></b>`,ici:`<b>${!a.k?'Départ':!a.r?'Au sommet':'Tu es là'}</b>`})};
/* réglage : la montagne de la semaine, ou le Mont-Blanc comme avant */
RV.semR=rg=>window.SEM?.length?rg('exam','','','Montagne',RV.choix('mt7',UI.mt==='mb'?'mb':'',[['','Chaque semaine'],['mb','Mont-Blanc']],'aria-label="Montagne de l’accueil"')):'';
A.mt7=b=>{RV.regle({mt:b.dataset.v});ko=0;$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',x===b));RV.perime()};
/* cette semaine et la suivante se rangent sur l'appareil quand rien ne presse, à toutes les heures */
setTimeout(async()=>{if(!choisie()||!navigator.serviceWorker?.controller||!navigator.onLine||navigator.connection?.saveData)return;const M=[...new Set([SEM[rang(auj())],SEM[rang(plus(auj(),7))]])];
  for(const u of M.flatMap(m=>[...['matin','midi','gouter','soir','veille','nuit','aube','fa','fb',...['aube','matin','midi','gouter','soir','veille','nuit'].map(k=>'c-'+k)].map(k=>RV.semSrc(m,k)),`mo/r/${m.id}.bin`,`mo/r/${m.id}.webp`])){try{if(!await caches.match(u)){await(await fetch(u)).arrayBuffer();await new Promise(r=>setTimeout(r,500))}}catch(e){return}}
  /* les montagnes des semaines passées s'en vont ; les photos du carnet (c-…) restent */
  try{const c=await caches.open('revsm-decor-1');for(const q of await c.keys()){const x=/\/decor\/sommets\/([a-z]+)\//.exec(q.url);if(x&&(!/2\.webp$/.test(q.url)||!/\/c-/.test(q.url)&&!M.some(m=>m.id===x[1])))await c.delete(q)}}catch(e){}},9000);
})();
