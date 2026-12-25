/* 3.36 : ce que le CSS ne sait pas faire pour les styles « Liquid Glass ». Chargé par theme.js seulement avec ces styles.
   1. téléphone : la bulle de la barre est une loupe ; elle gonfle sous le doigt, le suit, grossit les icônes, puis se repose sur l'onglet choisi.
   2. ordinateur (Chrome, Edge) : le bord des cartes et de la barre dévie vraiment ce qu'il y a derrière.
   Rien ne tourne au repos. */
(function(){
const R=document.documentElement,on=()=>R.classList.contains('lg'),mob=()=>R.classList.contains('mob'),RM=()=>window.REVUI?.reduced();
/* ---------- 1. la loupe ---------- */
let L=null;
function lens(){
  const bar=document.getElementById('dkbar'),pin=bar?.querySelector('.dkin');if(!bar||!pin||L)return;
  const mk=(c,p=bar)=>{const e=document.createElement('span');e.className=c;e.setAttribute('aria-hidden','true');p.append(e);return e};
  const base=mk('lzb'),lz=mk('lz'),inn=mk('lzi',lz);mk('lzr',lz);let its=[],W=0,H=0,iw=0;
  const strip=()=>{its=[...bar.querySelectorAll('.dki.tel')];const h=its.map(i=>`<span class="lzt">${i.querySelector('svg').outerHTML}<b>${i.querySelector('.lb').textContent}</b>${i.querySelector('.dot2:not([hidden])')?'<i></i>':''}</span>`).join('');if(base._h!==h){base._h=h;base.innerHTML=inn.innerHTML=h}};
  /* x : centre, g : gonflement ; chacun avec sa vitesse */
  const s={x:0,vx:0,g:0,vg:0};let to=0,hold=null,raf=0,last=0,wait=0;
  const home=()=>{const m=/translateX\(([-\d.]+)px/.exec(pin.style.transform);return m&&pin.style.opacity!=='0'?+m[1]:s.x||W/2};
  const size=()=>{W=bar.clientWidth;H=bar.clientHeight;iw=its[0]?.offsetWidth||60;base.style.width=inn.style.width=W+'px';base.style.height=inn.style.height=H+'px'};
  function paint(){const st=Math.min(.32,Math.abs(s.vx)/5200),g=Math.max(-.05,s.g),w=(iw+4)*(1+.30*g+st),h=(H-10)*(1+.36*g-st*.42),x=s.x-w/2,y=(H-h)/2,m=1+.20*g,r=h/2;
    lz.style.cssText=`width:${w}px;height:${h}px;transform:translate3d(${x}px,${y}px,0);--g:${Math.min(1,Math.max(0,g))}`;
    inn.style.transform=`translate(${w/2}px,${h/2}px) scale(${m}) translate(${-s.x}px,${-H/2}px)`;
    /* les icônes de dessous sont découpées à la forme de la bulle : on ne les voit que dans la loupe */
    const a=Math.min(r,w/2);base.style.clipPath=`path(evenodd,"M-9-9H${W+9}V${H+9}H-9ZM${x+a} ${y}H${x+w-a}A${a} ${r} 0 0 1 ${x+w-a} ${y+h}H${x+a}A${a} ${r} 0 0 1 ${x+a} ${y}Z")`}
  function step(t){raf=0;const dt=Math.max(.001,Math.min(.032,(t-last)/1000||.008));last=t;const tg=hold?1:0,X=hold?hold.x:wait>t?s.w:to;
    for(let k=Math.ceil(dt/.004),h=dt/k;k>0;k--){s.vx+=((X-s.x)*(hold?620:330)-s.vx*(hold?42:27))*h;s.x+=s.vx*h;s.vg+=((tg-s.g)*420-s.vg*(hold?28:24))*h;s.g+=s.vg*h}
    if(!hold&&wait<=t&&Math.abs(s.x-to)<.2&&Math.abs(s.vx)<3&&Math.abs(s.g)<.003&&Math.abs(s.vg)<.03){s.x=to;s.vx=s.g=s.vg=0;paint();lz.classList.remove('up');return}
    paint();raf=requestAnimationFrame(step)}
  const run=()=>{if(RM()){s.x=to;s.vx=s.g=s.vg=0;paint();return}if(!raf){last=performance.now();raf=requestAnimationFrame(step)}};
  const sync=()=>{to=home();run()},cx=e=>{const b=bar.getBoundingClientRect();return Math.max(iw/2+3,Math.min(W-iw/2-3,e.clientX-b.left))},at=x=>its.reduce((a,i)=>Math.abs(i.offsetLeft+i.offsetWidth/2-x)<Math.abs(a.offsetLeft+a.offsetWidth/2-x)?i:a);
  const down=e=>{if(e.button||!e.isPrimary||RM())return;hold={x:cx(e),x0:e.clientX,it:e.target.closest('.dki.tel'),id:e.pointerId,m:false};lz.classList.add('up');run()};
  const move=e=>{if(!hold||e.pointerId!==hold.id)return;if(Math.abs(e.clientX-hold.x0)>8)hold.m=true;if(hold.m)hold.x=cx(e);run()};
  const up=e=>{if(!hold||e.pointerId!==hold.id)return;const h=hold,i=h.m?at(h.x):h.it;hold=null;s.w=i?i.offsetLeft+i.offsetWidth/2:to;wait=performance.now()+(e.type==='pointercancel'?0:320);run();
    /* glissé jusqu'à un autre onglet : on l'ouvre (un simple toucher suit le chemin habituel) */
    if(h.m&&e.type==='pointerup'&&i&&(i!==h.it||!i.contains(document.elementFromPoint(e.clientX,e.clientY))))i.click()};
  bar.addEventListener('pointerdown',down);addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up);
  const mo=new MutationObserver(sync);mo.observe(pin,{attributes:true,attributeFilter:['style']});const md=new MutationObserver(strip);bar.querySelectorAll('.dot2').forEach(d=>md.observe(d,{attributes:true,attributeFilter:['hidden']}));
  const ro=new ResizeObserver(()=>{size();to=home();if(!raf){s.x=to;paint()}});
  strip();size();to=s.x=home();paint();ro.observe(bar);bar.classList.add('gz');
  L={free(){cancelAnimationFrame(raf);mo.disconnect();md.disconnect();ro.disconnect();bar.removeEventListener('pointerdown',down);removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);base.remove();lz.remove();bar.classList.remove('gz');L=null}}}
/* ---------- 2. réfraction au bord (navigateurs Chromium) ---------- */
const CH=/Chrome\/\d/.test(navigator.userAgent)&&!/Mobile/.test(navigator.userAgent),SEL='#dkbar,.dk .dc,.dk .dbn,.bnt,.pg-part .hero';let svg=null,ro=null,mo=null,n=0;const S=new Map();
/* carte de déplacement : dans une bande au bord, chaque point va chercher plus loin vers l'intérieur, de plus en plus fort, comme l'arrondi d'une lentille */
function map(w,h,r,b){const k=.5,W=Math.max(2,Math.round(w*k)),H=Math.max(2,Math.round(h*k)),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),d=x.createImageData(W,H),a=d.data;r=Math.min(r,w/2,h/2);
  for(let j=0,i=0;j<H;j++)for(let q=0;q<W;q++,i+=4){const px=(q+.5)/k-w/2,py=(j+.5)/k-h/2,qx=Math.abs(px)-w/2+r,qy=Math.abs(py)-h/2+r,mx=Math.max(qx,0),my=Math.max(qy,0),l=Math.hypot(mx,my),sd=l+Math.min(Math.max(qx,qy),0)-r;let nx=0,ny=0;
    if(-sd<b){if(l>0){nx=mx/l;ny=my/l}else if(qx>qy)nx=1;else ny=1;const t=1-Math.max(0,-sd)/b,f=1-Math.sqrt(Math.max(0,1-t*t));nx*=-Math.sign(px)*f;ny*=-Math.sign(py)*f}
    a[i]=128+127*nx;a[i+1]=128+127*ny;a[i+2]=128;a[i+3]=255}
  x.putImageData(d,0,0);return c.toDataURL()}
