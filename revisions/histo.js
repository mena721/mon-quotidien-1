/* Historique des versions, le même dans la version actuelle et dans la bêta : une version par écran, rien à faire défiler.
   REVHIST.open() l'affiche ; les textes viennent de versions.js, tenu à jour par tools/ship.py. */
(function(){
const SRC=document.currentScript.src,ROOT=new URL('./',SRC).href,BETA=!!window.REV_BETA,HERE=window.REV_ALPHA?'alpha':BETA?'beta':'normal';
const add=(d,u)=>new Promise((ok,ko)=>{const s=d.createElement('script');s.src=u;s.onload=ok;s.onerror=ko;d.head.append(s)});
/* page affichée dans un cadre de la bêta : la fenêtre s'ouvre sur tout l'écran, pas seulement dans le cadre */
if(window.REVFRAME){window.REVHIST={open:async()=>{if(!parent.REVHIST)await add(parent.document,SRC);parent.REVHIST.open()}};return}
const E=t=>String(t).replace(/« /g,'«\u00a0').replace(/ ([»!?:])/g,'\u00a0$1').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cap=s=>s[0].toUpperCase()+s.slice(1),day=(d,o)=>new Date(d+'T12:00').toLocaleDateString('fr-FR',o);
const still=()=>!!window.REVUI?.reduced?.();
/* « Partiels : texte » → le sujet devient une étiquette */
const note=t=>{const m=t.match(/^([^:«(]{2,26}?)\s:\s(.+)$/s);return m?`<li><b>${E(m[1])}</b><span>${E(cap(m[2]))}</span></li>`:`<li><span>${E(t)}</span></li>`};
const AR=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,L='M15 6l-6 6 6 6',R='M9 6l6 6-6 6';
let host,Q,tab=HERE,i=0,from=null;
const list=()=>window.REV_VERSIONS?.[tab]||[];
function build(){
  host=document.createElement('div');host.id='revhist';document.body.append(host);Q=host.attachShadow({mode:'open'});
  Q.innerHTML=`<style>
:host{all:initial;color-scheme:inherit}*{box-sizing:border-box;min-width:0}
.o{--p:${BETA?'var(--card,light-dark(#fff,#1a1c2b))':'light-dark(#fff,#1a1c2b)'};--i:${BETA?'var(--ink,light-dark(#121320,#f3f4fa))':'light-dark(#121320,#f3f4fa)'};--m:${BETA?'var(--mute,light-dark(#5b6283,#a8aed0))':'light-dark(#5b6283,#a8aed0)'};--s:${BETA?'var(--soft,light-dark(#eef0f8,#272a41))':'light-dark(#eef0f8,#272a41)'};--l:light-dark(rgb(16 24 40/.11),rgb(230 240 255/.13));--a:${BETA?'var(--g,light-dark(#3548b8,#a9b5ff))':'light-dark(#3548b8,#a9b5ff)'};--on:light-dark(#fff,#10131f);
 position:fixed;inset:0;z-index:9200;display:grid;place-items:center;background:rgb(0 0 0/.42);opacity:0;visibility:hidden;transition:opacity .22s,visibility .22s;font:500 16px/1.5 ${BETA?'Geist,':''}-apple-system,system-ui,sans-serif;color:var(--i)}
.o.on{opacity:1;visibility:visible}
.d{width:min(820px,calc(100vw - 3rem));height:min(600px,calc(100vh - 3rem));display:grid;grid-template:auto minmax(0,1fr) auto/190px minmax(0,1fr);background:var(--p);border-radius:28px;overflow:hidden;box-shadow:0 30px 80px -20px rgb(0 0 0/.5);transform:translateY(22px) scale(.98);transition:transform .34s cubic-bezier(.22,.9,.24,1)}
.on .d{transform:none}
button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}button:focus-visible{outline:3px solid var(--a);outline-offset:2px}
svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;flex:none}
.h{grid-column:1/-1;display:flex;align-items:center;gap:14px;padding:18px 18px 14px 24px;border-bottom:1px solid var(--l)}
h2{font-size:21px;font-weight:700;letter-spacing:-.02em;margin:0;flex:1}
.t{display:flex;background:var(--s);border-radius:99px;padding:4px}.t button{min-height:38px;padding:0 16px;border-radius:99px;font-size:15px;font-weight:600;color:var(--m)}.t button[aria-pressed=true]{background:var(--a);color:var(--on)}
.x{width:44px;height:44px;border-radius:50%;display:grid;place-items:center}.x:hover{background:var(--s)}
.v{overflow:auto;padding:12px 10px;border-right:1px solid var(--l);display:flex;flex-direction:column;gap:2px;scrollbar-width:thin}
.v button{display:flex;align-items:baseline;justify-content:space-between;gap:8px;padding:9px 14px;border-radius:13px;text-align:left;flex:none;transition:background-color .2s}.v b{font-weight:650;font-variant-numeric:tabular-nums}.v small{font-size:13px;color:var(--m)}
.v button:hover{background:var(--s)}.v button[aria-current]{background:var(--a);color:var(--on)}.v [aria-current] small{color:inherit;opacity:.85}
.c{overflow:hidden auto;padding:26px 30px 20px;scrollbar-width:thin}.c:focus{outline:0}
.n{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.n strong{font-size:52px;line-height:1;font-weight:700;letter-spacing:-.045em;font-variant-numeric:tabular-nums}
.n em{font-style:normal;font-size:13px;font-weight:650;background:color-mix(in srgb,var(--a) 16%,transparent);color:var(--a);border-radius:99px;padding:4px 11px}
.w{color:var(--m);margin:8px 0 0;font-size:15px}
ul{list-style:none;margin:20px 0 0;padding:0;display:grid;gap:14px}li{padding-left:16px;position:relative}li:before{content:"";position:absolute;left:0;top:.35em;bottom:.35em;width:4px;border-radius:4px;background:var(--a);opacity:.55}
li b{display:block;font-size:13px;font-weight:650;color:var(--a);line-height:1.4}li span{display:block;text-wrap:pretty}
.f{grid-column:2;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 18px 14px;border-top:1px solid var(--l)}.v{grid-row:2/4}
.f button{display:flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border-radius:99px;font-weight:600;font-size:15px}.f button:hover{background:var(--s)}.f button:disabled{opacity:.32;pointer-events:none}.f span{font-size:14px;color:var(--m);font-variant-numeric:tabular-nums}
@media (max-width:700px){.o{place-items:end center}
 .d{width:100%;height:min(640px,86vh);height:min(640px,86dvh);grid-template:auto auto minmax(0,1fr) auto/minmax(0,1fr);border-radius:28px 28px 0 0;transform:translateY(60px)}
 .h{padding:14px 10px 10px 20px;gap:8px;border:0}h2{font-size:19px}.t button{padding:0 13px}
 .h{gap:8px}h2{font-size:18px;white-space:nowrap}.t button{padding:0 11px;font-size:14px}
 .v{grid-row:auto;flex-direction:row;gap:6px;overflow:auto hidden;padding:4px 20px 12px;border:0;border-bottom:1px solid var(--l);scrollbar-width:none}.v::-webkit-scrollbar{display:none}
 .v button{background:var(--s);padding:0 16px;min-height:44px;align-items:center;border-radius:99px}.v small{display:none}
 .c{padding:20px 20px 16px}.n strong{font-size:44px}.f{grid-column:1;padding:8px 8px calc(env(safe-area-inset-bottom,0px) + 10px)}}
@media (prefers-reduced-motion:reduce){.o,.d{transition:none}}
</style><div class="o"><div class="d" role="dialog" aria-modal="true" aria-label="Historique des versions">
<div class="h"><h2>Quoi de neuf</h2><div class="t"><button data-t="normal">Actuelle</button><button data-t="beta">Bêta</button><button data-t="alpha">Alpha</button></div><button class="x" aria-label="Fermer">${AR('M6 6l12 12M18 6L6 18')}</button></div>
<div class="v" aria-label="Versions"></div><div class="c" tabindex="-1" aria-live="polite"></div>
<div class="f"><button data-g="-1">${AR(L)}Plus récente</button><span></span><button data-g="1">Plus ancienne${AR(R)}</button></div></div></div>`;
  const O=Q.querySelector('.o');
  O.addEventListener('click',e=>{if(e.target===O||e.target.closest('.x')){shut();return}let b;
    if((b=e.target.closest('[data-t]'))){if(b.dataset.t!==tab){tab=b.dataset.t;i=0;draw(0)}}
    else if((b=e.target.closest('[data-i]')))to(+b.dataset.i);else if((b=e.target.closest('[data-g]')))to(i+ +b.dataset.g)});
  Q.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')shut();
    else if(e.key==='ArrowRight'||e.key==='ArrowDown'&&e.target.closest('.v')){e.preventDefault();to(i+1)}else if(e.key==='ArrowLeft'||e.key==='ArrowUp'&&e.target.closest('.v')){e.preventDefault();to(i-1)}
    else if(e.key==='Tab'){const f=[...Q.querySelectorAll('button:not(:disabled)')].filter(b=>!b.dataset.i||b.hasAttribute('aria-current')),k=f.indexOf(Q.activeElement);e.preventDefault();f[(k+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
  /* téléphone : glisser le texte vers la gauche ou la droite change aussi de version */
  let x=0,y=0;const C=Q.querySelector('.c');C.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
  C.addEventListener('touchend',e=>{const t=e.changedTouches[0],dx=t.clientX-x,dy=t.clientY-y;if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(dy))to(i+(dx<0?1:-1))},{passive:true});
}
function to(n){const l=list();n=Math.max(0,Math.min(l.length-1,n));if(n===i)return;const d=Math.sign(n-i);i=n;draw(d)}
function draw(dir){
  const l=list(),x=l[i],V=Q.querySelector('.v'),C=Q.querySelector('.c'),$=s=>Q.querySelector(s);
  Q.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===tab));
  if(V.dataset.k!==tab){V.dataset.k=tab;V.innerHTML=l.map((x,n)=>`<button data-i="${n}"><b>${E(x.v)}</b><small>${day(x.d,{day:'numeric',month:'short'})}</small></button>`).join('')}
  V.querySelectorAll('button').forEach((b,n)=>{const on=n===i;on?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current');b.tabIndex=on?0:-1});
  if(!x){C.innerHTML='<p class="w">Historique indisponible pour le moment.</p>';return}
  const me=tab===HERE&&x.v===window.REV_VERSION;
  C.innerHTML=`<div class="n"><strong>${E(x.v)}</strong>${me?'<em>Ta version</em>':i?'':'<em>La plus récente</em>'}</div><p class="w">${cap(day(x.d,{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}</p><ul>${x.n.map(note).join('')}</ul>`;
  C.scrollTop=0;$('.f span').textContent=`${i+1} / ${l.length}`;$('[data-g="-1"]').disabled=!i;$('[data-g="1"]').disabled=i===l.length-1;
  const b=V.children[i],s=!still()&&dir!==undefined?'smooth':'auto';V.scrollTo({left:b.offsetLeft-V.offsetLeft-(V.clientWidth-b.offsetWidth)/2,top:b.offsetTop-V.offsetTop-(V.clientHeight-b.offsetHeight)/2,behavior:s});
  if(dir!==undefined&&!still())[...C.children].forEach((e,n)=>e.animate([{opacity:0,transform:dir?`translateX(${dir*22}px)`:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:240,delay:n*25,easing:'cubic-bezier(.22,.9,.24,1)',fill:'backwards'}));
}
async function open(){
  if(!window.REV_VERSIONS)try{await add(document,ROOT+'versions.js')}catch(e){}
  if(!host)build();
  /* styles en verre : la fenêtre reste opaque, pour qu'on puisse lire */
  {const c=document.documentElement.classList,o=Q.querySelector('.o');c.contains('lg')?o.style.setProperty('--p',c.contains('lgv')?'light-dark(#e3f1ea,#10251e)':'light-dark(#efe9e4,#211c19)'):o.style.removeProperty('--p')}
  from=document.activeElement;tab=HERE;i=0;Q.querySelector('.v').dataset.k='';draw();
  void host.offsetWidth;Q.querySelector('.o').classList.add('on');Q.querySelector('.x').focus({preventScroll:true});
}
function shut(){Q.querySelector('.o').classList.remove('on');from?.focus?.({preventScroll:true})}
window.REVHIST={open,close:shut};
})();
