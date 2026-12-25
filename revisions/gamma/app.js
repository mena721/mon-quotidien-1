/* Révisions γ : écrite de zéro. Une seule page, pas de cadre, pas de flou : seules des transformations bougent.
   Données d'étude : dossier d/ (copie propre à la gamma, faite par tools/gamma.py). Progression : mêmes clés que les autres versions. */
(function(){
'use strict';
const GX=window.GX={LABOS:{},formes:{},touche:()=>false};
const P=PLAN2,D=PARTIELS,O=OBJ,SP=SPORT,H=document.documentElement,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const page=$('#page'),plein=$('#plein'),dlg=$('#dlg');
const E=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const calm=()=>H.classList.contains('calm');
const J=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},W=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const ui=p=>{Object.assign(UI,p);W('rev-ui-g',UI)};
const p2=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()),auj=()=>iso(new Date());
const fd=(d,o={weekday:'long',day:'numeric',month:'long'})=>new Date(d+'T12:00').toLocaleDateString('fr-FR',o).replace(/\b1 (janvier|janv)/,'1er $1');
const plus=(d,n)=>P.addDays(d,n),ecart=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5),hm=P.hm,s=(n,a='s')=>n>1?a:'';
const maj=t=>t[0].toUpperCase()+t.slice(1);
const st=()=>P.load().k,fait=x=>P.done(st(),x.id,D),TACHE=id=>P.tasks.find(t=>t.id===id);
const I={ok:'<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',g:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
 jour:'<path d="M4 9.5 12 4l8 5.5V20H4z"/>',plan:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',mat:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',sport:'<path d="M7 7v10M4 9.5v5M17 7v10M20 9.5v5M7 12h10"/>',outils:'<path d="M5 5h6v6H5zM13 13h6v6h-6zM13.5 8a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0M8 13.5 11 19H5z"/>',moi:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20c1-4 4-5.5 7.5-5.5s6.5 1.5 7.5 5.5"/>'};
const TABS=[['jour','Aujourd’hui'],['plan','Planning'],['mat','Matières'],['sport','Sport'],['outils','Outils']];

/* ---------- texte et formules ---------- */
/* les formules déjà écrites sont gardées ; dans une longue page, les premières sont écrites tout de suite et les autres juste après, sans bloquer */
const TXC=new Map();let lent=0,nbt=0;
const tex=(t,d)=>{const k=(d?'D':'i')+t;let h=TXC.get(k);if(h)return h;if(lent&&++nbt>16)return`<span class="lz${d?' d':''}" data-t="${E(t)}">\u2026</span>`;try{h=katex.renderToString(t,{displayMode:!!d,throwOnError:false})}catch(e){return E(t)}if(TXC.size>900)TXC.clear();TXC.set(k,h);return h};
const enPlusieurs=f=>{lent=1;nbt=0;try{return f()}finally{lent=0}};
function reveille(r){const l=$$('.lz',r);if(!l.length)return;let i=0;const pas=()=>{const t=performance.now(),n=[];while(i<l.length&&performance.now()-t<7){const z=l[i++];if(!z.isConnected)continue;const b=document.createElement('span');b.innerHTML=tex(z.dataset.t,z.classList.contains('d'));const x=b.firstElementChild;z.replaceWith(x);n.push(x)}ajuste(r,n);if(i<l.length)requestAnimationFrame(pas);else ajuste(r,[])};requestAnimationFrame(pas)}
const esp=x=>x.replace(/ ([?:;!»])/g,'\u00a0$1').replace(/« /g,'«\u00a0');
const T=h=>String(h||'').split(/(<pre[\s\S]+?<\/pre>|<svg[\s\S]+?<\/svg>|<code>.+?<\/code>|\$\$[\s\S]+?\$\$|\$[^$]+?\$)/).map((x,i)=>i%2?(x[0]==='<'?x:x.startsWith('$$')?tex(x.slice(2,-2),1):tex(x.slice(1,-1))):esp(x)).join('');
/* exercices écrits en texte (~~~ code, **gras**, lignes) */
const TX=t=>String(t||'').split(/(~~~[\s\S]*?~~~|\$\$[\s\S]+?\$\$)/).map((b,i)=>i%2?(b[0]==='~'?`<pre>${E(b.slice(3,-3).trim())}</pre>`:tex(b.slice(2,-2),1)):b.trim()?b.trim().split('\n').map(l=>'<p>'+l.split(/(\$[^$]+\$)/).map((x,j)=>j%2?tex(x.slice(1,-1)):esp(E(x))).join('').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')+'</p>').join(''):'').join('');
const PH=h=>String(h||'').replace(/<span class="tex( d)?" data-tex="([^"]*)"><\/span>/g,(m,d,t)=>tex(t.replace(/&#x27;/g,"'").replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&'),d));
/* rien de coupé : une formule un peu large rapetisse, une formule très large passe à la ligne ; pareil pour le code */
const large=m=>Math.max(m.scrollWidth,...$$('.base',m).map(b=>b.getBoundingClientRect().right-m.getBoundingClientRect().left));
/* « A \qquad B » : on coupe entre A et B, jamais dans une accolade, une matrice ou une parenthèse géante */
function morceaux(x,sep){const r=[];let d=0,q='';for(let i=0;i<x.length;){const t=x.slice(i).match(/^\\(begin|left|end|right)(?![a-zA-Z])/);if(t){d+=/begin|left/.test(t[1])?1:-1;q+=t[0];i+=t[0].length;continue}if(!d&&x.startsWith(sep,i)&&!/[a-zA-Z]/.test(x[i+sep.length]||'')){r.push(q);q='';i+=sep.length;continue}if(x[i]==='\\'){q+=x.slice(i,i+2);i+=2;continue}if(x[i]==='{')d++;else if(x[i]==='}')d--;q+=x[i++]}r.push(q);return r.map(y=>y.trim()).filter(Boolean)}
function enLignes(m,x){let p=morceaux(x,'\\qquad');if(p.length<2)p=morceaux(x,'\\quad');m.style.fontSize='';m.innerHTML=p.map(y=>`<span class="lig">${tex('\\displaystyle '+y)}</span>`).join('');
  for(const z of $$('.lig',m)){const w=z.clientWidth,k=large(z);if(k<=w+1)continue;if(w/k>.7||/^\\begin/.test(p[0])&&p.length<2){z.style.fontSize=Math.max(.5,w/k*.97)+'em';continue}z.classList.add('pli');const q=large(z);if(q>w+1)z.style.fontSize=Math.max(.5,w/q*.96)+'em'}}
/* « mot : » : l'espace avant : ; ? ! ne passe jamais seul à la ligne */
function colle(r){const w=document.createTreeWalker(r.body||r,4);let n;while(n=w.nextNode()){const v=n.data;if(/ [:;?!»]|« /.test(v)&&!n.parentElement.closest('pre,code,textarea,script,style,.katex,[contenteditable]'))n.data=esp(v)}}
function ajuste(r,seul){if(!seul)colle(r);const M=(seul||$$('.katex-display',r)).filter(m=>m.matches('.katex-display')&&!m.closest('.fz')&&m.clientWidth);
  for(const m of M){if(m.dataset.x&&m.classList.contains('pl')){m.innerHTML=katex.renderToString(m.dataset.x,{displayMode:true,throwOnError:false}).replace(/^<span class="katex-display">|<\/span>$/g,'');m.classList.remove('pl')}m.style.fontSize=''}
  const V=M.map(m=>[m,m.clientWidth,m.scrollWidth]).filter(([,w,k])=>k>w+1);
  for(const [m,w,k] of V){if(w/k>.74){m.style.fontSize=w/k*.98+'em';continue}const x=m.dataset.x||=$('annotation',m)?.textContent||'';if(!x)m.style.fontSize=Math.max(.5,w/k*.98)+'em';else{m.classList.add('pl');enLignes(m,x)}}
  if(seul?.length)return;if(innerWidth<761)for(const t of $$('table:not(.katex table)',r)){const w=t.parentElement?.clientWidth;if(!w||t.closest('.katex')||t.classList.contains('tz'))continue;if(t.scrollWidth>w+1||t.offsetWidth>w+1){t.classList.add('tz');if(t.scrollWidth>w+1){t.style.fontSize=Math.max(.66,.86*w/t.scrollWidth*.98)+'em'}}}
  if(innerWidth<761)for(const p of $$('pre:not([data-l])',r)){if(p.closest('.pyb,[contenteditable]')||!p.clientWidth||p.scrollWidth<=p.clientWidth+1)continue;p.dataset.l=1;const c=$('code',p)||p;c.innerHTML=c.innerHTML.replace(/ {2,}#/g,'  #').split('\n').map(l=>{const n=l.match(/^ */)[0].length;return`<span class="lg" style="--n:${n}">${l.slice(n)||'\u200b'}</span>`}).join('')}}
document.addEventListener('toggle',e=>{if(e.target.open)ajuste(e.target)},true);
let fz;document.fonts?.addEventListener('loadingdone',()=>{clearTimeout(fz);fz=setTimeout(()=>ajuste(document),60)});
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>ajuste(document),150)});

let dt;function dire(t,b,f){const z=$('#dire');z.innerHTML=`<span>${E(t)}</span>${b?`<button>${E(b)}</button>`:''}`;if(b)z.lastChild.onclick=()=>{z.classList.remove('on');f()};z.classList.add('on');clearTimeout(dt);dt=setTimeout(()=>z.classList.remove('on'),b?7000:3200)}