function lensOn(e){if(!svg)return;const w=e.offsetWidth,h=e.offsetHeight;let o=S.get(e);if(w<40||h<30||w*h>1.3e6){if(o){e.style.removeProperty('--rf')}return}if(o&&o.w===w&&o.h===h)return;
  if(!o){o={id:'rvv'+ ++n};S.set(e,o);const f=document.createElementNS('http://www.w3.org/2000/svg','filter');f.id=o.id;o.f=f;svg.append(f)}
  o.w=w;o.h=h;const r=parseFloat(getComputedStyle(e).borderTopLeftRadius)||20;
  o.f.setAttribute('filterUnits','userSpaceOnUse');o.f.setAttribute('primitiveUnits','userSpaceOnUse');for(const[k,v]of Object.entries({x:0,y:0,width:w,height:h,'color-interpolation-filters':'sRGB'}))o.f.setAttribute(k,v);
  o.f.innerHTML=`<feGaussianBlur in="SourceGraphic" stdDeviation="${e.id==='dkbar'?3:5}" result="b"/><feImage href="${map(w,h,r,e.id==='dkbar'?20:30)}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feDisplacementMap in="b" in2="m" scale="${e.id==='dkbar'?70:110}" xChannelSelector="R" yChannelSelector="G"/>`;
  e.style.setProperty('--rf',`url(#${o.id})`)}
