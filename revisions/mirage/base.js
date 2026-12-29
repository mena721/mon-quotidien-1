/* Révisions Mirage. Écrite de zéro. Ce fichier : outils, formules, icônes, données, navigation en piles, feuilles, messages.
   Le contenu d'étude est dans d/. La progression garde les mêmes clés que les autres versions (part-v1, mat-v1, obj-v1, sport-v1, hub-v1, efe-v1). */
(function(){
'use strict';
const P=PLAN2,D=PARTIELS,H=document.documentElement;
/* une page rouverte garde ses anciennes copies cachées : un #id cherché partout doit tomber sur la copie à l'écran */
const $=(s,r=document)=>{const e=r.querySelector(s);return e&&r===document&&s[0]==='#'&&e.closest('.vue[hidden]')?[...document.querySelectorAll(s)].reverse().find(x=>!x.closest('.vue[hidden]'))||e:e},$$=(s,r=document)=>[...r.querySelectorAll(s)];
const E=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lit=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},ecrit=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const regle=o=>{Object.assign(UI,o);ecrit('rev-ui-m',UI)};
const calme=()=>H.classList.contains('calme'),large=()=>innerWidth>=900;
const {an,monte,pop,fondu,pilule,disque,photo,origine,DOUX,VIF,REB,GLISSE,SOUPLE,coupe,passage,halo,flaque,ecarte,rassemble,place,lettres,plaque,vol}=MV;

/* ---------- dates et mots ---------- */
const p2=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()),auj=()=>iso(new Date());
const dt=(d,o={weekday:'long',day:'numeric',month:'long'})=>new Date(d+'T12:00').toLocaleDateString('fr-FR',o).replace(/\b1 (janvier|janv)/,'1er $1');
const plus=(d,n)=>P.addDays(d,n),ecart=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
const hm=P.hm,s=(n,a='s')=>n>1?a:'',maj=t=>t?t[0].toUpperCase()+t.slice(1):'',mmss=n=>Math.floor(n/60)+':'+p2(Math.floor(n%60)),fr=n=>String(n).replace('.',',');
const dans=n=>n===0?'aujourd’hui':n===1?'demain':`dans ${n} jours`;
const mele=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},pick=l=>l[Math.random()*l.length|0];
const esp=x=>String(x).replace(/ ([?:;!»])/g,'\u00a0$1').replace(/« /g,'«\u00a0');

/* ---------- formules ---------- */
const TC=new Map();let paresse=0,nt=0;
const tex=(t,d)=>{const k=(d?'D':'i')+t;let h=TC.get(k);if(paresse&&++nt>(h?paresse*2:paresse))return`<span class="att${d?' d':''}" data-t="${E(t)}">…</span>`;if(h)return h;try{h=katex.renderToString(/begin\{array\}/.test(t)&&!/arraystretch/.test(t)?'\\def\\arraystretch{1.4}'+t:t,{displayMode:!!d,throwOnError:false})}catch(e){return E(t)}if(TC.size>900)TC.clear();TC.set(k,h);return h};
/* une longue page écrit ses premières formules tout de suite, les autres par petits paquets entre deux images */
const enDouceur=(f,n=7)=>{paresse=n;nt=0;try{return f()}finally{paresse=0}};
/* quand il ne se passe rien, on prépare les formules de la page d'après : elle s'ouvre d'un coup */
let chf=[],chg=0;function chauffe(l){chf=l.slice(0,140);if(chg||!chf.length)return;const f=window.requestIdleCallback||(g=>setTimeout(()=>g({timeRemaining:()=>6}),60)),pas=d=>{while(chf.length&&d.timeRemaining()>5){const [t,x]=chf.shift();tex(t,x)}if(chf.length)f(pas);else chg=0};chg=1;setTimeout(()=>f(pas),700)}
const formulesDe=h=>[...String(h||'').matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g)].map(m=>m[1]?[m[1],1]:[m[2]]);
const ecrisF=z=>{const b=document.createElement('span');b.innerHTML=tex(z.dataset.t,z.classList.contains('d'));const x=b.firstElementChild;z.replaceWith(x);return x};
/* seules les formules proches de l'écran sont écrites ; les autres au moment où elles approchent */
function reveille(r){const l=$$('.att',r);if(!l.length)return;const f=[];let q=0;const pas=()=>{q=0;const t=performance.now(),n=[];while(f.length&&performance.now()-t<5){const z=f.shift();if(z.isConnected)n.push(ecrisF(z))}if(n.length)ajuste(r,n);if(f.length)q=requestAnimationFrame(pas)};
  const o=new IntersectionObserver(v=>{for(const e of v)if(e.isIntersecting){o.unobserve(e.target);f.push(e.target)}if(f.length&&!q)q=requestAnimationFrame(pas)},{rootMargin:'900px 40px'});l.forEach(z=>o.observe(z))}
