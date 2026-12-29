/* Révisions Mirage : ce qui vient de l'alpha et de la bêta. Intro du logo, confettis, Mon mois, musique, « Pas motivé ? », bouton jour / nuit, curseurs, widget iPhone. */
(function(){
'use strict';
const {P,D,O,SP,H,$,$$,E,lit,regle,calme,large,p2,iso,auj,dt,plus,hm,s,maj,esp,T,M,nomM,teinte,ic,tuile,tuileI,ligne,groupe,choix,rond,st,fait,seances,retard,dire,feuille,V,MO,A,FIN,TOUCHE,rafraichit,va,modal,ouvreModal,tete,segs,bip,vibre,hub}=RV;
const charge=u=>new Promise((ok,ko)=>{const z=document.createElement('script');z.src=u;z.onload=ok;z.onerror=ko;document.head.append(z)});
/* le bouton jour / nuit et les curseurs viennent de la bêta : ils lisent leurs réglages ici */
window.REVUI={PRESETS:{menthe:{c2:'#2f6fb5'}},get:()=>({preset:'menthe',cur:UI.cur,clic:UI.clic}),reduced:calme,set(o){regle({th:o.mode==='sombre'?'n':'j'})},apply(){RV.fond();if(RV.haut()?.h==='jour')RV.rafraichit();else RV.perime()}};

/* ================= INTRO ================= */
/* le logo se dessine, puis le rideau se lève. Ou « bonjour » qui s'écrit. Rien à toucher ; un appui le passe */
RV.demarre=()=>{const B=$('#bonjour');if(!H.classList.contains('intro')){B.remove();return}const mot=UI.intro==='mot';B.className=mot?'mot':'logo';let fini=0;
  const f=()=>{if(fini++)return;H.classList.remove('intro');const o={duration:mot?380:620,easing:mot?'ease-out':'cubic-bezier(.7,0,.2,1)',fill:'forwards'};B.animate(mot?[{opacity:1},{opacity:0}]:[{transform:'none'},{transform:'translate3d(0,-100%,0)'}],o).onfinish=()=>B.remove();
    /* sous le rideau, la montagne monte déjà d'elle-même */
    if(mot)$('#app').animate([{transform:'scale(.97)',opacity:0},{transform:'none',opacity:1}],{duration:520,easing:'cubic-bezier(.2,.8,.2,1)'})};
  B.onpointerdown=f;setTimeout(f,mot?2500:1650)};

/* ================= CONFETTIS ================= */
RV.fete=(b,grand)=>{if(calme()||!b)return;const r=b.getBoundingClientRect(),x=r.left+Math.min(r.width/2,grand?r.width/2:24),y=r.top+r.height/2,n=grand?20:12,C=['#ff8a3d','#ffffff','#7fb2e6','#ffc48f','#3f6da6'],z=document.createElement('div');z.className='cft';z.setAttribute('aria-hidden','true');document.body.append(z);if(grand)window.MV.eclat(x,y,Math.min(230,innerWidth*.46));
  for(let i=0;i<n;i++){const e=document.createElement('i'),a=-Math.PI/2+(Math.random()-.5)*(grand?2.7:2.2),v=(grand?150:60)+Math.random()*(grand?190:55),dx=Math.cos(a)*v,dy=Math.sin(a)*v,t=(Math.random()-.5)*900;e.style.cssText=`left:${x}px;top:${y}px;background:${C[i%5]}`;z.append(e);
    e.animate([{transform:'translate3d(0,0,0) scale(.4)',opacity:1},{transform:`translate3d(${dx}px,${dy}px,0) rotate(${t/2}deg)`,opacity:1,offset:.45,easing:'cubic-bezier(.4,0,.9,.6)'},{transform:`translate3d(${dx*1.25}px,${dy+(grand?330:130)}px,0) rotate(${t}deg)`,opacity:0}],{duration:grand?1250:850,easing:'cubic-bezier(.1,.7,.4,1)',fill:'forwards'})}
  setTimeout(()=>z.remove(),1400)};

/* ================= MON MOIS ================= */
/* une case par jour et par chose faite. Tout vient de ce qui est déjà enregistré ; une case vide ne reproche rien */
let ym=null;
function donnees(m){const [y,mo]=m.split('-').map(Number),n=new Date(y,mo,0).getDate(),t=auj(),J=Array.from({length:n},(_,i)=>m+'-'+p2(i+1)),j=u=>iso(new Date(u)),k=st(),mt=lit('mat-v1',{}).c||{},log=lit('efe-v1',{}).log||{},fo=hub().focus,se={},ca={},sp={};
  for(const x of P.tasks){const r=k['p2:'+x.id];if(r?.v&&r.u)se[j(r.u)]=(se[j(r.u)]||0)+1}
  for(const c in k)if(c.startsWith('fc:')&&k[c]?.u)ca[j(k[c].u)]=(ca[j(k[c].u)]||0)+1;for(const c in mt)if(mt[c]?.u)ca[j(mt[c].u)]=(ca[j(mt[c].u)]||0)+1;for(const d in log)ca[d]=(ca[d]||0)+(+log[d]||0);
  for(const l of SP.logs())sp[l.d]=(sp[l.d]||0)+(+l.min||1);
  const L=[['Séances',d=>se[d],'var(--bleu)'],['Cartes',d=>ca[d],'var(--lilas)'],['Minuteur',d=>fo[d],'var(--rouge)'],['Sport',d=>sp[d],'var(--orange)'],['Objectifs',d=>O.list(d).filter(i=>i.x&&!i.id.startsWith('sp-')).length,'var(--vert)']].map(([t_,f,c])=>({t:t_,c,v:J.map(d=>d<=t?f(d)||0:0)}));
  const som=J.map((_,i)=>L.filter(l=>l.v[i]).length);return{m,n,J,L,som,t:J.indexOf(t),k:som.filter(Boolean).length,titre:maj(new Date(y,mo-1,1).toLocaleDateString('fr-FR',{month:'long',year:'numeric'}))}}
const cases=d=>`<div class="moz" style="--n:${d.n}" role="img" aria-label="${d.titre} : ${d.k} jour${s(d.k)} avancé${s(d.k)}. ${d.L.map(l=>l.t+' : '+l.v.filter(Boolean).length).join(', ')}">${d.L.map((l,r)=>`<b>${l.t}</b><em>${l.v.filter(Boolean).length}</em><p>${l.v.map((v,i)=>`<i class="${v?'p':''}${i===d.t?' t':''}${d.t>=0&&i>d.t?' f':''}" style="${v?`--c:${l.c};--q:${i*22+r*45}ms`:''}"></i>`).join('')}</p>`).join('')}<b class="mj">Journées</b><em></em><p class="mjr">${d.som.map((v,i)=>`<i style="--h:${v/5};--q:${i*22}ms"></i>`).join('')}</p><b></b><em></em><p class="mjn">${d.J.map((_,i)=>`<small class="${i===d.t?'t':''}">${i===0||(i+1)%5===0?i+1:''}</small>`).join('')}</p></div>`;
RV.moisCarte=()=>{const d=donnees(auj().slice(0,7));return`<section class="gr dsk mo_"><div class="gh"><h2>${d.titre}</h2><a class="bl_ lk" href="#mois">${d.k} jour${s(d.k)} avancé${s(d.k)}</a></div><div class="ca">${cases(d)}</div></section>`};
V.mois=()=>{ym??=auj().slice(0,7);const d=donnees(ym),t=auj();return{t:'Mon mois',r:'Outils',st:teinte('mois'),c:'moi_',h:`<div class="calh"><h2>${d.titre}</h2><button class="bx" data-a="moz" data-v="-1" aria-label="Mois précédent">${ic('g')}</button><button class="bx" data-a="moz" data-v="1" aria-label="Mois suivant" ${ym>=t.slice(0,7)?'disabled':''}>${ic('d')}</button></div><p class="mog"><b>${d.k}</b> jour${s(d.k)} avancé${s(d.k)} sur ${d.n}</p><div class="ca">${cases(d)}</div><p class="pi_">${d.k?'Une case par jour où tu as coché quelque chose.':'Encore vide. Une carte suffit pour noircir une case.'}</p>`}};
A.moz=b=>{const [y,m]=ym.split('-').map(Number);ym=iso(new Date(y,m-1+ +b.dataset.v,1)).slice(0,7);rafraichit()};

/* ================= MUSIQUE ================= */
/* quatre musiques originales de l'alpha, et celles ajoutées depuis l'appareil. Elle continue pendant les séances */
const ZK=[['nuit','Nuit','Grave et profond'],['aube','Aube','Piano feutré, tout calme'],['pluie','Pluie','Sur un toit'],['vagues','Vagues','La mer, lentement']];
let au=null,cur=null,url=null,mien=[],mau='';
const base=()=>new Promise((ok,ko)=>{const r=indexedDB.open('rev-son',1);r.onupgradeneeded=()=>r.result.createObjectStore('m',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)});
const tx=async(m,f)=>{const d=await base();return new Promise((ok,ko)=>{const t=d.transaction('m',m),q=f(t.objectStore('m'));t.oncomplete=()=>{d.close();ok(q.result)};t.onerror=t.onabort=()=>{d.close();ko(t.error)}})};
const lis=async()=>{try{mien=await tx('readonly',z=>z.getAll())}catch(e){mien=[]}dit()};
const joue=()=>!!au&&!au.paused;
function dit(){H.classList.toggle('joue',joue());$$('.zkl').forEach(z=>{const f=z.contains(document.activeElement)&&document.activeElement.dataset.k;z.innerHTML=lsZ();if(f)$(`[data-k="${f}"]`,z)?.focus()})}
function lance(id){if(!au){au=new Audio();au.loop=true;for(const e of['play','pause'])au.addEventListener(e,dit);au.addEventListener('error',()=>{if(au.getAttribute('src')){mau=cur;dit()}})}
  const m=mien.find(x=>x.id===id);if(!m&&!ZK.some(z=>z[0]===id))id='nuit';if(cur!==id||mau){mau='';cur=id;if(url){URL.revokeObjectURL(url);url=null}const u='son/'+id+'.m4a';au.src=m?(url=URL.createObjectURL(m.b)):u;if(!m)setTimeout(()=>fetch(u).catch(()=>{}),2500)}
  try{localStorage.setItem('rev-m-son',id)}catch(e){}au.play().then(()=>{try{navigator.mediaSession.metadata=new MediaMetadata({title:nomZ(id),artist:'Révisions',artwork:[{src:'logo-512.png',sizes:'512x512',type:'image/png'}]})}catch(e){}},e=>{if(e.name!=='AbortError'){mau=id;dit()}});dit()}
const nomZ=id=>ZK.find(z=>z[0]===id)?.[1]||mien.find(m=>m.id===id)?.n||'Musique',EQ='<span class="eq on"><i></i><i></i><i></i></span>';
const lsZ=()=>[...ZK,...mien.map(m=>[m.id,m.n,'Ta musique',1])].map(([k,n,t,x])=>{const o=joue()&&cur===k;return`<div class="li rs"><button class="la" data-a="zk" data-k="${k}" aria-pressed="${o}"><span class="zki${o?' on':''}">${o?EQ:ic('lecture')}</span><span class="lt"><b>${E(n)}</b><small>${mau===k?'Impossible de la lire pour le moment':o?'En cours, touche pour couper':t}</small></span></button>${x?`<button class="pt3" data-a="zkx" data-k="${k}" aria-label="Enlever ${E(n)}">${ic('x')}</button>`:''}</div>`}).join('');
const corpsZ=()=>`<section class="gr"><div class="ca zkl">${lsZ()}</div></section><label class="bt s pl_" for="zkf" tabindex="0">${ic('plus')}<span>Ajouter une musique de mon appareil</span></label><input id="zkf" type="file" accept="audio/*,.mp3,.m4a,.wav,.aac,.flac" hidden><p class="pi_">Elle reste sur ton appareil et continue pendant tes séances. Le volume se règle avec les boutons de l’appareil.</p>`;
RV.musique=()=>({t:'Musique',h:`<div class="etr">${corpsZ()}</div>`});
document.addEventListener('change',async e=>{if(e.target.id!=='zkf')return;const f=e.target.files?.[0];e.target.value='';if(!f)return;const m={id:'m'+Date.now().toString(36),n:f.name.replace(/\.[^.]+$/,'').slice(0,60),b:f};try{await tx('readwrite',z=>z.put(m))}catch(x){return dire('Pas assez de place sur l’appareil pour cette musique')}await lis();lance(m.id)});
Object.assign(A,{musique(){feuille('Musique',corpsZ())},zk(b){if(joue()&&cur===b.dataset.k)au.pause();else lance(b.dataset.k)},async zkx(b){const k=b.dataset.k,m=mien.find(x=>x.id===k);if(cur===k){au?.pause();cur=null}await tx('readwrite',z=>z.delete(k)).catch(()=>{});await lis();dire('Musique enlevée','Annuler',async()=>{await tx('readwrite',z=>z.put(m)).catch(()=>{});lis()})}});
lis();

/* ================= PAS MOTIVÉ ? ================= */
/* un seul petit pas à la fois, avec le droit d'arrêter */
let L=null;const MV=[['squat','Squats','Descends comme pour t’asseoir. Va à ton rythme.'],['genoux','Montées de genoux','En marchant sur place, sans courir.'],['pompes','Pompes sur les genoux','Deux ou trois suffisent.']];
const suiv_=()=>{const t=auj();return seances(t).find(x=>!fait(x))||retard()[0]||P.tasks.filter(x=>x.date>t&&!fait(x)).sort((a,b)=>a.date.localeCompare(b.date))[0]};
A.elan=()=>va('elan');MO.elan=()=>{L={};ouvreModal('<div id="lz"></div>',{st:teinte('eco')});eAc()};
FIN.push(()=>{if(L){clearInterval(L.h);L.an?.cancel();L=null}});
const eT=(t,h,b='',x='')=>{clearInterval(L.h);L.an?.cancel();const z=$('#lz');z.innerHTML=tete(t,x)+`<div class="nz"><div class="el_">${h}</div></div>${b?`<footer class="mb c">${b}</footer>`:''}`;RV.ajuste(z);if(!calme())$('.el_',z).animate([{opacity:0,transform:'translate3d(0,14px,0)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'})};
function eAc(){const x=suiv_(),c=(a,k,n,t)=>`<button class="oc" data-a="${a}">${tuile(k)}<span><b>${n}</b><small>${t}</small></span></button>`;eT('Pas motivé ?',`<h1>Pas envie ? Normal.</h1><p class="intro">Prends-en une. Si tu t’arrêtes juste après, ça compte quand même.</p><div class="elg">${x?c('eTr','exos','Travailler','5 min, '+E(nomM(x.sid))):''}${c('eLi','notes','Juste lire','3 petites pages')}${c('eBo','sport','Bouger','2 min')}${c('eSo','repos','Souffler','1 min')}</div>`)}
/* lire : l'essentiel d'un chapitre, en trois pages */
function eLit(i){if(!L.c){const x=suiv_(),l=(x&&COURS.of(x.id).filter(Boolean)[0])||COURS.C.find(c=>c.sid===x?.sid)||COURS.C[0];L.c=l;const k=l.key,n=k.length/3;L.p=[0,1,2].map(j=>k.slice(Math.round(j*n),Math.round(j*n+n))).filter(q=>q.length)}
  const p=L.p[i];if(!p)return eFin('Trois pages de lues.',L.c.sid);eT(E(nomM(L.c.sid)),`<p class="su">${E(esp(L.c.n))}</p><div class="tx">${p.map(k=>`<p class="grp">${T(k)}</p>`).join('')}</div>`,`<button class="bt" data-a="eLi" data-i="${i+1}">${L.p[i+1]?'Page suivante':'C’est lu'}</button>`,`Page ${i+1} sur ${L.p.length}`)}
/* bouger : trois mouvements de 40 secondes */
function eMv(i){const m=MV[i];if(!m)return eFin('Deux minutes de faites.');let r=40;eT('Bouger',`<div class="cad"><img class="gi" src="d/sport/${m[0]}.webp" alt=""><h1>${m[1]}</h1><p class="mu">${m[2]}</p><p class="grn" id="en">40</p></div>`,`<button class="bt s" data-a="eBo" data-i="${i+1}">Passer</button>`,`Mouvement ${i+1} sur 3`);bip(620);L.h=setInterval(()=>{if(!L||document.hidden)return;r--;const e=$('#en');if(e)e.textContent=r;if(r<=0){vibre(40);eMv(i+1)}},1000)}
/* souffler : quatre secondes pour inspirer, quatre pour expirer */
function eRe(){let t=0;eT('Souffler',`<div class="cad"><div class="spr"><i id="sp1"></i><b id="sp2">Inspire</b></div><p class="mu">Suis le cercle.</p></div>`,'<button class="bt s" data-a="eFi">J’ai soufflé</button>','1 minute');
  if(!calme())L.an=$('#sp1').animate([{transform:'scale(.55)'},{transform:'scale(1)'}],{duration:4000,direction:'alternate',iterations:Infinity,easing:'ease-in-out'});L.h=setInterval(()=>{t++;const e=$('#sp2');if(!e)return;e.textContent=Math.floor(t/4)%2?'Expire':'Inspire';if(t>=60)eFin('Voilà, une minute.')},1000)}
function eFin(t,sid){const x=suiv_();eT('Pas motivé ?',`<div class="finr">${RV.COCHE}<h1>${t}</h1><p class="mu">Tu voulais ne rien faire du tout, je te rappelle.</p><div class="bb c">${sid&&GEN.types(sid).length?`<a class="bt" href="#n/${sid}">Un petit exercice</a>`:x?'<button class="bt" data-a="eTr">Travailler 5 minutes</button>':''}<button class="bt s" data-a="ferme">J’arrête là</button></div></div>`);RV.fete($('.gok'),1)}
Object.assign(A,{eTr(){const x=suiv_();if(!x)return;RV.cinq=x.id;RV.remplace('s/'+x.id)},eLi(b){eLit(+b.dataset.i||0)},eBo(b){eMv(+b.dataset.i||0)},eSo:eRe,eFi(){eFin('Bien.')}});

/* ================= RÉGLAGES EN PLUS ================= */
const rg=(i,a,b,t,h)=>`<div class="li ré">${tuileI(i)}<span class="lt"><b class="no">${t}</b></span>${h}</div>`;
/* le bouton jour / nuit en verre ; trois choix simples si l'appareil ne sait pas l'afficher */
RV.fondR=()=>RV.foc()?rg('soleil','#ffb340','#ff8000','Fond','<small class="fpa">En pause pendant le focus</small>'):`<div id="fdr">${rg('soleil','#ffb340','#ff8000','Fond',choix('reg',UI.th||'',[['','Appareil'],['j','Clair'],['n','Sombre']],'data-n="th" aria-label="Fond"'))}</div>`;
let nj=null,njp=null;const autoR=()=>`<button class="li" data-a="fauto" role="checkbox" aria-checked="${!UI.th}">${rond(!UI.th)}<span class="lt"><b class="no">Comme mon appareil</b></span></button>`;
RV.nuitPose=async el=>{nj?.free();nj=null;if(calme())return;try{await(njp??=charge('nuit.js'))}catch(e){return}const z=$('#fdr',el);if(!z?.isConnected||!REVNUIT.ok())return;const av=z.innerHTML;z.innerHTML='<div class="njz"></div>'+autoR();const a=()=>{const b=$('[data-a=fauto]',z);b.setAttribute('aria-checked',!UI.th);$('.ro',b).classList.toggle('on',!UI.th)};nj=REVNUIT.mount($('.njz',z),{h:148,change:a});if(!nj)z.innerHTML=av};
A.fauto=()=>{const n=matchMedia('(prefers-color-scheme:dark)').matches;regle({th:UI.th?'':n?'n':'j'});REVUI.apply();const b=$('[data-a=fauto]');b.setAttribute('aria-checked',!UI.th);$('.ro',b).classList.toggle('on',!UI.th)};
/* curseurs, sur ordinateur */
const FINE=matchMedia('(min-width:900px) and (hover:hover) and (pointer:fine)');let cup=null;const curs=()=>cup??=charge('curseur.js');
const NC={normal:'Normal',anneau:'Anneau',point:'Point',goutte:'Goutte',comete:'Comète',encre:'Encre',pixels:'Pixels',aimant:'Aimant'};
RV.sourisR=()=>FINE.matches?ligne({a:'souris',ic:tuileI('souris'),t:'Souris',v:NC[UI.cur]||'Normal'}):'';
A.souris=async()=>{await curs();feuille('Souris',`<div class="cug">${Object.entries(REVCUR.LIST).map(([k,[n]])=>`<button data-a="cur1" data-k="${k}" aria-pressed="${(UI.cur||'normal')===k}"><canvas data-c="${k}"></canvas><b>${n}</b></button>`).join('')}</div><div class="gh" style="margin-top:22px"><h2>Au clic</h2></div>${choix('clic1',UI.clic||'non',Object.entries(REVCUR.CLIC),'aria-label="Effet au clic"')}`,{apres(z){requestAnimationFrame(()=>$$('canvas',z).forEach(c=>REVCUR.demo(c,c.dataset.c)))},fin(){rafraichit()}})};
Object.assign(A,{cur1(b){regle({cur:b.dataset.k});$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',x===b));REVCUR.apply()},clic1(b){regle({clic:b.dataset.v});$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',x===b));REVCUR.apply()}});
if(UI.cur&&UI.cur!=='normal'||UI.clic&&UI.clic!=='non')setTimeout(curs,900);
/* widget iPhone : affiché par Scriptable, une appli gratuite */
const IOS=/iPhone|iPad/.test(navigator.userAgent)||/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,NOM='Revisions';
RV.widgetR=()=>IOS?ligne({a:'widget',ic:tuileI('widget'),t:'Widget iPhone'}):'';
const BASE=new URL('./',document.currentScript.src).href;
RV.wcode=()=>`// Mes révisions : widget
const BASE="${BASE}";
const f=FileManager.local(),p=f.joinPath(f.documentsDirectory(),"revisions-s-widget.js");
try{const r=new Request(BASE+"widget.js");r.timeoutInterval=8;const s=await r.loadString();if(s.includes("REVWIDGET-OK"))f.writeString(p,s)}catch(e){}
await eval("(async()=>{"+f.readString(p)+"\\n})()");
Script.complete();`;
RV.wetat=()=>{const days={},t=auj();for(let i=0;i<14;i++){const d=plus(t,i);days[d]={r:P.day(d)?.rest?1:0,l:seances(d).map(x=>[nomM(x.sid),x.t.slice(0,60),x.min,fait(x)?1:0])}}const m=donnees(t.slice(0,7));return{t:Date.now(),s:'vert',days,m:{ym:m.m,v:m.som.map(n=>+(n/5).toFixed(2))}}};
Object.assign(A,{widget(){feuille('Widget iPhone',`<p class="mu">Tes séances du jour et les jours avant le premier partiel, sur ton écran d’accueil ou verrouillé.</p><ol class="ca et3"><li>Installe <a href="https://apps.apple.com/fr/app/scriptable/id1405459188" target="_blank" rel="noopener">Scriptable</a>, gratuite sur l’App Store.</li><li>Copie le code avec le bouton en bas.</li><li>Dans Scriptable, touche +, colle le code, puis nomme le script <b>${NOM}</b> en touchant le titre.</li><li>Reviens ici et envoie tes séances.</li><li>Sur l’écran d’accueil, reste appuyé, puis Modifier, Ajouter un widget, Scriptable. Dans « Script », choisis ${NOM}.</li></ol><p class="pi_">Dans « Parameter », écris examen pour un compte à rebours, ou mois pour tes cases.</p><textarea id="wcd" class="nte" readonly hidden aria-label="Code du widget"></textarea><div class="bb"><button class="bt s" data-a="wcop">Copier le code</button><button class="bt" data-a="wenv">Envoyer mes séances</button></div>`)},
async wcop(){try{await navigator.clipboard.writeText(RV.wcode());dire('Code copié')}catch(e){const t=$('#wcd');t.hidden=false;t.value=RV.wcode();t.select();dire('Copie le texte affiché')}},wenv(){dire('Si rien ne s’ouvre, vérifie que Scriptable est installée');location.href='scriptable:///run/'+NOM+'?d='+encodeURIComponent(JSON.stringify(RV.wetat()))}});
})();
