/* Apparence partagée par toutes les pages de "Mes révisions" (chargé dans <head>, avant l'affichage). */
/* Sur ordinateur, index.html est une coquille : la barre et l'accueil restent en place, les autres pages sont gardées ouvertes
   dans des cadres. Changer d'onglet ne recharge donc rien. Une page de l'appli sait qu'elle est dans un cadre par REVFRAME. */
(function(){
let P=null;try{P=parent!==window&&parent.REVSHELL?parent:null}catch(e){}
window.REVFRAME=!!P;
/* le cours affiché à côté des exercices (cote.js) : un cadre dans une page de l'appli */
let Q=false;try{Q=parent!==window&&!!parent.REVFRAME&&/[?&]cote\b/.test(location.search)}catch(e){}
window.REVCOTE=Q;const B=new URL('./',document.currentScript.src),W=matchMedia('(min-width:1000px) and (hover:hover) and (pointer:fine)');
/* nouvelle interface : toujours sur ordinateur ; sur téléphone (classe « mob ») si le navigateur connaît ces couleurs, sinon l'ancienne reste */
window.REVMOB=()=>!W.matches;
window.REVDK=W.matches||!!window.CSS?.supports?.('color','oklch(from red 0.5 calc(min(c,.11)*1) h)')&&CSS.supports('color','light-dark(red,blue)')&&CSS.supports('selector(:has(a))');
{const m=()=>document.documentElement.classList.toggle('mob',!W.matches&&REVDK);m();W.addEventListener('change',m)}
/* appelé dans le <head> des pages secondaires */
window.REVSUB=()=>{const r=document.documentElement;
  if(P){r.classList.add('desk','sub-page','framed');return}
  if(Q){r.classList.add('desk','sub-page','incote');return}
  if(REVDK){r.style.visibility='hidden';location.replace(B.href+'index.html#p='+location.pathname.slice(B.pathname.length)+location.search+location.hash)}};
if(!P)return;
/* cadre caché : ses animations attendent, tout le temps de calcul va à l'écran visible */
const raf=window.requestAnimationFrame.bind(window),q=[];let hid=true;
window.requestAnimationFrame=f=>hid?-q.push(f):raf(f);
window.REVHID=()=>hid;window.REVSHOW=v=>{hid=!v;if(v)for(const f of q.splice(0))raf(f)};
})();
(function(){
const PRESETS={
  menthe:{n:'Menthe',c0:'#071614',c1:'#0d2a24',c2:'#0f7a5f',hot:'#d95f22',hot2:'#ff9a62',hot3:'#b84e18',hotl:'#ffd9c2'},
  ocean:{n:'Océan',c0:'#101c4d',c1:'#14245e',c2:'#22389f',hot:'#e0243c',hot2:'#ff6b5a',hot3:'#c81a30',hotl:'#ffd5db'},
  amethyste:{n:'Améthyste',c0:'#1a0b45',c1:'#2a1470',c2:'#4b2bb3',hot:'#d92c82',hot2:'#ff6fb5',hot3:'#a81a62',hotl:'#ffd3ea'},
  foret:{n:'Forêt',c0:'#0a2a20',c1:'#0f3d2e',c2:'#1d6b4f',hot:'#e06a1f',hot2:'#ffa060',hot3:'#b8520f',hotl:'#ffe0c9'},
  lagon:{n:'Lagon',c0:'#062a33',c1:'#0b3b4a',c2:'#13708a',hot:'#0c8f83',hot2:'#3fd0bf',hot3:'#086b62',hotl:'#c9fff7'},
  bordeaux:{n:'Bordeaux',c0:'#2e0817',c1:'#4a0f26',c2:'#7d1d43',hot:'#e8562a',hot2:'#ff9670',hot3:'#c0401a',hotl:'#ffdccf'},
  graphite:{n:'Graphite',c0:'#121317',c1:'#1d1f26',c2:'#383c48',hot:'#2f6df0',hot2:'#7aa5ff',hot3:'#1f52c4',hotl:'#d6e4ff'}
};
const MODES={auto:'Auto',clair:'Clair',sombre:'Sombre',nuit:'Nuit'};
const SIZES={1:'Normal',1.1:'Grand',1.2:'Très grand'};
const DEF={preset:'ocean',mode:'auto',zoom:1,motion:'on',cur:'normal',clic:'non'};
const KEY='rev-ui-a';try{for(const k of ['rev-ui','rev-look','rev-look-1']){const n=k==='rev-look-1'?'rev-look-a-1':k+'-a',v=localStorage.getItem(k);if(localStorage.getItem(n)===null&&v!==null)localStorage.setItem(n,v)}}catch(e){}
let did='';
const NIGHT={'--bg':'#000000','--ink':'#ece4d6','--soft':'#15120e','--line':'#2c2721','--mute':'#a69d8b'};
/* avec la nouvelle interface la couleur de la bêta est rangée à part (desk) : vert menthe au départ, et la version actuelle garde la sienne */
const DK=()=>window.REVDK,raw=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}};
function get(){const j=raw(),v={...DEF,...j};if(DK())v.preset=j.desk||'menthe';return v}
function set(patch){const j={...DEF,...raw(),...patch};if(patch.preset&&DK()){j.desk=patch.preset;j.preset=raw().preset||DEF.preset}try{localStorage.setItem(KEY,JSON.stringify(j))}catch(e){}apply();return get()}
function apply(v){
  if(!v)try{did=localStorage.getItem(KEY)}catch(e){}
  v=v||get();const r=document.documentElement,p=PRESETS[v.preset]||PRESETS.ocean,night=v.mode==='nuit';
  if(v.mode==='clair')r.dataset.theme='light';else if(v.mode==='sombre'||night)r.dataset.theme='dark';else delete r.dataset.theme;
  r.dataset.motion=v.motion;
  const mix=(c,k)=>night?`color-mix(in srgb,${c} ${k}%,#000)`:c;
  r.style.setProperty('--c0',mix(p.c0,60));r.style.setProperty('--c1',mix(p.c1,60));r.style.setProperty('--c2',mix(p.c2,60));
  r.style.setProperty('--hot',mix(p.hot,80));r.style.setProperty('--hot2',mix(p.hot2,80));r.style.setProperty('--hot3',mix(p.hot3,80));r.style.setProperty('--hotl',p.hotl);
  for(const k in NIGHT){if(night)r.style.setProperty(k,NIGHT[k]);else r.style.removeProperty(k)}
  r.style.setProperty('--zoom',v.zoom||1);
  window.REVCUR?.apply();
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=night||v.mode==='sombre'||(v.mode==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches)?'#000000':'#f2f2f7';
  if(m&&DK()&&document.body){const e=document.createElement('i');e.style.cssText='position:absolute;background:var(--topc)';document.body.append(e);const c=getComputedStyle(e).backgroundColor;e.remove();
    try{const x=document.createElement('canvas').getContext('2d',{willReadFrequently:true});x.fillStyle=c;x.fillRect(0,0,1,1);const d=x.getImageData(0,0,1,1).data;if(d[3])m.content=`rgb(${d[0]},${d[1]},${d[2]})`}catch(e){}}
}
const css=document.createElement('style');
css.textContent=':root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}body{zoom:var(--zoom,1)}:root[data-motion=off] *,:root[data-motion=off] *:before,:root[data-motion=off] *:after{animation:none!important;transition:none!important}';
document.head.appendChild(css);
apply();
/* déjà appliqué (bouton jour / nuit) : on ne recommence pas */
/* page cachée : elle attend que l'animation de l'écran visible soit finie, ou qu'on l'ouvre */
let lt=0;const due=()=>{if(lt){clearTimeout(lt);lt=0;apply()}};
addEventListener('storage',e=>{if(e.key!==KEY||did===e.newValue)return;if(window.REVFRAME&&window.REVHID?.()){clearTimeout(lt);lt=setTimeout(due,1300)}else apply()});
if(window.REVSHOW){const o=REVSHOW;window.REVSHOW=v=>{if(v)due();o(v)}}
addEventListener('pageshow',()=>apply());
/* Version : +0.1 à chaque demande de changement (1.1, 1.2…), version suivante entière (2.0) pour un gros changement */
window.REV_VERSION='0.2';window.REV_BUILD='20261225011107';window.REV_BETA=true;window.REV_ALPHA=true;
window.REVUI={PRESETS,MODES,SIZES,get,set,apply,reduced:()=>get().motion==='off'||matchMedia('(prefers-reduced-motion: reduce)').matches};
})();
/* curseurs (cursor.js) : chargés sur ordinateur seulement */
if(matchMedia('(hover:hover) and (pointer:fine)').matches){const s=document.createElement('script');s.src=new URL('cursor.js',document.currentScript.src).href;s.async=false;document.head.append(s)}
/* 3.32 : deux styles au choix, « nouveau » (classe « la », sans fioritures) et « ancien » (tout comme avant). On change à tout moment, sans rien perdre.
   Les couleurs et les formes sont dans desk.css (html.la …) ; ici : le choix, et les petits signes dans les textes (flèches, étincelles, « · »), remis tels quels avec l'ancien style. */