/* avant d'imprimer, tout est écrit */
addEventListener('beforeprint',()=>$$('.att').forEach(ecrisF));
/* la ponctuation qui suit une formule reste collée à elle */
const colles=l=>{for(let i=1;i<l.length-1;i+=2)if(/^\$[^$]/.test(l[i])){const m=/^(?:[.,)]+(?!\d)|[ \u00a0][:;?!](?=\s|<|$))/.exec(l[i+1]);if(m){l[i]=l[i].slice(0,-1)+[...m[0]].map(c=>/\s/.test(c)?'~':`\\text{${c}}`).join('')+'$';l[i+1]=l[i+1].slice(m[0].length)}}return l};
const T=h=>colles(String(h||'').split(/(<pre[\s\S]+?<\/pre>|<svg[\s\S]+?<\/svg>|<code>.+?<\/code>|\$\$[\s\S]+?\$\$|\$[^$]+?\$)/)).map((x,i)=>i%2?(x[0]==='<'?x:x.startsWith('$$')?tex(x.slice(2,-2),1):tex(x.slice(1,-1))):esp(x)).join('');
const TX=t=>String(t||'').split(/(~~~[\s\S]*?~~~|\$\$[\s\S]+?\$\$)/).map((b,i)=>i%2?(b[0]==='~'?`<pre>${E(b.slice(3,-3).trim())}</pre>`:tex(b.slice(2,-2),1)):b.trim()?b.trim().split('\n').map(l=>'<p>'+colles(l.split(/(\$[^$]+\$)/)).map((x,j)=>j%2?tex(x.slice(1,-1)):esp(E(x))).join('').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')+'</p>').join(''):'').join('');
const TF=h=>String(h||'').replace(/<span class="tex( d)?" data-tex="([^"]*)"><\/span>/g,(m,d,t)=>tex(t.replace(/&#x27;|&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&'),d));
const largeur=m=>Math.max(m.scrollWidth,...$$('.base',m).map(b=>b.getBoundingClientRect().right-m.getBoundingClientRect().left));
/* coupe « A \qquad B » entre A et B, jamais dans une accolade ou une matrice */
function morceaux(x,sep){const r=[];let d=0,q='';for(let i=0;i<x.length;){const t=x.slice(i).match(/^\\(begin|left|end|right)(?![a-zA-Z])/);if(t){d+=/begin|left/.test(t[1])?1:-1;q+=t[0];i+=t[0].length;continue}if(!d&&x.startsWith(sep,i)&&!/[a-zA-Z]/.test(x[i+sep.length]||'')){r.push(q);q='';i+=sep.length;continue}if(x[i]==='\\'){q+=x.slice(i,i+2);i+=2;continue}if(x[i]==='{')d++;else if(x[i]==='}')d--;q+=x[i++]}r.push(q);return r.map(y=>y.trim()).filter(Boolean)}
function enLignes(m,x){let p=morceaux(x,'\\qquad');if(p.length<2)p=morceaux(x,'\\quad');m.style.fontSize='';m.innerHTML=p.map(y=>`<span class="lig">${tex('\\displaystyle '+y)}</span>`).join('');
  for(const z of $$('.lig',m)){const w=z.clientWidth,k=largeur(z);if(k<=w+1)continue;if(w/k>.7||/^\\begin/.test(p[0])&&p.length<2){z.style.fontSize=Math.max(.5,w/k*.97)+'em';continue}z.classList.add('pli');const q=largeur(z);if(q>w+1)z.style.fontSize=Math.max(.5,w/q*.96)+'em'}}
function colle(r){const w=document.createTreeWalker(r.body||r,4);let n;while(n=w.nextNode()){const v=n.data;if(/ [:;?!»]|« /.test(v)&&!n.parentElement.closest('pre,code,textarea,script,style,.katex'))n.data=esp(v)}}
/* à l'ouverture d'un écran : on ajuste ce qui se voit, le reste après le glissement, par petits lots */
function pose1(r,t){const l=$$('.katex-display',r),h=innerHeight*1.1;let n=0;while(n<l.length&&n<8&&l[n].getBoundingClientRect().top<h)n++;colle(r);if(n)ajuste(r,l.slice(0,n));const reste=$$('.fz,table:not(.katex table),pre',r).length;let i=n;const pas=()=>{if(!r.isConnected)return;if(i<l.length){ajuste(r,l.slice(i,i+6));i+=6;requestAnimationFrame(pas)}else{if(reste)ajuste(r);reveille(r)}};setTimeout(pas,t)}
/* rien de coupé : une formule large rapetisse ou passe à la ligne, un tableau et un code aussi */
function ajuste(r,seul){if(!r)return;if(!seul)colle(r);const M=(seul||$$('.katex-display',r)).filter(m=>m.matches('.katex-display')&&!m.closest('.fz')&&m.clientWidth);
  for(const m of M){if(m.dataset.x&&m.classList.contains('pl')){m.innerHTML=katex.renderToString(m.dataset.x,{displayMode:true,throwOnError:false}).replace(/^<span class="katex-display">|<\/span>$/g,'');m.classList.remove('pl')}m.style.fontSize=''}
  for(const [m,w,k] of M.map(m=>[m,m.clientWidth,m.scrollWidth]).filter(([,w,k])=>k>w+1)){if(w/k>.74){m.style.fontSize=w/k*.98+'em';continue}const x=m.dataset.x||=$('annotation',m)?.textContent||'';if(!x)m.style.fontSize=Math.max(.5,w/k*.98)+'em';else{m.classList.add('pl');enLignes(m,x)}}
  if(seul?.length)return;
  for(const z of $$('.fz[data-x]',r)){const w=z.clientWidth;if(!w)continue;z.style.fontSize='';const k=largeur(z);if(k<=w+1)continue;if(w/k>.7)z.style.fontSize=w/k*.95+'em';else enLignes(z,z.dataset.x)}
  if(innerWidth<=760)for(const t of $$('table:not(.katex table)',r)){const w=t.parentElement?.clientWidth;if(!w||t.classList.contains('tz'))continue;if(t.scrollWidth>w+1||t.offsetWidth>w+1){t.classList.add('tz');if(t.scrollWidth>w+1)t.style.fontSize=Math.max(.66,.86*w/t.scrollWidth*.98)+'em'}}
  for(const p of $$('pre:not([data-l])',r)){if(p.closest('.pyb')||!p.clientWidth||p.scrollWidth<=p.clientWidth+1)continue;p.dataset.l=1;const c=$('code',p)||p;c.innerHTML=c.innerHTML.replace(/ {2,}#/g,'  #').split('\n').map(l=>{const n=l.match(/^ */)[0].length;return`<span class="lg" style="--n:${n}">${l.slice(n)||'\u200b'}</span>`}).join('')}}
document.addEventListener('toggle',e=>{if(e.target.open)ajuste(e.target)},true);
let fz,rz;document.fonts?.addEventListener('loadingdone',()=>{clearTimeout(fz);fz=setTimeout(()=>ajuste(document),60)});addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>ajuste(document),150)});

/* ---------- matières : couleurs (les icônes gravées sont dans gravures.js) ---------- */
const M={
methodes:{n:'Méthodes numériques',a:'#2f7bf5',b:'#0a45c4',i:'#fff',t:'#0a55d6',u:'#6ea8ff'},
fourier:{n:'Analyse de Fourier',a:'#e8452f',b:'#a81a0b',i:'#fff',t:'#c22f1b',u:'#ff8b78'},
bdd:{n:'Bases de données',a:'#0f8f87',b:'#04524d',i:'#fff',t:'#08756e',u:'#4fd3c9'},
python:{n:'Python',a:'#ffdc5c',b:'#ffb300',i:'#2a2000',t:'#8a5b00',u:'#ffd23f'},
structures:{n:'Calcul des structures',a:'#8257f7',b:'#4a1fc0',i:'#fff',t:'#6335d9',u:'#b59bff'},
optimisation:{n:'Optimisation',a:'#e0337a',b:'#990d4a',i:'#fff',t:'#c01c60',u:'#ff86b3'},
marches:{n:'Marchés et quantique',a:'#5452dd',b:'#25238f',i:'#fff',t:'#4341c9',u:'#9d9bff'},
eco:{n:'Éco-conception',a:'#249a45',b:'#0b5520',i:'#fff',t:'#1a7a34',u:'#62d67e'},
anglais:{n:'Anglais',a:'#0f8ac4',b:'#06476b',i:'#fff',t:'#0a6f9f',u:'#62c6f5'},
sport:{n:'Sport',a:'#ffb340',b:'#ff8000',i:'#2b1200',t:'#a34e00',u:'#ffa63d'},
exos:{n:'S’entraîner',a:'#2f7bf5',b:'#0a45c4',i:'#fff',t:'#0a55d6',u:'#6ea8ff'},
bilan:{n:'Où j’en suis',a:'#249a45',b:'#0b5520',i:'#fff',t:'#1a7a34',u:'#62d67e'},
labo:{n:'Labo',a:'#8257f7',b:'#4a1fc0',i:'#fff',t:'#6335d9',u:'#b59bff'},
notes:{n:'Notes',a:'#ffdc5c',b:'#ffb300',i:'#2a2000',t:'#8a5b00',u:'#ffd23f'},
calcul:{n:'Calculatrice',a:'#ffb340',b:'#ff8000',i:'#2b1200',t:'#a34e00',u:'#ffa63d'},
minuteur:{n:'Minuteur',a:'#e8452f',b:'#a81a0b',i:'#fff',t:'#c22f1b',u:'#ff8b78'},
erreurs:{n:'À refaire',a:'#e0337a',b:'#990d4a',i:'#fff',t:'#c01c60',u:'#ff86b3'},
budget:{n:'Budget',a:'#0f8f87',b:'#04524d',i:'#fff',t:'#08756e',u:'#4fd3c9'},
fichiers:{n:'Mes fichiers',a:'#0f8ac4',b:'#06476b',i:'#fff',t:'#0a6f9f',u:'#62c6f5'},
gris:{n:'',a:'#8e8e93',b:'#5b5b60',i:'#fff',t:'#5b5b60',u:'#aeaeb2'}};
/* les couleurs des matières viennent de teintes.js */
Object.assign(M,{repos:{n:'Repos',t:'#21376e',u:'#a9c0ff',g:''},fini:{n:'Fini',t:'#0f7a3f',u:'#5fe39a',g:''},jourj:{n:'Jour J',t:'#8a5b00',u:'#ffd23f',g:''},
mois:{n:'Mon mois',t:'#17658c',u:'#86ccf0'},
musique:{n:'Musique',t:'#6335d9',u:'#b59bff'},
sucre:{n:'Zéro sucre',t:'#a3420b',u:'#ffb27f'},
metro:{n:'Métro',t:'#1d5c9e',u:'#92c4f7'}});
M.elan={n:'Pas motivé ?',t:'#944700',u:'#ffb36b'};for(const k in M){const x=MATS[k];if(x){M[k].t=x[0];M[k].u=x[1]}}
const nomM=id=>M[id]?.n||id,teinte=id=>{const m=M[id]||M.gris;return`--tl:${m.t};--td:${m.u}`};
const svg_=(k,c)=>`<svg class="${c}" viewBox="0 0 256 256" aria-hidden="true">${ICO[k]||''}</svg>`;
const ic=(k,c='')=>svg_(ICO[k]?k:'m_'+k,'ic '+c);
const tuile=(id,c='')=>`<span class="tu ${c}" style="${teinte(id)}">${svg_(id==='elan'?'eclair':ICO['m_'+id]?'m_'+id:'m_gris','')}</span>`;
const tuileI=k=>`<span class="tu n_">${svg_(k,'')}</span>`;

/* ---------- petites pièces ---------- */
/* une ligne de liste : h lien ou a action, ic icône toute prête, t titre, s sous-titre, v valeur à droite */
const ligne=o=>{const g=o.h?'a':o.a?'button':'div',at=(o.h?`href="${o.h}"`:'')+(o.a?` data-a="${o.a}"`:'')+Object.entries(o.d||{}).map(([k,v])=>` data-${k}="${E(v)}"`).join('')+(o.p||'');return`<${g} class="li ${o.c||''}" ${at}>${o.ic||''}<span class="lt"><b>${o.t}</b>${o.s?`<small>${o.s}</small>`:''}</span>${o.v!=null&&o.v!==''?`<em>${o.v}</em>`:''}${o.x||''}${g!=='div'&&!o.nc?ic('d','chv'):''}</${g}>`};
const groupe=(t,l,pied='',plusT='')=>{l=Array.isArray(l)?l.filter(Boolean).join(''):l;return l?`<section class="gr">${t||plusT?`<div class="gh"><h2>${t}</h2>${plusT}</div>`:''}<div class="ca">${l}</div>${pied?`<p class="pi_">${pied}</p>`:''}</section>`:''};
const choix=(a,v,l,p='')=>`<div class="sg" role="group" ${p}>${l.map(([k,n])=>`<button data-a="${a}" data-v="${E(k)}" aria-pressed="${String(k)===String(v)}">${n}</button>`).join('')}</div>`;
const anneau=(p,c,r=16,e=4,x='')=>{const L=2*Math.PI*r;p=Math.max(0,Math.min(1,p||0));return`<svg class="an" viewBox="0 0 ${2*(r+e)} ${2*(r+e)}" aria-hidden="true"><g transform="rotate(-90 ${r+e} ${r+e})"><circle cx="${r+e}" cy="${r+e}" r="${r}" fill="none" stroke="${c}" stroke-width="${e*1.6}" opacity=".2"/>${p>0?`<circle class="ar" cx="${r+e}" cy="${r+e}" r="${r}" fill="none" stroke="${c}" stroke-width="${e*1.6}" stroke-linecap="round" stroke-dasharray="${L*p} ${L}" style="--L:${L*p}"/>`:''}</g>${x}</svg>`};
const rond=(on)=>`<span class="ro${on?' on':''}">${ic('ok')}</span>`;
const vide=(i,t,x='')=>`<div class="vide">${ic(i)}<b>${t}</b>${x?`<p>${x}</p>`:''}</div>`;

/* ---------- données d'étude ---------- */
const st=()=>P.load().k,val=k=>st()[k]?.v,fait=x=>P.done(st(),x.id,D),tache=id=>P.tasks.find(t=>t.id===id);
const EXAMS=D.S.flatMap(m=>(D.P[m.id]?.d||[]).filter(d=>d[4]).map(d=>({sid:m.id,d:d[0],h:(d[1].split(', ')[1]||'').trim(),t:d[3]}))).sort((a,b)=>a.d.localeCompare(b.d)||parseInt(a.h)-parseInt(b.h));
const avenir=e=>{const t=auj();return e.d>t||e.d===t&&new Date().getHours()<parseInt(e.h)+2},prochain=sid=>EXAMS.find(e=>avenir(e)&&(!sid||e.sid===sid));
const seances=d=>P.shown(st(),d),retard=()=>auj()>=EXAMS[0].d?[]:P.late(st(),auj(),D);
function coche(x,v){const l=retard().find(y=>y.id===x.id);if(v&&l)P.set('cd:'+x.id,!!l.cond);P.set('p2:'+x.id,v);perime()}
const MID=D.S.map(m=>m.id);
const VOC=(window.SETS||[]).flatMap(z=>z.words.trim().split('\n').map(l=>l.split('|')).map(([en,pos,def,fr,ex])=>({id:z.k+'-'+en,set:z.k,en,pos,def,fr,ex})));

/* ---------- l'île : messages et minuteur, en haut ---------- */
let it;function dire(t,b,f){const z=$('#ile');z.innerHTML=`<span>${E(t)}</span>${b?`<button>${E(b)}</button>`:''}`;if(b)z.lastChild.onclick=()=>{z.classList.remove('on');f()};z.classList.remove('on');void z.offsetWidth;z.classList.add('on');clearTimeout(it);it=setTimeout(()=>z.classList.remove('on'),b?6500:3000)}

/* ---------- feuille (petite fenêtre qui monte du bas) ---------- */
const F=$('#feuille');let ffin=null,ffm=null;
function feuille(t,h,o={}){F.className=o.c||'';F.innerHTML=`<div class="fp"><i class="poi"></i></div><header class="fh"><h2>${t}</h2><button class="bx" data-a="fferme" aria-label="Fermer">${ic('x')}</button></header><div class="fc">${h}</div>`;/* rouverte pendant qu'elle se ferme : elle reste */if(ffm){clearTimeout(ffm.t);const g=ffm.f;ffm=null;F.style.transform='';g?.()}ffin=o.fin||null;F.classList.remove('sort');F.getAnimations().forEach(a=>a.cancel());if(!F.open){F.showModal();an(F,large()?[{opacity:0,transform:'translate3d(0,26px,0) scale(.96)'},{opacity:1,transform:'none'}]:[{transform:'translate3d(0,100%,0)'},{transform:'none'}],large()?VIF:MV.ressort(300,31));monte([...$('.fc',F).children].slice(0,7),large()?40:90,38,30)}ajuste(F);o.apres?.(F);return F}
function fferme(){if(!F.open||F.classList.contains('sort'))return;const f=ffin;ffin=null;if(calme()){F.close();f?.();return}F.classList.add('sort');const d=F.style.transform||'none';an(F,large()?[{opacity:1,transform:'none'},{opacity:0,transform:'translate3d(0,14px,0) scale(.97)'}]:[{transform:d==='none'?'translate3d(0,0px,0)':d},{transform:'translate3d(0,102%,0)'}],MV.pose(large()?170:250,2.2),{f:'forwards'});ffm={f,t:setTimeout(()=>{ffm=null;F.classList.remove('sort');F.style.transform='';F.close();F.getAnimations().forEach(a=>a.cancel());f?.()},large()?165:240)}}
F.addEventListener('cancel',e=>{e.preventDefault();fferme()});F.addEventListener('click',e=>{if(e.target===F)fferme()});
{let y0=null,dy=0,t0;F.addEventListener('pointerdown',e=>{if(large()||!e.target.closest('.fp,.fh')||e.target.closest('button'))return;y0=e.clientY;t0=e.timeStamp;dy=0;F.setPointerCapture(e.pointerId);F.style.transition='none'});
F.addEventListener('pointermove',e=>{if(y0==null)return;dy=Math.max(0,e.clientY-y0);F.style.transform=`translate3d(0,${dy}px,0)`});
const f=e=>{if(y0==null)return;const v=dy/(e.timeStamp-t0||1);y0=null;F.style.transition='';if(dy>110||v>.6)fferme();else F.style.transform=''};F.addEventListener('pointerup',f);F.addEventListener('pointercancel',f)}
/* question avec deux boutons */
const demande=(t,x,b,f,rouge)=>feuille(t,`<p class="mu">${x}</p><div class="bb"><button class="bt s" data-a="fferme">Annuler</button><button class="bt${rouge?' ro_':''}" id="oui">${b}</button></div>`,{c:'pt',apres(z){$('#oui',z).onclick=()=>{fferme();f()}}});

/* ---------- menu « … » ---------- */
let mn=null;function menu(b,l){fermeMenu();const r=b.getBoundingClientRect(),z=document.createElement('div');z.className='menu';z.setAttribute('role','menu');z.innerHTML=l.filter(Boolean).map((x,i)=>`<button role="menuitem" data-i="${i}" class="${x.r?'r':''}"><span>${x.t}</span>${ic(x.i)}</button>`).join('');l=l.filter(Boolean);const hote=b.closest('dialog')||document.body;hote.append(z);const w=z.offsetWidth,h=z.offsetHeight,bas=r.bottom+h+12<innerHeight,g=Math.max(12,Math.min(innerWidth-w-12,r.right-w));z.style.cssText=`left:${g}px;top:${bas?r.bottom+6:Math.max(12,r.top-h-6)}px;transform-origin:${r.left+r.width/2-g}px ${bas?0:h}px`;z.classList.add('on');an(z,[{opacity:0,transform:'scale(.86)'},{opacity:1,transform:'none'}],VIF);mn={z,b};z.onclick=e=>{const q=e.target.closest('[data-i]');if(!q)return;fermeMenu();l[q.dataset.i].f()};z.firstElementChild.focus({preventScroll:true})}
function fermeMenu(){if(!mn)return;const {z}=mn;mn=null;z.classList.remove('on');setTimeout(()=>z.remove(),160)}
document.addEventListener('pointerdown',e=>{if(mn&&!mn.z.contains(e.target)){fermeMenu();const k=c=>{c.preventDefault();c.stopPropagation()};addEventListener('click',k,{capture:true,once:true});setTimeout(()=>removeEventListener('click',k,true),350)}},true);

/* ================= navigation : des piles d'écrans, comme sur un téléphone ================= */
const scene=$('#scene'),app=$('#app'),modal=$('#modal');
const V={},MO={},A={},FIN=[],TOUCHE=[];   /* V : écrans, MO : plein écran, A : actions, FIN : à arrêter quand on ferme le plein écran */
const ONG=[['jour','Aujourd’hui'],['plan','Planning'],['mat','Matières'],['sport','Sport'],['outils','Outils']];
let pile=[],cur=-1,sansAnim=0,mh='';
const haut=()=>pile.at(-1);
const FIXE=/^(c|f|fo|la|df)\//,perime=()=>pile.forEach(e=>{if(!FIXE.test(e.h))e.vieux=1});   /* un cours ne change pas : on ne le redessine jamais */
function ecran(h){const [v,...a]=h.split('/');const x=enDouceur(()=>V[v](...a));return x&&{racine:ONG.some(o=>o[0]===v),...x}}
/* x : {t titre, h contenu, r retour [nom], g actions à droite, sur au-dessus du titre, sous sous le titre, c classe, apres(el), petit : titre seulement dans la barre} */
function peint(e,x){const el=e.el,y=e.top||0;if(e.x?.maj&&x.maj&&e.x.c===x.c&&el.firstChild&&x.maj(el)!==false){const nt=$('.nav .nt',el);if(nt&&x.nt&&x.nt!==e.x.nt)nt.innerHTML=x.nt;e.x=x;e.vieux=0;return}e.x=x;el.className='vue '+(x.c||'');el.style.cssText=x.st||'';
  el.innerHTML=`<header class="nav">${x.racine?'<span class="nr"></span>':`<button class="nr" data-a="retour" aria-label="Retour">${ic('g')}</button>`}<span class="nt" aria-hidden="true">${x.nt||x.t}</span><div class="na">${x.g||''}</div></header><div class="cont">${x.photo?'':x.petit?`<h1 class="vh">${x.t}</h1>`:`<div class="gt">${x.sur?`<p class="su">${x.sur}</p>`:''}<h1>${x.t}</h1>${x.sous?`<p class="so">${x.sous}</p>`:''}</div>`}${x.h}</div>`;
  e.vieux=0;if(e.neuf==null&&!calme()&&!sansAnim){e.neuf=0;pose1(el,large()?250:430)}else{ajuste(el);reveille(el)}x.apres?.(el);if(y)el.scrollTop=y;titre(el);if(!el.hidden)pilules(el)}
/* chaque rangée de filtres a sa pilule noire */
const pilules=el=>$$('[data-pil]',el).forEach(z=>pilule(z,{doux:0}));
const titre=el=>{const g=$('.gt h1',el),v=!g||el.scrollTop>g.offsetTop+g.offsetHeight-52;el.classList.toggle('tv',v);el.classList.toggle('df',el.scrollTop>4);ciel_()};
/* devant une grande photo, la date et le titre passent en blanc */
let cz=null;const ciel_=()=>{const e=haut(),z=e&&$('.hero,.ph_',e.el),ti=z&&$('#ti,.tph h1,.gt h1',e.el),nb_=ti?($('.nav',e.el)||e.el).getBoundingClientRect().bottom+4:0,v=!!z&&(ti?ti.getBoundingClientRect().top>nb_:e.el.scrollTop<z.offsetHeight-120),pa=!!ti&&ti.getBoundingClientRect().bottom<nb_;const k=(v?1:0)+(e&&$('.hero',e.el)?2:0)+(e&&!e.x.racine?4:0)+(pa?8:0);if(k===cz)return;cz=k;app.classList.toggle('ciel',v);app.classList.toggle('chez',!!(k&2));app.classList.toggle('sous_',!!(k&4));app.classList.toggle('passe',pa)};
/* les cinq pages principales restent prêtes, on ne les reconstruit jamais */
const RAC={},jette=e=>{if(Object.values(RAC).includes(e))e.el.hidden=true;else e.el.remove()};
function cree(h,i){const r=RAC[h];if(r){const k=pile.indexOf(r);if(k>=0)pile.splice(k,1);if(r.h!==h){r.h=h;r.vieux=1}r.i=i;montre(r);return r}
  const x=ecran(h);if(!x)return null;const el=document.createElement('section');el.tabIndex=-1;const e={h,i,el,top:0};let q=0;el.addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(()=>{q=0;e.top=el.scrollTop;titre(el)})},{passive:true});scene.append(el);peint(e,x);if(ONG.some(o=>o[0]===h))RAC[h]=e;return e}
