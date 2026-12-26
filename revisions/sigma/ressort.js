/* Révisions Σ : le mouvement. Tout l'écran bouge avec ces quelques fonctions, et rien d'autre que transform et opacity n'est animé :
   le processeur graphique s'en charge seul, à la fréquence de l'écran (120 images par seconde sur un iPhone Pro).
   Un ressort n'est pas donné comme courbe linear() : Safari la calculerait lui-même, image par image. On calcule ici ses étapes, une fois. */
(function(){
'use strict';
const H=document.documentElement,calme=()=>H.classList.contains('calme'),PAS=36;
/* k raideur, c frottement : la position d'un ressort amorti, de 0 à 1, en PAS étapes, et sa durée en ms */
function ressort(k,c){const w=Math.sqrt(k),z=c/(2*w),f=t=>{if(z<1){const d=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*t)*(Math.cos(d*t)+z*w/d*Math.sin(d*t))}return 1-Math.exp(-w*t)*(1+w*t)};
  let T=.16;while(T<2.2&&(Math.abs(f(T)-1)>.002||Math.abs(f(T+.05)-1)>.002))T+=.02;return{p:Array.from({length:PAS+1},(_,i)=>i===PAS?1:f(T*i/PAS)),d:Math.round(T*1000)}}
/* une courbe ordinaire sous la même forme : cubique qui démarre vite et se pose */
const pose=(d,n=3)=>({p:Array.from({length:PAS+1},(_,i)=>1-Math.pow(1-i/PAS,n)),d});
/* aller-retour doux aux deux bouts, pour les grands gestes */
const deux=d=>({p:Array.from({length:PAS+1},(_,i)=>{const x=i/PAS;return x<.36?.5*Math.pow(x/.36,2.2)*.52:1-.74*Math.pow(1-(x-.36)/.64,3)*1}),d});
const DOUX=ressort(190,27.5),VIF=ressort(430,33),REB=ressort(400,21),LENT=ressort(90,19),GLISSE=ressort(300,30);
/* mélange de deux valeurs écrites, nombre par nombre : « translate3d(0,40px,0) » et « none » */
const NB=/(?<![a-z\d.])-?\d*\.?\d+(?:e-?\d+)?/gi;
const neutre=s=>s.replace(/([a-z\d]+)\(([^)]*)\)/gi,(_,f,a)=>f+'('+a.replace(NB,/^scale/i.test(f)?'1':'0')+')');
function entre(a,b){a=String(a);b=String(b);if(a==='none')a=b==='none'?b:neutre(b);else if(b==='none')b=neutre(a);const x=a.match(NB)?.map(Number)||[],y=b.match(NB)?.map(Number)||[];if(!x.length||x.length!==y.length)return p=>p<1?a:b;const m=b.split(NB);return p=>{let r=m[0];for(let i=0;i<x.length;i++)r+=+(x[i]+(y[i]-x[i])*p).toFixed(4)+m[i+1];return r}}
/* les étapes d'une animation. K : deux images clés, ou une fonction de l'avancée (de 0 à 1, elle peut dépasser 1) */
function etapes(K,s){if(typeof K==='function')return s.p.map(K);const f=Object.keys(K[1]).filter(k=>k in K[0]).map(k=>[k,entre(K[0][k],K[1][k])]);return s.p.map(p=>{const o={};for(const [k,g] of f)o[k]=k==='opacity'?Math.max(0,Math.min(1,g(p))):g(p);return o})}
/* joue. o : q retard, d durée, f fill, e courbe si K a plus de deux images clés */
function an(e,K,s=DOUX,o={}){if(!e)return null;const c=calme();if(Array.isArray(K)&&K.length>2)return e.animate(K,{duration:c?1:o.d||500,easing:o.e||'ease-out',delay:c?0:o.q||0,fill:o.f||'backwards'});
  return e.animate(etapes(K,s),{duration:c?1:o.d||s.d,delay:c?0:o.q||0,fill:o.f||'backwards',easing:'linear'})}
