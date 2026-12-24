/* 3.28 : sur ordinateur, le cours d'une séance à gauche et ses exercices à droite.
   Le cours est la page beta/cours dans un cadre (« ?cote » : sans barre du haut). Page « exercices du jour » : ouvert d'office,
   il suit la séance qu'on a sous les yeux. Planning des partiels : il s'ouvre avec « Relire le cours ». */
(function(){
const R=document.documentElement,T=window.COURST||{},KEY='rev-cote',DAY=/jour\.html$/.test(location.pathname),W=()=>!R.classList.contains('mob')&&R.classList.contains('framed');
let box=null,cur='',crs=false;   /* crs : le cours a été demandé (sinon le volet ne sert qu'aux « À savoir ») */
const off=()=>{try{return localStorage.getItem(KEY)==='0'}catch(e){return false}},keep=v=>{try{localStorage.setItem(KEY,v)}catch(e){}};
function build(){
  box=document.createElement('aside');box.id='cote';box.setAttribute('aria-label','Cours de la séance');
  box.innerHTML='<div class="ct"><b>Le cours</b><div class="tb" hidden><button data-v="c">Le cours</button><button data-v="s">À savoir<i></i></button></div><button class="cb" id="ctR" hidden>Tout remettre</button><a class="cb" id="ctG">En grand</a><button class="cb" id="ctX">Fermer</button></div><iframe title="Cours condensé"></iframe><div class="svl" hidden></div>';
  document.body.append(box);const f=box.querySelector('iframe');f.style.opacity=0;f.addEventListener('load',()=>{if(!f.src||f.style.opacity==='')return;f.style.opacity='';mv(f,[{opacity:0},{opacity:1}],{duration:180})});box.querySelector('#ctX').onclick=()=>{if(DAY&&crs)keep('0');crs=false;if(PIN.size){PIN.clear();apply();box.querySelector('.svl').replaceChildren()}close()};
  box.querySelector('#ctR').onclick=()=>allBack();box.querySelector('.tb').onclick=e=>{const v=e.target.closest('button')?.dataset.v;if(v)view(v)}}
/* les deux moitiés arrivent chacune de leur côté */
const EZ='cubic-bezier(.3,.75,.2,1)',mv=(e,k,o)=>!e||window.REVUI?.reduced?.()?null:e.animate(k,{easing:EZ,...o});
function come(ms=620){const c=R.classList.contains('cote')&&W();
  if(c)mv(box,[{transform:'translateX(-100%)'},{transform:'none'}],{duration:ms});
  const w=document.querySelector('.wrap');
  if(c)mv(w,[{opacity:0,transform:'translateX(38%)'},{opacity:1,offset:.45},{opacity:1,transform:'none'}],{duration:ms});
  else mv(w,[{transform:'translateY(18px)'},{transform:'none'}],{duration:300})}
if(DAY)window.REVIN=()=>{if(W()&&!off())follow();come()};
/* garde sous les yeux ce qu'on regardait, malgré le changement de largeur */
function still(el,f){const y=el?.getBoundingClientRect().top;f();if(el)scrollTo({top:scrollY+el.getBoundingClientRect().top-y,behavior:'instant'})}
function show(id,el){
  if(!T[id])return;if(!box)build();crs=true;
  if(id!==cur){cur=id;const u=new URL('../cours/index.html?cote#t-'+id,location.href).href,f=box.querySelector('iframe');
    if(f.src&&f.contentWindow?.location.pathname.includes('/cours/'))f.contentWindow.location.replace(u);else f.src=u;
    box.querySelector('#ctG').href='../cours/index.html#t-'+id}
  head();
  slide(el)}
function slide(el){if(R.classList.contains('cote'))return;still(el,()=>{R.classList.add('cote');dispatchEvent(new Event('resize'))});
    mv(box,[{transform:'translateX(-100%)'},{transform:'none'}],{duration:380})}
function close(){head();const a=mv(box,[{transform:'none'},{transform:'translateX(-100%)'}],{duration:200,easing:'ease-in'});a?a.onfinish=shut:shut()}
function shut(){still(DAY?near():null,()=>{R.classList.remove('cote');dispatchEvent(new Event('resize'))})}
/* séance la plus proche du haut de l'écran */
function near(){const l=[...document.querySelectorAll('#app section[id^="s-"]')];let r=l[0];for(const s of l)if(s.getBoundingClientRect().top<innerHeight*.45)r=s;return r}
/* chapitre affiché : s'il sert aussi à la séance suivante, on n'y touche pas */
const chap=()=>{try{const [t,c]=box.querySelector('iframe').contentWindow.location.hash.slice(3).split('/');return c||T[t]?.[0]}catch(e){return ''}};
const follow=()=>{const s=near();if(s&&crs&&R.classList.contains('cote')&&W()&&!(T[s.id.slice(2)]||[]).includes(chap()))show(s.id.slice(2))};
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href*="cours/index.html#t-"]');if(!a||a.id==='ctG'||!W()||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
  e.preventDefault();e.stopPropagation();const id=a.hash.slice(3),el=a.closest('section,.it');if(DAY)keep('1');
  const x=!DAY&&el?.parentElement.querySelector(`details[data-xo="${id}"]`);if(x)x.open=true;show(id,el);view('c')},true);