/* ---------- examens, jours ---------- */
const EXAMS=D.S.flatMap(m=>(D.P[m.id]?.d||[]).filter(d=>d[4]).map(d=>({sid:m.id,d:d[0],h:(d[1].split(', ')[1]||'').trim(),t:d[3]}))).sort((a,b)=>a.d.localeCompare(b.d)||parseInt(a.h)-parseInt(b.h));
/* un examen compte jusqu'à deux heures après son début */
const avenir=e=>{const t=auj();return e.d>t||e.d===t&&new Date().getHours()<parseInt(e.h)+2},prochain=(sid)=>EXAMS.find(e=>avenir(e)&&(!sid||e.sid===sid));
const dans=n=>n===0?'aujourd’hui':n===1?'demain':`dans ${n} jours`;
const seances=d=>P.shown(st(),d);
const retard=()=>P.late(st(),auj(),D);
function coche(x,v){const l=retard().find(y=>y.id===x.id);if(v&&l)P.set('cd:'+x.id,!!l.cond);P.set('p2:'+x.id,v)}
const nomM=id=>MATS[id]?.n||id;

/* ---------- barre ---------- */
$('#tabs').innerHTML=TABS.map(([k,n])=>`<a href="#${k}" data-k="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>${n}</a>`).join('');

/* ================= AUJOURD'HUI ================= */
let pi=0,FL=[];
function feuilles(){const t=auj(),a=seances(t),R=[],xj=EXAMS.filter(e=>e.d===t&&avenir(e)),un=x=>({x,sid:x.sid,ok:fait(x)});
  if(xj.length)R.push({z:'jourj',n:'C’est le jour J.',t:xj.map(e=>nomM(e.sid)+', '+e.h).join('. ')+'. Respire : tu as travaillé pour ça.',lien:xj[0].sid});
  if(a.length){const f=a.map(un);const reste=f.filter(y=>!y.ok);if(!reste.length&&!xj.length)R.push({z:'fini',n:'C’est fait.',t:'Ta journée est complète. Le reste peut attendre demain.'});R.push(...reste,...f.filter(y=>y.ok));return R}
  const j=P.day(t),ex=EXAMS.filter(e=>e.d===t);
  if(xj.length);else if(ex.length)R.push(EXAMS.some(avenir)?{z:'fini',n:'C’est derrière toi.',t:'Les examens du jour sont passés. Mange, souffle, et couche-toi tôt.'}:{z:'repos',n:'C’est fini !',t:'Tous tes partiels sont derrière toi. Profite, c’est mérité.'});
  else R.push({z:'repos',n:t==='2026-12-25'?'Joyeux Noël':t>D.until?'C’est fini !':'Jour de repos',t:t>D.until?'Les partiels sont derrière toi.':j?.rest||'Rien de prévu aujourd’hui. Profite.'});
  const nx=P.days.find(d=>d.d>t&&seances(d.d).some(x=>!fait(x)));if(nx)R.push(...seances(nx.d).filter(x=>!fait(x)).map(x=>({...un(x),av:nx.d})));return R}
const feuille=(f,i)=>{const m=f.z||f.sid,x=f.x;return`<article class="fl fe" data-i="${i}" style="${TEINTE(m)}" aria-label="${E(f.n||nomM(m))}">${DESSIN(m)}<h2>${E(f.n||nomM(m))}</h2>${x?`<p class="du">${f.ok?'Fait. ':''}${f.av?maj(fd(f.av,{weekday:'long'}))+', ':''}${hm(x.min)}</p>`:`<p class="du">${E(esp(f.t))}</p>`}
  <div class="ba">${x?`<p>${E(esp(x.t))}</p>`:''}${x?`<div class="ac"><button class="bt" data-a="ouvre" data-id="${x.id}">${f.ok?'Revoir':f.av?'Prendre de l’avance':'Commencer'}</button>${f.ok?'':`<button class="bt s" data-a="cinq" data-id="${x.id}">Juste 5 minutes</button>`}</div>`:f.lien?`<div class="ac"><a class="bt" href="#m/${f.lien}/examen">Relire ma fiche</a></div>`:FL.length>1&&f.z==='repos'?`<div class="ac"><button class="bt" data-a="suite">Voir la suite</button></div>`:''}</div></article>`};
function pose(){const n=FL.length;$$('.fl').forEach((e,i)=>{const k=i-pi;e.style.zIndex=n-Math.abs(k);e.inert=k!==0;
    e.style.transform=k<0?'translate3d(-118%,4%,0) rotate(-9deg)':`translate3d(${Math.min(k,3)*15}px,${-Math.min(k,3)*13}px,0) rotate(${Math.min(k,3)*1.1}deg) scale(${1-Math.min(k,3)*.022})`;e.style.opacity=k>3||k<-1?0:1;e.style.visibility=k>4||k<-2?'hidden':''});
  $$('[data-f]').forEach(b=>{b.toggleAttribute('aria-current',+b.dataset.f===pi)})}
const tourne=i=>{pi=Math.max(0,Math.min(FL.length-1,i));pose()};
const ligneS=(x,o='',n=nomM(x.sid))=>{const ok=fait(x);return`<li class="rw"><button data-a="coche" data-id="${x.id}" role="checkbox" aria-checked="${ok}" aria-label="${E(nomM(x.sid))}, séance faite"><span class="ck">${I.ok}</span></button><a class="li${ok?' ok':''}" href="#s/${x.id}" data-a="ouvre" data-id="${x.id}" style="${TEINTE(x.sid)}"><i></i><span><b>${E(n)}</b><small>${E(o||esp(x.t))}</small></span><em>${hm(x.min)}</em></a></li>`};
let obD=0,obR=1;const obJ=()=>plus(auj(),obD);
function objHTML(){const t=obJ(),L=O.list(t).filter(i=>!i.id.startsWith('sp-')),u=O.usual(t,4).filter(x=>!/^Sport ·/.test(x.t));return`<div class="ti"><h2>Objectifs</h2><div class="sg mi" role="group" aria-label="Jour">${['Aujourd’hui','Demain'].map((n,i)=>`<button data-a="obj2" data-v="${i}" aria-pressed="${obD===i}">${n}</button>`).join('')}</div>${L.length?`<span class="mu nb">${L.filter(i=>i.x).length} sur ${L.length}</span>`:''}</div>
  ${L.map(i=>`<div class="rw"><button class="li${i.x?' ok':''}" data-a="obj" data-id="${E(i.id)}" role="checkbox" aria-checked="${!!i.x}"><span class="ck">${I.ok}</span><span><b>${E(i.t)}</b>${i.r?'':'<small>en bonus</small>'}</span></button><button data-a="objx" data-id="${E(i.id)}" aria-label="Retirer ${E(i.t)}" class="mu" style="padding:12px"><svg viewBox="0 0 24 24" width="17" height="17"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>`).join('')}
  <form class="obf" data-form="obj"><input id="obi" aria-label="Nouvel objectif" placeholder="Ajouter un objectif" maxlength="140" autocomplete="off"><button type="button" data-a="obr" class="obr" aria-pressed="${!obR}">Bonus</button><button aria-label="Ajouter">+</button></form>${u.length?`<div class="pu">${u.map(x=>`<button data-a="obju" data-t="${E(x.t)}" data-r="${x.r}">${E(x.t)}</button>`).join('')}</div>`:''}`}
function vJour(garde){const t=auj();FL=[];const f=feuilles();FL=f;if(!garde)pi=0;pi=Math.min(pi,f.length-1);
  const e=prochain(),L=t>=EXAMS[0].d?[]:retard(),a=seances(t),r=a.filter(x=>!fait(x)),n=SP.next(),sf=SP.logs().some(l=>l.d===t),seq=f.map((y,i)=>({...y,i})).filter(y=>y.x);
  page.innerHTML=`<div id="jr0"><div id="jg"><header><h1>${fd(t)}</h1><p class="in1">${a.length?(r.length?`${hm(r.reduce((q,x)=>q+x.min,0))} de travail${r.length<a.length?' encore':''}. `:'Tout est coché. '):''}${e?`${e===EXAMS[0]?'Premier':'Prochain'} examen ${dans(ecart(t,e.d))}.`:''}</p></header>
   <div class="pt" aria-label="Séances">${f.length>1?f.map((y,i)=>`<button data-f="${i}" aria-label="Feuille ${i+1}" style="${TEINTE(y.z||y.sid)}"><i></i></button>`).join(''):''}</div>
   ${L.length?`<section class="seq rt1"><a class="li" href="#plan/retard" style="--c:var(--ko)"><i></i><span><b>${L.length} séance${s(L.length)} à rattraper</b><small>Pas grave : je peux les répartir pour toi.</small></span><em>${hm(L.reduce((q,x)=>q+x.min,0))}</em></a></section>`:''}
   ${seq.length?`<section class="seq"><div class="ti"><h2>${seq[0].av?maj(fd(seq[0].av,{weekday:'long',day:'numeric'})):'Dans l’ordre'}</h2></div><div class="ls">${seq.map(y=>`<button class="li${y.ok?' ok':''}" data-f="${y.i}" style="${TEINTE(y.sid)}"><i></i><span><b>${E(nomM(y.sid))}</b></span><em>${hm(y.x.min)}</em></button>`).join('')}</div></section>`:''}
   ${GX.accueil()}
   <section id="ob">${objHTML()}</section>
   <section><a class="li" href="#sport" style="${TEINTE('sport')}"><i></i><span><b>${sf?'Sport : c’est fait':n.kind==='repos'?'Sport : repos':'Sport : '+E(SP.KINDS[n.kind].n.toLowerCase())}</b></span>${sf||n.kind==='repos'?'':`<em>${Math.round(SP.total(n.kind)/60)} min</em>`}</a></section></div>
   <div id="pile" tabindex="0" role="group" aria-label="Pile du jour. Flèches gauche et droite pour changer de feuille">${f.map(feuille).join('')}</div></div>`;
  pose();glisse($('#pile'))}