/* redessine l'écran visible sans bouger */
function rafraichit(f){const e=haut();if(!e)return;perime();if(FIXE.test(e.h)&&f!==1)return;if(e.el.contains(document.activeElement)&&/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&!document.activeElement.dataset.ok)return;const x=ecran(e.h);if(x)peint(e,x)}
const tabDe=h=>{const v=h.split('/')[0];return{jour:'jour',plan:'plan',sport:'sport',seancesport:'sport',outils:'outils',o:'outils',labo:'outils',mois:'outils',reglages:'moi'}[v]||'mat'};
function barres(h){const t=tabDe(h),z=$('#onglets .bl'),l=$$('a',z),av=l.find(a=>a.hasAttribute('aria-current')),bouge=!large()&&av&&av.dataset.k!==t&&!calme(),x0=bouge?l.map(a=>a.offsetLeft):0;
  RV.compteur?.();$$('#onglets a[data-k],#cote a[data-k]').forEach(a=>{if(a.dataset.k===t)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  if(large())pilule($('#cote .bl'));else{pilule(z,{nu:1});if(bouge)l.forEach((a,i)=>{const d=x0[i]-a.offsetLeft;if(d)an(a,[{transform:`translate3d(${d}px,0,0)`},{transform:'none'}],GLISSE);if(a.dataset.k===t)an($('b',a),[{opacity:0,transform:'translate3d(-8px,0,0)'},{opacity:1,transform:'none'}],GLISSE,{q:60})})}ciel_()}
const matiereDe=h=>{const [v,a]=h.split('/');return v==='c'?COURS.get(a)?.sid:v==='f'?P.sidOf(MAT.F.days.find(x=>x.id===a)?.subject):v==='df'?'python':v==='en'||v==='en_'?'anglais':a};
const COU='cubic-bezier(.32,.72,0,1)',TIR=MV.ressort(260,31);
/* où en est vraiment une page si on l'attrape en plein mouvement */
const xDe=el=>{if(!el.getAnimations().length)return null;const m=/matrix\(([^)]+)\)/.exec(getComputedStyle(el).transform);return m?+m[1].split(',')[4]:0};
/* ce qu'une page montre en arrivant : les blocs visibles, l'un après l'autre */
const blocs=(el,n=12)=>{const r=[],H_=innerHeight,f=(z,k)=>{for(const c of z.children){if(r.length>=n||c.hidden||c.classList.contains('vh')||c.tagName==='SCRIPT')continue;if(k&&c.matches('.col2,.col2>div,.acc,.acc>div,.pln,.pln>div,.mgr,.ogr,.spc,.spc>div,.suite,.lis,.lsg,.cont_')){f(c,k-1);continue}const b=c.getBoundingClientRect();if(b.height&&b.top<H_&&b.bottom>0)r.push(c)}};const c=$('.cont',el);if(c)f(c,3);return r};
const arrive=(e,q=0,x,y)=>{if(calme())return;if(e.x.entre)return e.x.entre(e.el,q);const t=$('.gt',e.el),L=blocs(e.el).filter(b=>b!==t);titreA(e.el,q);if(x==null)monte(L,q+30,34,34);else rassemble(L,x,y,{q:q+30})};
/* le grand titre d'une page : ses lettres arrivent une à une */
const titreL=(el,s=1)=>{const t=$('.gt',el),h=t&&$('h1',t),r=h?.getBoundingClientRect(),f=r&&r.bottom>0&&r.top<innerHeight&&!calme()&&lettres(h,0,{s,apres:1});return q=>{if(!t)return;for(const k of $$('.su,.so',t))fondu(k,q+130,320);f&&f(q)}},titreA=(el,q=0,s=1)=>titreL(el,s)(q);
/* les visibles visibles d'une page, pour la défaire ou la refaire */
const visibles=el=>{const b=z=>{const r=z.getBoundingClientRect();return r.height&&r.bottom>0&&r.top<innerHeight&&getComputedStyle(z).visibility!=='hidden'};return(el.classList.contains('accueil')?$$('.nb,.ti h1,.ti .ssl,.ti .ac>*,#jr,#su .k,#su .kp,.mes>*,.suite .gr',el):[$('.gt',el),...blocs(el,14).filter(z=>!z.matches('.gt'))]).filter(z=>z&&b(z)).slice(0,18)};
/* d'un onglet à l'autre : un anneau part du doigt, la page s'écarte devant lui, l'autre se pose derrière */
function passe(e,av){if(calme()||sansAnim){sansAnim=0;jette(av);return}
  const [x,y]=origine(),el=av.el,n=e.el,ac=n.classList.contains('accueil'),p=el.classList.contains('accueil')&&$('.pay',el),blc=app.classList.contains('ciel');el.hidden=false;
  /* d'abord on lit tout */
  const S0=place(visibles(el),x,y),t=$('.gt',n),hr=!ac&&$('.gt h1',n)?.getBoundingClientRect(),S1=ac?null:place(visibles(n).filter(k=>k!==t),x,y),ti=ac?null:titreL(n);
  /* puis on lance tout */
  el.classList.add('part');if(blc)el.classList.add('blc');n.classList.add('sur');const F_=flaque(x,y,{hote:scene}),L=S0.map(k=>k.e),f=(z,K,d)=>{if(z){an(z,K,MV.pose(d,1.4),{f:'both'});L.push(z)}};ecarte(0,x,y,{d:230,f:86,P:S0});
  if(p){f($('.l_sap',p),[{transform:'none'},{transform:'translate3d(0,64px,0) scale(1.06)'}],420);f($('.l_mont',p),[{transform:'none'},{transform:'translate3d(0,14px,0) scale(1.03)'}],420)}
  fondu($('.nav',n),F_.quand(Math.hypot(innerWidth/2-x,y))*.8,200);if(ac){fondu($('.pay',n),F_.quand(innerHeight*.6),220);e.x.entre?.(n,90)}else{ti(hr?Math.min(250,F_.quand(Math.hypot(hr.left+70-x,hr.top+hr.height/2-y))*.85):0);rassemble(0,x,y,{q:10,m:250,quand:F_.quand,P:S1})}
  F_.a.onfinish=passage(()=>{F_.a.cancel();F_.e.remove();n.classList.remove('sur');el.classList.remove('part','blc');for(const z of L)for(const a of z.getAnimations())if(!a.animationName)a.cancel();if(av!==haut())jette(av)})}
/* ce qu'on vient de toucher : la page suivante part de là */
let tch=null;document.addEventListener('click',e=>{const t=e.target,c=t.closest?.('.lx,.li,.oc,.une,.mes>*,.k')||t.closest?.('a,button');if(!c||!app.contains(c)||c.closest('#onglets,#cote .bl'))return;const a=c.matches('a[href]')?c:c.querySelector('a[href]');tch={c,a:a?.getAttribute('href'),d:c.dataset.a,t:performance.now()}},true);
const motDe=c=>$('.lt>b,b',c)||(c.querySelector('span')?.firstChild?.nodeType===3?c.querySelector('span'):null),cadre=z=>{const r=document.createRange();r.selectNodeContents(z);return r.getBoundingClientRect()},memeMot=(a,b)=>a&&b&&a.textContent.trim()===b.textContent.trim();
const fondDe=c=>{for(let z=c;z&&z!==app;z=z.parentElement){const b=getComputedStyle(z).backgroundColor;if(b&&!/, 0\)$|transparent/.test(b))return b}return''};
/* une ligne (ou un bouton) grandit et devient la page ; au retour, la page redevient cette ligne */
function grandit(e,av,sens){if(calme()||sansAnim)return false;const p=sens>0?e:av,b=sens>0?av:e;let c;
  if(sens>0){if(!tch||performance.now()-tch.t>1200||!tch.c.isConnected||!(b.el.contains(tch.c)||tch.c.closest('#cote')))return false;c=tch.c;p.src={a:tch.a,d:tch.d};tch=null}
  else{const q=p.src;if(!q)return false;c=q.a?$$('a[href]',b.el).find(z=>z.getAttribute('href')===q.a):q.d?$(`[data-a="${q.d}"]`,b.el):null;c=c&&(c.closest('.lx,.li,.oc,.une')||c)}
  if(!c)return false;const r=c.getBoundingClientRect();if(r.width<20||r.height<20||r.bottom<30||r.top>innerHeight-20||r.height>innerHeight*.7)return false;
  const el=p.el,x=r.left+r.width/2,y=r.top+r.height/2,h=$('.gt h1',el),m=motDe(c),mr=m&&cadre(m),fs=m&&parseFloat(getComputedStyle(m).fontSize),hv=h&&h.offsetHeight>24&&h.offsetWidth>60&&h.getBoundingClientRect().bottom>40,meme=hv&&mr?.width&&memeMot(m,h),c0=fondDe(c),L=visibles(el),V_=visibles(b.el).filter(z=>!z.contains(c));
  const g=$('.gt',el),P1=sens>0?place(L.filter(k=>k!==g),x,y):null,P2=place(V_,x,y),ti=sens>0&&!meme?titreL(el):null;
  for(const z of [el,b.el]){z.getAnimations().forEach(a=>{a.onfinish=a.oncancel=null;a.cancel()});z.style.visibility=''}el.classList.add('vol');el.style.zIndex=4;b.el.classList.add('mv');b.el.style.boxShadow='none';
  let va_=null;const {z,a}=plaque(el,r,sens<0,c0),nav=$('.nav',el),fa=r.height<130&&r.width>90?c.cloneNode(true):null;if(fa){fa.className+=' fanm';fa.removeAttribute('id');const cs=getComputedStyle(c);for(const k of ['display','padding','gap','gridTemplateColumns','alignItems','fontSize','color','textAlign'])fa.style[k]=cs[k];fa.style.cssText+=`;left:${r.left-b.el.getBoundingClientRect().left}px;top:${r.top-el.getBoundingClientRect().top+el.scrollTop}px;width:${r.width}px;height:${r.height}px`;if(meme){const k=motDe(fa);if(k)k.style.visibility='hidden'}z.after(fa);const u=Math.max(-90,Math.min(90,(sens>0&&h?h.getBoundingClientRect().top:96)-r.top))*.6;an(fa,p=>{p=sens>0?p:1-p;return{opacity:Math.max(0,1-p*1.9),transform:`translate3d(0,${(u*p).toFixed(1)}px,0) scale(${(1+.05*p).toFixed(4)})`}},sens>0?MV.pose(250,1.7):MV.pose(300,2),{f:'both'})}
  const au=[...el.children].filter(k=>!k.matches('.nav,.cont,.plq,.fanm,.vh')&&k.offsetHeight);for(const k of au)sens>0?fondu(k,200,220):fondu(k,0,120,1,0,'both');
  if(sens>0){ecarte(0,x,y,{d:260,f:46,P:P2});fondu(nav,130,240);rassemble(0,x,y,{q:90,m:170,f:44,gd:200,P:P1});if(meme){va_=vol(h,mr,fs,0);for(const k of $$('.su,.so',g))fondu(k,210,260)}else ti(90)}
  else{for(const k of [...L.filter(k=>!(meme&&k.contains(h))),nav])if(k)an(k,[{opacity:+ici(k)},{opacity:0}],MV.pose(120,1.5),{f:'both'});if(meme){vol(h,mr,fs,0,1);for(const k of $$('.su,.so',el))fondu(k,0,90,1,0,'both')}rassemble(0,x,y,{q:30,m:90,f:40,inv:1,P:P2})}
  const net=()=>{z.remove();fa?.remove();el.classList.remove('vol');el.style.zIndex='';b.el.classList.remove('mv');b.el.style.boxShadow='';if(sens>0){V_.forEach(k=>k.getAnimations().forEach(q=>q.cancel()));va_?.cancel();if(b!==haut())b.el.hidden=true}else{[...L,...au,nav,h].forEach(k=>k?.getAnimations().forEach(q=>q.cancel()));$$('.lts',el).forEach(k=>k.remove());if(pile.includes(p))p.el.hidden=true;else jette(p)}};
  const fin=passage(net);a.onfinish=fin;a.oncancel=fin;return true}
