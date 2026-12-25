/* Révisions Ω. Écrite de zéro. Ce fichier : outils, formules, icônes, données, navigation en piles, feuilles, messages.
   Le contenu d'étude est dans d/. La progression garde les mêmes clés que les autres versions (part-v1, mat-v1, obj-v1, sport-v1, hub-v1, efe-v1). */
(function(){
'use strict';
const P=PLAN2,D=PARTIELS,H=document.documentElement;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const E=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lit=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},ecrit=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const regle=o=>{Object.assign(UI,o);ecrit('rev-ui-o',UI)};
const calme=()=>H.classList.contains('calme'),large=()=>innerWidth>=900;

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
function reveille(r){const l=$$('.att',r);if(!l.length)return;let i=0;const pas=()=>{const t=performance.now(),n=[];while(i<l.length&&performance.now()-t<6){const z=l[i++];if(!z.isConnected)continue;const b=document.createElement('span');b.innerHTML=tex(z.dataset.t,z.classList.contains('d'));const x=b.firstElementChild;z.replaceWith(x);n.push(x)}ajuste(r,n);if(i<l.length)requestAnimationFrame(pas);else ajuste(r,[])};requestAnimationFrame(pas)}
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

/* ---------- matières : couleurs et icônes ---------- */
const M={
methodes:{n:'Méthodes numériques',a:'#2f7bf5',b:'#0a45c4',i:'#fff',t:'#0a55d6',u:'#6ea8ff',g:'<path d="M4 19h16M5 16c4-1 6-9 14-11"/><circle cx="9" cy="13" r="1.3"/><circle cx="14" cy="8" r="1.3"/>'},
fourier:{n:'Analyse de Fourier',a:'#e8452f',b:'#a81a0b',i:'#fff',t:'#c22f1b',u:'#ff8b78',g:'<path d="M3 12c1.500-6 3-6 4.500 0s3 9 4.500 0 3-9 4.500 0 2.500 4 4.500 0"/>'},
bdd:{n:'Bases de données',a:'#0f8f87',b:'#04524d',i:'#fff',t:'#08756e',u:'#4fd3c9',g:'<ellipse cx="12" cy="6" rx="7" ry="2.700"/><path d="M5 6v12c0 1.500 3 2.700 7 2.700s7-1.200 7-2.700V6M5 12c0 1.500 3 2.700 7 2.700s7-1.200 7-2.700"/>'},
python:{n:'Python',a:'#ffdc5c',b:'#ffb300',i:'#2a2000',t:'#8a5b00',u:'#ffd23f',g:'<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.500 5l-3 14"/>'},
structures:{n:'Calcul des structures',a:'#8257f7',b:'#4a1fc0',i:'#fff',t:'#6335d9',u:'#b59bff',g:'<path d="M3 9h18M6 9l-2.500 5h5zM18 9l-2.500 5h5zM12 2.500V9M9.500 6.500 12 9l2.500-2.500M4 19h16"/>'},
optimisation:{n:'Optimisation',a:'#e0337a',b:'#990d4a',i:'#fff',t:'#c01c60',u:'#ff86b3',g:'<path d="M3 19c4 0 5-12 9-12s5 12 9 12"/><circle cx="12" cy="4" r="1.500"/>'},
marches:{n:'Marchés et quantique',a:'#5452dd',b:'#25238f',i:'#fff',t:'#4341c9',u:'#9d9bff',g:'<path d="M6 4v3M6 14v5M12 3v4M12 16v5M18 6v3M18 14v4"/><rect x="4.200" y="7" width="3.600" height="7" rx="1"/><rect x="10.200" y="7" width="3.600" height="9" rx="1"/><rect x="16.200" y="9" width="3.600" height="5" rx="1"/>'},
eco:{n:'Éco-conception',a:'#249a45',b:'#0b5520',i:'#fff',t:'#1a7a34',u:'#62d67e',g:'<path d="M5 19C4 9 10 4 20 4c0 10-5 16-15 15zM5 19c3-5 6-7.500 10-10"/>'},
anglais:{n:'Anglais',a:'#0f8ac4',b:'#06476b',i:'#fff',t:'#0a6f9f',u:'#62c6f5',g:'<path d="M4 5h16v11H11l-4.500 4v-4H4z"/><path d="M8.500 9h7M8.500 12h4"/>'},
sport:{n:'Sport',a:'#ffb340',b:'#ff8000',i:'#2b1200',t:'#a34e00',u:'#ffa63d',g:'<path d="M7 7v10M4 9.500v5M17 7v10M20 9.500v5M7 12h10"/>'},
exos:{n:'S’entraîner',a:'#2f7bf5',b:'#0a45c4',i:'#fff',t:'#0a55d6',u:'#6ea8ff',g:'<path d="M13 3 5 13.500h6L10 21l8-10.500h-6z"/>'},
bilan:{n:'Où j’en suis',a:'#249a45',b:'#0b5520',i:'#fff',t:'#1a7a34',u:'#62d67e',g:'<path d="M5 20v-6M10 20V9M15 20v-8M20 20V4"/>'},
labo:{n:'Labo',a:'#8257f7',b:'#4a1fc0',i:'#fff',t:'#6335d9',u:'#b59bff',g:'<path d="M9 3h6M10 3v6L5 18a2 2 0 0 0 1.800 3h10.400A2 2 0 0 0 19 18L14 9V3M7.500 15h9"/>'},
notes:{n:'Notes',a:'#ffdc5c',b:'#ffb300',i:'#2a2000',t:'#8a5b00',u:'#ffd23f',g:'<rect x="5" y="4" width="14" height="16" rx="2.500"/><path d="M8.500 9h7M8.500 12.500h7M8.500 16h4"/>'},
calcul:{n:'Calculatrice',a:'#ffb340',b:'#ff8000',i:'#2b1200',t:'#a34e00',u:'#ffa63d',g:'<rect x="5" y="3.500" width="14" height="17" rx="3"/><path d="M8.500 7.500h7M8.700 12h.01M12 12h.01M15.300 12h.01M8.700 16h.01M12 16h.01M15.300 16h.01"/>'},
minuteur:{n:'Minuteur',a:'#e8452f',b:'#a81a0b',i:'#fff',t:'#c22f1b',u:'#ff8b78',g:'<circle cx="12" cy="13" r="7.500"/><path d="M12 13V9M10 2.500h4"/>'},
erreurs:{n:'À refaire',a:'#e0337a',b:'#990d4a',i:'#fff',t:'#c01c60',u:'#ff86b3',g:'<path d="M20 12a8 8 0 1 1-2.500-5.800M20 3v4.500h-4.500"/>'},
budget:{n:'Budget',a:'#0f8f87',b:'#04524d',i:'#fff',t:'#08756e',u:'#4fd3c9',g:'<path d="M17.500 6.500a6.500 6.500 0 1 0 0 11M4 10.500h9M4 13.500h8"/>'},
fichiers:{n:'Mes fichiers',a:'#0f8ac4',b:'#06476b',i:'#fff',t:'#0a6f9f',u:'#62c6f5',g:'<path d="M3.500 7a2 2 0 0 1 2-2H9l2 2.500h7.500a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>'},
gris:{n:'',a:'#8e8e93',b:'#5b5b60',i:'#fff',t:'#5b5b60',u:'#aeaeb2',g:'<circle cx="12" cy="12" r="3"/>'}};
/* couleurs et dessins de la gamma */
Object.assign(M,{repos:{n:'Repos',t:'#21376e',u:'#a9c0ff',g:''},fini:{n:'Fini',t:'#0f7a3f',u:'#5fe39a',g:''},jourj:{n:'Jour J',t:'#8a5b00',u:'#ffd23f',g:''},
mois:{n:'Mon mois',t:'#0a6448',u:'#7fe0b8',g:'<rect x="4" y="4" width="4.500" height="4.500" rx="1.200"/><rect x="10" y="4" width="4.500" height="4.500" rx="1.200"/><rect x="4" y="10" width="4.500" height="4.500" rx="1.200"/><rect x="16" y="10" width="4.500" height="4.500" rx="1.200"/><rect x="10" y="16" width="4.500" height="4.500" rx="1.200"/><rect x="16" y="16" width="4.500" height="4.500" rx="1.200"/>'},
musique:{n:'Musique',t:'#6335d9',u:'#b59bff',g:'<path d="M9 18V6l11-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>'}});
for(const k in M){const x=MATS[k];if(x)Object.assign(M[k],{a:x.c,b:x.d,i:x.i,l:x.l})}
for(const k in M)M[k].g=M[k].g.replace(/(\.\d)00\b/g,'$1');
const nomM=id=>M[id]?.n||id,teinte=id=>{const m=M[id]||M.gris;return`--a:${m.a};--b:${m.b};--i:${m.i};--tl:${m.t};--td:${m.u};--d:${m.b};--l:${m.l||m.a}`};
const IC={ok:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',x:'<path d="m6.500 6.500 11 11M17.500 6.500l-11 11"/>',g:'<path d="m15 5-7 7 7 7"/>',d:'<path d="m9 5 7 7-7 7"/>',b:'<path d="m5 9 7 7 7-7"/>',plus:'<path d="M12 5v14M5 12h14"/>',points:'<path d="M6 12h.01M12 12h.01M18 12h.01"/>',
 jour:'<rect x="4" y="5" width="16" height="15" rx="3.500"/><path d="M4 10h16M9 14.500l2 2 4-4"/>',plan:'<rect x="4" y="5" width="16" height="15" rx="3.500"/><path d="M4 10h16M8.500 3v4M15.500 3v4"/>',mat:'<path d="M5 4.500h3.500v15H5zM10.500 4.500H14v15h-3.500zM16 6l3.200-.8 1.300 13.500-3.200.8z"/>',sport:M.sport.g,outils:'<rect x="4" y="4" width="6.500" height="6.500" rx="2"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="2"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="2"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="2"/>',
 loupe:'<circle cx="10.500" cy="10.500" r="6"/><path d="m15 15 5 5"/>',moi:'<circle cx="12" cy="8" r="4"/><path d="M4.500 20c1-4 4-5.500 7.500-5.500s6.500 1.500 7.500 5.500"/>',aide:'<path d="M12 3.500c.8 4.700 3.800 7.700 8.500 8.500-4.700.8-7.700 3.800-8.500 8.500-.8-4.700-3.800-7.700-8.500-8.500 4.700-.8 7.700-3.800 8.500-8.500z"/>',
 crayon:'<path d="m4 20 1-4.500L16 4.500l3.500 3.500L8.500 19z"/>',cartes:'<rect x="4" y="8" width="13" height="11" rx="2.500"/><path d="M8 5h10a2.500 2.500 0 0 1 2.500 2.500V15"/>',eclair:M.exos.g,livre:'<path d="M12 6.500C10 5 7 4.500 4 5v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500zM12 6.500v13"/>',labo:M.labo.g,exam:'<path d="M7 3.500h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.500a1 1 0 0 1 1-1zM9 13l2 2 4-4"/>',formule:'<path d="M17 5H8l5 7-5 7h9"/>',horloge:'<circle cx="12" cy="12" r="8"/><path d="M12 7.500V12l3 2"/>',lecture:'<path d="M8 5.500v13l10.500-6.500z"/>',son:'<path d="M4 9.500v5h3.500L12 18V6L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',etoile:'<path d="m12 4 2.500 5.200 5.700.8-4.100 4 1 5.600-5.100-2.700-5.100 2.700 1-5.600-4.100-4 5.700-.8z"/>',photo:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>',haut:'<path d="M12 19V6M6 11.500 12 5.500l6 6"/>',gomme:'<path d="m4 15 9-9 7 7-6.500 6.500H8zM9 10l7 7"/>',retour:'<path d="M9 6 4 11l5 5M4 11h10a5 5 0 0 1 0 10h-3"/>',poubelle:'<path d="M5 7h14M10 4h4M7 7l1 13h8l1-13"/>',nuage:'<path d="M7 18.500a4 4 0 0 1-.5-8 5.500 5.500 0 0 1 10.600-1A4.500 4.500 0 0 1 17 18.500z"/>',soleil:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"/>',texte:'<path d="M4 18 8.500 6h1L14 18M5.500 14h7M16 18l2.500-7h.5l2.500 7"/>',cle:'<circle cx="8" cy="15" r="4"/><path d="m11 12 8.500-8.500M16 7l2.500 2.500"/>',disque:'<path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 19.500h14"/>',liens:'<path d="M14 5h5v5M19 5l-8 8M17 13.500V19H5V7h5.500"/>'};
for(const k in IC)IC[k]=IC[k].replace(/(\.\d)00\b/g,'$1');
const ic=(k,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]||M[k]?.g||''}</svg>`;
const tuile=(id,c='')=>`<span class="tu ${c}" style="${teinte(id)}"><svg viewBox="0 0 24 24" aria-hidden="true">${(M[id]||M.gris).g}</svg></span>`;
const tuileI=(k,a,b=a)=>`<span class="tu" style="--a:${a};--b:${b};--i:#fff"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg></span>`;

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
const F=$('#feuille');let ffin=null;
function feuille(t,h,o={}){F.className=o.c||'';F.innerHTML=`<div class="fp"><i class="poi"></i></div><header class="fh"><h2>${t}</h2><button class="bx" data-a="fferme" aria-label="Fermer">${ic('x')}</button></header><div class="fc">${h}</div>`;ffin=o.fin||null;F.classList.remove('sort');if(!F.open)F.showModal();ajuste(F);o.apres?.(F);return F}
function fferme(){if(!F.open||F.classList.contains('sort'))return;const f=ffin;ffin=null;if(calme()){F.close();f?.();return}F.classList.add('sort');setTimeout(()=>{F.classList.remove('sort');F.style.transform='';F.close();f?.()},230)}
F.addEventListener('cancel',e=>{e.preventDefault();fferme()});F.addEventListener('click',e=>{if(e.target===F)fferme()});
{let y0=null,dy=0,t0;F.addEventListener('pointerdown',e=>{if(large()||!e.target.closest('.fp,.fh')||e.target.closest('button'))return;y0=e.clientY;t0=e.timeStamp;dy=0;F.setPointerCapture(e.pointerId);F.style.transition='none'});
F.addEventListener('pointermove',e=>{if(y0==null)return;dy=Math.max(0,e.clientY-y0);F.style.transform=`translate3d(0,${dy}px,0)`});
const f=e=>{if(y0==null)return;const v=dy/(e.timeStamp-t0||1);y0=null;F.style.transition='';if(dy>110||v>.6)fferme();else F.style.transform=''};F.addEventListener('pointerup',f);F.addEventListener('pointercancel',f)}
/* question avec deux boutons */
const demande=(t,x,b,f,rouge)=>feuille(t,`<p class="mu">${x}</p><div class="bb"><button class="bt s" data-a="fferme">Annuler</button><button class="bt${rouge?' ro_':''}" id="oui">${b}</button></div>`,{c:'pt',apres(z){$('#oui',z).onclick=()=>{fferme();f()}}});

/* ---------- menu « … » ---------- */
let mn=null;function menu(b,l){fermeMenu();const r=b.getBoundingClientRect(),z=document.createElement('div');z.className='menu';z.setAttribute('role','menu');z.innerHTML=l.filter(Boolean).map((x,i)=>`<button role="menuitem" data-i="${i}" class="${x.r?'r':''}"><span>${x.t}</span>${ic(x.i)}</button>`).join('');l=l.filter(Boolean);const hote=b.closest('dialog')||document.body;hote.append(z);const w=z.offsetWidth,h=z.offsetHeight,bas=r.bottom+h+12<innerHeight,g=Math.max(12,Math.min(innerWidth-w-12,r.right-w));z.style.cssText=`left:${g}px;top:${bas?r.bottom+6:Math.max(12,r.top-h-6)}px;transform-origin:${r.left+r.width/2-g}px ${bas?0:h}px`;requestAnimationFrame(()=>z.classList.add('on'));mn={z,b};z.onclick=e=>{const q=e.target.closest('[data-i]');if(!q)return;fermeMenu();l[q.dataset.i].f()};z.firstElementChild.focus({preventScroll:true})}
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
function peint(e,x){const el=e.el,y=e.top||0;e.x=x;el.className='vue '+(x.c||'');el.style.cssText=x.st||'';
  el.innerHTML=`<header class="nav">${x.racine?'<span class="nr"></span>':`<button class="nr" data-a="retour" aria-label="Retour">${ic('g')}<span>${E(x.r||'Retour')}</span></button>`}<span class="nt" aria-hidden="true">${x.t}</span><div class="na">${x.g||''}</div></header><div class="cont">${x.petit?`<h1 class="vh">${x.t}</h1>`:`<div class="gt">${x.sur?`<p class="su">${x.sur}</p>`:''}<h1>${x.t}</h1>${x.sous?`<p class="so">${x.sous}</p>`:''}</div>`}${x.h}</div>`;
  e.vieux=0;if(e.neuf==null&&!calme()&&!sansAnim){e.neuf=0;pose1(el,large()?250:430)}else{ajuste(el);reveille(el)}x.apres?.(el);el.scrollTop=y;titre(el)}
const titre=el=>{const g=$('.gt h1',el),v=!g||el.scrollTop>g.offsetTop+g.offsetHeight-52;el.classList.toggle('tv',v);el.classList.toggle('df',el.scrollTop>4)};
function cree(h,i){const x=ecran(h);if(!x)return null;const el=document.createElement('section');el.tabIndex=-1;const e={h,i,el,top:0};el.addEventListener('scroll',()=>{e.top=el.scrollTop;titre(el)},{passive:true});scene.append(el);peint(e,x);return e}
/* redessine l'écran visible sans bouger */
function rafraichit(f){const e=haut();if(!e)return;perime();if(FIXE.test(e.h)&&f!==1)return;if(e.el.contains(document.activeElement)&&/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&!document.activeElement.dataset.ok)return;const x=ecran(e.h);if(x)peint(e,x)}
const tabDe=h=>{const v=h.split('/')[0];return{jour:'jour',plan:'plan',sport:'sport',seancesport:'sport',outils:'outils',o:'outils',labo:'outils',mois:'outils',reglages:'moi'}[v]||'mat'};
function barres(h){const t=tabDe(h),sid=h==='df'||/^(m|c|f|fo|se|ex|xo|df|en|en_|la)\//.test(h)?matiereDe(h):'';$$('#onglets a,#cote a').forEach(a=>{const k=a.dataset.k;if(k===t&&!(sid&&large()&&k==='mat')||sid&&k==='m:'+sid)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});const i=Math.max(0,ONG.findIndex(o=>o[0]===t));$('#onglets').style.setProperty('--k',i);$('#onglets').classList.toggle('sans',t==='moi')}
const matiereDe=h=>{const [v,a]=h.split('/');return v==='c'?COURS.get(a)?.sid:v==='f'?P.sidOf(MAT.F.days.find(x=>x.id===a)?.subject):v==='df'?'python':v==='en'||v==='en_'?'anglais':a};
const COU='cubic-bezier(.32,.72,0,1)';
function glisse(e,av,sens){/* sens 1 : on avance, -1 : on recule */
  if(calme()||sansAnim){sansAnim=0;fini();return}
  const l=large(),W=scene.clientWidth;e.el.classList.add('mv');av.el.classList.add('mv');let a,b;
  if(l){a=e.el.animate([{opacity:0,transform:`translate3d(${sens*22}px,0,0)`},{opacity:1,transform:'none'}],{duration:240,easing:COU});av.el.style.visibility='hidden'}
  else if(sens>0){a=e.el.animate([{transform:`translate3d(${W}px,0,0)`},{transform:'none'}],{duration:400,easing:COU});b=av.el.animate([{transform:'none'},{transform:`translate3d(${-W*.28}px,0,0)`}],{duration:400,easing:COU})}
  else{av.el.style.zIndex=3;a=av.el.animate([{transform:'none'},{transform:`translate3d(${W}px,0,0)`}],{duration:360,easing:COU});b=e.el.animate([{transform:`translate3d(${-W*.28}px,0,0)`},{transform:'none'}],{duration:360,easing:COU})}
  a.onfinish=a.oncancel=fini;
  function fini(){e.el.classList.remove('mv');e.el.style.visibility='';av.el.classList.remove('mv');av.el.style.zIndex='';if(pile.includes(av)){if(av!==haut())av.el.hidden=true;av.el.style.visibility=''}else av.el.remove()}}
function montre(e){e.el.hidden=false;e.el.scrollTop=e.top;if(e.vieux){const x=ecran(e.h);if(x)peint(e,x)}}
function route(){let h=decodeURIComponent(location.hash.slice(1))||'jour';const v=h.split('/')[0];
  let i=history.state?.i;const neuf=i==null;if(neuf){i=cur+1;history.replaceState({i},'')}
  if(MO[v]){const change=mh!==h;cur=i;if(!pile.length){sansAnim=1;const e=cree(({s:'jour',go:'sport',tm:'outils'})[v]||'mat',i-1);if(e)pile.push(e);sansAnim=0;barres(e.h)}if(change||modal.hidden){arrete();mh=h;MO[v](...h.split('/').slice(1))}return}
  if(!V[v]){location.replace('#jour');return}
  if(!modal.hidden)fermeModal();mh='';if(F.open)fferme();fermeMenu();
  const av=haut(),recule=!neuf&&i<cur;cur=i;
  if(av&&av.h===h){av.i=i;if(av.vieux)montre(av);barres(h);nom(av);return}
  if(recule){const k=pile.findLastIndex(e=>e.i<=i&&e.h===h);if(k>=0){const sort=pile.splice(k+1);const e=pile[k];montre(e);sort.slice(0,-1).forEach(z=>z.el.remove());const rac=e.x.racine&&sort.at(-1).x.racine;if(rac){sort.at(-1).el.remove()}else glisse(e,sort.at(-1),-1);barres(h);nom(e);return}}
  const e=cree(h,i);if(!e){location.replace('#jour');return}
  if(recule){pile.forEach(z=>z.el.remove());pile=[e];barres(h);nom(e);return}
  pile.push(e);if(pile.length>14)pile.shift().el.remove();
  if(av){if(e.x.racine){av.el.hidden=true;if(!calme())$('.cont',e.el).animate([{opacity:.25},{opacity:1}],{duration:150,easing:'ease-out'})}else glisse(e,av,1)}
  barres(h);nom(e)}
const nom=e=>{document.title=(e.x.t||'').replace(/<[^>]+>/g,'')+' · Révisions Ω';if(!('ontouchstart' in window))e.el.focus({preventScroll:true})};
addEventListener('popstate',e=>{if(e.hasUAVisualTransition)sansAnim=1;route();sansAnim=0});
const va=h=>{location.hash=h},remplace=h=>{const i=history.state?.i;history.replaceState({i},'','#'+h);route()};
function retour(){if(cur>0&&history.state?.i>0)history.back();else{const h=haut()?.h||'';const p={m:'mat',c:'m/'+matiereDe(h),f:'m/'+matiereDe(h),fo:'m/'+matiereDe(h),se:'m/'+matiereDe(h),ex:'m/'+matiereDe(h),la:'m/'+matiereDe(h),df:h==='df'?'m/python':'df',en:'m/anglais',o:'outils',labo:'outils'}[h.split('/')[0]]||'jour';sansAnim=0;cur=0;history.replaceState({i:0},'','#'+p);const av=haut();pile=[];const e=cree(p,0);pile.push(e);if(av)glisse(e,av,-1);barres(p);nom(e)}}
/* balayage depuis le bord gauche */
{let g=null;scene.addEventListener('touchstart',e=>{if(large()||e.touches.length>1||pile.length<2||haut().x.racine)return;const t=e.touches[0];if(t.clientX>26||e.target.closest('.nav')||t.clientX>14&&e.target.closest('a,button,input,label,summary'))return;e.preventDefault();const a=haut(),b=pile.at(-2);g={x:t.clientX,t:e.timeStamp,a,b,d:0};montre(b);a.el.classList.add('mv');b.el.classList.add('mv');b.el.style.transform=`translate3d(${-scene.clientWidth*.28}px,0,0)`;a.el.style.zIndex=3},{passive:false});
scene.addEventListener('touchmove',e=>{if(!g)return;g.d=Math.max(0,e.touches[0].clientX-g.x);g.a.el.style.transform=`translate3d(${g.d}px,0,0)`;g.b.el.style.transform=`translate3d(${(g.d-scene.clientWidth)*.28}px,0,0)`},{passive:true});
const f=e=>{if(!g)return;const {a,b,d,t}=g,W=scene.clientWidth,ok=e.type==='touchend'&&(d>W*.38||d/(e.timeStamp-t||1)>.45);g=null;const o={duration:calme()?1:Math.max(120,240*(ok?1-d/W:d/W)),easing:'cubic-bezier(.2,.8,.2,1)',fill:'forwards'};
  const q=a.el.animate([{transform:`translate3d(${d}px,0,0)`},{transform:`translate3d(${ok?W:0}px,0,0)`}],o),r=b.el.animate([{transform:`translate3d(${(d-W)*.28}px,0,0)`},{transform:`translate3d(${ok?0:-W*.28}px,0,0)`}],o);
  q.onfinish=()=>{for(const z of [a,b]){z.el.style.transform='';z.el.classList.remove('mv');z.el.style.zIndex=''}if(ok){sansAnim=1;a.el.style.visibility='hidden';history.back()}else b.el.hidden=true;q.cancel();r.cancel()}};
scene.addEventListener('touchend',f);scene.addEventListener('touchcancel',f)}

/* ---------- plein écran : séance, exercices, cartes, sport ---------- */
let mferme=null,mdy=0;
function ouvreModal(h,o={}){const n=modal.hidden;modal.className=o.c||'';modal.style.cssText=o.st||'';modal.innerHTML=h;modal.hidden=false;app.inert=true;if(n){modal.tabIndex=-1;modal.focus({preventScroll:true});app.classList.add('dessous');if(!calme()){const l=large();modal.animate(l?[{opacity:0,transform:'scale(.965)'},{opacity:1,transform:'none'}]:[{transform:'translate3d(0,100%,0)'},{transform:'none'}],{duration:l?230:430,easing:COU});$('#ombre').animate([{opacity:0},{opacity:1}],{duration:300})}$('#ombre').hidden=false}ajuste(modal)}
function arrete(){for(const f of FIN)f();clearTimeout(mferme)}
function fermeModal(){arrete();app.inert=false;app.classList.remove('dessous');const z=modal,o=$('#ombre');const f=()=>{z.hidden=true;z.innerHTML='';z.style.transform='';mdy=0;o.hidden=true};if(calme())return f();const l=large();z.animate(l?[{opacity:1,transform:'none'},{opacity:0,transform:'scale(.965)'}]:[{transform:`translate3d(0,${mdy}px,0)`},{transform:'translate3d(0,100%,0)'}],{duration:l?160:300,easing:l?'ease-in':COU,fill:'both'}).onfinish=e=>{f();e.target.cancel()};o.animate([{opacity:1},{opacity:0}],{duration:240,fill:'both'}).onfinish=e=>e.target.cancel();const e=haut();if(e?.vieux)setTimeout(()=>{if(e===haut()&&e.vieux)montre(e)},l?170:310)}
function ferme(){if(cur>0)history.back();else{const h=haut()?.h||'jour';history.replaceState({i:0},'','#'+h);cur=0;route()}}
/* du doigt, tirer le haut d'un plein écran (ou de l'assistant) vers le bas le referme */
{let g=null;document.addEventListener('touchstart',e=>{if(large()||e.touches.length>1)return;const h=e.target.closest?.('#modal .mt,#aide .fh');if(!h||e.target.closest('button,input'))return;g={z:h.closest('#modal,#aide'),y:e.touches[0].clientY,d:0,t:e.timeStamp}},{passive:true});
document.addEventListener('touchmove',e=>{if(!g)return;g.d=Math.max(0,e.touches[0].clientY-g.y);if(g.d>4){e.preventDefault();g.z.style.transform=`translate3d(0,${g.d}px,0)`}},{passive:false});
const f=e=>{if(!g)return;const {z,d,t}=g;g=null;if(d<5){z.style.transform='';return}if(e.type==='touchend'&&(d>130||d/(e.timeStamp-t||1)>.55)){if(z===modal){mdy=d;ferme()}else{A.aidex(null,null,d);setTimeout(()=>{z.style.transform=''},230)}}else{z.style.transform='';if(!calme())z.animate([{transform:`translate3d(0,${d}px,0)`},{transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'})}};document.addEventListener('touchend',f);document.addEventListener('touchcancel',f)}
/* barre du haut d'un plein écran */
const tete=(t,x='',d='')=>`<header class="mt"><button class="bx" data-a="ferme" aria-label="Fermer">${ic('x')}</button><div class="mn"><b id="mt1">${t}</b><small id="mt2">${x}</small></div><div class="md_">${d}</div></header>`;
const segs=(n,i,a='')=>`<div class="sgs" aria-hidden="true">${Array.from({length:n},(_,k)=>`<i class="${k<i?'v':k===i?'c':''}"></i>`).join('')}</div>`;

/* ---------- clics, clavier ---------- */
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
/* la pastille des sélecteurs glisse d'un choix à l'autre, même quand l'écran se redessine */
{const act='[aria-pressed=true],[aria-current]';let o=null;document.addEventListener('click',e=>{const b=e.target.closest?.('.sg>*'),q=b&&$(':scope>:is('+act+')',b.parentNode);o=q&&q!==b&&!calme()?{r:q.getBoundingClientRect(),x:e.clientX||b.getBoundingClientRect().left+9,y:e.clientY||b.getBoundingClientRect().top+9}:null;if(o)requestAnimationFrame(()=>{if(!o)return;const {r,x,y}=o;o=null;const n=document.elementFromPoint(x,y)?.closest('.sg>*');if(!n?.matches(act))return;const m=n.getBoundingClientRect();if(Math.abs(m.top-r.top)>6)return;const p=n.parentNode,k=document.createElement('i'),w=p.getBoundingClientRect();k.className='pgl';k.style.cssText=`left:${m.left-w.left}px;top:${m.top-w.top}px;width:${m.width}px;height:${m.height}px`;p.classList.add('gls');p.prepend(k);k.animate([{transform:`translate3d(${r.left-m.left}px,0,0) scaleX(${r.width/m.width})`},{transform:'none'}],{duration:300,easing:COU}).onfinish=()=>{k.remove();p.classList.remove('gls')}})},true)}
let son;const bip=f=>{try{son??=new (window.AudioContext||webkitAudioContext)();const o=son.createOscillator(),g=son.createGain();o.frequency.value=f;g.gain.setValueAtTime(.1,son.currentTime);g.gain.exponentialRampToValueAtTime(.001,son.currentTime+.22);o.connect(g).connect(son.destination);o.start();o.stop(son.currentTime+.22)}catch(e){}};
/* Android vibre ; sur iPhone, un interrupteur caché donne le même petit « toc » */
let toc;const vibre=x=>{try{if(navigator.vibrate)return navigator.vibrate(x);if(!('ontouchstart' in window))return;if(!toc){toc=document.createElement('label');toc.className='toc';toc.setAttribute('aria-hidden','true');toc.innerHTML='<input type="checkbox" switch tabindex="-1">';document.body.append(toc)}toc.click()}catch(e){}};
/* une valeur gardée au chaud pour les cadres hub-v1 (budget, contrôles, concentration) */
const hub=()=>{const h=lit('hub-v1',{})||{};for(const k of ['tx','goals','exams','focus','del'])h[k]??={};return h},hsave=h=>{h.at=Date.now();ecrit('hub-v1',h);window.REVSYNC?.dirty?.()};
const pose=(c,o)=>{const h=hub();o.u=Date.now();h[c][o.id]=o;delete h.del[o.id];hsave(h)},ote=(c,id)=>{const h=hub(),o=h[c][id];delete h[c][id];h.del[id]=Date.now();hsave(h);return o};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6),nombre=v=>{const n=parseFloat(String(v).replace(/\s/g,'').replace(',','.').replace('−','-'));return isFinite(n)?Math.round(n*100)/100:NaN};

window.RV={chauffe,formulesDe,P,D,O:OBJ,SP:SPORT,H,$,$$,E,lit,ecrit,regle,calme,large,p2,iso,auj,dt,plus,ecart,hm,s,maj,mmss,fr,dans,mele,pick,esp,tex,enDouceur,reveille,T,TX,TF,ajuste,enLignes,M,nomM,teinte,ic,tuile,tuileI,ligne,groupe,choix,anneau,rond,vide,st,val,fait,tache,EXAMS,avenir,prochain,seances,retard,coche,MID,VOC,dire,feuille,fferme,demande,menu,fermeMenu,V,MO,A,FIN,TOUCHE,ONG,haut,perime,rafraichit,va,remplace,retour,modal,ouvreModal,ferme,tete,segs,bip,vibre,hub,hsave,pose,ote,uid,nombre,scene,route,barres,etat:()=>({cur,mh,h:haut()?.h,n:pile.length})};
})();