/* feuilletage au doigt ou à la souris */
function glisse(z){let x0,y0,dx=0,t0,on=0,el;
  z.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('button'))return;x0=e.clientX;y0=e.clientY;t0=e.timeStamp;dx=0;on=1;el=$$('.fl',z)[pi]});
  z.addEventListener('pointermove',e=>{if(!on)return;dx=e.clientX-x0;if(on===1){if(Math.abs(dx)<7)return;if(Math.abs(e.clientY-y0)>Math.abs(dx)){on=0;return}on=2;z.setPointerCapture(e.pointerId);el.classList.add('pris')}
    const arr=dx>0,p=arr&&pi>0?dx*.35:arr||pi>=FL.length-1?dx*.25:dx;el.style.transform=`translate3d(${p}px,${Math.abs(p)*.03}px,0) rotate(${p/z.clientWidth*9}deg)`});
  const fin=e=>{if(on===2){el.classList.remove('pris');const v=dx/(e.timeStamp-t0||1),go=Math.abs(dx)>z.clientWidth*.22||Math.abs(v)>.45;tourne(go&&e.type==='pointerup'?pi+(dx<0?1:-1):pi)}on=0};
  z.addEventListener('pointerup',fin);z.addEventListener('pointercancel',fin)}

/* ================= PLANNING ================= */
let pj=null,pw=0;
function vPlan(a){const t=auj(),S=st(),L=retard(),deb=plus('2026-12-21',pw*35),av=P.mode==='avant';
  if(a==='retard'&&!L.length)a=null;pj=a||(a===null?null:pj)||(t>='2026-12-21'?t:'2026-12-28');P.mv(S);
  let c=['lun','mar','mer','jeu','ven','sam','dim'].map(x=>`<small>${x}</small>`).join('');
  for(let i=0;i<35;i++){const d=plus(deb,i),x=seances(d),e=[...EXAMS.filter(y=>y.d===d),...GX.controles(d).map(c=>({h:c.name}))],h=0;
    c+=`<button class="${d===t?'au ':''}${h?'no':''}" ${h?'tabindex="-1"':''} data-a="jourp" data-d="${d}" aria-pressed="${d===pj}" aria-label="${fd(d)}, ${x.length} séance${s(x.length)}${e.length?', examen':''}"><b>${+d.slice(8)}${+d.slice(8)===1||!i?` ${fd(d,{month:'short'})}`:''}</b>${x.map(y=>`<i class="${fait(y)?'f':''}" style="${TEINTE(y.sid)};height:${Math.max(5,Math.round(y.min/7.5))}px"></i>`).join('')}${e.map(y=>`<i class="x">${E(y.h||'Examen')}</i>`).join('')}</button>`}
  page.innerHTML=`<div class="hd"><h1>Planning</h1><div class="sg" role="group" aria-label="Semaines affichées"><button data-a="sem" data-v="-1" aria-label="Semaines d’avant" ${pw<=0?'disabled':''}>‹</button><button data-a="sem" data-v="0">${fd(deb,{month:'long'})} à ${fd(plus(deb,34),{month:'long'})}</button><button data-a="sem" data-v="1" aria-label="Semaines d’après">›</button></div><div class="sg" role="group" aria-label="Planning suivi"><button data-a="mode" data-m="express" aria-pressed="${!av}">Express</button><button data-a="mode" data-m="avant" aria-pressed="${av}">Planning d’avant</button></div></div>
   ${L.length&&pj!=='retard'&&t<EXAMS[0].d?`<div class="al"><p><b>${L.length} séance${s(L.length)} à rattraper.</b> Rien de perdu.</p><button class="bt" data-a="jourp" data-d="retard">Voir</button></div>`:''}
   <div class="pg2"><div class="cal">${c}</div><div class="dt" id="dt">${detail()}</div></div>`}