if(DAY){let t=0;addEventListener('scroll',()=>{if(!t)t=setTimeout(()=>{t=0;follow()},180)},{passive:true});
  addEventListener('hashchange',()=>setTimeout(follow,60));
  const go=()=>{if(W()&&!off()){const s=near();if(s)show(s.id.slice(2))}};document.readyState==='complete'?go():addEventListener('load',go)}

/* 3.31 : « À savoir » qui glisse dans le volet de gauche, en entier ou une partie, et qui revient à sa place.
   L'original reste dans la page (caché, avec un repère) : rien ne se perd quand la page se redessine. */
const PIN=new Map(),$$=(s,e=document)=>[...e.querySelectorAll(s)],calm=()=>!!window.REVUI?.reduced?.();
const G='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M11 5v14M7.8 9.8 5.8 12l2 2.2"/></svg>';
const txt=e=>{const c=e.cloneNode(true);$$('button',c).forEach(b=>b.remove());return c.innerHTML.trim()};
const SUB=id=>{const k=window.PLAN2?.tasks.find(t=>t.id===id);return window.PARTIELS?.S.find(s=>s.id===k?.sid)?.n||''};
let v='c';
/* prépare les blocs : une poignée sur le titre, et chaque partie (h4 et sa suite) dans sa boîte */
function dress(){let n=0;$$('.no:not([data-sv]),.jx>details:not([data-sv])').forEach(d=>{if(d.closest('#cote,#svgh'))return;
  const id=d.closest('section[id^="s-"]')?.id.slice(2)||d.closest('.exo')?.dataset.xo;if(!id)return;n++;
  const wh=d.matches('.no'),b=wh?d:d.lastElementChild,h=wh?d.querySelector('h3'):d.querySelector('summary');
  d.dataset.sv=id+'/*';h.classList.add('svh');h.insertAdjacentHTML('beforeend',`<button type="button" class="svg w" title="Clique, ou fais glisser vers la gauche">${G}Mettre à gauche</button>`);
  $$(':scope>h4',b).forEach((t,i)=>{const p=document.createElement('div');p.className='svp';p.dataset.sv=id+'/'+i;t.before(p);let x=t;do{const y=x.nextSibling;p.append(x);x=y}while(x&&x.nodeName!=='H4');
    t.classList.add('svh');t.insertAdjacentHTML('beforeend',`<button type="button" class="svg" aria-label="Mettre cette partie à gauche" title="Clique, ou fais glisser vers la gauche">${G}</button>`)})});
  if(n&&PIN.size)apply();return n}
/* cache ce qui est à gauche et laisse un repère à sa place */
function apply(){$$('[data-sv]:not(.svc)').forEach(e=>{const on=PIN.has(e.dataset.sv),m=e.previousElementSibling?.matches('.svm')?e.previousElementSibling:null;e.classList.toggle('svoff',on);
  if(on&&!m){const b=document.createElement('button');b.type='button';b.className='svm';b.dataset.back=e.dataset.sv;b.innerHTML=`<span>${PIN.get(e.dataset.sv).t}</span><b>Remettre ici</b>`;e.before(b)}else if(!on)m?.remove()})}
