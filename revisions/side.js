/* Languette sur le côté de l'accueil : passer de la version actuelle à la bêta (chargée par les deux). */
(function(){
const ROOT=new URL('./',document.currentScript.src).href,BETA=!!window.REV_BETA,ME=window.REV_ALPHA?2:BETA?1:0;
const L=[{b:false,n:'Actuelle',s:'La version complète de tous les jours',u:ROOT},{b:true,n:'Bêta',s:'La nouvelle interface, en pause : si un bug apparaît, il ne sera pas corrigé pour le moment',u:ROOT+'beta/'},{b:true,n:'Alpha',s:'La bêta avec plus d’animations, pour essayer',u:ROOT+'alpha/'}];
function init(){
  const host=document.createElement('div');host.id='revside';document.body.appendChild(host);
  const R=host.attachShadow({mode:'open'});
  R.innerHTML=`<style>
:host{all:initial;color-scheme:inherit}*{box-sizing:border-box}
.w{font:500 15px/1.35 -apple-system,system-ui,sans-serif;--c:light-dark(#fff,#1d2033);--i:light-dark(#121320,#f3f4fa);--m:light-dark(#5b6283,#a8aed0);--l:light-dark(#dfe1ec,#343955);--a:light-dark(#3548b8,#a9b5ff);color:var(--i)}
button,a{font:inherit;color:inherit;-webkit-tap-highlight-color:transparent}
button:focus-visible,a:focus-visible{outline:3px solid var(--a);outline-offset:2px}
.t{position:fixed;z-index:30;right:0;top:42%;width:44px;height:92px;padding:0;border:0;background:none;cursor:pointer}
.t span{position:absolute;right:0;top:0;bottom:0;width:26px;display:grid;place-items:center;writing-mode:vertical-rl;transform:rotate(180deg);background:var(--c);border:1px solid var(--l);border-left:0;border-radius:0 12px 12px 0;font-size:12px;font-weight:700;box-shadow:0 4px 14px rgb(0 0 0/.14)}
.o{position:fixed;inset:0;z-index:9000;background:rgb(0 0 0/.35);opacity:0;visibility:hidden;transition:opacity .2s,visibility .2s}
.p{position:absolute;right:0;top:0;bottom:0;width:min(310px,84vw);padding:calc(env(safe-area-inset-top,0px) + 18px) 16px 18px;background:var(--c);border-radius:24px 0 0 24px;transform:translateX(100%);transition:transform .28s cubic-bezier(.22,1,.36,1);overflow:auto}
.o.on{opacity:1;visibility:visible}.o.on .p{transform:none}
.h{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}h2{font-size:21px;margin:0}
.x{width:44px;height:44px;border:0;border-radius:50%;background:none;font-size:24px;cursor:pointer}
a{display:block;text-decoration:none;border:1.5px solid var(--l);border-radius:18px;padding:14px;margin-bottom:10px}
a[aria-current]{border-color:var(--a)}
b{font-size:18px}.v{color:var(--m);margin-left:6px}small{display:block;font-size:14px;color:var(--m);margin-top:3px}
em{display:block;font-style:normal;font-weight:700;font-size:14px;color:var(--a);margin-top:9px}
.k{display:flex;justify-content:space-between;gap:8px;width:100%;min-height:50px;align-items:center;border:0;border-radius:18px;padding:0 16px;background:var(--a);color:light-dark(#fff,#14162a);font-weight:700;cursor:pointer;text-align:left}.k i{font-style:normal}.st{background:none;color:var(--i);border:1.5px solid var(--l);margin-bottom:10px}
p{font-size:13.5px;color:var(--m);margin:14px 2px 0}
@media(prefers-reduced-motion:reduce){.o,.p{transition:none}}
</style><div class="w"><button class="t" aria-label="Changer de version : actuelle, bêta ou alpha" aria-expanded="false"><span>${ME?L[ME].n:'Versions'}</span></button>
<div class="o"><div class="p" role="dialog" aria-modal="true" aria-label="Versions de l’appli"><div class="h"><h2>Versions</h2><button class="x" aria-label="Fermer">×</button></div>
${L.map((v,i)=>`<a href="${v.u}"${i===ME?' aria-current="page"':''}><b>${v.n}</b><span class="v"></span><small>${v.s}</small><em>${i===ME?'Tu es ici':'Ouvrir →'}</em></a>`).join('')}
${BETA&&window.REVLOOK?'<button class="k st"></button>':''}<button class="k nw">Quoi de neuf ?<i aria-hidden="true">→</i></button>
<p>Tes données restent en place quand tu changes de version.</p></div></div></div>`;
  const $=s=>R.querySelector(s),O=$('.o'),T=$('.t'),A=[...R.querySelectorAll('a')];let got=false;
  const open=()=>{O.classList.add('on');T.setAttribute('aria-expanded','true');$('.x').focus({preventScroll:true});
    if(!got){got=true;L.forEach((v,i)=>{if(i===ME){A[i].querySelector('.v').textContent=window.REV_VERSION;return}
      fetch(v.u+'version.json').then(r=>r.json()).then(j=>A[i].querySelector('.v').textContent=j.v).catch(()=>{got=false})})}};
  const shut=()=>{O.classList.remove('on');T.setAttribute('aria-expanded','false')};
  T.onclick=open;$('.x').onclick=()=>{shut();T.focus({preventScroll:true})};
  /* bêta : revenir à l'ancien style, ou reprendre le nouveau */
  const ST=$('.st'),lab=()=>{if(ST)ST.textContent=REVLOOK.on()?'Revenir à l’ancien style':'Passer au nouveau style'};lab();addEventListener('revlook',lab);if(ST)ST.onclick=()=>{shut();setTimeout(()=>REVLOOK.set(!REVLOOK.on()),220)};
  $('.nw').onclick=()=>{shut();if(window.REVHIST){REVHIST.open();return}const s=document.createElement('script');s.src=ROOT+'histo.js';s.onload=()=>REVHIST.open();document.head.append(s)};
  O.onclick=e=>{if(e.target===O)shut()};
  A.forEach((a,i)=>a.onclick=e=>{if(i===ME){e.preventDefault();shut()}});
  R.addEventListener('keydown',e=>{if(e.key==='Escape'){shut();T.focus();return}
    if(e.key==='Tab'&&O.classList.contains('on')){const f=[$('.x'),...A,...R.querySelectorAll('.k')],i=f.indexOf(R.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
  addEventListener('pageshow',e=>{if(e.persisted)shut()});
}
document.body?init():addEventListener('DOMContentLoaded',init);
})();