const ici=k=>k.getAnimations().length?getComputedStyle(k).opacity:1;
function glisse(e,av,sens){/* sens 1 : on avance, -1 : on recule */
  if(grandit(e,av,sens))return;
  if(calme()||sansAnim){sansAnim=0;fini();return}
  const l=large(),W=scene.clientWidth,x1=xDe(e.el),x2=xDe(av.el);for(const z of [e.el,av.el])z.getAnimations().forEach(a=>{a.onfinish=a.oncancel=null;a.cancel()});e.el.classList.add('mv');av.el.classList.add('mv');let a;const T_=x=>`translate3d(${x}px,0,0)`;
  if(l){av.el.style.visibility='hidden';a=an(e.el,[{opacity:0},{opacity:1}],MV.pose(180,2));if(sens>0)arrive(e);else an($('.cont',e.el),[{transform:'translate3d(-18px,0,0)'},{transform:'none'}],VIF)}
  else if(sens>0){a=an(e.el,[{transform:T_(x1??W)},{transform:T_(0)}],TIR);an(av.el,[{transform:T_(x2??0)},{transform:T_(-W*.28)}],TIR,{f:'both'})}
  else{av.el.style.zIndex=3;a=an(av.el,[{transform:T_(x2??0)},{transform:T_(W+12)}],TIR,{f:'both'});an(e.el,[{transform:T_(x1??-W*.28)},{transform:T_(0)}],TIR)}
  a.onfinish=a.oncancel=fini;
  function fini(){e.el.classList.remove('mv');e.el.style.visibility='';av.el.classList.remove('mv');av.el.style.zIndex='';if(pile.includes(av)){if(av!==haut())av.el.hidden=true;av.el.style.visibility=''}else jette(av);if(av!==haut())av.el.getAnimations().forEach(q=>q.cancel())}}