function view(x){v=x;head()}
function head(){if(!box)return;const n=PIN.size;if(!n)v='c';else if(!crs)v='s';const q=s=>box.querySelector(s),s=v==='s';
  q('.ct>b').hidden=!!n&&crs;q('.ct>b').textContent=n?'À savoir':'Le cours';q('.tb').hidden=!n||!crs;$$('.tb button',box).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));q('.tb i').textContent=n||'';
  q('iframe').hidden=s;q('.svl').hidden=!s;q('#ctG').hidden=s;q('#ctR').hidden=!s||n<2}
const seen=e=>{const r=e.getBoundingClientRect();return r.width&&r.bottom>0&&r.top<innerHeight};
const src=k=>{const l=$$('[data-sv]:not(.svc)').filter(e=>e.dataset.sv===k);return l.find(seen)||l.find(e=>e.getClientRects().length)||l[0]};
const mark=k=>{const l=$$('.svm').filter(e=>e.dataset.back===k);return l.find(seen)||l.find(e=>e.getClientRects().length)};
const fitK=e=>$$('.katex-display',e).forEach(m=>{m.style.fontSize='';if(m.clientWidth&&m.scrollWidth>m.clientWidth)m.style.fontSize=Math.max(.7,m.clientWidth/m.scrollWidth*.98)+'em'});
function card(k,e){const c=document.createElement('article'),all=k.endsWith('/*'),id=k.slice(0,k.lastIndexOf('/')),n=e.matches('.no')||!!e.closest('.no'),b=e.cloneNode(true);
  const col=getComputedStyle(e).getPropertyValue('--c');c.className='svc '+(n?'no':'exo');c.dataset.sv=k;c.style.setProperty('--c',col);
  $$('.svg,.svm',b).forEach(x=>x.remove());$$('.svoff',b).forEach(x=>x.classList.remove('svoff'));$$('[data-sv]',b).forEach(x=>x.removeAttribute('data-sv'));
  const h=all?'À savoir':txt(e.querySelector('h4'));(all?b.querySelector('h3,summary'):b.querySelector('h4')).remove();const w=document.createElement('div');w.className='jx';w.append(...(b.matches('details')?b.lastElementChild:b).childNodes);
  c.innerHTML=`<header class="svh"><div><small>${SUB(id)}</small><h3>${h}</h3></div><button type="button" class="cb" data-back="${k}">Remettre</button></header>`;c.append(w);
  PIN.set(k,{t:all?'« À savoir » est à gauche':h,c});return c}

/* copie volante : elle seule bouge, par « transform », donc à la fréquence de l'écran */
let gh=null;const Z=()=>gh?.currentCSSZoom||1;
function lift(e,px,py){const r=e.getBoundingClientRect(),z=e.currentCSSZoom||1;gh?.remove();gh=document.createElement('div');gh.id='svgh';const i=document.createElement('div'),c=e.cloneNode(true);
  i.className=(e.closest('.no')?'no':'exo')+' svin';i.style.setProperty('--c',getComputedStyle(e).getPropertyValue('--c'));c.classList.remove('svoff');
  if(e.matches('.svc')){i.className=e.className+' svin';i.append(...c.childNodes)}else if(e.matches('.no'))i.append(...c.childNodes);else{const j=document.createElement('div');j.className='jx';j.append(c);i.append(j)}
  $$('[data-xo]',i).forEach(x=>x.removeAttribute('data-xo'));$$('[data-sv]',i).forEach(x=>x.removeAttribute('data-sv'));
  gh.append(i);gh.style.width=r.width/z+'px';gh.style.setProperty('--mh',Math.min(460,innerHeight*.6)/z+'px');document.body.append(gh);
  i.style.transformOrigin=`${(px-r.left)/z}px ${(py-r.top)/z}px`;const o={x:r.left,y:r.top,w:r.width,i};gh.style.transform=at(o.x,o.y);return o}