(function(){
const SV=new URL('verre.js',document.currentScript.src).href,K='rev-look-a',r=document.documentElement,O=new WeakMap();
/* jamais dans le contenu des cours et des exercices : une flèche y a un sens */
const NO='.katex,pre,code,script,style,textarea,input,.jx,.q,.cr,.ex,.no,.svc .jx,#svgh,details div.co,.t,.exo .tl,[data-tex],.ms,#pxMs';
/* 3.35 : deux styles « Liquid Glass » en plus, « metal » et « vert » (classes lg + lgm / lgv, dans desk.css) : ils partent du nouveau style */
/* une seule fois : l'alpha partageait ce réglage et avait changé le style de la bêta ; on remet celui d'origine */
try{if(!localStorage.getItem('rev-look-remis')){localStorage.setItem('rev-look-remis','1');localStorage.setItem('rev-look','nouveau')}}catch(e){}
const V=['nouveau','ancien','metal','vert'],get=()=>{let v;try{v=localStorage.getItem(K)}catch(e){}return V.includes(v)?v:'nouveau'},on=()=>get()!=='ancien';
const cls=()=>{const v=get(),g=window.REVDK&&(v==='metal'||v==='vert');r.classList.toggle('la',v!=='ancien');r.classList.toggle('lg',g);r.classList.toggle('lgm',g&&v==='metal');r.classList.toggle('lgv',g&&v==='vert');if(g&&!window.REVVJS){window.REVVJS=1;const s=document.createElement('script');s.src=SV;s.async=false;document.head.append(s)}};
const cut=t=>t.replace(/^\s*[↪✨◆📚📅]\uFE0F?\s*/u,'').replace(/\s*→\s*$/,'').replace(/\s*✨\s*$/,'').replace(/^(À rattraper) · (\d+)$/,'$1 : $2').replace(/ · /g,', ');
function clean(e,v){const w=document.createTreeWalker(e,4);let n=e.nodeType===3?e:w.nextNode();for(;n;n=w.nextNode()){const o=O.get(n);
  if(!v){if(o&&n.data===o[1])n.data=o[0];O.delete(n);continue}
  if(!/[→↪✨◆·📚📅]/u.test(n.data)||o&&o[1]===n.data||!n.parentElement||n.parentElement.closest(NO))continue;const t=cut(n.data);if(t!==n.data){O.set(n,[n.data,t]);n.data=t}}}
const PG=/\/(anglais|cours)\//.test(location.pathname);
let ob=null;
function apply(){const v=on();cls();if(PG||!document.body)return;clean(document.body,v);
  if(v&&!ob){ob=new MutationObserver(l=>{for(const m of l)for(const n of m.addedNodes)if(n.nodeType===3||n.nodeType===1)clean(n,true)});ob.observe(document.body,{childList:true,subtree:true})}else if(!v&&ob){ob.disconnect();ob=null}
  window.REVUI?.apply()}
/* set(true) : le dernier style choisi autre que l'ancien */
function set(v){try{const L=K+'-1';if(v===true)v=localStorage.getItem(L)||'nouveau';if(!V.includes(v))v='ancien';if(v!=='ancien')localStorage.setItem(L,v);localStorage.setItem(K,v)}catch(e){}const f=()=>{apply();dispatchEvent(new Event('revlook'))};document.startViewTransition&&!REVUI.reduced()?document.startViewTransition(f):f()}
window.REVLOOK={on,get,set,clean};cls();
document.addEventListener('DOMContentLoaded',apply);
addEventListener('storage',e=>{if(e.key===K){apply();dispatchEvent(new Event('revlook'))}});
})();
/* Mise à jour en direct : dès qu'une nouvelle version est en ligne, la page se recharge toute seule
   (en gardant l'onglet et la position), puis affiche ce qui a changé. */