/* une matière s'ouvre depuis sa photo, et y retourne */
let dep=null;document.addEventListener('click',e=>{const c=e.target.closest?.('[data-ph]');if(c)dep={el:c,id:c.dataset.ph,t:performance.now()}},true);
const carteDe=(e,id)=>$$(`[data-ph="${id}"]`,e.el).find(c=>{const r=c.getBoundingClientRect();return r.bottom>60&&r.top<innerHeight-40});
function parPhoto(e,av,sens){const p=sens>0?e:av,b=sens>0?av:e,id=p.x.photo;if(!id||calme()||sansAnim)return false;const c=sens>0?dep&&dep.id===id&&performance.now()-dep.t<1500&&av.el.contains(dep.el)&&dep.el:carteDe(b,id),t=$('.ph_',p.el);if(!c||!t||sens<0&&p.el.scrollTop>t.clientHeight*.7)return false;
  const i=$('img',c),r=(i||c).getBoundingClientRect(),h=t.getBoundingClientRect(),S=sens>0?MV.ressort(190,26):MV.ressort(250,31),fd=document.createElement('i');fd.className='fdp';p.el.prepend(fd);p.el.classList.add('vol');p.el.style.zIndex=4;c.style.visibility='hidden';
  const {z,a}=photo($('img',t).currentSrc||$('img',t).src,r,{left:h.left,top:h.top+p.el.scrollTop,width:h.width,height:h.height},S,{hote:p.el,inv:sens<0});
  const cx=r.left+r.width/2,cy=r.top+r.height/2,vo=visibles(b.el).filter(k=>k!==c&&!k.contains(c));if(sens>0){halo(cx,cy,{d:600});ecarte(vo,cx,cy,{d:280,f:90})}else rassemble(vo,cx,cy,{q:40,m:120,f:70,inv:1});
  /* la carte est mesurée à l'écran : on la ramène dans la page qui défile */
  fondu(fd,sens>0?40:60,sens>0?300:320,sens>0?0:1,sens>0?1:0,'both');
  fondu(t,sens>0?170:0,sens>0?280:110,sens>0?0:1,sens>0?1:0,'both');if(sens>0)p.x.entre?.(p.el,50);else for(const k of $$('.cont>*:not(.ph_),.nav',p.el))an(k,[{opacity:1},{opacity:0}],MV.pose(130,1.6),{f:'both'});
  const fin=()=>{z.remove();fd.remove();p.el.classList.remove('vol');p.el.style.zIndex='';c.style.visibility='';if(sens<0){if(pile.includes(p))p.el.hidden=true;else jette(p);$$('.cont>*,.nav',p.el).forEach(k=>k.getAnimations().forEach(q=>q.cancel()))}else{vo.forEach(k=>k.getAnimations().forEach(q=>q.cancel()));if(p===haut())b.el.hidden=true}};a.onfinish=fin;a.oncancel=fin;return true}