const vus=L=>[...L].filter(Boolean);
/* entrées en cascade : ce qui est hors de l'écran ne joue pas */
const monte=(L,q=0,p=45,y=30,s=DOUX)=>vus(L).forEach((e,i)=>an(e,[{opacity:0,transform:`translate3d(0,${y}px,0)`},{opacity:1,transform:'none'}],s,{q:q+i*p}));
const cote=(L,x=40,q=0,p=40,s=DOUX)=>vus(L).forEach((e,i)=>an(e,[{opacity:0,transform:`translate3d(${x}px,0,0)`},{opacity:1,transform:'none'}],s,{q:q+i*p}));
const pop=(L,q=0,p=50,k=.55)=>vus(L).forEach((e,i)=>an(e,[{opacity:0,transform:`scale(${k})`},{opacity:1,transform:'none'}],REB,{q:q+i*p}));
const fondu=(e,q=0,d=320,de=0,a=1,f)=>an(e,[{opacity:de},{opacity:a}],pose(d,2),{q,f});
/* un mot qui monte derrière un bord : <span class="rl"><span>mot</span></span> */
const roule=(e,q=0,sens=1,s=DOUX)=>an(e,[{transform:`translate3d(0,${112*sens}%,0)`},{transform:'none'}],s,{q});
/* un rideau : la boîte glisse, son contenu glisse à l'envers, on découvre sans rien redessiner. e > contenu */
const rideau=(e,q=0,d=900)=>{const s=deux(d);an(e,[{transform:'translate3d(0,-101%,0)'},{transform:'none'}],s,{q});an(e.firstElementChild,[{transform:'translate3d(0,101%,0)'},{transform:'none'}],s,{q})};
/* un nombre qui compte */
function compte(e,v,q=0,d=900,suf=''){if(!e)return;if(calme()){e.textContent=v+suf;return}const t0=performance.now()+q;let der=-1;const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/d)),n=Math.round(v*(1-Math.pow(1-k,4)));if(n!==der)e.textContent=(der=n)+suf;if(k<1&&e.isConnected)requestAnimationFrame(f)};e.textContent='0'+suf;requestAnimationFrame(f)}
/* où l'on vient de toucher : les pages s'ouvrent de là */
const ou={x:0,y:0,t:-1e9};addEventListener('pointerdown',e=>{ou.x=e.clientX;ou.y=e.clientY;ou.t=performance.now()},{capture:true,passive:true});
const origine=()=>performance.now()-ou.t<1600?[ou.x,ou.y]:[innerWidth/2,innerHeight*.72];
/* ---- la pilule noire qui coule d'un choix à l'autre ----
   Trois boîtes emboîtées : la première tient le bord gauche, la seconde le bord droit, la dernière garde les mots en place. Elles ne font que glisser. */
const TR=(e)=>{const m=/matrix(3d)?\(([^)]+)\)/.exec(getComputedStyle(e).transform);if(!m)return 0;const v=m[2].split(',');return+v[m[1]?12:4]};
const lieu=(z,b)=>({x:b.offsetLeft,w:b.offsetWidth});
function pilule(z,opt={}){/* z contient les boutons ; le choix actif porte aria-pressed=true ou aria-current */
  const act=z.querySelector(':scope>[aria-pressed=true],:scope>[aria-current]');let a=z._pil;
  if(!act){if(a){a.remove();z._pil=null}return}
  const der=[...z.children].filter(b=>!b.classList.contains('pilw')).at(-1),W=der.offsetLeft+der.offsetWidth+2,n=lieu(z,act),t=opt.top??act.offsetTop,h=act.offsetHeight;let d=null;
  if(a?.isConnected&&a._W===W){const [A,B]=[a,a.firstElementChild];if(a._x===n.x&&a._w===n.w&&a._t===t)return;d={x:TR(A),w:TR(B)+W}}
  else{a?.remove();a=document.createElement('div');a.className='pil_';a.setAttribute('aria-hidden','true');a.innerHTML='<div><div></div></div>';const c=a.firstElementChild.firstElementChild;if(!opt.nu)for(const b of z.children){if(b.classList.contains('pilw'))continue;const s=document.createElement('span');s.innerHTML=b.innerHTML;s.className=b.className;s.style.cssText=`left:${b.offsetLeft}px;width:${b.offsetWidth}px;height:${b.offsetHeight}px`;c.append(s)}const w=document.createElement('div');w.className='pilw';w.append(a);z.append(w);a.remove=()=>w.remove();z._pil=a;a._W=W}
  const [A,B]=[a,a.firstElementChild],C=B.firstElementChild;a.style.cssText=`width:${W}px;height:${h}px`;a.parentNode.style.cssText=`width:${W}px;height:${h}px;top:${t}px`;a._x=n.x;a._w=n.w;a._t=t;
  const k=(x,w)=>[`translate3d(${x}px,0,0)`,`translate3d(${w-W}px,0,0)`,`translate3d(${W-w-x}px,0,0)`],f=k(n.x,n.w);[A,B,C].forEach((e,i)=>{e.getAnimations().forEach(q=>q.cancel());e.style.transform=f[i]});
  if(d&&opt.doux!==0&&!calme()){const o=k(d.x,d.w);[A,B,C].forEach((e,i)=>an(e,[{transform:o[i]},{transform:f[i]}],GLISSE))}}