function bouge(id,j){const x=TACHE(id),av=st()[P.MV+id]?.v||'',de=pj;P.set(P.MV+id,j===x.d0?'':j);vPlan(pj);dire(`${nomM(x.sid)} : ${fd(j)}.`,'Annuler',()=>{P.set(P.MV+id,av);vPlan(de)})}
/* à la souris : on attrape une séance du jour et on la pose sur le calendrier */
{let g=null;const libre=(x,d)=>d>=auj()&&d!==pj&&d<P.examOf(D,x.sid)&&P.day(d);
page.addEventListener('pointerdown',e=>{const a=e.target.closest('#dt .rw a.li:not(.ok)');if(!a||e.button||e.pointerType!=='mouse'||pj==='retard')return;g={a,x:TACHE(a.dataset.id),x0:e.clientX,y0:e.clientY}});
addEventListener('dragstart',e=>{if(g)e.preventDefault()});
addEventListener('pointermove',e=>{if(!g)return;if(!g.f){if(Math.hypot(e.clientX-g.x0,e.clientY-g.y0)<7)return;const f=g.f=document.createElement('div');f.className='fant fe';f.style=TEINTE(g.x.sid);f.textContent=nomM(g.x.sid);document.body.append(f);H.classList.add('tire');for(const b of $$('.cal [data-d]'))if(!libre(g.x,b.dataset.d))b.classList.add('nn')}
  g.f.style.transform=`translate3d(${e.clientX+12}px,${e.clientY+10}px,0) rotate(2deg)`;const b=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.cal [data-d]:not(.nn)');if(b!==g.b){g.b?.classList.remove('vise');b?.classList.add('vise');g.b=b}});
const lache=e=>{if(!g)return;const {f,b,x}=g;g=null;if(!f)return;f.remove();H.classList.remove('tire');$$('.cal .nn,.cal .vise').forEach(z=>z.classList.remove('nn','vise'));const k=c=>{c.preventDefault();c.stopPropagation()};addEventListener('click',k,true);setTimeout(()=>{removeEventListener('click',k,true);if(b&&e.type==='pointerup')bouge(x.id,b.dataset.d)})};
addEventListener('pointerup',lache);addEventListener('pointercancel',lache)}
function detail(){const t=auj(),S=st();
  if(pj==='retard'){const L=retard(),c=P.lateS(S);return`<h2>À rattraper</h2><p>${hm(L.reduce((a,x)=>a+x.min,0))} en tout.</p><div class="sg" role="group"><button data-a="lat" data-v="1" aria-pressed="${c}">L’essentiel</button><button data-a="lat" data-v="0" aria-pressed="${!c}">Tout</button></div><p><button class="bt" data-a="repartir">Répartir sur les prochains jours</button></p><ul class="ls">${L.map(x=>ligneS(x,fd(x.date,{weekday:'short',day:'numeric',month:'short'})+', '+x.t)).join('')}</ul>`}
  const j=P.day(pj),x=seances(pj),e=EXAMS.filter(y=>y.d===pj),tous=P.tasks.filter(y=>y.date===pj),c=tous.filter(y=>y.short),som=l=>hm(l.reduce((a,y)=>a+y.min,0)),mv=P.unspread(S,t);
  return`<h2>${fd(pj)}</h2><p>${E(esp(j?.rest||j?.note||(x.length?'Une petite séance, et c’est tout.':e.length?'Jour d’examen.':'Rien de prévu.')))}</p>
   ${e.map(y=>`<a class="li" href="#m/${y.sid}" style="${TEINTE(y.sid)}"><i></i><span><b>Examen : ${E(nomM(y.sid))}</b><small>${E(esp(y.t))}</small></span><em>${E(y.h)}</em></a>`).join('')}
   ${tous.length>c.length?`<div class="sg" role="group" aria-label="Longueur de la journée"><button data-a="lon" data-v="1" aria-pressed="${P.short(S,pj)}">Courte, ${som(c)}</button><button data-a="lon" data-v="0" aria-pressed="${!P.short(S,pj)}">Normale, ${som(tous)}</button></div>`:''}
   <ul class="ls">${x.map(y=>ligneS(y,(y.moved?'Déplacée. ':'')+esp(y.t))).join('')}</ul>${x.some(y=>!fait(y))?`<p class="dpl"><button class="bt s" data-a="deplace">Déplacer une séance</button></p>`:''}${GX.ctrl(pj)}${mv.length&&x.some(y=>y.moved)?'<p style="margin-top:12px"><button class="mu" data-a="annule" style="text-decoration:underline;min-height:44px">Tout remettre à sa date</button></p>':''}`}

/* ================= MATIÈRES ================= */
const MID=D.S.map(m=>m.id),VOC=(window.SETS||[]).flatMap(z=>z.words.trim().split('\n').map(l=>l.split('|')).map(([en,pos,def,fr,ex])=>({id:z.k+'-'+en,set:z.k,en,pos,def,fr,ex}))),LG=t=>(t||'').trim().split('\n').filter(Boolean).map(l=>l.split('|'));
const GR=LG(window.GRAM),FAMI=LG(window.FAM),GQS=LG(window.GQ).map(([q,a,w,h])=>({q,a,w:w.split(';'),h}));
const EF=()=>J('efe-v1',{})||{};
function du(sid,k){const S=st(),t=auj();if(sid==='anglais')return GX.EN.du(k);
  const f=MAT.cards(P.MAT[sid]).filter(MAT.due).map(c=>({ty:'c',c})),g=P.forms(D,sid).filter(x=>P.fcDue(S,x,t)).map(x=>({ty:'f',f:x}));const r=[];for(let i=0;i<Math.max(f.length,g.length);i++){if(g[i])r.push(g[i]);if(f[i])r.push(f[i])}return r}
function vMat(){const S=st();page.innerHTML=`<div class="hd"><h1>Matières</h1></div><div class="mg">${[...MID,'anglais'].map(id=>{const l=P.tasks.filter(x=>x.sid===id),k=l.filter(x=>P.done(S,x.id,D)).length,e=prochain(id);return`<a class="tu fe" href="#m/${id}" style="${TEINTE(id)}">${DESSIN(id)}<b>${nomM(id)}</b><small>${id==='anglais'?VOC.length+' mots':e?maj(dans(ecart(auj(),e.d))):'C’est passé'}</small></a>`}).join('')}</div>`}
let mo='';
function vM(id,o){if(!MATS[id])return go('#mat');if(id==='anglais')return GX.EN.page(o);const en=false,S=st(),t=auj(),l=P.tasks.filter(x=>x.sid===id),e=prochain(id),X=D.S.find(x=>x.id===id),cr=COURS.C.filter(c=>c.sid===id),fi=MAT.days(P.MAT[id]),n=du(id).length;
  const TB=en?[['cartes','Vocabulaire'],['gram','Grammaire'],['fam','Familles de mots'],['quiz','Quiz']]:[['cours','Cours'],['seances','Séances'],['formules','Formules'],['cartes','S’entraîner'],...(GX.LABOS[id]?[['essayer','Essayer']]:[]),['examen','Examen']];o=TB.some(x=>x[0]===o)?o:TB[0][0];mo=o;let h='';
  if(o==='cours')h=`<div class="g3">${cr.map(c=>`<a class="li" href="#c/${c.id}" style="${TEINTE(id)}"><i></i><span><b>${E(c.n)}</b><small>${E(c.c)}</small></span><em>${c.min} min</em></a>`).join('')}${fi.map(f=>`<a class="li" href="#f/${f.id}" style="${TEINTE(id)}"><i></i><span><b>Fiche : ${E(f.title)}</b><small>${E(f.wd)} ${E(f.date.slice(8)+'/'+f.date.slice(5,7))}</small></span></a>`).join('')}</div>${S['note:'+id]?.v?.trim()?`<h2 style="margin:28px 0 8px">Mes notes</h2><p class="notes">${E(S['note:'+id].v)}</p>`:''}`;
  if(o==='seances')h=`<ul class="ls g3">${l.map(x=>ligneS(x,esp(x.t),fd(x.date,{weekday:'long',day:'numeric',month:'long'}).replace(/^./,c=>c.toUpperCase()))).join('')}</ul>`;
  if(o==='formules')h=`<div class="co2">${formules(id)}</div>`;
  if(o==='cartes')h=GX.entrain(id,n);
  if(o==='essayer')h='<div id="labo"></div>';if(o==='examen')h=GX.veille(id)+'<p class="noi"><button class="bt s" data-a="imprime">Imprimer cette fiche</button></p>';
  page.innerHTML=`<a class="rt" href="#mat">${I.g}Matières</a><div class="mh fe${o===TB[0][0]?'':' pt'}" style="${TEINTE(id)}">${DESSIN(id)}<h1>${nomM(id)}</h1><p>${en?`${VOC.length} mots, ${GQS.length} questions.`:E(esp(X.exam))}</p></div><div class="sg" style="margin-bottom:20px">${TB.map(([k,q])=>`<a href="#m/${id}/${k}" ${k===o?'aria-current="page"':''}>${q}</a>`).join('')}</div>${h}`;const q=$('.sg [aria-current]');if(q)q.parentNode.scrollLeft=q.offsetLeft-q.parentNode.offsetLeft-60;if(o==='essayer')GX.labo(id,$('#labo'))}
const formules=id=>D.S.find(x=>x.id===id).sec.map(([t,f])=>`<h2>${E(t)}</h2>${f.map(x=>`<div class="fo"><b>${E(x[0])}</b>${x[3]==='py'?`<pre>${E(x[1])}</pre>`:tex(x[1],1)}${x[2]?`<p>${E(x[2])}</p>`:''}</div>`).join('')}`).join('');
const coursH=c=>`<div class="es fe" style="${TEINTE(c.sid)}"><h2>L’essentiel</h2><ul>${c.key.map(k=>`<li>${T(k)}</li>`).join('')}</ul></div>${c.s.map(([t,h])=>`<h2>${T(t)}</h2>${T(h)}`).join('')}<h2>Les pièges</h2><div class="pi"><ul>${c.pi.map(k=>`<li>${T(k)}</li>`).join('')}</ul></div><h2>À l’examen</h2><p>${T(c.ex)}</p>`;
function vCours(id){const c=COURS.get(id);if(!c)return go('#mat');const l=COURS.C.filter(x=>x.sid===c.sid),n=l[l.indexOf(c)+1];page.innerHTML=`<article class="le"><a class="rt" href="#m/${c.sid}/cours">${I.g}${nomM(c.sid)}</a><h1>${E(esp(c.n))}</h1><p class="mu">${E(esp(c.c))}, ${c.min} min de lecture</p>${coursH(c)}<p style="margin-top:40px">${n?`<a class="bt" href="#c/${n.id}">Suivant : ${E(n.n)}</a>`:`<a class="bt" href="#k/${c.sid}">Passer aux cartes</a>`}</p></article>`}
function vFiche(id){const f=MAT.F.days.find(x=>x.id===id);if(!f)return go('#mat');const m=P.sidOf(f.subject);page.innerHTML=`<article class="le"><a class="rt" href="#m/${m}/cours">${I.g}${nomM(m)}</a><h1>${E(esp(maj(f.title)))}</h1>${PH(f.html)}${f.todo?.length?`<h2>À faire</h2><ul>${f.todo.map(x=>`<li>${PH(x)}</li>`).join('')}</ul>`:''}</article>`}

/* ================= SÉANCE, étape par étape ================= */
let SE=null;
const cor=(h,n='le corrigé')=>`<details><summary>${n}</summary><div>${h}</div></details>`;
const qcm=l=>l.map(([q,o,w],i)=>`<div class="qc"><p><b>${i+1}.</b> ${T(q)}</p>${o.map(([t])=>`<label><input type="checkbox"><span>${T(t)}</span></label>`).join('')}${cor(`<p>À cocher :</p><ul>${o.filter(x=>x[1]).map(x=>`<li class="j">${T(x[0])}</li>`).join('')}</ul><p>${T(w)}</p>`)}</div>`).join('');
function etapes(x){const j=window.JOURS_S?.[x.id],X=window.EXOS?.[x.id],R=[],c=COURS.of(x.id).filter(Boolean),ap=x.cond?' (en plus, si tu as le temps)':'';
  if(j){R.push({n:'À savoir',no:1,h:()=>`<h1>À savoir</h1><p class="mu">${E(esp(x.t))}.</p>${T(j.no)}<p class="mu" style="font-size:.92rem">${T(j.src)}</p>`});
    j.ex.forEach((e,i)=>R.push({n:'Exercice '+(i+1),er:e.n,raw:()=>e.qcm?JSON.stringify(e.qcm):'ÉNONCÉ\n'+e.e+'\nCORRIGÉ\n'+e.c,h:()=>`<p class="mu" style="margin:0">Exercice ${i+1} sur ${j.ex.length}, ${e.min} min${i?ap:''}</p><h1 style="font-size:clamp(1.6rem,3.2vw,2.3rem);margin:4px 0 18px">${T(e.n)}</h1>${e.qcm?qcm(e.qcm):T(e.e)+cor(T(e.c))}`}))}
  else if(X){R.push({n:'À savoir',no:1,h:()=>`<h1>À savoir</h1><p class="mu">${E(X.t)}</p>${T(X.no)}`});
    X.q.forEach(([q,i,r,g],n)=>R.push({n:'Question '+(n+1),er:X.t+', question '+(n+1),raw:()=>'ÉNONCÉ\n'+X.intro+'\n'+q+'\nCORRIGÉ\n'+r,h:()=>`${n?'':TX(X.intro)}<h1 style="font-size:2rem;margin:10px 0 14px">Question ${n+1}</h1>${TX(q)}${g||''}${cor(TX(i),'l’indice')}${cor(TX(r))}`}))}
  else{R.push({n:'La séance',h:()=>`<h1>${E(esp(x.t))}</h1><p style="font-size:1.12rem;margin-top:14px">${/Sans aide|À la main|chronométr/i.test(x.t)?'Prends une feuille, ferme le cours et essaie d’abord seul·e. Les étapes suivantes servent à vérifier.':/[Ll]ire|Relire|Cours/.test(x.t)?'Lis tranquillement, étape par étape. Essaie de redire l’essentiel avec tes mots avant de passer à la suite.':'Prends ton sujet et son corrigé dans ton dossier. Le cours et les formules sont dans les étapes suivantes.'}</p>${c.length?`<ul>${c.map(k=>`<li>${E(k.n)}, ${k.min} min</li>`).join('')}</ul>`:''}`})}
  if(!j&&!X)c.forEach(k=>R.push({n:k.n,h:()=>`<h1>${E(k.n)}</h1>${coursH(k)}`}));
  if(!j&&!X)R.push({n:'Formules',h:()=>`<h1>Formules</h1>${formules(x.sid)}`});
  R.push({n:'Fin',fin:1,h:()=>finH(x)});return R}
function finH(x){const ok=fait(x),n=seances(auj()).find(y=>y.id!==x.id&&!fait(y));return`<div class="fin" style="${TEINTE(x.sid)}">${ok?`<svg viewBox="0 0 120 120"><circle class="rd" cx="60" cy="60" r="58" stroke="none"/><path class="cc" pathLength="1" d="m36 62 17 17 33-37"/></svg><h1>Bien joué.</h1><p class="mu">${SE&&SE.s>=60?`${Math.round(SE.s/60)} min de travail. `:''}${n?`Ensuite : ${E(nomM(n.sid))}, ${hm(n.min)}.`:'C’était la dernière du jour.'}</p><div class="ac">${n?`<a class="bt" href="#s/${n.id}" data-a="enchaine">Enchaîner</a>`:''}${x.sid==='python'?'<a class="bt s" href="#o/defis" data-a="enchaine">Un défi Python</a>':window.GEN?.types(x.sid).length?`<a class="bt s" href="#n/${x.sid}" data-a="enchaine">5 petits exercices</a>`:''}<button class="bt s" data-a="ferme">Revenir à la journée</button></div>`:`<h1>Tu as fini ?</h1><p class="mu">Coche la séance, même si tout n’est pas parfait. Tu pourras y revenir.</p><button class="bt" data-a="fini">J’ai fini</button>`}</div>`}
function vS(id){const x=TACHE(id);if(!x)return go('#jour');const l=retard().find(y=>y.id===id);SE&&range();const y=l||x,R=etapes(y),v=st()['tm:'+id]?.v,i=Math.min(J('rev-g-et',{})[id]||0,R.length-1);
  SE={x:y,R,i,s:0,av:v?.s||0,cinq:SE?.nx===id&&SE.c5||c5===id?300:0};c5=null;
  const cote=!!R[0].no;plein.className='';plein.style='';plein.innerHTML=`<div class="t fe" style="${TEINTE(x.sid)};overflow:visible"><button class="ro" data-a="ferme" aria-label="Fermer la séance">${I.x}</button><div><b>${E(nomM(x.sid))}</b><small id="et"></small></div>${cote?`<button class="ch dsk" data-a="cote" aria-pressed="${!!UI.cote}">Cours à côté</button>`:''}<button class="ch" data-a="aide" aria-label="Demander à l’assistant">Aide</button><button class="ch" id="chr" data-a="pause" aria-label="Chronomètre, toucher pour mettre en pause"></button></div>
   <div class="sgm fe" style="${TEINTE(x.sid)}">${R.map((e,k)=>`<button data-a="et" data-i="${k}" aria-label="${E(e.n)}"></button>`).join('')}</div>
   <div class="co">${cote&&UI.cote?asideH():''}<div class="pag" id="pag">${R.map(e=>`<section aria-label="${E(e.n)}" style="${TEINTE(x.sid)}"></section>`).join('')}</div></div>
   <div class="bas"><button class="bt s" data-a="prec">Précédent</button><button class="bt s" data-a="brou" aria-pressed="false">Brouillon</button><button class="bt" data-a="suiv">Suivant</button></div>`;
  montre();remplit(i);const pg=$('#pag');pg.scrollLeft=i*pg.clientWidth;etat();let q=0;pg.addEventListener('scroll',()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;if(!SE)return;const k=Math.round(pg.scrollLeft/pg.clientWidth);if(k!==SE.i&&k>=0&&k<SE.R.length){SE.i=k;etat();clearTimeout(SE.tm);SE.tm=setTimeout(()=>SE&&remplit(SE.i),90)}})},{passive:true});
  clearInterval(tic);tic=setInterval(top1,1000);aff()}
