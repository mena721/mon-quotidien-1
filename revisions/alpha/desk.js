/* Bêta : interface pour ordinateur, et pour téléphone depuis la 3.13 (html.mob : barre en bas, une colonne). Style : desk.css.
   index.html est la coquille : une seule barre, et les autres pages gardées ouvertes dans des cadres (voir « cadres »).
   Lit les données par window.__hub (index.html) et réutilise les vrais blocs de l'appli (calculatrice, opérations…) en les déplaçant dans les cartes. */
(function(){
const BASE=new URL('./',document.currentScript.src).href,root=document.documentElement,MQ={matches:!!window.REVDK},MOB=()=>root.classList.contains('mob');
const INDEX=!!document.getElementById('t-bu'),SUB=!INDEX;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* page secondaire dans un cadre : ses liens passent par la coquille, et elle relit les données modifiées ailleurs quand on revient dessus */
if(SUB){
  if(!window.REVFRAME)return;
  const D=parent.REVDESK,keys=new Set();let vis=false;
  const fresh=()=>{if(!vis||!keys.size)return;const k=[...keys];keys.clear();dispatchEvent(new CustomEvent('revsync:updated',{detail:{keys:k}}))};
  let t;addEventListener('storage',e=>{if(/^(efe|mat|part|obj|sport|hub)-v1$/.test(e.key||'')){keys.add(e.key);clearTimeout(t);t=setTimeout(fresh,60)}});
  window.REVVIS=v=>{vis=v;REVSHOW(v);if(v)root.classList.contains('mob')?setTimeout(fresh,330):fresh()};
  document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button||a.target==='_blank'||a.hasAttribute('download'))return;
    const u=new URL(a.href,location.href);if(u.origin!==location.origin)return;if(u.pathname===location.pathname&&u.search===location.search&&u.hash)return;
    e.preventDefault();D.open(u.href,{xy:[e.clientX,e.clientY],win:window})});
  /* dernière séance du jour cochée : la coquille fête ça */
  document.addEventListener('change',e=>{const t=e.target,id=t.dataset?.id||(t.dataset?.k||'').replace(/^p2:/,'');if(id&&t.checked){const b=t.getBoundingClientRect();setTimeout(()=>D.fin(id,[b.left+b.width/2,b.top+b.height/2],window))}});
  /* volets et onglets : le contenu arrive en douceur (seulement quand on touche, pas quand la page se redessine) */
  const soft=(l,d=8)=>{if(window.REVUI?.reduced?.())return;for(const e of l)e.animate([{opacity:0,transform:`translateY(${d}px)`},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.22,.9,.24,1)'})};
  let tap=null;
  document.addEventListener('click',e=>{const s=e.target.closest?.('summary');if(s){const d=s.parentElement;
      if(d.open&&!window.REVUI?.reduced?.()&&!e.defaultPrevented){e.preventDefault();const l=[...d.children].filter(c=>c!==s),a=l.map(c=>c.animate([{opacity:1},{opacity:0,transform:'translateY(-6px)'}],{duration:130,easing:'ease-in',fill:'forwards'}));setTimeout(()=>{d.open=false;a.forEach(x=>x.cancel())},130)}else tap=d;return}
    const t=e.target.closest?.('[role=tab],.seg button,#mall');if(t)requestAnimationFrame(()=>soft($$('#vPlan:not([hidden]),#vForm:not([hidden]),main>section:not([hidden]),main>.tab:not([hidden])').slice(0,2),t.id==='mall'?0:10))});
  document.addEventListener('toggle',e=>{const d=e.target;if(d!==tap||!d.open)return;tap=null;requestAnimationFrame(()=>soft([...d.children].filter(c=>c.tagName!=='SUMMARY'),-8))},true);
  /* téléphone : la barre du bas s'efface sous une fenêtre ouverte ou le clavier */
  const OV='.ov,#ai:not([hidden]),#cSheet:not([hidden]),#play:not([hidden])',cover=()=>D.cover(window,!!$(OV));
  addEventListener('DOMContentLoaded',()=>new MutationObserver(cover).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']}));
  addEventListener('focusin',e=>D.typing(e.target));addEventListener('focusout',()=>D.typing(null));
  /* 3.30 : onglets collés en haut : ce qui défile disparaît un peu avant la barre, jamais contre elle */
  addEventListener('DOMContentLoaded',()=>{const g=$('body.pg-part .seg[role=tablist]');if(!g||getComputedStyle(g).position!=='sticky')return;let f=0;
    const put=()=>{f=0;const r=g.getBoundingClientRect(),s=scrollY>2&&r.top<=(parseFloat(getComputedStyle(g).top)||0)*(+getComputedStyle(root).getPropertyValue('--zoom')||1)+1.5;root.classList.toggle('stk',s);if(s)root.style.setProperty('--stk',Math.round(r.bottom+22)+'px')};
    const q=()=>{if(!f)f=setTimeout(put,0)};addEventListener('scroll',q,{passive:true});addEventListener('resize',q)});
  addEventListener('keydown',()=>D.alive(),{passive:true});addEventListener('pointermove',()=>D.alive(),{passive:true});
  return;
}
const RM=()=>!!window.REVUI?.reduced?.();
const SPR='linear(0,.006,.025 2.8%,.101 6.1%,.539 18.9%,.721 25.3%,.849 31.5%,.937 38.1%,.968 41.8%,.991 45.7%,1.006 50.1%,1.015 55%,1.017 63.9%,1.001)';
const anim=(el,k,o)=>{if(!el||RM())return null;try{return el.animate(k,o)}catch(e){return el.animate(k,{...o,easing:'cubic-bezier(.2,.8,.2,1)'})}};
const svg=(d,x='')=>`<svg viewBox="0 0 24 24" ${x}>${d}</svg>`;
const NOTE='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>';
const I={
 book:svg('<path d="M12 6c-2-1.6-4.6-2-8-2v14c3.4 0 6 .4 8 2 2-1.6 4.6-2 8-2V4c-3.4 0-6 .4-8 2zM12 6v14"/>'),target:svg('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6"/>'),sport:svg('<path d="M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12"/>'),check:svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
 home:svg('<circle cx="7" cy="7" r="2.2"/><circle cx="17" cy="7" r="2.2"/><circle cx="7" cy="17" r="2.2"/><circle cx="17" cy="17" r="2.2"/>'),
 en:svg('<path d="M4 5h9M8.5 3v2M6 5c0 4 3 7 6 8M11 5c-.5 4-3.5 7-7 8"/><path d="M13 21l4-9 4 9M14.5 18h5"/>'),ma:svg('<path d="M5 7h14M9 7v11M15 7c0 4 0 9 2 11"/>'),
 bu:svg('<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16 15h2"/>'),cards:svg('<rect x="4" y="5" width="12" height="15" rx="2"/><path d="M8 3h10a2 2 0 0 1 2 2v13"/>'),
 chat:svg('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'),file:svg('<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
 sun:svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.8 1.8M17.2 17.2L19 19M5 19l1.8-1.8M17.2 6.8L19 5"/>'),
 gear:svg('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>'),cloud:svg('<path d="M7 18a5 5 0 0 1-.6-10A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z"/>'),
 swap:svg('<path d="M7 4L3 8l4 4M3 8h13M17 12l4 4-4 4M21 16H8"/>'),plus:svg('<path d="M12 5v14M5 12h14"/>'),l:svg('<path d="M15 6l-6 6 6 6"/>'),r:svg('<path d="M9 6l6 6-6 6"/>'),
 dots:svg('<path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="3.4"/>'),play:svg('<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>'),pause:svg('<path d="M8.5 6v12M15.5 6v12" stroke-width="3"/>'),reset:svg('<path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v5h5"/>'),
 test:svg('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 12l2 2 4-4"/>'),star:svg('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),pen:svg('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>'),
 clock:svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),spk:svg('<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/>'),up:svg('<path d="M7 17L17 7M9 7h8v8"/>'),down:svg('<path d="M17 7L7 17M15 17H7V9"/>'),cal:svg('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>')};
/* logo : un livre ouvert en trois traits */
const LOGO='<svg class="dklogo" viewBox="0 0 32 32" aria-hidden="true"><path pathLength="1" d="M7 24V9"/><path pathLength="1" d="M7 24c3-3 6.5-3 9 0V9c-2.5-3-6-3-9 0"/><path pathLength="1" d="M16 24c2.5-3 6-3 9 0V12"/><circle cx="25" cy="6.5" r="2.3"/></svg>';

/* ================= barre latérale ================= */
const NAV=[['home','Accueil',I.home,'#home'],['co','Cours',I.book,'#co'],['part','Partiels',I.cal,'partiels/index.html'],['obj','Objectifs',I.target,'objectifs/index.html'],['sport','Sport',I.sport,'sport/index.html'],['ma','Calculatrice et formulaire',I.ma,'#ma'],['bu','Budget',I.bu,'#bu'],['files','Mes fichiers',I.file,'reglages.html#fichiers']];
/* téléphone : cinq onglets et « Plus » */
const TEL={home:'Accueil',co:'Cours',part:'Partiels',sport:'Sport',ma:'Calcul'};
const BOT=[['set','Réglages et synchro',I.gear,'reglages.html']];
let bar=null;
const BOLT='<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/></svg>';
const dark=()=>root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
function buildBar(){
  if(bar)return;const bg=document.createElement('div');bg.className='dk-bg';document.body.prepend(bg);
  bar=document.createElement('div');bar.id='dkbar';bar.setAttribute('role','navigation');bar.setAttribute('aria-label','Navigation');
  const it=([k,n,ic,h])=>`<a class="dki${TEL[k]?' tel':''}" data-n="${k}" href="${h}" aria-label="${n}">${ic}<span class="tip">${n}</span>${TEL[k]?`<span class="lb">${TEL[k]}</span>`:''}${k==='set'?'<span class="dot2" hidden></span>':''}</a>`;
  bar.innerHTML=`<a class="lg" href="#home" data-n="home" aria-label="Mes révisions, accueil">${LOGO}</a><span class="dkin" aria-hidden="true"></span>${NAV.map(it).join('')}<button class="dki elb2" data-a="elan" aria-label="Pas motivé ?">${BOLT}<span class="tip">Pas motivé ?</span></button><span class="sp"></span>
   ${BOT.map(it).join('')}<button class="dki" data-a="son" aria-label="Musique d’ambiance">${NOTE}<span class="tip">Musique</span></button><button class="dki" data-a="theme" aria-label="Clair ou sombre">${I.sun}<span class="tip">Clair ou sombre</span></button><button class="dki" data-a="ver" aria-label="Changer de version">${I.swap}<span class="tip">Changer de version</span></button><button class="dki tel plus" data-a="plus" aria-label="Plus : objectifs, budget, fichiers, réglages">${I.dots}<span class="lb">Plus</span><span class="dot2" hidden></span></button>`;
  document.body.append(bar);
  /* « Pas motivé ? » partout : dans la barre sur ordi, en pastille au-dessus de la barre sur téléphone ; l'accueil a déjà le sien */
  const ep=document.createElement('button');ep.id='dkel';ep.type='button';ep.onclick=()=>window.REVELAN?.open();ep.setAttribute('aria-label','Pas motivé ?');ep.innerHTML=BOLT+'<span>Pas motivé ?</span>';document.body.append(ep);
  bar.addEventListener('click',e=>{
    const a=e.target.closest('[data-a]')?.dataset.a;
    if(a==='theme'){if(!window.REVNUIT?.open(e.target.closest('[data-a]')))REVUI.set({mode:dark()?'clair':'sombre'});return}
    if(a==='son'){REVSON.open();return}
    if(a==='plus'){more();return}
    if(a==='elan'){window.REVELAN?.open();return}
    if(a==='ver'){$('#revside')?.shadowRoot?.querySelector('.t')?.click();return}
    const l=e.target.closest('a[data-n]');if(!l||e.metaKey||e.ctrlKey||e.shiftKey)return;const k=l.dataset.n,h=window.__hub;e.preventDefault();
    if(l.getAttribute('href')[0]!=='#')open(l.href);
    else if(!fcur&&k===h.cur()){if(scrollY>90||RM())scrollTo({top:0,behavior:RM()?'auto':'smooth'});else{scrollTo(0,0);REVA.replay(view(k),fill)}}else h.go(k);
  });
  /* au survol, la page visée est préparée si elle ne l'est pas déjà */
  bar.addEventListener('pointerover',e=>{const l=e.target.closest('a[data-n]');if(l&&e.pointerType!=='touch'&&l.getAttribute('href')[0]!=='#')frame(l.href)});
  bar.addEventListener('pointerdown',e=>{const l=e.target.closest('a[data-n]');if(l&&l.getAttribute('href')[0]!=='#')frame(l.href)});
  /* la languette « Versions » devient un bouton de la barre */
  const side=()=>{const R=$('#revside')?.shadowRoot;if(!R)return;const t=$('.t',R);if(t)t.style.display='none'};
  document.readyState==='complete'?side():addEventListener('load',()=>setTimeout(side));
  const syn=()=>window.REVSYNC?.onChange?.(st=>$$('.dot2',bar).forEach(d=>d.hidden=!(st.ready&&(!st.user||st.state==='error'))));
  document.readyState==='loading'?addEventListener('DOMContentLoaded',syn):syn();
}
/* téléphone : le reste de l'appli, dans une feuille */
function more(){
  const h=__hub,nj=window.REVNUIT?.ok(),x=[['obj','Objectifs',I.target],['bu','Budget',I.bu],['files','Mes fichiers',I.file],['son','Musique',NOTE,REVSON.on?'En cours':'D’ambiance'],['set','Réglages',I.gear,'et synchro'],...nj?[]:[['theme',dark()?'Mode clair':'Mode sombre',I.sun]],...$('#revside')?[['ver','Version',I.swap,'Alpha '+window.REV_VERSION]]:[]];
  h.sheet('Plus',`${nj?'<div class="njb"></div>':''}<div class="mts more">${x.map(([k,n,ic,m],i)=>`<button class="mt" data-m="${k}"><span class="av" style="--b:${BGS[i]}">${ic}</span><span>${n}${m?`<small>${m}</small>`:''}</span></button>`).join('')}</div>
   <div class="qa"><button data-m="tx"><span class="ic">${I.plus}</span><span>Ajouter une dépense</span></button><button data-m="ex"><span class="ic">${I.cal}</span><span>Ajouter un contrôle</span></button></div>`,s=>{
    /* le vrai bouton jour / nuit, dans la feuille ; il est libéré quand elle se ferme */
    const nb=s.querySelector('.njb');if(nb){const w=REVNUIT.mount(nb,{h:150});if(w){const t=setInterval(()=>{if(!nb.offsetParent){clearInterval(t);w.free()}},1500)}}
    s.querySelectorAll('.more,.qa').forEach(b=>b.onclick=e=>{const k=e.target.closest('[data-m]')?.dataset.m;if(!k)return;
      if(k==='tx'){h.txSheet();return}if(k==='ex'){h.examSheet();return}if(k==='son'){REVSON.open();return}
      h.closeSheet();if(k==='theme'){const s=()=>REVUI.set({mode:dark()?'clair':'sombre'});setTimeout(()=>document.startViewTransition&&!RM()?document.startViewTransition(s):s(),230)}else if(k==='ver')$('#revside')?.shadowRoot?.querySelector('.t')?.click();else if(k==='bu')h.go('bu');else open([...NAV,...BOT].find(n=>n[0]===k)[3])})});
}
function mark(k,now){
  if(k==='en')k='co';   /* l'anglais est rangé dans Cours */
  if(!bar)return;mark.k=k;if(root.dataset.pg!==k){root.dataset.pg=k;const e=$('#dkel');e?.classList.remove('sm');clearTimeout(mark.t);mark.t=setTimeout(()=>e?.classList.add('sm'),2600)}let t=null;$$('.dki[data-n]',bar).forEach(b=>{if(b.dataset.n===k){b.setAttribute('aria-current','page');t=b}else b.removeAttribute('aria-current')});
  const pl=$('.plus',bar),mo=MOB();if(mo&&t&&!TEL[k]){pl.setAttribute('aria-current','page');t=pl}else pl.removeAttribute('aria-current');
  const p=$('.dkin',bar);p.style.opacity=t?1:0;if(!t)return;
  p.style.transition=now?'none':'';p.style.transform=mo?`translateX(${t.offsetLeft+t.offsetWidth/2}px)`:`translateY(${t.offsetTop}px)`;if(now){void p.offsetWidth;p.style.transition=''}
}

/* ================= cadres : les autres pages, gardées ouvertes ================= */
const FR=new Map();let fcur=null,want=null,ftok=0,box=null,lastIn=0;
const keyOf=x=>x.pathname.replace(/\/$/,'/index.html')+x.search,rel=x=>x.pathname.slice(new URL(BASE).pathname.length)+x.search+x.hash;
const nOf=x=>{const p=rel(x);return p.startsWith('partiels')?'part':p.startsWith('sport')?'sport':p.startsWith('objectifs')?'obj':/^(matieres|cours)/.test(p)?'co':p.startsWith('anglais')?'co':x.hash==='#fichiers'?'files':'set'};
function frame(url){
  const x=new URL(url,BASE),k=keyOf(x);let f=FR.get(k);if(f)return f;
  if(!box){box=document.createElement('div');box.id='dkfr';document.body.append(box)}
  const e=document.createElement('iframe');e.className='dkf';e.title='Page';e.tabIndex=-1;e.src=x.href;
  f={e,k,hash:x.hash,ready:false};f.ok=new Promise(r=>e.addEventListener('load',()=>{f.ready=true;try{f.e.contentDocument.documentElement.style.setProperty('--sab',sab()+'px')}catch(e){}r();if(fcur===f)try{f.e.contentWindow.REVVIS?.(true)}catch(e){}}));
  FR.set(k,f);box.append(e);
  /* on garde au plus 8 pages ouvertes : la plus ancienne fiche de matière est refermée */
  if(FR.size>(MOB()?6:8)){const o=[...FR.values()].find(o=>o!==f&&o!==fcur&&o!==want&&/matieres|jour|cours\//.test(o.k));if(o){o.e.remove();FR.delete(o.k)}}
  return f}
async function open(url,o={}){
  const x=new URL(url,BASE);
  if(o.from)for(const f of FR.values())if(f.e.contentWindow===o.from){FR.delete(f.k);const e=f.e;setTimeout(()=>e.remove());if(fcur===f)fcur=null}
  if(!x.href.startsWith(BASE)){location.href=x.href;return}
  const r=rel(x);
  if(/^(index\.html)?(#|$)/.test(r)){const t=x.hash.slice(1).replace('cours','co').replace('anglais','en');if(t.startsWith('p='))return open(x.hash.slice(3));__hub.go(['co','en','ma','bu'].includes(t)?t:'home');return}
  if(!on){location.href=x.href;return}
  const tok=++ftok;mark(nOf(x));bubOff();const f=want=frame(x.href),first=!f.ready,B=window.REVZO||!o.xy?null:bubble(x,o);
  /* pas encore prête : on reste sur l'écran actuel jusqu'à ce qu'elle le soit, donc jamais d'écran vide */
  if(first){bar.classList.add('wait');await Promise.race([f.ok,new Promise(r=>setTimeout(r,5000))]);bar.classList.remove('wait')}
  if(tok===ftok&&B)await B.full;
  if(tok!==ftok)return;
  const w=f.e.contentWindow;
  try{if(x.hash&&!(first&&f.hash===x.hash)){if(w.location.hash===x.hash)w.dispatchEvent(new HashChangeEvent('hashchange'));else w.location.replace(x.href)}}catch(e){}
  if(o.push!==false)history.pushState({u:r},'','#p='+r);
  const old=fcur;fcur=f;w.REVVIS?.(true);bars();
  const m=B?(trip(atU(x)),'bub'):trip(atU(x));
  if(old!==f){f.e.getAnimations().forEach(a=>a.cancel());f.e.classList.add('on');f.e.tabIndex=0;let T=110,out=null;
    if(window.REVZO&&!RM()&&!ua){T=REVZO.in(f.e,old?.e,o)}
    else if(m==='bub'){T=0;f.e.style.zIndex=22;if(old)old.e.style.zIndex=21}
    else if(!m)anim(f.e,[{opacity:0},{opacity:1}],{duration:110,easing:'ease-out'});
    else{T=m==='push'||m==='pop'?320:260;f.e.style.zIndex=m==='pop'?21:22;if(old)old.e.style.zIndex=m==='pop'?22:21;
      if(m==='push')anim(f.e,[{transform:'translateX(100%)'},{transform:'none'}],{duration:T,easing:EZ});
      else if(m==='pop'&&old){out=anim(old.e,[{transform:'none'},{transform:'translateX(100%)'}],{duration:T,easing:EZ,fill:'forwards'});anim(f.e,[{transform:'translateX(-22%)'},{transform:'none'}],{duration:T,easing:EZ})}
      else{   /* d'un onglet à l'autre : même fond, seul le contenu glisse, donc jamais deux pages l'une sur l'autre */
        T=0;const d=(m==='pop'?-1:m)*26,W=w.document;if(!w.REVA)anim(W.body,[{opacity:.25},{opacity:1}],{duration:240,easing:'ease-out'});
        if(!w.REVA)W.querySelectorAll('header,main>*,.hero,.wrap .seg,#vPlan,#vForm,.title,.days,.side,.lists').forEach(e=>anim(e,[{transform:`translateX(${d}px)`},{transform:'none'}],{duration:280,easing:EZ}))}}
    const end=()=>{if(old&&fcur!==old){hide(old);out?.cancel()}if(fcur)root.classList.add('fr')};T?setTimeout(end,T+10):end()}
  B?.show(w);
  try{document.title=w.document.title}catch(e){}
}
/* marge du bas de l'écran (iPhone) : un cadre ne la connaît pas toujours */
const sab=()=>{const i=document.createElement('i');i.style.cssText='position:fixed;height:env(safe-area-inset-bottom,0px)';document.body.append(i);const h=i.offsetHeight;i.remove();return h};
function hide(f){f.e.classList.remove('on');f.e.tabIndex=-1;try{f.e.contentWindow?.REVVIS?.(false)}catch(e){}}
function closeFrame(m){ftok++;bubOff();bar?.classList.remove('wait');if(!fcur)return;const f=fcur;fcur=null;bars();root.classList.remove('fr');document.title='Mes révisions';
  const a=window.REVZO&&!RM()&&!ua?REVZO.out(f.e):m==='pop'?anim(f.e,[{transform:'none'},{transform:'translateX(100%)'}],{duration:300,easing:EZ,fill:'forwards'}):m?null:anim(f.e,[{opacity:1},{opacity:0}],{duration:90,easing:'ease-out',fill:'forwards'});const end=()=>{a?.cancel();if(fcur!==f)hide(f)};a?a.onfinish=end:end()}
addEventListener('popstate',e=>{if(!on)return;ua=!!e.hasUAVisualTransition;setTimeout(()=>ua=false,60);const h=location.hash;if(h.startsWith('#p='))open(h.slice(3),{push:false});else if(fcur)__hub.go(h.slice(1)||'home')});
/* prépare les pages une par une, seulement quand on ne touche à rien */
for(const n of ['pointermove','pointerdown','wheel','keydown'])addEventListener(n,()=>lastIn=performance.now(),{passive:true});
const calm=()=>new Promise(r=>{const f=()=>{if(!on)return;performance.now()-lastIn>350&&!document.hidden?(window.requestIdleCallback||setTimeout)(r):setTimeout(f,150)};f()});
async function warm(){
  const A=window.__hub.acad();
  for(const k of ['co','bu','ma']){await calm();pre(k)}
  for(const u of [...(MOB()?['partiels/index.html','sport/index.html','objectifs/index.html']:['partiels/index.html','objectifs/index.html','reglages.html','sport/index.html','anglais/index.html']),...(A&&A.url(A.t).includes('jour')?['partiels/jour.html']:[])]){await calm();const f=frame(u);await f.ok;await new Promise(r=>setTimeout(r,200))}
  await calm();const m=[...document.querySelectorAll('.dk a[href]')].find(a=>/matieres\//.test(a.href)&&a.href.startsWith(BASE));if(m)frame(m.href);
  }

/* ================= bulle, vague et fin de journée (3.16) ================= */
const tapAt=(e,b)=>{if(e.clientX||e.clientY)return [e.clientX,e.clientY];const r=b.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]};
/* matière visée par une adresse : sa couleur et son signe */
function subjOf(x,inner){const u=rel(x);
  /* 3.29 : une tâche s'ouvre comme l'appli : fond vert et logo qui se dessine, puis le cours et les exercices arrivent */
  if(/^partiels\/jour\.html/.test(u)||!inner&&/^cours\/index\.html#t-/.test(u))return {t:1};if(!/^matieres\/index\.html\?s=/.test(u)&&(inner||!/^partiels\/index\.html#/.test(u)))return null;
  const s=__hub.subjects().find(s=>new URL(s.url,BASE).href===x.href)||__hub.subjects().find(s=>s.id===x.searchParams.get('s'));if(s)return {c:s.c,i:s.ic};
  const k=x.hash.slice(1);return PIC[k]?{c:PCOL[k],i:PIC[k]}:null}
/* un disque part du doigt jusqu'au coin le plus loin : seule son échelle change, donc aucun calcul de mise en page */
function disc(box,x,y,c,ms,ez){const R=Math.ceil(Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)))+4,d=document.createElement('i');
  d.className='bb1';d.style.cssText=`left:${x-R}px;top:${y-R}px;width:${2*R}px;height:${2*R}px;background:${c}`;box.append(d);return d.animate([{transform:'scale(.02)'},{transform:'none'}],{duration:ms,easing:ez,fill:'both'})}
let bub=null;
function bubOff(){bub?.remove();bub=null}
function bubble(x,o){
  if(RM())return null;const s=subjOf(x,!!o.win);if(!s)return null;let [X,Y]=o.xy;
  if(o.win)for(const f of FR.values())if(f.e.contentWindow===o.win){const r=f.e.getBoundingClientRect();X+=r.left;Y+=r.top}
  const b=bub=document.createElement('div');b.id='dkbub';if(s.t)b.className='tk';b.innerHTML=`<b>${s.t?LOGO:E(s.i)}</b>`;document.body.append(b);
  const a=disc(b,X,Y,s.t?'var(--tk)':`color-mix(in srgb,${s.c} ${dark()?46:62}%,${dark()?'#0b1714':'#fff'})`,270,'cubic-bezier(.45,.05,.55,1)');b.append(b.firstChild);
  anim(b.lastChild,[{opacity:0,transform:'scale(.5)'},{opacity:1,transform:'none'}],{duration:240,delay:70,easing:'cubic-bezier(.2,.9,.3,1.25)',fill:'both'});
  return {full:Promise.all([a.finished.catch(()=>{}),s.t?new Promise(r=>setTimeout(r,390)):0]),show(w){
    setTimeout(()=>{b.remove();if(bub===b)bub=null},1100);   /* sécurité : le voile ne reste jamais */
    requestAnimationFrame(()=>{if(bub!==b)return;try{w.REVIN?.()}catch(e){}if(!w.REVIN)anim(w.document.body,[{transform:'translateY(18px)'},{transform:'none'}],{duration:300,easing:EZ});
      anim(b.lastChild,[{opacity:1,transform:'none'},{opacity:0,transform:'scale(1.35)'}],{duration:170,easing:'ease-in',fill:'forwards'});b.style.pointerEvents='none';
      anim(b,[{opacity:1},{opacity:0}],{duration:s.t?170:210,easing:'ease-out',fill:'forwards'}).onfinish=()=>{b.remove();if(bub===b)bub=null}})}}
}
/* vague du minuteur : elle s'anime pendant le travail, se calme en pause, et ne calcule plus rien une fois posée ou hors de l'écran */
const wave=(()=>{let c=null,g,W=0,H=0,to=0,a=0,ph=0,raf=0,lt=0,col='',vis=true;
  const N=15,ro=new ResizeObserver(()=>{size();kick()}),io=new IntersectionObserver(l=>{vis=l[l.length-1].isIntersecting;kick()});
  function size(){const d=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;g=c.getContext('2d');g.setTransform(d,0,0,d,0,0)}
  function draw(){if(!W)return;g.clearRect(0,0,W,H);g.strokeStyle=col;g.lineWidth=1;const m=H/2,A=(H/2-2)*(.1+.9*a),st=Math.max(4,W/70);
    for(let i=0;i<N;i++){const u=i/(N-1)*2-1;g.globalAlpha=.16+.6*(1-Math.abs(u));g.beginPath();
      for(let x=0;x<=W+st;x+=st){const q=x/W,e=Math.sin(Math.PI*Math.min(1,q))**.7*(.68+.32*Math.sin(q*7.3-ph*.55));const y=m+1.2*A*e*(Math.sin(q*9+ph+u*.9)*.68+Math.sin(q*17-ph*1.4+u*1.6)*.32)*(.35+.65*u);x?g.lineTo(x,y):g.moveTo(x,y)}
      g.stroke()}g.globalAlpha=1}
  const go=()=>c?.isConnected&&vis&&!document.hidden&&!fcur&&shown==='home';
  function step(t){raf=0;if(!go()){lt=0;return}const dt=lt?Math.min(50,t-lt):16;lt=t;a+=(to-a)*(1-Math.exp(-dt/420));if(Math.abs(to-a)<.004)a=to;ph+=dt/1000*(.35+1.5*a);draw();if(to||a)raf=requestAnimationFrame(step);else lt=0}
  function kick(){if(!c||raf)return;if(RM()){a=to;draw();return}if(go()){if(to||a)raf=requestAnimationFrame(step);else draw()}}
  document.addEventListener('visibilitychange',()=>kick());
  return {set(e,v){if(e!==c){if(c){ro.unobserve(c);io.unobserve(c)}c=e;size();ro.observe(c);io.observe(c)}const n=getComputedStyle(c).color;if(n!==col){col=n;if(!raf)kick()}if(v!==to||!raf){to=v;kick()}},get on(){return !!raf},get a(){return a}}})();
/* dernière séance du jour cochée : une fois par jour, un toucher ferme tout de suite */
function fin(id,xy,win){
  const A=on&&window.__hub?.acad();if(!A||!A.today.length||A.today.some(x=>!x.ok)||!A.today.some(x=>x.id===id))return;
  try{if(localStorage.getItem('dk-fin')===A.t)return;localStorage.setItem('dk-fin',A.t)}catch(e){}
  let [X,Y]=xy;if(win)for(const f of FR.values())if(f.e.contentWindow===win){const r=f.e.getBoundingClientRect();X+=r.left;Y+=r.top}
  const n=A.today.length,b=document.createElement('div');$('#dkfin')?.remove();b.id='dkfin';b.setAttribute('role','status');
  b.innerHTML=`<div class="rg" aria-hidden="true">${'<i></i>'.repeat(6)}</div><div class="tx"><strong aria-label="Fini !">${[...'Fini'].map(c=>`<span aria-hidden="true">${c}</span>`).join('')}<span class="ex" aria-hidden="true"><u></u><i></i></span></strong><p>${n>1?`Tes ${n} séances du jour sont faites`:'Ta séance du jour est faite'} · ${PLAN2.hm(A.today.reduce((a,x)=>a+x.min,0))}</p></div>`;
  document.body.append(b);let out=false;
  const end=()=>{if(out)return;out=true;b.style.pointerEvents='none';const a=anim(b,[{opacity:1},{opacity:0}],{duration:260,easing:'ease-out',fill:'forwards'});a?a.onfinish=()=>b.remove():b.remove()};
  b.addEventListener('click',end);setTimeout(end,2600);
  if(RM()){b.classList.add('fx0');return}
  disc(b,X,Y,'var(--fb)',380,'cubic-bezier(.45,.05,.4,1)');b.prepend(b.lastChild);navigator.vibrate?.(18);
  $$('strong>span:not(.ex)',b).forEach((s,i)=>anim(s,[{opacity:0,transform:'translateY(70%) scale(.5)'},{opacity:1,transform:'none'}],{duration:620,delay:240+i*55,easing:SPR,fill:'backwards'}));
  anim($('.ex u',b),[{transform:'scaleY(0)'},{transform:'none'}],{duration:560,delay:480,easing:SPR,fill:'backwards'});
  anim($('.ex i',b),[{opacity:0,transform:'translateY(-46vh)'},{opacity:1,transform:'translateY(-45vh)',offset:.04},{transform:'none',offset:.55,easing:'ease-out'},{transform:'translateY(-34%)',easing:'ease-in'},{transform:'none'}],{duration:640,delay:430,easing:'cubic-bezier(.5,0,.9,.6)',fill:'backwards'});
  anim($('p',b),[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:380,delay:640,easing:EZ,fill:'backwards'});
  $$('.rg i',b).forEach((r,i)=>anim(r,[{opacity:0,transform:'scale(.1)'},{opacity:.9,offset:.2},{opacity:0,transform:'none'}],{duration:1500,delay:640+i*150,easing:'cubic-bezier(.15,.6,.3,1)',fill:'both'}));
}

/* ================= petites briques animées ================= */
const E=s=>window.__hub.esc(s);
/* chiffres qui roulent : <span data-roll="12,5 €"> */
const DG='0123456789'.split('').map(n=>`<b>${n}</b>`).join('');
function roll(el,txt,reset){
  txt=String(txt);const shape=txt.replace(/\d/g,'#');
  if(el.dataset.sh!==shape){el.dataset.sh=shape;el.classList.add('rl');el.setAttribute('role','text');
    el.innerHTML=[...txt].map(c=>/\d/.test(c)?`<span class="dg" aria-hidden="true"><i>${DG}</i></span>`:`<span aria-hidden="true">${c===' '||c==='\u202f'||c==='\u00a0'?'&nbsp;':E(c)}</span>`).join('');reset=true}
  el.setAttribute('aria-label',txt);
  const c=$$('.dg i',el),d=[...txt].filter(x=>/\d/.test(x));
  const put=()=>c.forEach((i,k)=>{i.style.transitionDelay=(k*.06)+'s';i.style.transform=`translateY(${-d[k]*10}%)`});
  if(reset&&!RM()){c.forEach(i=>{i.style.transition='none';i.style.transform='none'});void el.offsetWidth;c.forEach(i=>i.style.transition='')}
  el._put=put;return put;
}
function letters(parts){let n=0;return parts.map(([t,it])=>t.split(' ').map((w,j,a)=>`<span class="lt2${it?' it':''}">${[...w].map(c=>`<span style="--n:${n++}">${E(c)}</span>`).join('')}</span>${j<a.length-1?' ':''}`).join('')).join('')}
const H1=(parts)=>`<h1 aria-label="${E(parts.map(p=>p[0]).join(''))}"><span aria-hidden="true">${letters(parts)}</span></h1>`;
const pring=(p,r=30)=>`<svg class="pr" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${r}" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" data-off="${100-Math.max(0,Math.min(1,p))*100}"${p>0?'':' opacity="0"'}/></svg>`;
/* valeurs finales des barres et anneaux : posées après l'entrée, pour qu'elles grandissent */
function fill(v){$$('[data-v]',v).forEach(i=>i.style.setProperty('--v',i.dataset.v));$$('[data-off]',v).forEach(c=>c.style.strokeDashoffset=c.dataset.off);$$('.rl',v).forEach(e=>e._put?.())}
/* entrée : la première fois, une courte cascade ; ensuite l'écran est affiché tout de suite, avec un simple fondu.
   Tout est lisible dès la première image : rien ne part d'une opacité nulle au-delà de 0,15 s. */
const seen=new Set();
function enter(v,wait=0){if(window.REVA?.enter(v,wait,fill,mv,!!fcur)){seen.add(v.id);return}
  if(RM()){fill(v);return}
  const k=v.id;if(MOB()&&wait){fill(v);[...v.children].slice(0,5).forEach((c,i)=>anim(c,[{transform:`translateY(${50+i*22}px)`},{transform:'none'}],{duration:620,delay:wait+40,easing:EZ,fill:'backwards'}));return}
  if(MOB()){fill(v);const x=mv==='push'?'34%':mv==='pop'?'-22%':mv*26+'px';anim(v,mv==='pop'&&fcur?[{transform:`translateX(${x})`},{transform:'none'}]:[{opacity:.25,transform:`translateX(${x})`},{opacity:1,transform:'none'}],{duration:mv?280:180,easing:EZ});return}
  if(seen.has(k)){fill(v);anim(v,[{opacity:.35,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:170,easing:'cubic-bezier(.2,.8,.2,1)'});return}
  seen.add(k);
  $$('[data-in]',v).filter(e=>e.offsetParent).forEach((c,i)=>anim(c,[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:wait?520:260,delay:wait+Math.min(i,8)*(wait?34:14),easing:wait?SPR:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}));
  if(!wait){fill(v);return}
  $$('h1 .lt2 span',v).forEach(s=>anim(s,[{opacity:0,transform:'translateY(70%) rotate(14deg)'},{opacity:1,transform:'none'}],{duration:480,delay:wait+60+(+s.style.getPropertyValue('--n'))*12,easing:SPR,fill:'backwards'}));
  /* à l'ouverture de l'appli seulement : barres et chiffres partent de zéro */
  const z=$$('[data-v],[data-off],.rl .dg i',v);z.forEach(i=>{i.style.transition='none';if(i.dataset.v)i.style.setProperty('--v',0);else if(i.dataset.off)i.style.strokeDashoffset=100;else i.style.transform='none'});
  void v.offsetWidth;z.forEach(i=>i.style.transition='');setTimeout(()=>fill(v),wait+120);
}
/* écran déjà construit : on le montre d'abord, ses chiffres sont mis à jour juste après */
function later(k,draw){const v=$('#dk-'+k);if(!on||!v||!seen.has('dk-'+k))return false;shown=k;enter(v,0);
  requestAnimationFrame(()=>setTimeout(()=>{if(__hub.cur()===k)draw()},MOB()&&!RM()?290:0));return true}
/* construit un écran à l'avance, pendant qu'on ne touche à rien */
function pre(k){const v=view(k);if(v.firstElementChild)return;PAINT[k](v);adopt(k,v);fill(v);seen.add('dk-'+k)}
/* téléphone : le sens du mouvement. Onglets : de gauche à droite comme dans la barre ; une page ouverte depuis une liste arrive par la droite, et repart par là */
const EZ='cubic-bezier(.22,.9,.24,1)',TI=['home','co','part','sport','ma'],ix=k=>{const i=TI.indexOf(k);return i<0?5:i};
let pos={i:0,d:0},mv=0,ua=false;
const at=k=>({i:ix(k==='en'?'co':k),d:k==='en'?1:0}),atU=x=>({i:ix(nOf(x)),d:/^(matieres|cours|anglais|partiels\/jour)/.test(rel(x))?(rel(x).startsWith('anglais')?2:1):0});
const trip=n=>{const o=pos;pos=n;return !MOB()||ua?0:n.d>o.d?'push':n.d<o.d?'pop':Math.sign(n.i-o.i)};
/* change d'écran : immédiat */
let shown=null;
function go(t,commit){shown=null;mark(t);mv=trip(at(t));if(fcur&&location.hash.startsWith('#p='))history.pushState(null,'','#'+t);commit();closeFrame(mv);mv=0}
/* n'écrit dans la page que si le contenu a changé */
const last=new WeakMap();
const html=(el,s)=>{if(!el||last.get(el)===s)return false;last.set(el,s);el.innerHTML=s;return true};

/* ================= accueil ================= */
const BGS=['#a9efd6','#ffd0b5','#cdebc0','#c3e0f5','#f6e3a8','#dcd3f7'];
let period=7,wkOff=0,selDay=null,ntab='ex',flt='all';
const cap=s=>s[0].toUpperCase()+s.slice(1);
function days(n){const h=__hub,log=h.efe().log||{},f=h.H().focus,A=h.acts(),o=[];for(let i=n-1;i>=0;i--){const x=new Date();x.setDate(x.getDate()-i);const k=h.day(x);o.push({k,x,c:(log[k]||0)+(A[k]?.c||0),m:(f[k]||0)+(A[k]?.m||0),td:!i})}return o}
function vocab(){const h=__hub,p=h.efe().p||{},tot=h.VOC.length||1,m=h.VOC.filter(w=>(p[w.id]?.b??-1)>=3).length,s=h.VOC.filter(w=>p[w.id]).length;return {tot,m,c:Math.max(0,s-m),n:tot-Math.max(s,m)}}
function sets(){const h=__hub,p=h.efe().p||{};return (window.SETS||[]).map((s,i)=>{const W=h.VOC.filter(w=>w.set===s.k),m=W.filter(w=>(p[w.id]?.b??-1)>=3).length;return {k:s.k,i,n:s.n.replace(/^Set \d+ · /,''),tot:W.length,m,r:W.length?m/W.length:0}})}
function homeSkel(){
  return `<div class="hm">
   <header class="hero2 dbn" data-in><div style="min-width:0">${H1([['Un peu '],['chaque jour',1],[', ça paie']])}<div class="ln"><p id="d-hi"></p><a class="dbtn o" id="d-cta"></a></div></div><div class="rt"><div class="days" id="d-days" role="img"></div><span class="dd" id="d-str"></span></div></header>
   <section class="dc mday" id="m-day" data-in></section><section class="dc" id="m-mo" data-in></section><div class="mqk" id="m-qk"></div><div class="mpg" id="m-pg" data-in></div><div class="bnt" id="m-bn"></div><button class="mmore" data-x="mo"></button>
   <div class="r2">
    <section class="dc" data-in><div class="dhead"><h2>Mes espaces</h2></div><div class="mts" id="d-mts"></div></section>
    <section class="dc" data-in><div class="voc"><h2 style="font-size:1rem;font-weight:500"><span id="d-vt"></span> <a id="d-vl" class="dic" aria-label="Voir le planning">${I.up}</a></h2><div class="dbig"><span id="d-vm"></span><small id="d-vs"></small></div><div class="sg" id="d-sg"></div></div></section>
    <section class="dc" data-in><h2 style="font-size:1rem;font-weight:500">Aujourd'hui</h2><div class="pls" id="d-pls"></div></section>
   </div>
   <div class="r3">
    <section class="dc stt" data-in><div class="dhead"><h2>Mon travail</h2><div class="segd" id="d-per"><button data-p="7">Semaine</button><button data-p="30">Mois</button></div></div>
     <div class="cnt"><span id="d-tc"></span><u></u><span id="d-tm"></span><small>cartes · minutes</small></div><div class="stripe" title="Objectif : 20 cartes par jour"><span class="fillx" id="d-st" data-v="0"></span></div><div class="wkb" id="d-wk"></div><div class="lgd"><span style="--c:var(--g)">Cartes</span><span style="--c:var(--org)">Minutes</span></div></section>
    <div class="rr"><section class="dc dark tmr" data-in id="d-tm2"></section><section class="dc avm" data-in id="d-av"></section></div>
   </div></div>
  <aside class="rc">
   <section data-in data-flat><div class="dhead"><h2 class="mo" id="d-mo"></h2><div class="arr"><button class="dic" data-w="-1" aria-label="Semaine précédente">${I.l}</button><button class="dic" data-w="1" aria-label="Semaine suivante">${I.r}</button></div></div><div class="wks" id="d-wks"></div><p class="dinf" id="d-inf"></p></section>
   <section data-in data-flat><div class="dhead"><h2 id="d-tt"></h2><button class="elx" data-x="elan">Pas motivé ?</button></div><div class="ths" id="d-ths"></div></section>
   <section class="ntf" data-in data-flat><div class="dhead"><h2 id="d-nh">Échéances et dépenses</h2><button class="dic" id="d-add" aria-label="Ajouter">${I.plus}</button></div><div class="tbs" role="tablist" id="d-tbs"></div><div class="nl" id="d-nl"></div></section>
  </aside>`}
const S1=n=>n>1?'s':'';
/* accueil du téléphone : ce qu'il y a à faire, à cocher ; quatre raccourcis ; le reste derrière « Voir plus » */
function pMob(v,o){
  const h=__hub,{A,td,lf,sd,sn,SP,os,n,me}=o,row=(ck,on,u,t,s,x='',sy='',col='',cz='')=>`<div class="se${on?' ok':''}">${ck?`<button class="ckb" ${ck} aria-pressed="${on}" aria-label="Fait : ${E(t)}">${I.check}</button>`:`<span class="ckb i${on?' on':''}">${x}</span>`}<a href="${u}"><b>${E(t)}</b><small>${E(s)}</small></a>${cz?`<a class="cz" href="cours/index.html#t-${cz}" aria-label="Cours condensé : ${E(t)}">Cours</a>`:''}${sy?`<a class="sy" href="${u}" tabindex="-1" aria-hidden="true" style="--c:${col}">${sy}</a>`:''}</div>`;
  const l=td.map(x=>row(`data-ck="${x.id}"`,x.ok,A.url(A.t),h.sname(x.sid)+' · '+PLAN2.hm(x.min)+(x.ex?' · exo':''),x.t,'',E(PIC[x.sid]||'◆'),PCOL[x.sid]||'#7a3592',window.COURST?.[x.id]&&!x.ok?x.id:''));
  if(SP?.KINDS[sn?.kind]||sd)l.push(row('',sd,'sport/index.html',sd?'Sport : fait':'Sport · '+Math.round(SP.total(sn.kind)/60)+' min',sd?'Bravo':SP.KINDS[sn.kind].n,sd?I.check:I.sport,SP.KINDS[sn?.kind]?`<img src="../sport/img/${SP.KINDS[sn.kind].ex[0]}.webp" alt="" decoding="async">`:'','#ff9a6b'));
  if(os?.n)l.push(row('',os.k===os.n,'objectifs/index.html',`Objectifs · ${os.k} / ${os.n}`,os.k===os.n?'Tout est fait':'Touche pour les cocher',os.k===os.n?I.check:I.target));
  html($('#m-day'),`<div class="dhead"><h2>Aujourd'hui</h2>${td.length?`<span class="chipg">${td.length-lf.length} / ${td.length}</span>`:''}</div><div class="nl2">${l.join('')||'<p class="dsub">Rien de prévu, profite.</p>'}</div><div class="ml2">${A?.late.length?`<a class="mlt" href="partiels/index.html">${A.late.length>9?'Séances':A.late.length} à rattraper</a>`:''}<button class="mlt el" data-x="elan">Pas motivé ?</button></div>`);
  html($('#m-qk'),[['href="partiels/index.html#methodes"',I.pen,'Formulaire',0],['data-x="tm"',I.clock,'Minuteur',1],['data-x="tx"',I.plus,'Dépense',5],['href="objectifs/index.html"',I.target,'Objectifs',2]].map(([a,ic,t,i])=>`<${a[0]==='h'?'a':'button'} class="mt" ${a}><span class="av" style="--b:${BGS[i]}">${ic}</span><span>${t}</span></${a[0]==='h'?'a':'button'}>`).join(''));
  /* avertissement : la bêta est en pause ; en grand tant qu'il n'est pas lu, puis une ligne */
  let lu=0;try{lu=+localStorage.getItem('dk-alpha')||0}catch(e){}
  const bn=$('#m-bn'),im=window.REVINTRO?.carte()||'';bn.classList.toggle('ok',!!lu&&!im);
  html(bn,im?im:lu?'<p>Version alpha : un essai, avec plus d’animations. <button data-x="cur">Version actuelle</button></p>'
   :'<div><b>Tu es sur la version alpha</b><p>C’est la bêta avec plus d’animations, pour essayer. Touche « Accueil » quand tu y es déjà pour revoir l’écran se construire.</p></div><div class="bb"><button data-x="cur">Version actuelle</button><button class="go" data-x="pau">Compris</button></div>');
  /* progression : partiels et sport */
  const pg=SP?.progress?.(),tile=(u,ic,b,t,k,n,s,p)=>`<a class="dc pgt" href="${u}"><span class="hd"><span class="av" style="--b:${b}">${ic}</span>${t}</span><span class="nb"><b>${k}</b> / ${n}</span><span class="track"><span class="fillx" data-v="${Math.max(0,Math.min(1,p))}"></span></span><small>${s}</small></a>`;
  html($('#m-pg'),(A?tile('partiels/index.html',I.cal,BGS[1],'Partiels',A.k,A.n+' séances',A.next?(A.next.n?`1er examen dans ${A.next.n} jour${S1(A.next.n)}`:'Examen aujourd\'hui'):'Dernière ligne droite',A.k/A.n):'')
   +(pg?tile('sport/index.html',I.sport,BGS[3],'Sport',Math.round(pg.pts),pg.goalPts+' points',sd?'Séance du jour faite':pg.pts?'Continue, ça monte':'Ta première séance t\'attend',pg.pts/pg.goalPts):''));
  moTx(v);window.REVMOIS?.card();if(h.timer().run)v.classList.add('tm');
}
const moTx=v=>{const o=v.classList.contains('mo');$$('.mmore',v).forEach(b=>{html(b,(o?'Voir moins':v.id==='dk-home'?MOB()?'Calendrier, statistiques…':'Tout le tableau de bord':'Voir le détail')+I.r);b.setAttribute('aria-expanded',o)})};
function pHome(v){
  const full=v.classList.contains('mo');
  const h=__hub,H=h.H(),A=h.acad(),n=h.acts()[h.day()]?.c||0,m=h.monthStats(h.ym()),SP=window.SPORT,O=window.OBJ,os=O?.score(O.today());
  const D4=days(400),lg={};D4.forEach(d=>{if(d.c||d.m)lg[d.k]=1});const k=h.streakOf(lg),d7=D4.slice(-7);
  const td=A?.today||[],lf=td.filter(x=>!x.ok),nm=l=>[...new Set(l.map(x=>h.sname(x.sid)))],hr=new Date().getHours(),mn=l=>l.reduce((a,x)=>a+x.min,0);
  const me=h.nextExam(),jx=me&&!me.sid?(me.n?`Contrôle dans ${me.n} jour${S1(me.n)} : ${me.name}.`:`Contrôle aujourd'hui : ${me.name}.`):A?.next?(A.next.n===0?`Partiel aujourd'hui : ${A.next.name}, ${A.next.h}.`:`Premier partiel dans ${A.next.n} jour${S1(A.next.n)}.`):'';
  $('#d-hi').textContent=(hr<5||hr>=18?'Bonsoir. ':'Bonjour. ')+(!A?'Une fiche ou quelques cartes, et c\'est bon.':A.rest?'Repos aujourd\'hui, profite.':lf.length?MOB()||!full?`${lf.length} séance${S1(lf.length)}, ${PLAN2.hm(mn(lf))}.`:`${lf.length} séance${S1(lf.length)}, ${PLAN2.hm(mn(lf))} : ${nm(lf).join(', ')}.`:td.length?'Tes séances du jour sont faites, bravo.':'Pas de séance prévue aujourd\'hui.')+(jx?' '+jx:'');
  const cta=$('#d-cta'),ex=lf.length&&A.url(A.t);cta.href=ex||'index.html#co';html(cta,ex?I.play+(ex.includes('jour')?'Exercices du jour':'Voir le planning'):I.book+'Réviser mes cours');
  html($('#d-days'),d7.map(d=>`<span class="${d.c||d.m?'on':''}" title="${d.x.toLocaleDateString('fr-FR',{weekday:'long'})}">${d.x.toLocaleDateString('fr-FR',{weekday:'narrow'})}</span>`).join(''));
  $('#d-days').setAttribute('aria-label',`${d7.filter(d=>d.c||d.m).length} jours travaillés sur les 7 derniers`);
  $('#d-str').textContent=k?`${k} jour${k>1?'s':''} de suite`:'Commence ta série';
  const sn=SP?.next(),sd=SP?.logs().some(l=>l.d===h.day()),cn=h.subjects().reduce((a,x)=>a+x.p.due,0);
  /* accueil simple : la journée, et c'est tout ; le tableau de bord complet est derrière le bouton du bas */
  pMob(v,{A,td,lf,sd,sn,SP,os,n,me});if(!full){pTimer(true);if(!MOB())pCal();return}
  html($('#d-mts'),[['co','#co','Cours',cn+' cartes à revoir',I.book,0],['','partiels/index.html','Partiels',A?.next?'J-'+A.next.n:A?'En cours':'Terminés',I.cal,A?A.k/A.n:0],['','objectifs/index.html','Objectifs',os?.n?os.k+' / '+os.n+' faits':'À fixer',I.target,os?.pct/100||0],
    ['','sport/index.html','Sport',sd?'Fait aujourd\'hui':SP?.KINDS[sn?.kind]?Math.round(SP.total(sn.kind)/60)+' min':'Repos',I.sport,sd?1:0],['ma','#ma','Calculatrice','et formulaire',I.ma,0],['bu','#bu','Budget',m.budget?h.eur0(m.budget-m.spent):m.spent?h.eur0(m.spent):'À définir',I.bu,m.budget?Math.max(0,1-m.spent/m.budget):0]]
    .map(([g,u,t,s,ic,p],i)=>`<a class="mt" href="${u}"${g?` data-go="${g}"`:''}><span class="av" style="--b:${BGS[i]}">${pring(p)}${ic}</span><span>${t}<small>${s}</small></span></a>`).join(''));
  const V=A?['Partiels','partiels/index.html',A.k,`séance${S1(A.k)} faite${S1(A.k)} sur ${A.n}`,A.n,[['Faites',A.k,'var(--g)'],['À venir',A.n-A.k-A.late.length,'var(--g2)'],['À rattraper',A.late.length,'var(--org)']]]:(()=>{const q=h.subjects(),t=q.reduce((a,x)=>a+x.p.n,0)||1,u=q.reduce((a,x)=>a+x.p.due,0);return ['Cartes de cours','index.html#co',t-u,`cartes à jour sur ${t}`,t,[['À jour',t-u,'var(--g)'],['À revoir',u,'var(--org)']]]})();
  $('#d-vt').textContent=V[0];$('#d-vl').href=V[1];roll($('#d-vm'),V[2]);$('#d-vs').textContent=V[3];
  html($('#d-sg'),V[5].map(([t,x,c])=>`<span style="--f:${Math.max(.2,x/V[4])};--c:${c}"><em>${t}</em><span class="track"><span class="fillx" data-v="1"></span></span><b>${A?x:Math.round(x/V[4]*100)+' %'}</b></span>`).join(''));
  html($('#d-pls'),[['Séances',td.length?td.length-lf.length+'/'+td.length:'–',td.length?1-lf.length/td.length:0,'m'],['Objectifs',os?.n?os.k+'/'+os.n:'–',os?.n?os.k/os.n:0,''],['Cartes',n+'/20',n/20,'']].map(([t,x,p,c])=>`<div class="pl ${c}"><b>${x}</b><span class="track"><span class="filly" data-v="${Math.min(1,p)}"></span></span><span>${t}</span></div>`).join(''));
  pStat();pTimer(true);pAv();pCal();
  /* à faire : les séances du jour (sinon les prochaines), puis sport et cartes */
  const T=lf.length?lf.map(x=>[x,A.t]):A?.ahead?A.ahead.l.map(x=>[x,A.ahead.d]):[],soon=!lf.length&&T.length;
  $('#d-tt').textContent=soon?'Prochaines séances':'À faire aujourd\'hui';
  const th=(u,im,tg,t,s,g)=>`<a class="th" href="${u}"${g?` data-go="${g}"`:''}><span class="im">${im}<span class="tag">${E(tg)}</span></span><b>${E(t)}</b><small>${E(s)}</small></a>`,im=n=>`<img src="${n}" alt="" decoding="async">`;
  html($('#d-ths'),T.map(([x,d])=>th(A.url(d),`<span class="bigi" style="--c:${PCOL[x.sid]||'#7a3592'}">${E(PIC[x.sid]||'◆')}</span>`,PLAN2.hm(x.min)+(x.ex?' · exo':''),h.sname(x.sid),(soon?cap(h.parseDay(d).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric'}))+' · ':'')+x.t)).join('')
    +(SP?.KINDS[sn?.kind]&&!sd?th('sport/index.html',`<span class="spi">${im('../sport/img/'+SP.KINDS[sn.kind].ex[0]+'.webp')}</span>`,Math.round(SP.total(sn.kind)/60)+' min','Sport : '+SP.KINDS[sn.kind].n,'Sans matériel'):'')
    +th('#bu',im('img/3d-bu.webp'),'Budget','Mon budget du mois',m.budget?h.eur0(m.spent)+' sur '+h.eur0(m.budget):'À définir','bu')+th('reglages.html#fichiers',im('img/3d-files.webp'),'Cours','Mes fichiers','PDF, photos, cours'));
  [...$('#d-ths').children].forEach((e,i)=>e.hidden=i>5);   /* deux rangées ; budget et fichiers sont aussi dans la barre */
  pNotes();
}
function pStat(){
  const D=days(period),tc=D.reduce((a,d)=>a+d.c,0),tm=D.reduce((a,d)=>a+d.m,0),mc=Math.max(20,...D.map(d=>d.c)),mm=Math.max(50,...D.map(d=>d.m));
  $$('#d-per button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.p===period));
  roll($('#d-tc'),String(tc).padStart(2,'0'));roll($('#d-tm'),String(tm).padStart(2,'0'));$('#d-st').dataset.v=Math.min(1,tc/(20*period));
  $('#d-wk').classList.toggle('m30',period===30);
  html($('#d-wk'),D.map(d=>`<div class="c${d.td?' td':''}"><span class="tp">${d.x.toLocaleDateString('fr-FR',{day:'numeric',month:'short'})} : ${d.c} cartes, ${d.m} min</span><div class="bb"><span class="track"><span class="filly" data-v="${d.c/mc}"></span></span><span class="track"><span class="filly" data-v="${d.m/mm}"></span></span></div><small>${period===7?d.x.toLocaleDateString('fr-FR',{weekday:'short'}).replace('.',''):d.x.getDate()}</small></div>`).join(''));
}
function pTimer(full){
  const h=__hub,b=$('#d-tm2');if(!b||!h)return;const t=h.timer(),lf=t.left,tot=t.len*60,tx=h.fmtT(lf);
  const key=[t.run,t.mode,t.len].join();
  if(!b.firstChild)b.innerHTML='<div class="tw"></div><canvas class="wv" aria-hidden="true"></canvas>';
  if(full||b._k!==key){b._k=key;
    html(b.firstChild,`<div class="pp"><button class="go2" data-t="go" aria-label="${t.run?'Mettre en pause':'Démarrer le minuteur'}"><svg class="pr" viewBox="0 0 64 64" aria-hidden="true"><circle id="d-tr" cx="32" cy="32" r="30" pathLength="100" stroke-dasharray="100"/></svg>${t.run?I.pause:I.play}</button><div class="tt3"><span id="d-tf"></span><small>${t.mode==='pause'?'Pause':'Travail'}${t.run?' en cours':''}</small></div>
     <div class="ln2">${t.mode==='focus'&&!t.run?[15,25,45,60].map(l=>`<button data-l="${l}" aria-pressed="${l===t.len}" aria-label="${l} minutes">${l}</button>`).join(''):''}<button data-t="reset" aria-label="Remettre à zéro">${I.reset}</button></div></div>`)}
  const f=$('#d-tf');if(f.textContent!==tx)f.textContent=tx;$('#d-tr').style.strokeDashoffset=100-lf/tot*100;wave.set(b.lastChild,t.run?t.mode==='focus'?1:.45:0);
}
/* avancée dans chaque matière */
function pAv(){html($('#d-av'),`<div class="dhead"><h2>Mes matières</h2></div><div class="clx">${__hub.subjects().map(x=>{const p=x.tot?x.k/x.tot:x.p.pct/100;return `<a href="${x.url}"><span class="n">${E(x.ic)}</span><span class="w"><span>${E(x.n)}</span><span>${x.tot?x.k+'/'+x.tot:Math.round(p*100)+' %'}</span></span><span class="track"><span class="fillx" data-v="${p}"></span></span></a>`}).join('')}</div>`)}
function pWord(){
  const h=__hub,w=h.VOC[h.wordIdx()],b=$('#d-wd');if(!b)return;if(!w){b.hidden=true;return}
  const s=(window.SETS||[]).find(x=>x.k===w.set),sh=h.wShow(),hd=!!h.efe().hard?.[w.id]?.v,ex=String(w.ex||'').replace(/\{([^}]*)\}/g,'\u0001$1\u0002');
  if(html(b,`<div class="lft"><span class="sq">Aa</span><b>Mot du jour</b><button data-x="say">${I.spk}Écouter</button><button data-x="star" aria-pressed="${hd}">${I.star.replace('<svg',hd?'<svg fill="currentColor"':'<svg')}${hd?'Difficile':'Marquer difficile'}</button><button data-x="next">${I.r}Un autre</button></div>
   <div class="rgt"><h3>${E(w.en)}</h3><p class="dsub">${E(({v:'Verbe',n:'Nom',adj:'Adjectif',adv:'Adverbe'})[w.pos]||'')}${s?' · '+E(s.n.replace(/^Set \d+ · /,'')):''}</p>${sh?`<p>${E(w.def)}</p><p class="dsub">${E(w.fr)}</p><i>${E(ex).replace(/\u0001/g,'<b>').replace(/\u0002/g,'</b>')}</i>`:`<p class="dsub">Essaie de retrouver le sens avant de regarder.</p><div class="bt2"><button class="dbtn" data-x="show">Voir la définition</button></div>`}</div>`)&&b._on)$$('.rgt>*',b).forEach((e,i)=>anim(e,[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:520,delay:i*50,easing:SPR,fill:'backwards'}));
  b._on=true;
}
function pCal(dir){
  const h=__hub,dm={},exs=h.exams(),t=h.day(),A=h.acad(),pk=A?PLAN2.load().k:{},pl=d=>A?PLAN2.shown(pk,d):[];days(60).forEach(d=>dm[d.k]=d);selDay=selDay||t;
  const mo=new Date();mo.setDate(mo.getDate()-(mo.getDay()+6)%7+wkOff*7);const D=[...Array(7)].map((_,i)=>{const x=new Date(mo);x.setDate(mo.getDate()+i);return x});
  $('#d-mo').textContent=D[3].toLocaleDateString('fr-FR',{month:'long',year:'numeric'});
  if(html($('#d-wks'),D.map(x=>{const k=h.day(x),e=exs.some(y=>y.date===k);return `<button data-d="${k}" class="${k===t?'now':''}" aria-pressed="${k===selDay}" aria-label="${x.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})}"><span>${cap(x.toLocaleDateString('fr-FR',{weekday:'short'}).replace('.',''))}</span><b>${x.getDate()}</b><span class="dots">${dm[k]?.c||dm[k]?.m?'<i></i>':''}${pl(k).length?'<i class="w"></i>':''}${e?'<i class="e"></i>':''}</span></button>`}).join(''))&&dir)
    $$('#d-wks button').forEach((b,i)=>anim(b,[{opacity:0,transform:`translateX(${dir*26}px)`},{opacity:1,transform:'none'}],{duration:560,delay:(dir>0?i:6-i)*22,easing:SPR,fill:'backwards'}));
  const x=h.parseDay(selDay),e=exs.filter(y=>y.date===selDay).map(y=>y.name);
  const P=pl(selDay),W=dm[selDay]||{c:0,m:0};$('#d-inf').textContent=cap(x.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}))+' : '+(e.length?'examen, '+e.join(', '):selDay>=t?(P.length?`${P.length} séance${S1(P.length)}, ${PLAN2.hm(P.reduce((a,x)=>a+x.min,0))} (${[...new Set(P.map(x=>h.sname(x.sid)))].join(', ')})`:PLAN2?.day(selDay)?.rest?'repos':'rien de prévu'):`${W.c} cartes, ${W.m} min de travail`);
}
function pNotes(sw){
  const h=__hub,H=h.H(),up=h.exams().filter(e=>e.n>=0),tx=Object.values(H.tx).sort((a,b)=>b.date.localeCompare(a.date)||(b.u||0)-(a.u||0)).slice(0,12),gl=Object.values(H.goals);
  html($('#d-tbs'),[['ex','Contrôles'],['tx','Dépenses'],['gl','Cagnottes']].map(([k,n])=>`<button role="tab" data-nt="${k}" aria-selected="${k===ntab}">${n}</button>`).join(''));
  const d=s=>h.parseDay(s).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
  const row=(a,i,t,s,p,c='')=>`<button class="nr" ${a}><span class="i">${i}</span><span class="t"><b>${E(t)}</b><small>${E(s)}</small></span><span class="p ${c}">${p}</span></button>`;
  const none=(t,b)=>`<div class="nr0">${t}<button class="dbtn" data-x="add">${I.plus}${b}</button></div>`;
  if(html($('#d-nl'),ntab==='ex'?(up.length?up.map(e=>row(`data-ex="${E(e.id)}"`,e.sid?PIC[e.sid]:e.subj==='Maths'?'π':e.subj==='Anglais'?'EN':I.pen,e.name,cap(d(e.date))+(e.h?', '+e.h:''),e.n===0?'Aujourd\'hui':'J-'+e.n,e.n<=3?'h':'')).join(''):none('Aucun contrôle prévu. Ajoute tes dates pour voir le compte à rebours.','Ajouter un contrôle'))
    :ntab==='tx'?(tx.length?tx.map(t=>{const c=h.catOf(t.cat);return row(`data-tx="${E(t.id)}"`,c[2],t.note||c[1],cap(d(t.date)),(t.type==='in'?'+':'−')+h.eur(t.amount))}).join(''):none('Pas encore de dépense notée.','Ajouter une dépense'))
    :(gl.length?gl.map(g=>row(`data-gl="${E(g.id)}"`,g.e||'💰',g.name,h.eur0(g.saved||0)+' sur '+h.eur0(g.target),Math.round(Math.min(100,(g.saved||0)/g.target*100))+' %')).join(''):none('Mets de côté pour un projet : vacances, ordi, permis…','Créer une cagnotte')))&&sw)
    $$('#d-nl>*').forEach((e,i)=>anim(e,[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:560,delay:i*45,easing:SPR,fill:'backwards'}));
}

/* ================= cours ================= */
const PCOL={methodes:'#2f6df0',fourier:'#8f3fd0',bdd:'#c97a00',python:'#23864a',structures:'#c22439',optimisation:'#0f7f91',marches:'#8f7316',eco:'#1d7d50',all:'#7a3592'},PIC={methodes:'y′',fourier:'ℱ',bdd:'BDD',python:'Py',structures:'Δ',optimisation:'∇',marches:'€',eco:'♻',all:'↪'};
function pCo(v){
  const h=__hub,A=h.acad(),su=h.subjects(),nf=su.reduce((a,x)=>a+x.nf,0),nc=su.reduce((a,x)=>a+x.p.n,0);
  if(!$('.ph',v))v.innerHTML=`<div class="ph"><div>${H1([['Mes '],['cours',1]])}<p id="c-s"></p></div><div class="ac"><a class="dbtn s" href="partiels/index.html#methodes">${I.pen}Formulaire</a><a class="dbtn s" href="partiels/index.html">${I.cal}Planning</a><a class="dbtn k" href="cours/index.html#tous">${I.book}Cours condensés</a></div></div>
   <div class="eng co"><div class="gd" id="c-g"></div><div class="col2 cw2"><section class="dc" data-in data-flat id="c-dc"><div class="dhead"><h2 id="c-dt"></h2><span class="chipg" id="c-dn"></span></div><div class="nl2" id="c-d"></div></section><section class="dc" data-in data-flat id="c-ec"><h2>Examens</h2><div class="clx" id="c-e"></div></section></div></div>`;
  $('#c-s').textContent=`${nf} fiches, ${nc} cartes`+(A?`, ${A.n} séances planifiées`:'')+(A?.next?`. Premier partiel dans ${A.next.n} jour${S1(A.next.n)}.`:'.');
  html($('#c-g'),su.map(x=>`<a class="gc" data-in data-flat href="${x.url}"><span class="im" style="--b:linear-gradient(150deg,color-mix(in srgb,${x.c} 34%,#fff),color-mix(in srgb,${x.c} 62%,#fff))"><span class="sq">${E(x.ic)}</span>${x.j!=null&&x.j>=0?`<span class="tag">${x.j?'J-'+x.j:'Aujourd\'hui'}</span>`:''}</span><b>${E(x.n)}</b><span class="ft">${E(h.sTxt(x))}${x.tot?`<br>${x.k} / ${x.tot} séances de révision`:''}<span class="track"><span class="fillx" data-v="${x.tot?x.k/x.tot:x.p.pct/100}"></span></span></span></a>`).join('')
   +`<a class="gc" data-in data-flat href="#en" data-go="en"><span class="im" style="--b:linear-gradient(150deg,light-dark(#e8f3ee,#1c3a33),light-dark(#cfe2da,#132a25))"><img src="img/3d-en.webp" alt="" decoding="async"></span><b>Anglais</b><span class="ft">15 étapes · ${h.VOC.length} mots<br>Prêt à ${h.ready()} %<span class="track"><span class="fillx" data-v="${h.ready()/100}"></span></span></span></a>`);
  $('#c-dc').hidden=$('#c-ec').hidden=!A;if(!A)return;
  const L=A.today,k=L.filter(x=>x.ok).length;$('#c-dt').textContent='Aujourd\'hui';$('#c-dn').textContent=A.rest?'Repos':k+' / '+L.length;
  html($('#c-d'),(A.rest?`<p class="dsub">${E(A.rest)}</p>`:L.length?L.map(x=>`<div class="se${x.ok?' ok':''}"><button class="ckb" data-ck="${x.id}" aria-pressed="${x.ok}" aria-label="Séance faite : ${E(h.sname(x.sid))}">${I.check}</button><a href="${A.url(A.t)}"><b>${E(h.sname(x.sid))} · ${PLAN2.hm(x.min)}${x.ex?' · exo':''}</b><small>${E(x.t)}</small></a></div>`).join(''):'<p class="dsub">Pas de séance prévue.</p>')
   +(A.late.length?`<a class="dbtn o" href="partiels/index.html">${A.late.length>9?'Séances':A.late.length} à rattraper</a>`:'')+(A.url(A.t).includes('jour')?`<a class="dbtn" href="${A.url(A.t)}">Énoncés et corrigés du jour</a>`:''));
  html($('#c-e'),h.exams().filter(e=>e.sid&&e.n>=0).map(e=>`<a href="partiels/index.html#${e.sid}"><span class="n">${E(PIC[e.sid])}</span><span class="w"><span>${E(e.name)}</span><span>J-${e.n}</span></span><small class="dsub">${cap(h.parseDay(e.date).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}))}, ${E(e.h)}</small></a>`).join(''));
}
/* ================= anglais ================= */
function pEn(v){
  const h=__hub,S=h.efe(),se=sets(),n=S.log?.[h.day()]||0,hd=Object.values(S.hard||{}).filter(x=>x?.v).length,r=h.ready(),vo=vocab();
  if(!$('.ph',v))v.innerHTML=`<div class="ph"><div>${H1([['Anglais '],['pour ingénieurs',1]])}<p id="e-s"></p></div><div class="ac"><a class="dbtn s" href="#co" data-go="co">${I.l}Mes cours</a><div class="segd" id="e-f">${[['all','Tout'],['x','Exercices'],['v','Vocabulaire'],['g','Grammaire']].map(([k,t])=>`<button data-f="${k}">${t}</button>`).join('')}</div><a class="dbtn k" href="anglais/index.html">Reprendre le parcours</a></div></div>
   <div class="eng"><div class="gd" id="e-g"></div><section class="dc col2" data-in data-flat><div class="dhead"><h2>Vocabulaire</h2><span class="chipg" id="e-r"></span></div><div class="clx" id="e-c"></div><div class="tot"><span id="e-t"></span><span id="e-u"></span></div></section></div>`;
  $('#e-s').textContent=`English for Future Engineers 1. Prêt à ${r} % pour le test (20 questions, 30 minutes).`;$('#e-r').textContent=r+' % prêt';
  const c=(t,u,b,im,tag,n,ft,p)=>`<a class="gc" data-in data-flat data-c="${t}" href="${u}"><span class="im" style="--b:${b}">${im}<span class="tag">${tag}</span></span><b>${E(n)}</b><span class="ft">${E(ft)}${p!=null?`<span class="track"><span class="fillx" data-v="${p}"></span></span>`:''}</span></a>`;
  const sq=x=>`<span class="sq">${x}</span>`,q=S.nq||{};
  if(html($('#e-g'),c('x','anglais/index.html#cartes','linear-gradient(150deg,light-dark(#e8f3ee,#1c3a33),light-dark(#cfe2da,#132a25))','<img src="img/3d-en.webp" alt="" decoding="async">','Cartes','Cartes à réviser',n+' / 20 aujourd\'hui',Math.min(1,n/20))
   +c('x','anglais/index.html#test','#8fe9c8',sq(I.test),'Test','Test blanc',S.bp?.exam!=null?'Record : '+S.bp.exam+' %':'Pas encore fait')
   +c('x','anglais/index.html#difficiles','#ffc9ab',sq(I.star),'Cartes','Mots difficiles',hd?hd+' mot'+(hd>1?'s':''):'Aucun pour l\'instant')
   +c('x','anglais/index.html#etape-para','#c3e0f5',sq(I.pen),'Écrit','Le paragraphe','Méthode et exemples')
   +c('x','anglais/index.html#etape-final','#f6e3a8',sq(I.clock),'Test','Le test : format et règles','20 questions, 30 min')
   +c('x','anglais/index.html#assistant','#dcd3f7',sq(I.chat),'Aide','Assistant','Pose une question')
   +se.map((s,i)=>c('v',`anglais/index.html#etape-${s.k}`,BGS[i%6],sq(i+1),'Vocabulaire',s.n,`${s.m} / ${s.tot} mots maîtrisés`,s.r)).join('')
   +h.GRAMN.map(([k,t,l],i)=>c('g',`anglais/index.html#etape-${k}`,BGS[(i+2)%6],sq('Gr'),'Grammaire',t,l+(q[k]!=null?` · quiz ${q[k]} %`:''),q[k]!=null?q[k]/100:null)).join('')))
    {}
  $$('#e-f button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===flt));$$('#e-g .gc').forEach(x=>x.hidden=flt!=='all'&&x.dataset.c!==flt);
  html($('#e-c'),se.map((s,i)=>`<a href="anglais/index.html#etape-${s.k}"><span class="n">${i+1}</span><span class="w"><span>${E(s.n)}</span><span>${s.m} / ${s.tot}</span></span><span class="track"><span class="fillx" data-v="${s.r}"></span></span></a>`).join(''));
  roll($('#e-t'),vo.m);$('#e-u').textContent=`mots maîtrisés sur ${vo.tot}`;
}
/* ================= maths ================= */
function pMa(v){
  setTimeout(ang);if($('.mag',v))return;
  v.innerHTML=`<div class="mag"><header class="dbn st3" data-in data-flat><div class="z">${H1([['Maths, '],['sans stress',1]])}<p>Ta NumWorks et le formulaire du supérieur côte à côte. Tes fiches de cours sont dans Cours.</p><button class="dbtn o" data-x="exm">${I.cal}Ajouter un contrôle</button></div><div data-s="stage"></div><button class="im3" data-x="live" title="Faire tourner en 3D" aria-label="Faire tourner en 3D"><img src="img/3d-ma.webp" alt="" width="720" height="480"></button></header>
   <div class="nwc" data-in data-flat data-s="calc"></div><section class="dc" data-in data-flat><div data-s="form"></div></section><section class="dc" data-in data-flat><div data-s="ex"></div></section></div>`;
}
function ang(){const d=localStorage.getItem('hub-deg')==='1';$$('#cAng button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.a==='deg')===d))}
document.addEventListener('click',e=>{if(on&&e.target.closest('#cAng'))setTimeout(ang)});
/* ================= budget ================= */
function pBu(v){
  const h=__hub;
  if(!$('.bug',v))v.innerHTML=`<div style="isolation:isolate" data-in data-flat><header class="dbn"><div class="z">${H1([['Budget '],['maîtrisé',1]])}<p id="b-tx"></p><div style="display:flex;gap:.7rem;flex-wrap:wrap"><button class="dbtn o" data-x="tx">${I.plus}Ajouter une opération</button><button class="dbtn" data-x="bset" id="b-b"></button></div></div><div data-s="stage"></div><button class="im3" data-x="live" title="Faire tourner en 3D" aria-label="Faire tourner en 3D"><img src="img/3d-bu.webp" alt="" width="720" height="480"></button></header><div class="bst"><div data-s="mnav"></div><span class="chipg" id="b-c" style="margin-left:auto"></span></div></div>
   <div class="st4" id="b-4">${[['l',I.bu],['s',I.down],['i',I.up],['d',I.cal]].map(([k,i])=>`<section class="dc" data-in><div class="l"><span class="i">${i}</span><span id="b-${k}n"></span></div><div class="v"><span id="b-${k}"></span></div><div class="dsub" id="b-${k}x"></div></section>`).join('')}</div>
   <button class="mmore" data-x="mo"></button><div class="bug"><div class="cw"><section class="dc m7" data-in><div class="dhead"><h2>Dépenses des 7 derniers jours</h2><span class="dbig" style="margin:0;font-size:1.3rem"><span id="b-w"></span></span></div><div class="d7" id="b-7"></div></section><section class="dc" data-in data-flat><div data-s="txs"></div></section></div><div class="cw"><section class="dc" data-in data-flat><div data-s="cats"></div></section><section class="dc" data-in data-flat><div data-s="goals"></div></section></div></div>`;
  moTx(v);const bm=h.bm(),s=h.monthStats(bm),cur=bm===h.ym(),ov=s.budget&&s.spent>s.budget,E0=x=>h.eur0(Math.round(x)).replace(/\u202f|\u00a0/g,' ');
  const [y,mo]=bm.split('-').map(Number),pv=h.monthStats(h.ym(new Date(y,mo-2,1)));
  $('#b-tx').textContent=s.budget?(ov?`Budget dépassé de ${h.eur(s.spent-s.budget)}.`:`Il te reste ${h.eur(s.budget-s.spent)}${s.daysLeft?`, soit ${h.eur(s.perDay)} par jour pendant ${s.daysLeft} jours`:''}.`):'Fixe un montant par mois : l\'appli te dit combien il te reste par jour.';
  $('#b-b').textContent=s.budget?'Modifier le budget':'Définir mon budget';
  $('#b-c').textContent=!s.budget?'Sans budget':ov?'Dépassé':s.spent>.75*s.budget?'À surveiller':'Dans le budget';
  [['l',s.budget?(ov?'Dépassé de':'Reste'):'Reste',E0(Math.abs(s.budget-s.spent)*(s.budget?1:0)),s.budget?'sur '+h.eur0(s.budget):'Budget à définir'],['s','Dépensé',E0(s.spent),pv.spent?h.eur0(Math.round(pv.spent))+' le mois dernier':s.list.filter(t=>t.type!=='in').length+' opérations'],['i','Revenus',E0(s.income),'ce mois'],['d','Par jour',E0(s.perDay),s.daysLeft?s.daysLeft+' jours restants':cur?'':'Mois terminé']].forEach(([k,n,x,t])=>{$('#b-'+k+'n').textContent=n;roll($('#b-'+k),x);$('#b-'+k+'x').textContent=t});
  const T=Object.values(h.H().tx),D=[];for(let i=6;i>=0;i--){const x=new Date();x.setDate(x.getDate()-i);const k=h.day(x);D.push({x,a:T.filter(t=>t.date===k&&t.type!=='in').reduce((a,t)=>a+t.amount,0)})}
  const mx=Math.max(1,...D.map(d=>d.a));roll($('#b-w'),E0(D.reduce((a,d)=>a+d.a,0)));
  html($('#b-7'),D.map(d=>`<div class="c${d.a===mx?' mx':''}"><b>${d.a?h.eur0(Math.round(d.a)):''}</b><span class="track"><span class="filly" data-v="${d.a/mx}"></span></span><span>${cap(d.x.toLocaleDateString('fr-FR',{weekday:'short'}).replace('.',''))}</span></div>`).join(''));
}

/* ================= blocs de l'appli déplacés dans les cartes (et remis en place sur petit écran) ================= */
const moved=[];
function move(sel,slot){const e=typeof sel==='string'?$(sel):sel;if(!e||!slot||e._dk)return;const m=document.createComment('dk');e.before(m);e._dk=1;e.classList.add('dk-old');slot.append(e);moved.push([e,m])}
function restore(){moved.splice(0).reverse().forEach(([e,m])=>{e._dk=0;e.classList.remove('dk-old');m.replaceWith(e)})}
const h2of=s=>{const e=$(s);let p=e?.previousElementSibling;return p?.tagName==='H2'?p:null};
function adopt(k,v){
  const s=n=>$(`[data-s=${n}]`,v);
  if(k==='ma'){const f=h2of('#formulas'),x=h2of('#exListM');move('#t-ma>.stage',s('stage'));move('#nw',s('calc'));move('#t-ma .calc',s('calc'));move(f,s('form'));move('#formulas',s('form'));move(x,s('ex'));move('#exListM',s('ex'))}
  if(k==='bu'){const c=h2of('#cats'),g=h2of('#goals'),t=h2of('#txs');move('#t-bu>.stage',s('stage'));move('#t-bu .mnav',s('mnav'));move(c,s('cats'));move('#cats',s('cats'));move(g,s('goals'));move('#goals',s('goals'));move(t,s('txs'));move('#txs',s('txs'))}
}

/* ================= cycle de vie ================= */
let on=false,boot=false;
const PAINT={home:pHome,co:pCo,en:pEn,ma:pMa,bu:pBu};
function view(k){const t=$('#t-'+k);let v=$('.dk',t);if(!v){v=document.createElement('div');v.className='dk';v.id='dk-'+k;t.prepend(v);if(k==='home'){v.innerHTML=homeSkel();try{if(!MOB()&&localStorage.getItem('dk-full'))v.classList.add('mo')}catch(e){}}}return v}
function render(k){
  if(!on||!window.__hub)return;const v=view(k);PAINT[k](v);adopt(k,v);if(!fcur)mark(k,shown===null&&boot);
  if(shown!==k){shown=k;enter(v,boot?INTRO:0)}else fill(v)
}
function scale(){root.style.setProperty('--dz',(parseFloat(getComputedStyle(root).fontSize)/16).toFixed(3))}
function set(){
  const w=MQ.matches;if(w===on)return;on=w;root.classList.toggle('desk',on);
  if(on){buildBar();scale()}else{const f=fcur;restore();shown=null;if(f){location.href=f.e.contentWindow.location.href;return}}
  if(window.__hub)__hub.render();
}
let wasM=MOB();
addEventListener('resize',()=>{if(on){scale();if(wasM!==MOB()){wasM=!wasM;for(const k of ['home','co','bu'])$('#dk-'+k)?.classList.remove('mo','tm');if(!fcur&&window.__hub)__hub.render()}if(mark.k)mark(mark.k,true)}});

/* écran d'ouverture : le logo se dessine, rejoint la barre, puis le tableau de bord s'ouvre en cercle */
const INTRO=window.REVINTRO?MOB()?1150:1250:MOB()?760:1080;
function splash(){if(window.REVINTRO?.run({INTRO,anim})){root.classList.remove('dk-boot');return}
  const s=document.createElement('div');s.id='dkspl';s.innerHTML=`<div class="m"><div class="lo">${LOGO}</div><span class="ser">Mes révisions</span></div>`;s.className='wait';document.body.append(s);root.classList.remove('dk-boot');s.style.visibility='visible';REVA.intro(()=>{if(!s.isConnected)return;s.classList.remove('wait');window.REVSPL=performance.now();
  /* téléphone : le logo se dessine, puis le rideau se lève (un seul déplacement, donc fluide) */
  if(MOB()){s.classList.add('tel');const end=()=>s.remove();s.addEventListener('pointerdown',end);
    setTimeout(()=>{if(!s.isConnected)return;s.style.pointerEvents='none';anim($('.m',s),[{opacity:1},{opacity:0}],{duration:240,easing:'ease-in',fill:'forwards'});
      const a=anim(s,[{transform:'none'},{transform:'translateY(-102%)'}],{duration:520,easing:'cubic-bezier(.6,.02,.2,1)',fill:'forwards'});a?a.onfinish=end:end()},INTRO);return}
  const lo=$('.lo',s),b=$('#dkbar .lg svg').getBoundingClientRect(),a=lo.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2;
  s.style.setProperty('--x',x+'px');s.style.setProperty('--y',y+'px');s.style.setProperty('--R',Math.hypot(innerWidth-x,innerHeight-y)+20+'px');
  anim($('.ser',s),[{opacity:1},{opacity:0,transform:'translateY(8px)'}],{duration:220,delay:640,fill:'forwards',easing:'ease-in'});
  anim(lo,[{transform:'none'},{transform:`translate(${x-a.left-a.width/2}px,${y-a.top-a.height/2}px) scale(${b.width/a.width})`}],{duration:460,delay:660,fill:'forwards',easing:'cubic-bezier(.6,0,.2,1)'});
  setTimeout(()=>{s.classList.add('op');lo.style.visibility='hidden'},INTRO);
  const end=()=>s.remove();setTimeout(end,INTRO+1000);s.addEventListener('pointerdown',end)});
}

/* actions */
document.addEventListener('click',e=>{
  if(!on||!INDEX)return;const h=window.__hub,q=s=>e.target.closest(s);if(!q('.dk'))return;let b;
  if((b=q('a[href]'))&&!b.dataset.go&&b.getAttribute('href')[0]!=='#'){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();open(b.href,{xy:tapAt(e,b)});return}
  if((b=q('[data-go]'))){if(e.metaKey||e.ctrlKey)return;e.preventDefault();h.go(b.dataset.go);return}
  if((b=q('[data-ck]'))){const id=b.dataset.ck,st=PLAN2.load().k;PLAN2.set('p2:'+id,!PLAN2.done(st,id,PARTIELS));h.render();$$(`[data-ck="${id}"]`).forEach(c=>{anim(c,[{transform:'scale(.7)'},{transform:'scale(1.14)',offset:.55},{transform:'none'}],{duration:320,easing:'ease-out'});anim(c.nextElementSibling,[{opacity:.35},{opacity:1}],{duration:260})});fin(id,tapAt(e,b));return}
  if((b=q('#d-per [data-p]'))){period=+b.dataset.p;pStat();const w=$('#d-wk');$$('[data-v]',w).forEach(i=>i.style.setProperty('--v',0));void w.offsetWidth;fill(view('home'));return}
  if((b=q('#d-tm2 button'))){if(b.dataset.l)$(`#tLen [data-l="${b.dataset.l}"]`).click();else $(b.dataset.t==='go'?'#tGo':'#tReset').click();return}
  if((b=q('#d-wks [data-d]'))){selDay=b.dataset.d;pCal();return}
  if((b=q('[data-w]'))){wkOff+=+b.dataset.w;pCal(+b.dataset.w);return}
  if((b=q('[data-nt]'))){ntab=b.dataset.nt;pNotes(true);return}
  if(q('#d-add')||q('[data-x=add]')){ntab==='ex'?h.examSheet():ntab==='tx'?h.txSheet():h.goalNew();return}
  if(q('#dk-home')&&(b=q('[data-tx]'))){h.txSheet(h.H().tx[b.dataset.tx]);return}
  if(q('#dk-home')&&(b=q('[data-gl]'))){h.goalSheet(h.H().goals[b.dataset.gl]);return}
  if((b=q('#e-f [data-f]'))){flt=b.dataset.f;pEn(view('en'));$$('#e-g .gc:not([hidden])').forEach((c,i)=>anim(c,[{opacity:0,transform:'translateY(22px) scale(.95)'},{opacity:1,transform:'none'}],{duration:280,delay:Math.min(i,10)*12,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}));return}
  if((b=q('[data-x]'))){const x=b.dataset.x;if(x==='say')$('#wSay').click();if(x==='star')$('#wStar').click();if(x==='next')$('#wNext').click();if(x==='show')$('#wReveal')?.click();
    if(x==='mo'){const v=q('.dk');const o=v.classList.toggle('mo');moTx(v);h.render();if(v.id==='dk-home'&&!MOB()){try{localStorage.setItem('dk-full',o?1:'')}catch(e){}if(!o)scrollTo({top:0})}if(o)$$(v.id==='dk-home'?'.rc>section,.r2>section,.stt,.avm':'.m7,#b-4>:nth-child(n+3)',v).filter(e=>e.offsetParent).forEach((e,i)=>anim(e,[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:300,delay:Math.min(i,4)*35,easing:EZ,fill:'backwards'}));return}
    if(x==='tm'){const v=q('.dk');if(v.classList.toggle('tm'))h.render(),anim($('.tmr',v),[{opacity:0,transform:'translateY(-10px) scale(.97)'},{opacity:1,transform:'none'}],{duration:280,easing:EZ}),$('.tmr',v).scrollIntoView({block:'center',behavior:RM()?'auto':'smooth'});return}
    if(x==='elan'){window.REVELAN?.open();return}
    if(x==='pau'){try{localStorage.setItem('dk-alpha',1)}catch(e){}h.render();return}
    if(x==='cur'){location.href=new URL('../',BASE).href;return}
    if(x==='live'){REVDESK.live=true;root.classList.add('live3');h.render();return}
    if(x==='tx')h.txSheet();if(x==='bset')h.budgetSheet();if(x==='exm')h.examSheet(null,'Maths');if(['say','star','next','show'].includes(x))pWord()}
});
/* téléphone : la barre s'efface pendant la saisie et sous les fenêtres des autres pages */
const txt=e=>!!e?.matches?.('input:not([type=checkbox],[type=radio],[type=range],[type=file],[type=button]),textarea,select');
let typ=false,typT;
const typing=e=>{clearTimeout(typT);if(txt(e)){typ=true;bars()}else typT=setTimeout(()=>{typ=false;bars()},120)};
const cover=(w,v)=>{if(v===cov.has(w))return;v?cov.add(w):cov.delete(w);bars()};
const cov=new Set();
function bars(){root.classList.toggle('nobar',typ||!!fcur&&cov.has(fcur.e.contentWindow))}
addEventListener('focusin',e=>typing(e.target));addEventListener('focusout',()=>typing(null));
window.REVDESK={frameOf:u=>{const f=FR.get(keyOf(new URL(u,BASE)));return f?.ready?f.e:null},fin,later,cover,typing,get on(){return on},get framed(){return !!fcur},alive:()=>lastIn=performance.now(),open,go,render,timer:()=>{if(on&&shown==='home')pTimer()}};
let first=false;
if(MQ.matches)addEventListener('load',()=>{const w=()=>window.REVA?.busy||$('#dkspl')?setTimeout(w,250):setTimeout(warm,300);setTimeout(w,first?1500:MOB()?500:900)});
let hvT;document.addEventListener('pointerover',e=>{if(e.pointerType==='touch'||!on)return;clearTimeout(hvT);const a=e.target.closest?.('.dk a[href]');if(a&&!a.dataset.go&&/(matieres|cours|partiels|anglais)\//.test(a.href)&&a.href.startsWith(BASE))hvT=setTimeout(()=>frame(a.href),110)});
/* départ */
try{first=MQ.matches&&!RM()}catch(e){}
boot=first;set();if(first)splash();root.classList.remove('dk-boot');
if(first)setTimeout(()=>boot=false,200);
})();