function refr(){if(svg||!CH||mob())return;svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('aria-hidden','true');svg.style.cssText='position:absolute;width:0;height:0;overflow:hidden';document.body.append(svg);R.classList.add('rfr');
  let tm=0;ro=new ResizeObserver(l=>{clearTimeout(tm);tm=setTimeout(()=>S.forEach((o,e)=>e.isConnected?lensOn(e):(o.f.remove(),S.delete(e))),120)});
  const scan=()=>{document.querySelectorAll(SEL).forEach(e=>{if(!S.has(e)&&e.offsetWidth){lensOn(e);ro.observe(e)}});S.forEach((o,e)=>{if(!e.isConnected){o.f.remove();S.delete(e)}})};let q=0;const later=()=>{if(!q){q=1;setTimeout(()=>{q=0;scan()},90)}};
  scan();mo=new MutationObserver(later);mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
  /* appareil trop lent : on garde le verre simple */
  let k=0,sum=0,pt=0,go=false;addEventListener('scroll',()=>{if(go||k>=40||!svg)return;go=true;const f=t=>{if(pt){const d=t-pt;if(d<200){sum+=d;k++}}pt=t;if(k<40&&svg){if(performance.now()-ls<160)requestAnimationFrame(f);else{go=false;pt=0}}else if(sum/k>26)off()};requestAnimationFrame(f)},{passive:true});let ls=0;addEventListener('scroll',()=>ls=performance.now(),{passive:true})}
function off(){if(!svg)return;ro.disconnect();mo.disconnect();S.forEach((o,e)=>e.style.removeProperty('--rf'));S.clear();svg.remove();svg=null;R.classList.remove('rfr')}
function upd(){const v=on();if(v&&mob())lens();else L?.free();if(v&&!mob()&&!R.classList.contains('lent'))refr();else off()}
const go=()=>{upd();addEventListener('revlook',upd);matchMedia('(min-width:1000px) and (hover:hover) and (pointer:fine)').addEventListener('change',()=>setTimeout(upd,60))};
document.readyState==='complete'?go():addEventListener('load',go);
window.REVVERRE={upd,get lens(){return !!L},get n(){return S.size}};
})();