const asideH=()=>`<aside class="le" id="cote" style="max-width:none">${SE.R[0].h()}</aside>`;
let tic,c5=null;
function remplit(i){const z=$$('#pag>section');for(const k of [i,i+1,i-1]){const e=z[k];if(e&&!e.dataset.p){e.dataset.p=1;e.innerHTML=SE.R[k].fin?SE.R[k].h():enPlusieurs(()=>`<div class="le">${SE.R[k].h()}${SE.R[k].er?GX.refaire(SE.x.id,k,SE.R[k].er):''}</div>`);ajuste(e);reveille(e)}}}
function etat(){const {R,i,x}=SE;$('#et').textContent=R[i].n;$$('.sgm button').forEach((b,k)=>{b.classList.toggle('v',k<=i);b.toggleAttribute('aria-current',k===i)});$('[data-a=prec]').disabled=i===0;const n=$('[data-a=suiv]');n.style.visibility=R[i].fin?'hidden':'';n.textContent=R[i+1]?.fin?'Terminer':'Suivant';const m=J('rev-g-et',{});m[x.id]=R[i].fin?0:i;W('rev-g-et',m)}
function va(i){const z=$('#pag');i=Math.max(0,Math.min(SE.R.length-1,i));remplit(i);const loin=Math.abs(i-SE.i)>1;z.scrollTo({left:i*z.clientWidth,behavior:calm()||loin?'auto':'smooth'})}
const mmss=n=>Math.floor(n/60)+':'+p2(n%60);
function aff(){const c=$('#chr');if(c&&SE)c.textContent=SE.p?'Pause':SE.cinq?mmss(Math.max(0,SE.cinq-SE.s)):mmss(SE.s)}
function top1(){if(!SE||SE.p||document.hidden)return;SE.s++;if(SE.cinq&&SE.s===SE.cinq){SE.cinq=0;dire('5 minutes, c’est fait. Tu peux t’arrêter là, ou continuer sur ta lancée.')}if(SE.s%30===0)temps();aff()}
function temps(){if(SE&&SE.s>=30)P.set('tm:'+SE.x.id,{s:SE.av+SE.s,d:auj()})}
function range(){temps();clearInterval(tic);clearTimeout(SE?.tm);SE=null}

/* ================= CARTES ================= */
let CA=null;const mele=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function vK(id,k){if(!MATS[id])return go('#mat');let l=du(id,k),lib=0;if(!l.length){lib=1;l=id==='anglais'?GX.EN.tout(k):P.forms(D,id).map(f=>({ty:'f',f}))}CA={id,k,l:mele(l).slice(0,15),i:0,ok:0,lib};plein.className='';plein.style=TEINTE(id);carte();montre()}
function faces(c){if(c.ty==='f')return[E(c.f.n)+`<small>${E(c.f.sec)}</small>`,(c.f.py?`<pre>${E(c.f.tex)}</pre>`:tex(c.f.tex,1))+(c.f.note?`<small>${E(c.f.note)}</small>`:'')];if(c.ty==='c')return[`<div>${PH(c.c.q)}</div><small>${E(maj(MAT.F.days.find(d=>d.cards.some(k=>k.id===c.c.id))?.title||''))}</small>`,`<div>${PH(c.c.a)}</div>`];
  return GX.EN.faces(c.v)}
function carte(){const {l,i,id}=CA,c=l[i];
  plein.innerHTML=`<div class="t fe" style="${TEINTE(id)}"><button class="ro" data-a="ferme" aria-label="Fermer les cartes">${I.x}</button><div><b>${E(nomM(id))}</b><small>${c?`Carte ${i+1} sur ${l.length}`:'Terminé'}</small></div></div><div class="sgm fe" style="${TEINTE(id)}">${l.map((_,k)=>`<button tabindex="-1" class="${k<i?'v':''}" aria-hidden="true"></button>`).join('')}</div>`
   +(c?`<div class="cz"><div class="ca" data-a="tourne" tabindex="0" role="button" aria-label="Retourner la carte">${faces(c).map((h,k)=>`<div class="${k?'ar':'av'}">${h}</div>`).join('')}</div></div><div class="bas" id="cb">${btC(0)}</div>`
   :`<div class="fin go" style="flex:1;min-height:0">${'<svg viewBox="0 0 120 120"><circle class="rd" cx="60" cy="60" r="58" stroke="none"/><path class="cc" pathLength="1" d="m36 62 17 17 33-37"/></svg>'}<h1>${CA.ok} sur ${l.length}</h1><p class="mu">${CA.lib?'Révision libre.':'Les cartes ratées reviennent dès aujourd’hui, les autres plus tard.'}</p><div class="ac"><button class="bt" data-a="encore">15 autres cartes</button><button class="bt s" data-a="ferme">Terminer</button></div></div>`);ajuste(plein)}