(function(){
const SRC=(document.currentScript&&document.currentScript.src)||location.href;
const URLV=new URL('version.json',SRC).href,SEEN='rev-seen-a',POS='rev-pos-a';
if(window.REVFRAME||window.REVCOTE)return;   // dans un cadre, c'est la coquille qui s'en occupe
let busy=false,later=0,box=null;
const typing=()=>{const a=document.activeElement;return a&&(a.matches('input,textarea,select,[contenteditable]'))&&a.type!=='button'||a?.tagName==='IFRAME'};
function toast(html,ms){
  if(!document.body)return;
  if(!box){box=document.createElement('div');box.id='live';box.setAttribute('role','status');
    const st=document.createElement('style');
    st.textContent='#live{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 10px);transform:translate(-50%,-140%);z-index:99999;max-width:min(92vw,440px);padding:12px 16px;border-radius:18px;font:500 14px/1.35 -apple-system,system-ui,sans-serif;color:#fff;background:rgba(28,28,30,.82);backdrop-filter:blur(20px) saturate(1.6);-webkit-backdrop-filter:blur(20px) saturate(1.6);box-shadow:0 10px 30px rgba(0,0,0,.25);transition:transform .45s cubic-bezier(.2,.9,.3,1.2)}#live.on{transform:translate(-50%,0)}#live b{font-weight:650}#live ul{margin:6px 0 0;padding-left:18px}#live li{margin:2px 0}#live .row{display:flex;gap:8px;margin-top:10px}#live button{flex:1;border:0;border-radius:12px;padding:8px 10px;font:600 14px -apple-system,system-ui,sans-serif;background:rgba(255,255,255,.16);color:#fff}#live button.p{background:#0a84ff}#live .dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#30d158;margin-right:7px;box-shadow:0 0 0 0 #30d158;animation:livep 1.4s infinite}@keyframes livep{70%{box-shadow:0 0 0 7px rgba(48,209,88,0)}}';
    document.head.appendChild(st);document.body.appendChild(box)}
  box.innerHTML=html;requestAnimationFrame(()=>box.classList.add('on'));
  clearTimeout(box._t);if(ms)box._t=setTimeout(hide,ms);return box}
function hide(){if(box)box.classList.remove('on')}
async function reload(){
  try{sessionStorage.setItem(POS,JSON.stringify({p:location.pathname,h:location.hash,y:scrollY}))}catch(e){}
  try{const r=await navigator.serviceWorker?.getRegistration();if(r){await r.update();const w=r.installing||r.waiting;
    if(w)await new Promise(ok=>{const f=()=>{if(w.state==='activated'||w.state==='redundant')ok()};w.addEventListener('statechange',f);f();setTimeout(ok,20000)})}}catch(e){}
  location.reload()}
async function check(){
  if(busy||document.hidden||!navigator.onLine)return;busy=true;
  try{const j=await (await fetch(URLV+'?t='+Date.now(),{cache:'no-store'})).json();
    if(j.build&&window.REV_BUILD!=='dev'&&j.build!==window.REV_BUILD&&Date.now()>later){
      if(typing()||window.REV_BUSY){const b=toast('<span class="dot"></span><b>Version '+j.v+' disponible</b><div class="row"><button data-l>Plus tard</button><button class="p" data-u>Mettre à jour</button></div>');
        b.querySelector('[data-u]').onclick=reload;b.querySelector('[data-l]').onclick=()=>{later=Date.now()+120000;hide()}}
      else{toast('<span class="dot"></span><b>Mise à jour vers la '+j.v+'…</b>');setTimeout(reload,900)}}
  }catch(e){}busy=false}
function news(){
  fetch(URLV+'?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(j=>{
    let seen=localStorage.getItem(SEEN);localStorage.setItem(SEEN,window.REV_BUILD);
    if(!seen||seen===window.REV_BUILD||j.build!==window.REV_BUILD)return;
    const n=(j.notes||[]).filter(x=>x.b>seen).slice(0,5);if(!n.length)return;
    const b=toast('<span class="dot"></span><b>Nouveau dans la '+j.v+'</b><ul>'+n.map(x=>'<li>'+x.t.replace(/</g,'&lt;')+'</li>').join('')+'</ul><div class="row"><button class="p" data-ok>OK</button></div>',12000);
    b.querySelector('[data-ok]').onclick=hide}).catch(()=>{})}
function restore(){try{const s=JSON.parse(sessionStorage.getItem(POS)||'null');sessionStorage.removeItem(POS);
  if(s&&s.p===location.pathname&&s.h===location.hash)setTimeout(()=>scrollTo(0,s.y),350)}catch(e){}}
addEventListener('load',()=>{restore();news();setTimeout(check,3000)});
setInterval(check,20000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
addEventListener('focus',check);addEventListener('online',check);
window.REVLIVE={check,reload};
})();