const at=(x,y,s=1)=>`translate3d(${x/Z()}px,${y/Z()}px,0) scale(${s})`;
/* vol jusqu'à la place d'arrivée, avec un léger rebond ; la vraie carte prend le relais à la fin */
function fly(o,to,end,{ms=560,arc=true,fade=null}={}){const g=gh,r=to?.getBoundingClientRect();if(!g)return end?.();gh=g;
  if(calm()||!r||!r.width){g.remove();gh=null;end?.();return}
  const y=Math.max(-160,Math.min(innerHeight+20,r.top)),s=Math.min(1.25,r.width/o.w);
  const a=g.animate([{transform:g.style.transform},{transform:at(r.left,y,s)}],{duration:ms,easing:'cubic-bezier(.3,1.18,.4,1)',fill:'forwards'});
  o.i.animate(arc?[{transform:'none'},{transform:'rotate(-2.4deg) scale(1.05)',offset:.35},{transform:'none'}]:[{transform:o.i.style.transform||'none'},{transform:'none'}],{duration:ms*.9,easing:'cubic-bezier(.3,.6,.3,1)',fill:'forwards'});
  g.animate([{opacity:1},{opacity:1,offset:.68},{opacity:0}],{duration:ms,fill:'forwards'});
  if(fade)fade.animate([{opacity:0},{opacity:0,offset:.5},{opacity:1}],{duration:ms,fill:'backwards'});
  a.onfinish=()=>{g.remove();if(gh===g)gh=null;end?.()}}
/* ce qui est dessous glisse pour combler ou laisser la place */
function flow(e,f){const l=[];if(!calm()&&e)for(let x=e;x&&!x.matches('.wrap,body');x=x.parentElement)for(let n=x.nextElementSibling;n;n=n.nextElementSibling){const r=n.getBoundingClientRect();if(!r.height)continue;if(r.top>innerHeight*1.6)break;l.push([n,r.top])}
  f();const mvd=new Set();for(const [n,t] of l){if(!n.isConnected||[...mvd].some(m=>m.contains(n)))continue;const r=n.getBoundingClientRect(),d=t-r.top;if(Math.abs(d)<2||!r.height||r.top>innerHeight&&t>innerHeight)continue;mvd.add(n);n.animate([{transform:`translateY(${Math.max(-innerHeight,Math.min(innerHeight,d))}px)`},{transform:'none'}],{duration:520,easing:EZ})}}
function pin(k,e,o,opt){if(!box)build();const L=box.querySelector('.svl'),id=k.slice(0,k.lastIndexOf('/')+1);
  o??=lift(e,e.getBoundingClientRect().left+80,e.getBoundingClientRect().top+20);
  /* « en entier » remplace les parties déjà sorties */
  if(k.endsWith('/*'))for(const x of [...PIN.keys()])if(x.startsWith(id)){PIN.get(x).c.remove();PIN.delete(x)}
  const c=card(k,e),ks=$$('[data-sv]:not(.svc)').map(x=>x.dataset.sv),was=R.classList.contains('cote'),w=document.querySelector('.wrap'),x0=w.getBoundingClientRect().left,old=$$('.svc',L).map(x=>[x,x.getBoundingClientRect().top]);
  /* même ordre que dans la page */
  const nx=$$('.svc',L).find(x=>ks.indexOf(x.dataset.sv)>ks.indexOf(k));L.insertBefore(c,nx||null);v='s';head();
  if(was)flow(e,apply);else{apply();const m=mark(k);slide(m);mv(w,[{transform:`translateX(${x0-w.getBoundingClientRect().left}px)`},{transform:'none'}],{duration:480})}
  fitK(c);box.getAnimations().forEach(a=>{if(!was)a.finish()});c.scrollIntoView({block:'nearest',behavior:'instant'});
  if(!was)mv(box,[{opacity:0},{opacity:1}],{duration:260});
  for(const [x,t] of old){const d=t-x.getBoundingClientRect().top;if(Math.abs(d)>1)mv(x,[{transform:`translateY(${d}px)`},{transform:'none'}],{duration:480})}
  fly(o,c,()=>{},{...opt,fade:c})}
function back(k,o,opt){const P=PIN.get(k);if(!P)return;const c=P.c;o??=lift(c,c.getBoundingClientRect().left+80,c.getBoundingClientRect().top+20);
  const L=box.querySelector('.svl'),old=$$('.svc',L).filter(x=>x!==c).map(x=>[x,x.getBoundingClientRect().top]);c.remove();PIN.delete(k);
  const m=mark(k);m?flow(m,apply):apply();const e=src(k);if(!PIN.size&&!crs)close();head();
  for(const [x,t] of old){const d=t-x.getBoundingClientRect().top;if(Math.abs(d)>1)mv(x,[{transform:`translateY(${d}px)`},{transform:'none'}],{duration:480})}
  fly(o,e?.getClientRects().length?e:null,()=>{},{...opt,fade:e})}
function allBack(){const l=[...PIN.keys()];l.slice(1).forEach(k=>{PIN.get(k).c.remove();PIN.delete(k)});apply();if(l[0])back(l[0])}