const btC=v=>v?'<button class="bt s" data-a="note" data-v="0">À revoir</button><button class="bt" data-a="note" data-v="1">Je savais</button>':'<button class="bt" data-a="tourne" style="margin-inline:auto">Voir la réponse</button>';
function tourneC(){const c=$('.ca');if(!c)return;const v=c.classList.toggle('v');if(v&&!CA.vu){CA.vu=1;$('#cb').innerHTML=btC(1)}}
function note(ok){const c=CA.l[CA.i];if(!c||!CA.vu)return;CA.ok+=ok;if(!CA.lib||!ok){if(c.ty==='f')P.fcGrade(st(),c.f,!!ok,auj());else if(c.ty==='c')MAT.grade(c.c.id,!!ok);
    else GX.EN.note(c.v,ok)}
  CA.i++;CA.vu=0;const z=$('.ca');if(z&&!calm())z.animate([{transform:z.classList.contains('v')?'rotateX(180deg)':'none'},{transform:`translateX(${ok?'':'-'}90vw) rotate(${ok?8:-8}deg) rotateX(180deg)`}],{duration:210,easing:'ease-in'}).onfinish=()=>{if(CA){carte();$('.ca')?.animate([{transform:'scale(.94)',opacity:0},{transform:'none',opacity:1}],{duration:200,easing:'ease-out'})}};else carte()}
/* ================= SPORT ================= */
const vSport=(k,o)=>GX.sport(k,o);
let G=null,son;const bip=f=>{try{son??=new (window.AudioContext||webkitAudioContext)();const o=son.createOscillator(),g=son.createGain();o.frequency.value=f;g.gain.setValueAtTime(.12,son.currentTime);g.gain.exponentialRampToValueAtTime(.001,son.currentTime+.2);o.connect(g).connect(son.destination);o.start();o.stop(son.currentTime+.2)}catch(e){}};
function vGo(k){if(!SP.KINDS[k])return go('#sport');G={k,l:SP.steps(k),i:0,p:0,t:0,fin:0};G.l=G.l.filter((x,i)=>!(x.type==='rest'&&i===G.l.length-1));plein.className='fe';plein.style=TEINTE('sport');pas();montre();try{navigator.wakeLock?.request('screen').then(w=>G?G.w=w:w.release()).catch(()=>{})}catch(e){}clearInterval(G.h);G.h=setInterval(()=>{if(!G||G.p||G.done)return;const r=Math.ceil((G.fin-Date.now())/1000);G.t+=.2;if(r!==G.r){G.r=r;if(r<=3&&r>0)bip(620);if(r<=0){bip(930);avance(1);return}const e=$('.se');if(e)e.textContent=r}},200)}
function pas(){const x=G.l[G.i];if(!x){G.done=1;SP.addLog({kind:G.k,label:SP.KINDS[G.k].n,min:Math.max(1,Math.round(G.t/60)),ex:G.l.filter(y=>y.type==='work').length,src:'app'});try{SP.syncObj()}catch(e){}plein.innerHTML=`<div class="jo"><h1>Séance finie.</h1><p>${Math.max(1,Math.round(G.t/60))} min. Bois un grand verre d’eau.</p><button class="bt" data-a="ferme">Terminer</button></div>`;return}
  const rp=x.type==='rest',n=G.l.slice(G.i+1).find(y=>y.type!=='rest'),id=rp?n?.id:x.id||(x.type==='warm'?'warm':'cool');G.fin=Date.now()+x.d*1000;G.r=x.d;
  plein.innerHTML=`<div class="t"><button class="ro" data-a="ferme" aria-label="Arrêter la séance">${I.x}</button><div><b>${E(SP.KINDS[G.k].n)}</b><small>${x.round?'Tour '+x.round:rp?'Souffle':x.n}</small></div></div><div class="sgm">${G.l.map((_,k)=>`<button tabindex="-1" aria-hidden="true" class="${k<=G.i?'v':''}"></button>`).join('')}</div>
   <div class="jo"><img src="d/sport/${id}.webp" alt="" onerror="this.remove()"><h1>${rp?'Repos':E(x.n)}</h1><div class="se">${x.d}</div><p>${rp?(n?'Ensuite : '+E(n.n):''):E((x.v?x.v+'. ':'')+(x.c||''))}</p></div><div class="bas"><button class="bt s" data-a="sprec" ${G.i?'':'disabled'}>Précédent</button><button class="bt" data-a="spause">Pause</button><button class="bt s" data-a="ssuiv">Passer</button></div>`}
const avance=n=>{G.i=Math.max(0,G.i+n);G.p=0;pas()};

/* ================= MOI ================= */
function actif(){const o={},k=st(),add=(u,m)=>{if(!u||!m)return;const d=typeof u==='string'?u:iso(new Date(u));o[d]=(o[d]||0)+m};for(const x of P.tasks){const r=k['p2:'+x.id],v=k['tm:'+x.id]?.v;if(r?.v)add(r.u,v?.s?Math.round(v.s/60):x.min);else if(v?.s)add(v.d,Math.round(v.s/60))}for(const l of SP.logs())add(l.d,+l.min||0);return o}
function vMoi(){const t=auj(),A=actif(),L=Array.from({length:14},(_,i)=>plus(t,i-13)),mx=Math.max(60,...L.map(d=>A[d]||0)),S=st(),k=P.tasks.filter(x=>P.done(S,x.id,D)).length,tot=L.slice(7).reduce((a,d)=>a+(A[d]||0),0),sg=(n,v,l)=>`<div class="sg" role="group">${l.map(([a,b])=>`<button data-a="reg" data-n="${n}" data-v="${a}" aria-pressed="${(v||'')===a}">${b}</button>`).join('')}</div>`;
  page.innerHTML=`<div class="mo"><section><h1>Moi</h1><p style="margin:26px 0 4px" class="bg nb">${k}<span class="mu" style="font-size:.4em;letter-spacing:0"> sur ${P.tasks.length}</span></p><p class="mu">séances faites. ${tot?hm(tot)+' de travail et de sport ces 7 derniers jours.':'La première est la plus dure : après, ça roule.'}</p>
   ${L.some(d=>A[d])?`<div class="jr" role="img" aria-label="Minutes par jour sur 14 jours">${L.map(d=>`<i class="${A[d]?'':'z'}" title="${fd(d)} : ${hm(A[d]||0)}" style="height:${Math.max(4,(A[d]||0)/mx*100)}%"></i>`).join('')}</div><p class="mu" style="display:flex;justify-content:space-between"><span>${fd(L[0],{day:'numeric',month:'short'})}</span><span>aujourd’hui</span></p>`:''}
   <h2 style="margin:30px 0 10px">Par matière</h2>${MID.map(id=>{const l=P.tasks.filter(x=>x.sid===id),n=l.filter(x=>P.done(S,x.id,D)).length;return`<div class="pr" style="${TEINTE(id)}"><span>${nomM(id)}</span><u><i style="width:${n/l.length*100}%"></i></u><em class="nb">${n}/${l.length}</em></div>`}).join('')}</section>
   <section><h2 style="margin:12px 0 14px">Réglages</h2><div class="rg"><p>Couleur du fond</p>${sg('th',UI.th,[['','Auto'],['j','Jour'],['n','Nuit']])}</div><div class="rg"><p>Taille du texte</p>${sg('tx',UI.tx,[['','Normale'],['g','Grande']])}</div><div class="rg"><p>Animations</p>${sg('calm',UI.calm?'1':'',[['','Oui'],['1','Non']])}</div><div class="rg"><p>Intro au lancement</p>${sg('nointro',UI.nointro?'1':'',[['','Oui'],['1','Non']])}</div>
   <h2 style="margin:34px 0 6px">Téléphone et ordi</h2><div id="sy">${syncH()}</div>${GX.moi()}<p class="mu" style="margin-top:34px">Version ${E(GV.v)}. Ta progression est la même que dans les autres versions.</p></section></div>`}
function syncH(){const q=REVSYNC.status();if(!q.ready)return'<p class="mu">Synchronisation non disponible.</p>';if(q.user)return`<p class="mu">Connecté. ${q.state==='sync'?'Envoi en cours…':q.error?E(q.error):q.last?'À jour, '+new Date(q.last).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})+'.':''}</p><p><button class="bt s" data-a="sync">Synchroniser</button> <button class="bt s" data-a="deco">Se déconnecter</button></p>`;
  return`<p class="mu">Connecte-toi avec ton compte pour retrouver tes séances cochées partout.</p><form class="sy" data-form="sync"><input id="sm" type="email" aria-label="E-mail" placeholder="E-mail" autocomplete="email" required><input id="sp" type="password" aria-label="Mot de passe" placeholder="Mot de passe" autocomplete="current-password" required><button class="bt">Se connecter</button><button class="bt s" type="button" data-a="cree">Créer un compte</button></form>`}