function montre(e){const c=e.el.hidden;e.el.hidden=false;if(c&&e.top)e.el.scrollTop=e.top;if(e.vieux){const x=ecran(e.h);if(x)peint(e,x)}if(c)pilules(e.el)}
function route(){let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}h=h||'jour';const v=h.split('/')[0];
  let i=history.state?.i;const neuf=i==null;if(neuf){i=cur+1;history.replaceState({i},'')}
  if(MO[v]){const change=mh!==h;cur=i;if(!pile.length){sansAnim=1;const e=cree(({s:'jour',go:'sport',tm:'outils'})[v]||'mat',i-1);if(e)pile.push(e);sansAnim=0;barres(e.h)}if(change||modal.hidden){arrete();mh=h;MO[v](...h.split('/').slice(1))}return}
  if(!V[v]){location.replace('#jour');return}
  coupe();
  if(!modal.hidden)fermeModal();mh='';if(F.open)fferme();fermeMenu();
  const av=haut(),recule=!neuf&&i<cur;cur=i;
  if(av&&av.h===h){av.i=i;if(av.vieux)montre(av);barres(h);nom(av);return}
  if(recule){const k=pile.findLastIndex(e=>e.i<=i&&e.h===h);if(k>=0){const sort=pile.splice(k+1);const e=pile[k];montre(e);sort.slice(0,-1).forEach(jette);const d=sort.at(-1);if(e.x.racine&&d.x.racine)passe(e,d);else if(!parPhoto(e,d,-1))glisse(e,d,-1);barres(h);nom(e);return}}
  const e=cree(h,i);if(!e){location.replace('#jour');return}
  if(recule){pile.forEach(z=>z!==e&&jette(z));pile=[e];arrive(e);barres(h);nom(e);return}
  pile.push(e);if(pile.length>14)jette(pile.shift());
  if(av&&av!==e){if(e.x.racine)passe(e,av);else if(!parPhoto(e,av,1))glisse(e,av,1)}else if(!av)arrive(e,H.classList.contains('intro')?1500:60);
  barres(h);nom(e)}