/* glisser à la souris ou au doigt */
let dz=null,noclk=0;
function zone(on,left){if(!on){const d=dz;dz=null;if(d){const a=mv(d,[{opacity:1},{opacity:0}],{duration:180,fill:'forwards'});a?a.onfinish=()=>d.remove():d.remove()}return}
  dz=document.createElement('div');dz.id='svz';dz.className=(left?'l':'r')+(R.classList.contains('cote')?' in':'');dz.innerHTML=`<p>${left?'Dépose ici':'Lâche pour remettre à sa place'}</p>`;document.body.append(dz);mv(dz,left?[{transform:'translateX(-60%)',opacity:0},{transform:'none',opacity:1}]:[{opacity:0},{opacity:1}],{duration:300})}
document.addEventListener('pointerdown',e=>{if(e.button||!W()||gh)return;const h=e.target.closest?.('.svh');if(!h||e.target.closest('.cb'))return;const s=h.closest('.svc')||h.closest('[data-sv]');if(!s)return;
  const k=s.dataset.sv,L=!s.matches('.svc'),x0=e.clientX,y0=e.clientY;let o=null,x=x0,y=y0,raf=0,lt=0,lx=x0,tilt=0,sc=1,over=false;
  const lim=()=>dz.getBoundingClientRect(),hit=()=>{const r=lim();return x>=r.left&&x<=r.right+(L?40:0)};
  const loop=t=>{const dt=Math.min(50,t-(lt||t-8));lt=t;const vx=(x-lx)/Math.max(1,dt);lx=x;const f=1-Math.exp(-dt/70);
    if(!calm()){tilt+=(Math.max(-7,Math.min(7,vx*4.5))-tilt)*f;sc+=((over?.96:1.04)-sc)*f}
    gh.style.transform=at(o.x+x-x0,o.y+y-y0);o.i.style.transform=`rotate(${tilt.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
    const n=hit();if(n!==over){over=n;dz.classList.toggle('on',n)}raf=requestAnimationFrame(loop)};
  const go=()=>{o=lift(s,x0,y0);R.classList.add('svdrag');s.classList.add('svgo');zone(true,L);h.setPointerCapture?.(e.pointerId);raf=requestAnimationFrame(loop)};
  const mvt=m=>{if(m.pointerId!==e.pointerId)return;x=m.clientX;y=m.clientY;if(!o&&Math.hypot(x-x0,y-y0)>6)go()};
  const fin=ok=>{removeEventListener('pointermove',mvt);removeEventListener('pointerup',up);removeEventListener('pointercancel',no);removeEventListener('keydown',esc,true);if(!o)return;
    cancelAnimationFrame(raf);const yes=ok&&hit();noclk=performance.now();R.classList.remove('svdrag');s.classList.remove('svgo');zone(false);
    if(yes&&s.isConnected)L?pin(k,s,o,{ms:460,arc:false}):back(k,o,{ms:460,arc:false});else fly(o,s,null,{ms:420,arc:false,fade:s})};
  const up=m=>{if(m.pointerId===e.pointerId)fin(true)},no=m=>{if(m.pointerId===e.pointerId)fin(false)},esc=m=>{if(m.key==='Escape'&&o){m.preventDefault();m.stopPropagation();fin(false)}};
  addEventListener('pointermove',mvt);addEventListener('pointerup',up);addEventListener('pointercancel',no);addEventListener('keydown',esc,true)});
document.addEventListener('click',e=>{if(noclk&&performance.now()-noclk<60){noclk=0;e.preventDefault();e.stopPropagation();return}
  const b=e.target.closest?.('[data-back]');if(b){e.preventDefault();if(!gh)back(b.dataset.back);return}
  const g=e.target.closest?.('.svg');if(!g)return;e.preventDefault();e.stopPropagation();const s=g.closest('[data-sv]');if(s&&!gh&&W())pin(s.dataset.sv,s)},true);
/* page redessinée : on remet les poignées ; un autre jour : le volet se vide */
new MutationObserver(()=>{if(!dress()||!DAY||!PIN.size)return;for(const [k,p] of [...PIN])if(!src(k)){p.c.remove();PIN.delete(k)}
  if(!PIN.size&&!crs&&R.classList.contains('cote'))shut();head()}).observe(document.body,{childList:true,subtree:true});
dress();
})();