/* ================= RECHERCHE ================= */
let IX=null;const sans=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
/* distance entre deux mots, arrêtée dès qu'elle dépasse m */
function ecartM(a,b,m){if(Math.abs(a.length-b.length)>m)return 9;let p=[...Array(b.length+1).keys()],pp;for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));if(pp&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],pp[j-2]+1)}if(Math.min(...c)>m)return 9;pp=p;p=c}return p[b.length]}
const proche=(w,q)=>{if(q.includes(w))return 0;if(w.length<4)return 9;const m=w.length>6?2:1;let k=9;for(const y of q.split(/[^a-z0-9]+/)){if(y.length<3)continue;k=Math.min(k,ecartM(w,y,m),y.length>w.length?ecartM(w,y.slice(0,w.length),m):9)}return k};
function trouve(q){const l=IX.filter(x=>q.every(w=>x.q.includes(w)));if(l.length)return l.slice(0,30);return IX.map(x=>[x,q.reduce((a,w)=>a+proche(w,x.q),0)]).filter(x=>x[1]<9).sort((a,b)=>a[1]-b[1]).slice(0,12).map(x=>x[0])}
function cherche(){if(!IX){IX=[];for(const id of [...MID,'anglais'])IX.push([nomM(id),'Matière',id,'#m/'+id]);for(const c of COURS.C){IX.push([c.n,'Cours, '+c.c,c.sid,'#c/'+c.id]);for(const [t] of c.s)IX.push([t.replace(/<[^>]+>|\$/g,''),'Dans « '+c.n+' »',c.sid,'#c/'+c.id,t])}for(const id of MID)for(const f of P.forms(D,id))IX.push([f.n,'Formule, '+f.sec,id,'#m/'+id+'/formules',f.n]);for(const x of P.tasks)IX.push([x.t,'Séance',x.sid,'#s/'+x.id]);for(const v of VOC)IX.push([v.en,v.fr,'anglais','#e/'+v.set,v.en]);GX.index(IX);IX.forEach(x=>x.q=sans(x[0]+' '+x[1]+' '+nomM(x[2])))}
  dlg.innerHTML='<input id="sq" type="search" aria-label="Chercher" placeholder="Un cours, une formule, un mot" autocomplete="off" autocorrect="off"><div id="sr"></div>';dlg.showModal();const r=()=>{const q=sans($('#sq').value.trim()).split(/\s+/).filter(Boolean),l=q.length?trouve(q):IX.slice(0,9);$('#sr').innerHTML=l.map(x=>`<a class="li" href="${x[3]}" data-a="res" data-v="${E(x[4]||'')}" style="${TEINTE(x[2])}"><i></i><span><b>${E(x[0])}</b><small>${E(x[1])}</small></span></a>`).join('')||'<p class="mu" style="padding:12px">Rien trouvé. Essaie un mot plus court.</p>'};r();$('#sq').oninput=r;$('#sq').onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();dlg.close()}else if(e.key==='Enter'){e.preventDefault();$('#sr a')?.click()}}}
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
function vise(t){const n=sans(t.replace(/<[^>]+>|\$[^$]*\$/g,'')).trim(),e=$$('h2,h3,.fo b,.w b',page).find(x=>sans(x.textContent).trim().startsWith(n.slice(0,24)));if(e){e.scrollIntoView({block:'start'});scrollBy(0,-90);e.animate?.([{color:'#2f5bff'},{}],1200)}}

/* ================= navigation ================= */
let cur='',avant=0,dep=null,FULL=/^(s|k|q|x|go|tm|n|r)(\/|$)/;const pos={};
const go=h=>{location.replace(h)};
const VU={jour:vJour,plan:vPlan,mat:vMat,m:vM,c:vCours,f:vFiche,sport:vSport,moi:vMoi,s:vS,k:vK,go:vGo};
function arret(){if(SE)range();if(G){clearInterval(G.h);G.w?.release?.().catch?.(()=>{});G=null}CA=null;for(const f of FIN)f()}
function montre(){plein.hidden=false;H.style.overflow='hidden'}
function route(){const h=decodeURIComponent(location.hash.slice(1))||'jour',[v,a,b]=h.split('/');if(!VU[v])return go('#jour');if(dlg.open)dlg.close();
  const plein0=!plein.hidden,f=FULL.test(h);
  if(f){if(!plein.hidden&&!(SE&&v==='s'))arret();VU[v](a,b);return}
  arret();const ferme=plein0;const coul=plein.querySelector('.fe')?.style.getPropertyValue('--c')||plein.style.getPropertyValue('--c');if(cur&&!ferme)pos[cur]=scrollY;const meme=ferme&&cur===h;const m1=v==='m'&&cur.startsWith('m/'+a),p1=v==='plan'&&cur.startsWith('plan'),sp1=v==='sport'&&cur.startsWith('sport');cur=h;
  enPlusieurs(()=>VU[v](a,b));ajuste(page);reveille(page);const tab={m:'mat',c:'mat',f:'mat',e:'mat',o:a==='defis'?'mat':'outils'}[v]||v;$$('#tabs a,#bmoi').forEach(x=>x.dataset.k===tab?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));document.title=(TABS.find(x=>x[0]===tab)?.[1]||'Révisions')+' · Révisions γ';
  if(ferme){plein.hidden=true;plein.innerHTML='';H.style.overflow='';scrollTo(0,meme?pos[h]||0:0);if(coul)voile(null,coul,1)}
  else if(!m1&&!p1&&!sp1){scrollTo(0,retour?pos[h]||0:0);if(!calm()&&page.firstElementChild){page.classList.remove('in');page.firstElementChild.classList.add('in')}}retour=0}
const FIN=[];let retour=0;addEventListener('popstate',()=>{retour=1});addEventListener('hashchange',()=>{const f=FULL.test(location.hash.slice(1));avant=f&&!FULL.test(cur)?1:avant;route()});
function ferme(){if(document.referrer||history.length>1&&avant){const h=location.hash;history.back();setTimeout(()=>{if(location.hash===h)go('#jour')},400)}else go('#jour')}
/* la feuille grandit jusqu'à remplir l'écran, puis la séance apparaît ; à la fermeture elle retombe dans la pile */
function voile(r,c,inv){if(calm())return;const z=document.createElement('div');z.id='voile';z.style.background=c;document.body.append(z);if(inv){const q=$('.fl[data-i="'+pi+'"]')?.getBoundingClientRect(),w=innerWidth,h=innerHeight;const to=q?`translate(${q.left}px,${q.top}px) scale(${q.width/w},${q.height/h})`:`translateY(${h}px)`;z.animate([{transform:'none',opacity:1},{transform:to,opacity:q?.3:1}],{duration:300,easing:'cubic-bezier(.3,.7,.2,1)'}).onfinish=()=>z.remove();return}
  const w=innerWidth,h=innerHeight;return new Promise(ok=>{z.animate([{transform:`translate(${r.left}px,${r.top}px) scale(${r.width/w},${r.height/h})`},{transform:'none'}],{duration:270,easing:'cubic-bezier(.4,0,.1,1)',fill:'forwards'}).onfinish=()=>{ok();requestAnimationFrame(()=>requestAnimationFrame(()=>{z.animate([{opacity:1},{opacity:0}],{duration:190,fill:'forwards'}).onfinish=()=>z.remove()}))}})}
async function ouvre(id,el){const x=TACHE(id),r=el&&(el.closest('.fl')||el).getBoundingClientRect();avant=1;if(r&&!calm())await voile(r,MATS[x.sid].c);pos[cur]=scrollY;location.hash='s/'+id}
const redraw=()=>{if(!plein.hidden)return;const y=scrollY,a=cur.split('/');if(a[0]==='jour')vJour(1);else if(a[0]==='plan')vPlan(pj);else VU[a[0]]?.(a[1],a[2]);ajuste(page);scrollTo(0,y)};