const nom=e=>{document.title=(e.x.t||'').replace(/<[^>]+>/g,'')+' · Révisions Mirage';if(!('ontouchstart' in window))e.el.focus({preventScroll:true})};
addEventListener('popstate',e=>{if(e.hasUAVisualTransition)sansAnim=1;route();sansAnim=0});
const va=h=>{location.hash=h},remplace=h=>{const i=history.state?.i;history.replaceState({i},'','#'+h);route()};
function retour(){if(cur>0&&history.state?.i>0)recule1();else{const h=haut()?.h||'';const p={m:'mat',c:'m/'+matiereDe(h),f:'m/'+matiereDe(h),fo:'m/'+matiereDe(h),se:'m/'+matiereDe(h),ex:'m/'+matiereDe(h),la:'m/'+matiereDe(h),df:h==='df'?'m/python':'df',en:'m/anglais',o:'outils',labo:'outils'}[h.split('/')[0]]||'jour';sansAnim=0;cur=0;history.replaceState({i:0},'','#'+p);const av=haut();pile=[];const e=cree(p,0);pile.push(e);if(av&&av!==e&&!parPhoto(e,av,-1))glisse(e,av,-1);barres(p);nom(e)}}
/* balayage depuis le bord gauche */
{let g=null;scene.addEventListener('touchstart',e=>{if(large()||e.touches.length>1||pile.length<2||haut().x.racine)return;const t=e.touches[0];if(t.clientX>26||e.target.closest('.nav')||t.clientX>14&&e.target.closest('a,button,input,label,summary'))return;e.preventDefault();const a=haut(),b=pile.at(-2);g={x:t.clientX,t:e.timeStamp,a,b,d:0};montre(b);a.el.classList.add('mv');b.el.classList.add('mv');b.el.style.transform=`translate3d(${-scene.clientWidth*.28}px,0,0)`;a.el.style.zIndex=3},{passive:false});
scene.addEventListener('touchmove',e=>{if(!g)return;g.d=Math.max(0,e.touches[0].clientX-g.x);g.a.el.style.transform=`translate3d(${g.d}px,0,0)`;g.b.el.style.transform=`translate3d(${(g.d-scene.clientWidth)*.28}px,0,0)`},{passive:true});
const f=e=>{if(!g)return;const {a,b,d,t}=g,W=scene.clientWidth,ok=e.type==='touchend'&&(d>W*.38||d/(e.timeStamp-t||1)>.45);g=null;const o={duration:calme()?1:Math.max(120,240*(ok?1-d/W:d/W)),easing:'cubic-bezier(.2,.8,.2,1)',fill:'forwards'};
  const q=a.el.animate([{transform:`translate3d(${d}px,0,0)`},{transform:`translate3d(${ok?W:0}px,0,0)`}],o),r=b.el.animate([{transform:`translate3d(${(d-W)*.28}px,0,0)`},{transform:`translate3d(${ok?0:-W*.28}px,0,0)`}],o);
  q.onfinish=()=>{for(const z of [a,b]){z.el.style.transform='';z.el.classList.remove('mv');z.el.style.zIndex=''}if(ok){sansAnim=1;a.el.style.visibility='hidden';recule1()}else b.el.hidden=true;q.cancel();r.cancel()}};
scene.addEventListener('touchend',f);scene.addEventListener('touchcancel',f)}

/* ---------- plein écran : séance, exercices, cartes, sport ---------- */
let mferme=null,mdy=0,mfa=null;
/* rouvrir pendant la fermeture : on arrête la fermeture, sinon elle viderait la nouvelle page */
let mor=null,mdi=null;
function ouvreModal(h,o={}){if(mfa){for(const a of mfa){a.onfinish=null;a.cancel()}mfa=null;mdi?.remove();mdi=null;modal.hidden=true;mdy=0}const n=modal.hidden;if(n)$('#ile').classList.remove('on');modal.className=o.c||'';modal.style.cssText=o.st||'';modal.innerHTML=h;modal.hidden=false;app.inert=true;
  if(n){modal.tabIndex=-1;modal.focus({preventScroll:true});if(calme())app.classList.add('cache');else{mor=origine();const mx=haut()?visibles(haut().el):[];ecarte(mx,...mor,{d:260,f:90});const D=flaque(...mor,{c:'mod'});mdi=D.e;D.e.style.background=getComputedStyle(modal).getPropertyValue('--bg');modal.classList.add('ouvre');D.a.onfinish=()=>{D.e.remove();mx.forEach(k=>k.getAnimations().forEach(q=>q.cancel()));if(mdi===D.e)mdi=null;modal.classList.remove('ouvre');if(!modal.hidden&&!mfa)app.classList.add('cache')}}}
  ajuste(modal);pilules(modal);
  if(!calme()){const q=n?130:0;if(o.entre)o.entre(modal,q);else entreM(q)}}
/* l'arrivée ordinaire : les boutons, le titre, puis le contenu et le pied de page */
function entreM(q){const m=modal,z=m.children.length===1?m.firstElementChild:m;pop($$('.mt .bx,.mt .chr',m),q,60);fondu($('.mn',m),q+60);fondu($('.sgs',m),q+80);const c=[...z.children].filter(e=>!e.matches('.mt,.sgs,.mb,.tb'));monte(c,q+70,60,36);const b=$('.mb',m);if(b)an(b,[{opacity:0,transform:'translate3d(0,50px,0)'},{opacity:1,transform:'none'}],DOUX,{q:q+140})}
function arrete(){for(const f of FIN)f();clearTimeout(mferme)}
function fermeModal(){arrete();if(mfa)return;/* elle se ferme déjà */app.inert=false;app.classList.remove('cache');const z=modal;modal.classList.remove('ouvre');mdi?.remove();mdi=null;const f=()=>{z.hidden=true;z.innerHTML='';z.style.transform='';mdy=0};if(calme())return f();
  const suite=()=>{const e=haut();if(e?.vieux)montre(e);RV.apresM?.()};
  if(mdy){const a=an(z,[{transform:`translate3d(0,${mdy}px,0)`},{transform:'translate3d(0,102%,0)'}],TIR,{f:'both'});mfa=[a];a.onfinish=()=>{mfa=null;f();a.cancel();suite()};return}
  const [x,y]=mor||[innerWidth/2,innerHeight/2];if(haut())rassemble(visibles(haut().el),x,y,{q:120,m:140,f:70,inv:1});const D=flaque(x,y,{c:'mod',inv:1,d:430,bout:()=>{const c=document.elementFromPoint(x,y)?.closest('.pn,.k,.lx,.li,.pb,.oc,button');if(c)an(c,[{transform:'scale(1.06)'},{transform:'none'}],REB)}});mdi=D.e;D.e.style.background=getComputedStyle(z).getPropertyValue('--bg');const a=an(z,[{opacity:1},{opacity:0}],MV.pose(150,1.6),{f:'both'});mfa=[a,D.a];D.a.onfinish=()=>{mfa=null;D.e.remove();mdi=null;f();a.cancel();suite()}}
