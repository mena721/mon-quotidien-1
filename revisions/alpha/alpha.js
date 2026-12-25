/* Alpha : la bêta, avec des écrans qui se construisent morceau par morceau. Chargé juste avant desk.js, dans la coquille et dans chaque page.
   Ouverture : le logo se dessine (l'intro de la bêta), puis la barre, le titre mot par mot, les cartes d'abord vides avec un reflet, puis leur contenu ligne par ligne, les barres et les chiffres.
   Changement d'onglet : la même chose en très court. Toucher « Accueil » (ou le logo) quand on y est déjà : tout se démonte et se reconstruit.
   Rien ne bloque : toucher l'écran termine l'animation. Seuls la position, la taille et l'opacité bougent. */
(function(){
const RM=()=>!!window.REVUI?.reduced?.(),R=document.documentElement,MOB=()=>R.classList.contains('mob');
const $$=(s,e=document)=>[...e.querySelectorAll(s)];
const SPR='linear(0,.006,.025 2.8%,.101 6.1%,.539 18.9%,.721 25.3%,.849 31.5%,.937 38.1%,.968 41.8%,.991 45.7%,1.006 50.1%,1.015 55%,1.017 63.9%,1.001)',OUT='cubic-bezier(.16,.84,.28,1)',IN='cubic-bezier(.5,0,.85,.4)';
let run=[],bits=[],timers=[],busy=false;
const st=document.createElement('style');st.textContent=`.agh{position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none;z-index:3}.agh i{position:absolute;background:currentColor;opacity:.09;display:block}
.agh u{position:absolute;top:0;bottom:0;left:0;width:52%;background:linear-gradient(90deg,transparent 4%,light-dark(rgb(255 255 255/.7),rgb(255 255 255/.12)) 50%,transparent 96%);will-change:transform}.agh.dk2 u{background:linear-gradient(90deg,transparent 4%,rgb(255 255 255/.15) 50%,transparent 96%)}html.lg .agh u{background:linear-gradient(90deg,transparent 4%,light-dark(rgb(255 255 255/.38),rgb(255 255 255/.1)) 50%,transparent 96%)}
.acf{position:fixed;left:0;top:0;z-index:9400;width:8px;height:11px;border-radius:2px;pointer-events:none;will-change:transform}
html.aboot body>*,html.desk #revside{visibility:hidden}#dkspl.wait *{animation-play-state:paused!important}
html.lg.lent.lent.lent.lent.lent.lent.lent.lent body :is(.dc,.dbn,.bnt,.gd,.st3,.today,.late,.vs,.day,.hero,.seg,.card,.tg,.dash,.it,.f,.search,.hx-card,.stats div,.cd div,.chips button,.sw button,#back,#gear,#menu){-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
html.lg.mvt.rfr.rfr.rfr.rfr:not(.lent) :is(#dkbar#dkbar,.dk .dc,.dk .dbn,.bnt,.pg-part .hero){-webkit-backdrop-filter:blur(7px) saturate(1.25)!important;backdrop-filter:blur(7px) saturate(1.25)!important}
html.lg.lg.lg .sheet{background:light-dark(rgb(var(--oj)/.86),rgb(var(--on)/.86))!important;-webkit-backdrop-filter:blur(14px)!important;backdrop-filter:blur(14px)!important}
.apl{position:absolute;pointer-events:none;border-radius:.9rem;z-index:-1}`;document.head.append(st);
/* jusqu'au premier écran, rien ne se montre à moitié */
if(!window.REVFRAME&&R.classList.contains('dk-boot')){R.classList.add('aboot');const f=()=>document.querySelector('#dkspl.wait')&&performance.now()<20000?setTimeout(f,300):R.classList.remove('aboot');setTimeout(f,4500)}
function an(el,k,o){if(!el)return null;let a;o={fill:'backwards',easing:SPR,...o};try{a=el.animate(k,o)}catch(e){a=el.animate(k,{...o,easing:OUT})}run.push(a);return a}
/* entrée d'un morceau. « translate » et « scale » à part : on ne touche pas au « transform » que la page utilise déjà */
const inn=(el,d,{x=0,y=0,s=1,t=560,e=SPR}={})=>{an(el,[{opacity:0},{opacity:1}],{duration:Math.min(t,260),delay:d,easing:'ease-out'});return an(el,[{translate:`${x}px ${y}px`,scale:String(s)},{translate:'0px 0px',scale:'1'}],{duration:t,delay:d,easing:e})};
const later=(f,t)=>timers.push(setTimeout(f,t));
let onEnd=null;
/* verre : la déformation des bords se met en pause pendant que ça bouge, le flou reste. Si l'appareil n'arrive pas à suivre (mesuré pendant
   les défilements), il garde un verre léger, tout le temps le même : il ne change jamais d'aspect sous les yeux. */
const LK='rev-verre-lent',lent=()=>{R.classList.add('lent');window.REVVERRE?.upd()};try{const v=JSON.parse(localStorage.getItem(LK)||'0');if(Date.now()-v<7*864e5)lent()}catch(e){}
addEventListener('storage',e=>{if(e.key===LK&&e.newValue)lent()});
const allege=()=>{if(R.classList.contains('lent'))return;lent();try{localStorage.setItem(LK,String(Date.now()))}catch(e){}};
/* deux passages lents de suite (défilement ou changement de page), et c'est décidé. Médiane : un accroc isolé ne compte pas */
let gr=0,gl=0,gk=0,mal=0;const mesure=(ms=170)=>{gl=Math.max(gl,performance.now()+ms);if(gr||R.classList.contains('lent')||!R.classList.contains('lg'))return;gr=1;let a=0,d=[],z=0;
  const f=t=>{if(document.hidden){gr=0;return}if(a){d.push(t-a);z+=t-a}a=t;if(z>380&&d.length>=8){const m=d.sort((x,y)=>x-y)[d.length>>1];mal=m>20?mal+1:0;d=[];z=0;if(mal>1){allege();gr=0;return}}if(performance.now()<gl)requestAnimationFrame(f);else gr=0};requestAnimationFrame(f)};
const juge=ms=>{try{(window.REVFRAME?parent.REVA?.juge:mesure)?.(ms)}catch(e){}};
/* le navigateur dessine sans carte graphique (réglage coupé, pilote absent) : verre léger d'office */
if(!window.REVFRAME)addEventListener('load',()=>setTimeout(()=>{if(R.classList.contains('lent')||!R.classList.contains('lg'))return;try{const g=document.createElement('canvas').getContext('webgl'),x=g?.getExtension('WEBGL_debug_renderer_info'),n=x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):'';if(!g||/swiftshader|llvmpipe|basic render|software/i.test(n))allege();g?.getExtension('WEBGL_lose_context')?.loseContext()}catch(e){}},50));
let mvT=0,mvE=0;const mvt=ms=>{if(!R.classList.contains('lg'))return;const n=performance.now()+ms;if(n<=mvE)return;mvE=n;R.classList.add('mvt');if(!mvT){const f=()=>{const d=mvE-performance.now();if(d>8)mvT=setTimeout(f,d);else{mvT=0;R.classList.remove('mvt')}};mvT=setTimeout(f,ms)}};
addEventListener('scroll',()=>{mvt(170);juge()},{passive:true,capture:true});
function stop(){const r=run,f=onEnd;run=[];onEnd=null;busy=false;timers.forEach(clearTimeout);timers=[];r.forEach(a=>{try{a.finish()}catch(e){}});bits.forEach(b=>b.remove());bits=[];f?.()}
let cut=false;
addEventListener('pointerdown',()=>{if(busy){cut=true;stop();cut=false}},true);
const vis=e=>{const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&r.top<innerHeight+60&&r.bottom>-20?r:null};
/* le « fantôme » d'une carte : ses vraies formes en gris, et un reflet qui passe */
const LEAF='h1,h2,b,small,p,.ckb,.sy,.cz,.nb,.track,button,.av,.dbtn,.days>span,canvas';
function ghost(c){
  const r=c.getBoundingClientRect(),l=[];for(const e of $$(LEAF,c)){if(l.length>34)break;if(e.parentElement.closest('button,.nb,.ckb,.cz')&&c.contains(e.parentElement.closest('button,.nb,.ckb,.cz')))continue;const q=vis(e);if(!q)continue;const tx=e.matches('h1,h2,b,small,p'),k=tx?.62:1;
    let w=q.width;if(tx){const g=document.createRange();g.selectNodeContents(e);w=Math.min(w,g.getBoundingClientRect().width)}
    l.push([q.left-r.left,q.top-r.top+q.height*(1-k)/2,w,q.height*k,tx?99:getComputedStyle(e).borderRadius])}
  return {c,r,l,rel:getComputedStyle(c).position==='static',dk:c.matches('.hero2,.dark')};
}
function lay(g,d,hold){
  if(g.rel){g.c.style.position='relative';bits.push({remove:()=>g.c.style.position=''})}
  const b=document.createElement('div');b.className='agh'+(g.dk?' dk2':'');b.setAttribute('aria-hidden','true');b.innerHTML=g.l.map(([x,y,w,h,q])=>`<i style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${q===99?'99px':q}"></i>`).join('')+'<u></u>';g.c.append(b);bits.push(b);
  an(b.lastChild,[{transform:'translateX(-110%)'},{transform:'translateX(330%)'}],{duration:620,delay:d+60,easing:'cubic-bezier(.45,.1,.55,.95)',fill:'both'});
  an(b,[{opacity:1},{opacity:0}],{duration:240,delay:d+hold,easing:'ease-out',fill:'both'});
}
/* un nombre qui monte ; le vrai texte revient à la fin */
function count(e,d,t=700){const n=e.textContent.trim();if(!/^\d{1,4}$/.test(n)||n<2)return;const v=+n;let a=0,out=false;const end=()=>{out=true;e.textContent=n};e.textContent='0';bits.push({remove:()=>{if(!out)end()}});
  later(()=>{const f=x=>{if(out)return;a=a||x;const p=Math.min(1,(x-a)/t);if(p>=1){end();return}e.textContent=Math.round(v*(1-(1-p)**3));requestAnimationFrame(f)};requestAnimationFrame(f)},d)}
/* les morceaux d'une carte, dans l'ordre de lecture */
const rows=c=>[...c.children].filter(e=>!e.classList.contains('agh')).flatMap(e=>e.matches('.nl2,.gd,.clx,.nl,.ths,.mts,.pls,.sg')?[...e.children]:[e]).filter(vis);
const cards=v=>{const l=$$('[data-in],.mpg>.pgt,.mqk>.mt,.gc,.mmore,.bnt',v).filter(e=>e.offsetParent&&!e.matches('.mpg')&&vis(e)&&!e.querySelector('[data-in]'));return l.sort((a,b)=>{const p=a.getBoundingClientRect(),q=b.getBoundingClientRect();return p.top-q.top+(p.left-q.left)*.55})};

function bar(d,fix){
  const b=document.getElementById('dkbar');if(!b)return;const m=MOB();
  /* ordinateur : le logo de l'intro va se poser dans la barre, elle reste donc en place */
  if(!fix)an(b,[{translate:m?'0px 130%':'-140% 0px',opacity:0},{translate:'0px 0px',opacity:1}],{duration:620,delay:d});
  $$(fix?'.dki':'.lg,.dki',b).filter(e=>e.offsetParent).forEach((e,i)=>an(e,[{scale:'.2',opacity:0},{scale:'1',opacity:1}],{duration:460,delay:d+170+i*(m?55:42)}));
  const l=document.getElementById('dkel');if(l?.offsetParent!==null&&l)inn(l,d+500,{y:20,s:.6});
  const p=b.querySelector('.dkin,.lz');if(p)an(p,[{scale:'0'},{scale:'1'}],{duration:480,delay:d+150});
}
function zero(v){const z=$$('[data-v],[data-off]',v);z.forEach(i=>{i.style.transition='none';if(i.dataset.v)i.style.setProperty('--v',0);else i.style.strokeDashoffset=100});void v.offsetWidth;z.forEach(i=>i.style.transition='')}
/* construction complète */
function build(v,fill,withBar,W=0){
  stop();R.classList.remove('aboot');const C=cards(v),G=C.map(c=>c.matches('.mt,.gc,.mmore,.bnt,[data-flat]')?null:ghost(c)),RW=C.map(rows);zero(v);busy=true;
  onEnd=()=>{fill(v);if(cut)window.REVMOIS?.still()};if(withBar)bar(W,W&&!MOB());{const m=C.findIndex(c=>c.id==='m-mo');window.REVMOIS?.play(W+(m<0?600:(withBar?190:40)+Math.min(m,9)*85+560))}
  const T0=W+(withBar?190:40);let end=0;
  C.forEach((c,i)=>{
    const d=T0+Math.min(i,9)*85,g=G[i],hero=c.matches('.hero2'),hold=g?hero?250:430:60;
    inn(c,d,{y:34,s:.965,t:620});if(g)lay(g,d,hold);
    const h=$$('h1 .lt2',c);
    if(h.length){h.forEach((w,j)=>inn(w,d+hold-60+j*72,{y:30,t:600}));let k=0;for(const e of $$('.ln>*,.days>span,.dd,p:not(.ln p)',c).filter(vis))inn(e,d+hold+(e.matches('.days>span,.dd')?200:430)+k++*40,e.matches('.dbtn,.days>span')?{s:.4,t:520}:{y:14,t:480});end=Math.max(end,d+hold+800+k*45);return}
    const w=c.querySelector('.wks');
    if(w){$$('.dhead',c).forEach(e=>inn(e,d+hold,{y:12}));$$('.wks button',c).forEach((e,j)=>inn(e,d+hold+80+j*48,{y:16,s:.55,t:520}));$$('.dinf',c).forEach(e=>inn(e,d+hold+430,{y:8}));end=Math.max(end,d+hold+950);return}
    if(g){RW[i].forEach((e,j)=>{const q=d+hold+Math.min(j,8)*72;inn(e,q,{x:e.matches('.se,.nr,a')?36:0,y:e.matches('.se,.nr,a')?0:14,t:580});const s=e.querySelector?.('.sy,.ckb');$$('.ckb,.sy',e).forEach(x=>an(x,[{scale:'.2'},{scale:'1'}],{duration:480,delay:q+110}))});$$('.nb b',c).forEach(e=>count(e,d+hold+60));end=Math.max(end,d+hold+650+RW[i].length*72)}
    else end=Math.max(end,d+640);
  });
  mvt(end+60);later(()=>fill(v),Math.min(end,W+1500)-420);later(stop,end+60);
}
/* même idée, en très court, quand on change d'onglet */
function quick(v,fill){
  stop();const C=cards(v),lg=R.classList.contains('lg'),RW=lg?null:C.map(rows);busy=true;let end=0;   /* verre : les cartes seulement, le flou coûte déjà */
  C.forEach((c,i)=>{const d=Math.min(i,8)*30;inn(c,d,{y:26,s:lg?1:.975,t:460});end=Math.max(end,d+470);
    const h=$$('h1 .lt2',c);if(h.length)h.forEach((w,j)=>inn(w,d+50+j*38,{y:20,t:440}));else if(RW&&!c.matches('.mt,.gc,.mmore,.bnt'))RW[i].slice(0,8).forEach((e,j)=>{if(e.matches('.se,.nr'))inn(e,d+50+j*34,{x:24,t:440})})});
  mvt(end+40);zero(v);later(()=>fill(v),120);onEnd=()=>fill(v);later(stop,end+260);
}
/* tout se démonte, du haut à gauche vers le bas à droite, puis se reconstruit */
function replay(v,fill){
  if(RM()||busy)return;const C=cards(v);stop();busy=true;const L=C.map((c,i)=>{const d=i*38;const a=c.animate([{opacity:1,translate:'0px 0px',scale:'1'},{opacity:0,translate:'0px -22px',scale:'.96'}],{duration:230,delay:d,easing:IN,fill:'both'});run.push(a);return a});
  mvt(1200);const last=L[L.length-1];if(!last){busy=false;return}
  onEnd=()=>L.forEach(a=>a.cancel());later(()=>{busy=false;const f=onEnd;onEnd=null;timers=[];build(v,fill,false);f?.()},230+C.length*38+70);
}
/* petits confettis depuis un bouton */
function pop(x,y){if(RM())return;const K=['#2f6bff','#ff4d5e','#ffb020','#18b26b','#ff8a4c'],f=document.createDocumentFragment(),l=[];for(let i=0;i<26;i++){const e=document.createElement('i');e.className='acf';e.style.background=K[i%5];f.append(e);l.push(e)}document.body.append(f);
  l.forEach((e,i)=>{const a=-Math.PI/2+(Math.random()-.5)*2.5,p=70+Math.random()*95,dx=Math.cos(a)*p,dy=Math.sin(a)*p,r=(Math.random()-.5)*900;
    e.animate([{transform:`translate(${x}px,${y}px) scale(.3)`,opacity:1,easing:'cubic-bezier(.1,.7,.3,1)'},{transform:`translate(${x+dx}px,${y+dy}px) rotate(${r*.5}deg)`,opacity:1,offset:.4,easing:'cubic-bezier(.5,0,.8,.6)'},{transform:`translate(${x+dx*1.35}px,${y+dy+150}px) rotate(${r}deg)`,opacity:0}],{duration:900+Math.random()*350,fill:'both'}).finished.then(()=>e.remove(),()=>e.remove())})}
/* calendrier : la sélection s'étire d'un jour à l'autre */
function slide(w,a){const b=w.querySelector('[aria-pressed=true]');if(!b||RM())return;const o=w.getBoundingClientRect(),z=b.getBoundingClientRect(),A={l:a.left-o.left,r:a.right-o.left},B={l:z.left-o.left,r:z.right-o.left};if(Math.abs(A.l-B.l)<2)return;
  const p=document.createElement('span');p.className='apl';p.style.cssText+=`top:${z.top-o.top}px;height:${z.height}px;background:${getComputedStyle(b).backgroundColor}`;w.style.position='relative';w.style.isolation='isolate';w.append(p);b.style.transition='none';b.style.background='transparent';
  const k=(l,r)=>({left:l+'px',width:r-l+'px'}),n=p.animate([{...k(A.l,A.r),easing:'cubic-bezier(.4,0,.3,1)'},{...k(Math.min(A.l,B.l),Math.max(A.r,B.r)),offset:.45,easing:'cubic-bezier(.2,.8,.2,1)'},k(B.l,B.r)],{duration:440,fill:'both'});
  n.finished.catch(()=>{}).then(()=>{p.remove();b.style.background='';b.style.transition=''})}

if(!window.REVFRAME){
  /* intro : tout est préparé derrière, et le logo ne commence à se dessiner que quand l'appareil est disponible et la page visible.
     Sinon, sur un ordinateur occupé, elle défilait sans qu'on la voie. */
  let pend=null;const intro=(start,pret=()=>true)=>{let t0=performance.now(),a=0,ok=0;const go=()=>{const f=pend;pend=null;f?.();requestAnimationFrame(()=>requestAnimationFrame(start))};
    const f=x=>{const d=x-a,w=pret();a=x;if(w===null)t0=performance.now();ok=pend&&w&&d<42?ok+1:0;if(document.hidden)ok=0;ok>=3||!document.hidden&&performance.now()-t0>2600?go():requestAnimationFrame(f)};requestAnimationFrame(f)};
  window.REVA={juge:mesure,intro,build,quick,replay,pop,stop,get busy(){return busy},
    /* appelé par desk.js à la place de son entrée habituelle ; « faux » : garder l'habituelle */
    enter(v,boot,fill,mv,framed){if(RM())return false;if(!boot){mvt(650);juge(650)}if(boot){const f=()=>build(v,fill,true,(window.REVINTRO?.lead||boot)+(MOB()?150:90));if(document.getElementById('dkspl')?.classList.contains('wait')||!window.REVSPL)pend=f;else f();return true}if(mv==='pop'||mv==='push'||framed)return false;quick(v,fill);return true}};
  document.addEventListener('click',e=>{const b=e.target.closest?.('[data-ck]');if(b){const q=b.getBoundingClientRect(),id=b.dataset.ck;requestAnimationFrame(()=>{if(document.querySelector(`[data-ck="${id}"][aria-pressed=true]`))pop(q.left+q.width/2,q.top+q.height/2)})}
    const d=e.target.closest?.('#d-wks [data-d]');if(d){const w=d.parentElement,o=w.querySelector('[aria-pressed=true]')?.getBoundingClientRect();if(o)requestAnimationFrame(()=>slide(w,o))}},true);
  return}

/* pages ouvertes dans un cadre : leurs blocs arrivent l'un après l'autre */
function blocks(){const o=[],go=(e,n)=>{for(const c of e.children){if(/^(SCRIPT|STYLE|TEMPLATE|DIALOG)$/.test(c.tagName))continue;const s=getComputedStyle(c);if(s.position==='fixed'||s.position==='sticky'||s.visibility==='hidden')continue;const r=vis(c);if(!r)continue;if(r.height>innerHeight*.5&&n<5&&c.children.length&&!c.matches('ul,table,svg,canvas'))go(c,n+1);else o.push(c);if(o.length>13)return}};go(document.body,0);return o}
function show(){if(RM())return;stop();mvt(900);juge(700);const b=blocks();if(!b.length)return;busy=true;b.forEach((e,i)=>inn(e,20+Math.min(i,8)*34,{y:26,t:460}));later(stop,1050)}
const hook=()=>{const o=window.REVVIS;if(!o)return;window.REVVIS=v=>{o(v);if(v)requestAnimationFrame(show)}};
document.addEventListener('DOMContentLoaded',hook,{once:true});
})();