/* ================= actions ================= */
const A={
ouvre(b,e){e.preventDefault();ouvre(b.dataset.id,b)},cinq(b){c5=b.dataset.id;ouvre(b.dataset.id,b)},suite(){tourne(pi+1)},cherche,ferme,
coche(b){const x=TACHE(b.dataset.id),v=!fait(x);coche(x,v);redraw();if(v)dire(nomM(x.sid)+' : fait.','Annuler',()=>{P.set('p2:'+x.id,false);redraw()})},
obj2(b){obD=+b.dataset.v;maO()},obr(b){obR=obR?0:1;b.setAttribute('aria-pressed',!obR)},obj(b){O.toggle(obJ(),b.dataset.id);maO()},objx(b){const i=b.dataset.id,j=obJ();O.del(j,i);maO();dire('Objectif retiré.','Annuler',()=>{O.undel(j,i);maO()})},obju(b){O.add(obJ(),b.dataset.t,+b.dataset.r);maO()},
jourp(b){pj=b.dataset.d;if(pj==='retard'){vPlan('retard')}else{$$('.cal [data-d]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.d===pj));const z=$('#dt');z.innerHTML=detail();z.classList.remove('in');void z.offsetWidth;z.classList.add('in')}if(innerWidth<=1000&&!calm())$('#dt').scrollIntoView({behavior:'smooth',block:'nearest'})},
mode(b){P.set('plan:mode',b.dataset.m);P.load();if(pj==='retard')pj=null;vPlan(pj);dire(b.dataset.m==='avant'?'Tu suis le planning d’avant. Tes séances cochées sont gardées.':'Tu suis le planning express. Tes séances cochées sont gardées.')},
sem(b){const v=+b.dataset.v;pw=v?Math.max(0,pw+v):0;vPlan(pj)},lon(b){P.set('mode:'+pj,b.dataset.v==='1');vPlan(pj)},lat(b){P.set('mode:late',b.dataset.v==='1');vPlan('retard')},
repartir(){const r=P.spread(st(),auj(),D);if(!r.length)return dire('Il ne reste pas de jour libre avant les examens.');for(const [x,d] of r){P.set(P.MV+x.id,d);P.set('cd:'+x.id,!!x.cond)}vPlan(auj());dire(`${r.length} séance${s(r.length)} réparties.`,'Annuler',()=>A.annule())},
annule(){for(const x of P.unspread(st(),auj())){P.set(P.MV+x.id,'');P.set('cd:'+x.id,false)}vPlan(pj);dire('Chaque séance est revenue à sa date.')},
/* déplacer : la séance, puis le jour. On montre le travail déjà prévu, et jamais un jour après l'examen */
deplace(){const l=seances(pj).filter(x=>!fait(x));if(!l.length)return;let q=l[0].id;const h=()=>{const x=TACHE(q),t=auj(),lim=P.examOf(D,x.sid),J=P.days.filter(d=>d.d>=t&&d.d!==pj&&d.d<lim).slice(0,18);
  dlg.innerHTML=`<div class="fm"><div class="ti"><h2>${l.length>1?'Déplacer quelle séance ?':'Déplacer '+E(nomM(x.sid))}</h2><button data-a="fenx" aria-label="Fermer" class="ec">${I.x}</button></div>${l.length>1?`<div class="ls">${l.map(y=>`<button class="li" data-q="${y.id}" aria-pressed="${y.id===q}" ${y.id===q?'aria-current="true"':''} style="${TEINTE(y.sid)}"><i></i><span><b>${E(nomM(y.sid))}</b><small>${E(esp(y.t))}</small></span><em>${hm(y.min)}</em></button>`).join('')}</div><h3>À quel jour ?</h3>`:''}
  <div class="jrs">${J.map(d=>{const m=seances(d.d).filter(y=>!fait(y)).reduce((a,y)=>a+y.min,0);return`<button data-j="${d.d}"><b>${maj(fd(d.d,{weekday:'short',day:'numeric',month:'short'}))}</b><small>${m?'Déjà '+hm(m):d.rest?'Repos':'Libre'}</small></button>`}).join('')||'<p class="mu">Il ne reste pas de jour avant l’examen.</p>'}</div></div>`};
  h();dlg.showModal();dlg.onclick=e=>{const a=e.target.closest('[data-q]'),b=e.target.closest('[data-j]');if(a){q=a.dataset.q;const y=dlg.firstElementChild.scrollTop;h();dlg.firstElementChild.scrollTop=y;$(`[data-q="${q}"]`,dlg)?.focus()}else if(b){const j=b.dataset.j;dlg.close();bouge(q,j)}};dlg.addEventListener('close',()=>{dlg.onclick=null},{once:true})},
imprime(){print()},
et(b){va(+b.dataset.i)},prec(){va(SE.i-1)},suiv(){va(SE.i+1)},pause(){SE.p=!SE.p;aff()},
cote(b){ui({cote:!UI.cote});b.setAttribute('aria-pressed',!!UI.cote);const z=$('#pag'),i=SE.i;if(UI.cote){z.insertAdjacentHTML('beforebegin',asideH());ajuste($('#cote'))}else $('#cote')?.remove();z.scrollLeft=i*z.clientWidth;ajuste(z);if(UI.cote&&i===0&&SE.R.length>2)va(1)},
fini(){coche(SE.x,true);temps();const z=$$('#pag>section').at(-1);z.innerHTML=finH(SE.x);$('.fin',z).classList.add('go')},enchaine(b,e){e.preventDefault();location.replace(b.getAttribute('href'))},
tourne:tourneC,note(b){note(+b.dataset.v)},encore(){vK(CA.id,CA.k)},rien(){},
but(b){SP.setGoal(b.dataset.g);vSport()},niv(b){SP.setLv(b.dataset.id,+b.dataset.v);redraw()},sprec(){avance(-1)},ssuiv(){avance(1)},spause(b){if(G.p){G.fin=Date.now()+G.r*1000;G.p=0}else G.p=1;b.textContent=G.p?'Reprendre':'Pause'},
reg(b){const n=b.dataset.n,v=b.dataset.v;ui({[n]:v});if(n==='th'||n==='tx')v?H.dataset[n]=v:delete H.dataset[n];if(n==='calm')H.classList.toggle('calm',!!v);teinte();vMoi()},
sync(){REVSYNC.sync(true)},deco(){REVSYNC.signOut()},cree(){compte(1)},
res(b){const v=b.dataset.v,h=b.getAttribute('href');dlg.close();if(FULL.test(h.slice(1)))avant=1;if(v)setTimeout(()=>vise(v),60)}};
async function compte(n){const m=$('#sm').value,q=$('#sp').value;if(!m||!q)return dire('Il faut un e-mail et un mot de passe.');try{await REVSYNC[n?'signUp':'signIn'](m,q);dire('Connecté.');redraw()}catch(e){dire(e.message)}}
function maO(){const z=$('#ob');if(z)z.innerHTML=objHTML()}
document.addEventListener('click',e=>{const f=e.target.closest('[data-f]');if(f&&!f.dataset.a)return tourne(+f.dataset.f);const b=e.target.closest('[data-a]');if(b&&A[b.dataset.a]&&!(e.ctrlKey||e.metaKey))A[b.dataset.a](b,e);else if(!b){const k=e.target.closest('a[href^="#"]');if(k&&FULL.test(k.getAttribute('href').slice(1))){avant=1;pos[cur]=scrollY}}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target.dataset.form;if(f==='obj'){const i=$('#obi');if(O.add(obJ(),i.value,obR)){maO();$('#obi').focus({preventScroll:true})}}else if(f==='sync')compte();else GX.formes[f]?.(e.target)});
document.addEventListener('keydown',e=>{const q=e.target.closest?.('input,textarea,select');if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!dlg.open)cherche();return}if(q||e.ctrlKey||e.metaKey||e.altKey||dlg.open)return;const k=e.key;
  if(!$('#aide').hidden){if(k==='Escape')A.aidex();return}if(!plein.hidden){if(k==='Escape')return ferme();if(GX.touche(k,e))return;if(SE){if(k==='ArrowRight')va(SE.i+1);else if(k==='ArrowLeft')va(SE.i-1);else return;e.preventDefault()}else if(CA){if((k===' '||k==='Enter')&&!e.target.closest('button')){e.preventDefault();tourneC()}else if(k==='1'||k==='ArrowLeft')note(0);else if(k==='2'||k==='ArrowRight')note(1)}else if(G&&k===' '&&!e.target.closest('button')){e.preventDefault();$('[data-a=spause]')?.click()}return}
  if(GX.touche(k,e))return;if(k==='/'){e.preventDefault();cherche()}else if(cur==='jour'&&k==='ArrowRight')tourne(pi+1);else if(cur==='jour'&&k==='ArrowLeft')tourne(pi-1)});
addEventListener('revsync:updated',redraw);addEventListener('planmode',()=>{if(cur)redraw()});addEventListener('storage',e=>{if(e.key==='part-v1')redraw()});
let sd='';REVSYNC.onChange(()=>{const z=$('#sy');if(!z||z.contains(document.activeElement)&&document.activeElement.tagName==='INPUT')return;const h=syncH();if(h!==sd){sd=h;z.innerHTML=h}});
let jj=auj();document.addEventListener('visibilitychange',()=>{if(document.hidden){temps();return}if(auj()!==jj){jj=auj();pi=0;redraw()}neuf()});addEventListener('pagehide',temps);
const teinte=()=>{$('meta[name=theme-color]').content=getComputedStyle(document.body).backgroundColor};matchMedia('(prefers-color-scheme:dark)').addEventListener('change',teinte);

/* ================= départ ================= */
GX.depart=()=>{route();teinte();document.fonts?.ready.then(()=>ajuste(document));
if(H.classList.contains('intro')){try{sessionStorage.setItem('g-intro',1)}catch(e){}const f=()=>H.classList.remove('intro');$('#ouv').onclick=f;addEventListener('keydown',f,{once:true});setTimeout(f,2000)}};
/* mises à jour : une nouvelle version s'installe derrière, puis se propose */
async function neuf(){try{const r=await fetch('version.json?'+Date.now(),{cache:'no-store'});const v=await r.json();if(v.b&&v.b!==GV.b){const g=await navigator.serviceWorker?.getRegistration();await g?.update()}}catch(e){}}
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){const deja=!!navigator.serviceWorker.controller,t0=Date.now();navigator.serviceWorker.register('sw.js').catch(()=>{});navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!deja)return;if(Date.now()-t0<6000&&plein.hidden)location.reload();else dire('Une nouvelle version est prête.','Recharger',()=>location.reload())});setTimeout(neuf,2500)}
Object.assign(GX,{enLignes,P,D,O,SP,$,$$,E,T,TX,tex,PH,J,W,ui,iso,auj,fd,plus,ecart,hm,s,maj,p2,mele,I,st,fait,nomM,dire,ajuste,VU,A,FIN,FULL,VOC,GR,FAMI,GQS,EXAMS,prochain,avenir,redraw,montre,ferme,bip,dlg,page,plein,formules,quel:()=>({cur,SE,G,CA}),svgOK:'<svg viewBox="0 0 120 120"><circle class="rd" cx="60" cy="60" r="58" stroke="none"/><path class="cc" pathLength="1" d="m36 62 17 17 33-37"/></svg>',tete:(n,p,id,l,i)=>`<div class="t fe" style="${TEINTE(id)}"><button class="ro" data-a="ferme" aria-label="Fermer">${I.x}</button><div><b>${E(n)}</b><small>${E(p)}</small></div><span class="ch" id="ck" hidden></span></div>${l?`<div class="sgm fe" style="${TEINTE(id)}">${Array.from({length:l},(_,k)=>`<button tabindex="-1" aria-hidden="true" class="${k<i?'v':''}"></button>`).join('')}</div>`:''}`});
window.GAMMA={va:i=>va(i),tourne,etat:()=>({cur,pi,SE:SE&&{i:SE.i,n:SE.R.length}})};
})();