/* un seul retour à la fois : deux appuis très rapprochés ne sautent pas deux pages */
let enR=0;addEventListener('popstate',()=>{enR=0});function recule1(){if(performance.now()-enR<600&&enR)return;enR=performance.now();history.back()}
function ferme(){if(cur>0)recule1();else{const h=haut()?.h||'jour';history.replaceState({i:0},'','#'+h);cur=0;route()}}
/* du doigt, tirer le haut d'un plein écran (ou de l'assistant) vers le bas le referme */
{let g=null;document.addEventListener('touchstart',e=>{if(large()||e.touches.length>1)return;const h=e.target.closest?.('#modal .mt,#aide .fh');if(!h||e.target.closest('button,input'))return;g={z:h.closest('#modal,#aide'),y:e.touches[0].clientY,d:0,t:e.timeStamp}},{passive:true});
document.addEventListener('touchmove',e=>{if(!g)return;g.d=Math.max(0,e.touches[0].clientY-g.y);if(g.d>4){e.preventDefault();g.z.style.transform=`translate3d(0,${g.d}px,0)`}},{passive:false});
const f=e=>{if(!g)return;const {z,d,t}=g;g=null;if(d<5){z.style.transform='';return}if(e.type==='touchend'&&(d>130||d/(e.timeStamp-t||1)>.55)){if(z===modal){mdy=d;ferme()}else{A.aidex(null,null,d);setTimeout(()=>{z.style.transform=''},230)}}else{z.style.transform='';if(!calme())z.animate([{transform:`translate3d(0,${d}px,0)`},{transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'})}};document.addEventListener('touchend',f);document.addEventListener('touchcancel',f)}
/* barre du haut d'un plein écran */
const tete=(t,x='',d='')=>`<header class="mt"><button class="bx" data-a="ferme" aria-label="Fermer">${ic('x')}</button><div class="mn"><b id="mt1">${t}</b><small id="mt2">${x}</small></div><div class="md_">${d}</div></header>`;
const segs=(n,i,a='')=>`<div class="sgs" aria-hidden="true">${Array.from({length:n},(_,k)=>`<i class="${k<i?'v':k===i?'c':''}"></i>`).join('')}</div>`;

/* ---------- clics, clavier ---------- */
/* ce qui est en train de partir ne répond plus : une séance fermée, une page qui glisse dehors, une feuille qui descend */
const parti=t=>{const v=t.closest?.('.vue');return!!(v&&v!==haut()?.el||t.closest?.('#modal')&&(modal.hidden||mfa)||t.closest?.('#feuille.sort'))};
for(const n of ['click','submit'])document.addEventListener(n,e=>{if(parti(e.target)){e.preventDefault();e.stopImmediatePropagation()}},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled&&A[b.dataset.a]){if(b.tagName==='A'&&!b.dataset.suit)e.preventDefault();A[b.dataset.a](b,e)}});
document.addEventListener('submit',e=>{const f=e.target.dataset.form;if(f){e.preventDefault();A['f_'+f]?.(e.target)}});
document.addEventListener('keydown',e=>{const champ=e.target.closest?.('input,textarea,select,.pyb');if(mn&&e.key==='Escape'){fermeMenu();e.preventDefault();return}if(mn&&/^Arrow(Up|Down)$/.test(e.key)){const l=$$('button',mn.z),i=l.indexOf(document.activeElement);l[(i+(e.key==='ArrowDown'?1:-1)+l.length)%l.length].focus();e.preventDefault();return}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();A.cherche();return}if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(F.open)return;if(!$('#aide').hidden&&e.key==='Escape'){A.aidex();return}
  if(e.key==='Enter'&&e.target.matches?.('input')&&e.target.closest('form'))return;
  if(!champ||e.key==='Escape'||e.key==='Enter')for(const f of TOUCHE)if(f(e.key,e))return;if(champ)return;
  if(e.key==='Escape'){if(!modal.hidden)ferme();else if(!haut()?.x.racine)retour();return}
  if(modal.hidden&&e.key==='/'){e.preventDefault();A.cherche()}else if(modal.hidden&&/^[1-5]$/.test(e.key)&&!$('.ks'))va(ONG[e.key-1][0])});
Object.assign(A,{retour,ferme,fferme});
/* la pastille des sélecteurs coule d'un choix à l'autre, même quand l'écran se redessine */
{const act=':scope>[aria-pressed=true],:scope>[aria-current]';let o=null;document.addEventListener('click',e=>{const b=e.target.closest?.('.sg>*'),q=b&&$(act,b.parentNode);o=q&&q!==b&&!calme()?{r:q.getBoundingClientRect(),x:b.getBoundingClientRect().left+9,y:b.getBoundingClientRect().top+9}:null;if(o)requestAnimationFrame(()=>{if(!o)return;const {r,x,y}=o;o=null;const n=document.elementsFromPoint(x,y).find(z=>z.parentNode?.classList?.contains('sg'));if(!n?.matches('[aria-pressed=true],[aria-current]'))return;const m=n.getBoundingClientRect();if(Math.abs(m.top-r.top)>6)return;const p=n.parentNode,w=p.getBoundingClientRect();
  p._pil?.remove();p._pil=null;pilule(p,{doux:0});const k=p._pil;if(!k)return;k.classList.add('sgp');p.classList.add('gls');const W=k._W,A=k,B=k.firstElementChild,C=B.firstElementChild,x0=r.left-w.left,w0=r.width,x1=k._x,w1=k._w,T_=(a,l)=>[a,l-W,W-l-a];const f=T_(x0,w0),g=T_(x1,w1);let d;[A,B,C].forEach((z,i)=>{d=an(z,[{transform:`translate3d(${f[i]}px,0,0)`},{transform:`translate3d(${g[i]}px,0,0)`}],GLISSE)});d.onfinish=()=>{k.remove();p._pil=null;p.classList.remove('gls')}})},true)}
/* toucher l'onglet où l'on est déjà remonte en haut */
document.addEventListener('click',e=>{const a=e.target.closest?.('#onglets a[aria-current],#cote .bl a[aria-current]');if(a&&haut()?.h===a.dataset.k)haut().el.scrollTo({top:0,behavior:calme()?'auto':'smooth'})});
/* un petit anneau sous le doigt, sur les boutons qui comptent */
document.addEventListener('pointerdown',e=>{if(e.target.closest?.('.gro'))MV.onde(e.clientX,e.clientY)},{passive:true});
/* appli installée sur iPhone : la page fait-elle bien tout l'écran ? */
const court=()=>{const m=screen.height-innerHeight;document.documentElement.classList.toggle('court',navigator.standalone===true&&innerHeight>innerWidth&&innerWidth===screen.width&&m>19&&m<100)};
if(navigator.standalone){setTimeout(court,1800);addEventListener('resize',()=>setTimeout(court,300))}
addEventListener('resize',()=>{const e=haut();if(e)pilules(e.el);const z=$(large()?'#cote .bl':'#onglets .bl');if(z?._pil){z._pil.remove();z._pil=null}if(z)pilule(z,{doux:0,nu:!large()})});
let son;const bip=f=>{try{son??=new (window.AudioContext||webkitAudioContext)();const o=son.createOscillator(),g=son.createGain();o.frequency.value=f;g.gain.setValueAtTime(.1,son.currentTime);g.gain.exponentialRampToValueAtTime(.001,son.currentTime+.22);o.connect(g).connect(son.destination);o.start();o.stop(son.currentTime+.22)}catch(e){}};
/* Android vibre ; sur iPhone, un interrupteur caché donne le même petit « toc » */
let toc;const vibre=x=>{try{if(navigator.vibrate)return navigator.vibrate(x);if(!('ontouchstart' in window))return;if(!toc){toc=document.createElement('label');toc.className='toc';toc.setAttribute('aria-hidden','true');toc.innerHTML='<input type="checkbox" switch tabindex="-1">';document.body.append(toc)}toc.click()}catch(e){}};
/* une valeur gardée au chaud pour les cadres hub-v1 (budget, contrôles, concentration) */
const hub=()=>{const h=lit('hub-v1',{})||{};for(const k of ['tx','goals','exams','focus','del'])h[k]??={};return h},hsave=h=>{h.at=Date.now();ecrit('hub-v1',h);window.REVSYNC?.dirty?.()};
const pose=(c,o)=>{const h=hub();o.u=Date.now();h[c][o.id]=o;delete h.del[o.id];hsave(h)},ote=(c,id)=>{const h=hub(),o=h[c][id];delete h[c][id];h.del[id]=Date.now();hsave(h);return o};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6),nombre=v=>{const n=parseFloat(String(v).replace(/\s/g,'').replace(',','.').replace('−','-'));return isFinite(n)?Math.round(n*100)/100:NaN};

window.RV={chauffe,formulesDe,P,D,O:OBJ,SP:SPORT,H,$,$$,E,lit,ecrit,regle,calme,large,p2,iso,auj,dt,plus,ecart,hm,s,maj,mmss,fr,dans,mele,pick,esp,tex,enDouceur,reveille,T,TX,TF,ajuste,enLignes,M,nomM,teinte,ic,tuile,tuileI,ligne,groupe,choix,anneau,rond,vide,st,val,fait,tache,EXAMS,avenir,prochain,seances,retard,coche,MID,VOC,dire,feuille,fferme,demande,menu,fermeMenu,V,MO,A,FIN,TOUCHE,ONG,haut,perime,rafraichit,va,remplace,retour,modal,ouvreModal,ferme,tete,segs,bip,vibre,hub,hsave,pose,ote,uid,nombre,scene,route,barres,blocs,arrive,titreA,visibles,pilules,jette,etat:()=>({cur,mh,h:haut()?.h,n:pile.length})};
})();