/* ---- la photo d'une carte devient la grande photo d'une page, et l'inverse ----
   La boîte change de taille par scale, l'image compense : rien n'est redessiné. r : rectangle de la carte, R : rectangle final */
function photo(src,r,R,s,o={}){const z=document.createElement('div');z.className='envol';z.setAttribute('aria-hidden','true');z.style.cssText=`left:${R.left}px;top:${R.top}px;width:${R.width}px;height:${R.height}px`;const im=new Image;im.src=src;im.draggable=false;z.append(im);(o.hote||document.getElementById('app')).append(z);
  const x0=r.left-R.left,y0=r.top-R.top,sx=r.width/R.width,sy=r.height/R.height,k0=Math.max(sx,sy),l=(a,b,p)=>a+(b-a)*p;z.style.borderRadius=`${24/sx}px / ${24/sy}px`;
  const A=p=>{p=o.inv?1-p:p;return{transform:`translate3d(${l(x0,0,p)}px,${l(y0,0,p)}px,0) scale(${l(sx,1,p)},${l(sy,1,p)})`}},B=p=>{p=o.inv?1-p:p;const k=l(k0,1,p);return{transform:`scale(${k/l(sx,1,p)},${k/l(sy,1,p)})`}};
  const a=an(z,A,s,{f:'both'});an(im,B,s,{f:'both'});return{z,a}}
/* ---- un disque qui grandit depuis le doigt : le fond de la page qui s'ouvre ---- */
function disque(x,y,ferme,d){const R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+30,Q=3,D=2*R/Q,e=document.createElement('i');e.className='disque';e.style.cssText=`left:${x-D/2}px;top:${y-D/2}px;width:${D}px;height:${D}px`;document.body.append(e);const s0=26/D,s=ferme?{p:Array.from({length:PAS+1},(_,i)=>{const t=i/PAS;return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}),d:d||430}:deux(d||560);
  const a=an(e,ferme?[{transform:`scale(${Q})`},{transform:`scale(${s0*.2})`}]:[{transform:`scale(${s0})`},{transform:`scale(${Q})`}],s,{f:'both'});return{e,a}}
/* un petit anneau orange sous le doigt */
function onde(x,y){if(calme())return;const o=document.createElement('i');o.className='ond';o.style.left=x+'px';o.style.top=y+'px';document.body.append(o);an(o,[{transform:'scale(.35)',opacity:.9},{transform:'scale(1.3)',opacity:0}],pose(520,3),{f:'both'}).onfinish=()=>o.remove()}
/* la photo d'une séance finie s'envole vers le compteur */
function vole(src,A,B,fin){const T=58,v=document.createElement('div');v.className='vole';v.innerHTML=`<img src="${src}" alt="">`;document.body.append(v);const x0=A.left+A.width/2-T/2,y0=A.top+A.height/2-T/2,x1=B.left+B.width/2-T/2,y1=B.top+B.height/2-T/2,h=Math.min(90,Math.abs(y1-y0)*.25+30);
  const E=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;an(v,t0=>{const t=E(t0),g=t<.16?.3+t/.16*.8:1.1-.74*Math.pow((t-.16)/.84,2);return{transform:`translate3d(${x0+(x1-x0)*t}px,${y0+(y1-y0)*t-Math.sin(Math.PI*t)*h}px,0) scale(${g}) rotate(${-10*Math.sin(Math.PI*t)}deg)`,opacity:t>.97?0:1}},{p:Array.from({length:PAS+1},(_,i)=>i/PAS),d:720},{f:'both'}).onfinish=()=>{v.remove();fin?.()}}
window.MV={ressort,pose,deux,DOUX,VIF,REB,LENT,GLISSE,an,monte,cote,pop,fondu,roule,rideau,compte,ou,origine,pilule,photo,disque,onde,vole};
})();
