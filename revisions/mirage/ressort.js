/* Révisions Mirage : le mouvement. Tout l'écran bouge avec ces quelques fonctions, et rien d'autre que transform et opacity n'est animé :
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
const DOUX=ressort(190,27.5),VIF=ressort(430,33),REB=ressort(400,21),LENT=ressort(90,19),GLISSE=ressort(300,30),SOUPLE=ressort(185,22.5);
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
const monte=(L,q=0,p=45,y=30,s=SOUPLE)=>vus(L).forEach((e,i)=>an(e,bascule(0,y,Math.min(13,Math.abs(y)*.32),.045),s,{q:q+i*p}));
/* un bloc arrive en se redressant : il vient de (x,y), penché de r degrés, un peu plus petit de k */
const bascule=(x,y,r=10,k=.04)=>p=>{const m=1-p;return{opacity:Math.max(0,Math.min(1,p*1.7)),transform:`perspective(1000px) translate3d(${(x*m).toFixed(2)}px,${(y*m).toFixed(2)}px,0) rotateX(${(-r*m).toFixed(3)}deg) scale(${(1-k*m).toFixed(4)})`}};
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

/* ================= LES PASSAGES DE MIRAGE =================
   Une page ne remplace jamais une autre d'un coup : la sortie de l'une est l'entrée de l'autre. Toujours les mêmes règles : seulement transform et opacity,
   départ vif, arrivée longue et douce, et tout nouveau geste coupe proprement le mouvement en cours. */
let pc=null;const coupe=()=>{const f=pc;pc=null;f?.()},passage=f=>{coupe();pc=f;return()=>{if(pc===f){pc=null;f()}}};
/* l'anneau de lumière : dessiné une fois à sa plus grande taille, donc net du début à la fin */
const ELAN=d=>({p:Array.from({length:PAS+1},(_,i)=>{const t=i/PAS;return Math.pow(t,1.35)*(1-t)+(1-Math.pow(1-t,2.4))*t}),d});
const FERME=d=>({p:Array.from({length:PAS+1},(_,i)=>{const t=i/PAS;return t<.42?Math.pow(t/.42,2)*.42:1-.58*Math.pow(1-(t-.42)/.58,1.45)}),d});
function halo(x,y,o={}){if(calme())return null;const R0=o.R||Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+24,R=R0/.915,z=document.createElement('div');z.className='halo';z.setAttribute('aria-hidden','true');z.style.cssText=`left:${x-R}px;top:${y-R}px;width:${2*R}px;height:${2*R}px`;z.innerHTML='<i></i><i></i>';document.body.append(z);
  /* le second, plus fin, n'apparaît que déjà grand : réduit, son trait se casserait en pointillés */
  const s=o.s||ELAN(o.d||440),g=(e,q,m,a,b)=>an(e,p=>{p=o.inv?1-p:p;p=Math.max(0,p);return{transform:`scale(${((o.k0||.03)+(1-(o.k0||.03))*p).toFixed(4)})`,opacity:Math.max(0,Math.min(1,(p-a)/b))*m*Math.max(0,1-Math.pow(p,3)*.8)}},s,{q,f:'both'});g(z.firstChild,o.q||0,1,0,.1);g(z.lastChild,(o.q||0)+55,.6,.2,.2).onfinish=()=>z.remove();return z}
/* la page suivante se découvre dans l'anneau : un rond de sa couleur, collé à la lumière. quand(d) : à quel moment il atteint un point à d pixels du doigt */
function flaque(x,y,o={}){const h=o.hote||document.body,b=h.getBoundingClientRect(),R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+24,e=document.createElement('i'),s=o.inv?FERME(o.d||430):ELAN(o.d||440);e.className='flq '+(o.c||'');e.style.cssText=`left:${x-R-b.left}px;top:${y-R-b.top}px;width:${2*R}px;height:${2*R}px;${o.fond?'background:'+o.fond:''}`;h.append(e);const a=an(e,p=>{p=o.inv?1-p:p;return{transform:`scale(${((o.inv?.004:.03)+.97*p).toFixed(4)})`}},s,{f:'both'});halo(x,y,{s,inv:o.inv});if(o.bout)setTimeout(()=>{if(e.isConnected)return;o.bout()},s.d+30);return{e,a,quand:d=>{let i=0;while(i<PAS&&s.p[i]*R<d)i++;return s.d*i/PAS}}}
/* l'état d'un bloc en ce moment, même en plein mouvement */
const ici_=e=>{if(!e.getAnimations().length)return['',1];const c=getComputedStyle(e);return[c.transform==='none'?'':' '+c.transform,+c.opacity]};
/* l'onde pousse les blocs : chacun part (ou arrive) dans la direction qui l'éloigne du doigt, avec un retard selon sa distance */
const place=(L,x,y)=>L.map(e=>{const r=e.getBoundingClientRect(),dx=r.left+r.width/2-x,dy=r.top+r.height/2-y,d=Math.hypot(dx,dy)||1;return{e,h:r.height,d,u:dx/d,v:dy/d,m:ici_(e)}});
const VITE=d=>({p:Array.from({length:PAS+1},(_,i)=>Math.pow(i/PAS,1.7)),d});
/* P : les places, si elles ont déjà été lues (on lit tout avant d'animer quoi que ce soit : le navigateur ne calcule la page qu'une fois) */
function ecarte(L,x,y,o={}){const D=o.d||190,F=o.f||74,P=o.P||place(vus(L),x,y);let der=null,t=0;for(const {e,h,d,u,v,m:[T,op]} of P){const q=Math.min(110,d*.13),gd=h>innerHeight*.6,a=an(e,p=>({opacity:op*(1-p),transform:gd?(T||'none'):`perspective(1000px) translate3d(${(u*F*.55*p).toFixed(2)}px,${(v*F*p).toFixed(2)}px,0) rotateX(${(v*-9*p).toFixed(2)}deg) scale(${(1+.03*p).toFixed(4)})${T}`}),VITE(D),{q,f:'both'});if(q>=t){t=q;der=a}}return{a:der,L:P.map(k=>k.e)}}
function rassemble(L,x,y,o={}){const F=o.f||58;for(const {e,h,d,u,v} of o.P||place(vus(L),x,y)){const q=(o.q??50)+Math.min(o.m||230,o.quand?o.quand(d*.94):d*.24),gd=h>innerHeight*.6,s=o.inv?1:-1;if(gd)fondu(e,Math.max(q,o.gd||0),300);else an(e,bascule(u*F*.5*s,v*F*s,v*10*s,.05),SOUPLE,{q})}}
/* un titre s'écrit lettre par lettre, suivi de sa traînée. Les lettres sont posées à l'endroit exact du vrai titre, qui reprend sa place à la fin */
function lettres(h,q=0,o={}){if(!h||calme())return;const n=h.textContent.trim();if(!n||n.length>30||h.querySelector('img,svg,.katex')){if(o.apres)return qq=>roule(h,qq);roule(h,q);return}
  const hote=h.closest('.rl')||h,pa=hote.offsetParent;if(!pa){return}const b=pa.getBoundingClientRect(),c=getComputedStyle(h),z=document.createElement('span'),G=[],w=document.createTreeWalker(h,4),g=document.createRange();z.className='lts';z.setAttribute('aria-hidden','true');
  for(let t;t=w.nextNode();)for(let i=0;i<t.data.length;i++){if(/\s/.test(t.data[i]))continue;g.setStart(t,i);g.setEnd(t,i+1);const r=g.getClientRects()[0];if(r&&r.width)G.push([t.data[i],r])}if(!G.length)return;const cl=-b.left-pa.clientLeft+pa.scrollLeft,ct=-b.top-pa.clientTop+pa.scrollTop,po=`font:${c.fontStyle} ${c.fontWeight} ${c.fontSize}/1 ${c.fontFamily};color:${c.color};left:${cl}px;top:${ct}px`;const joue=(qq=q)=>{
  z.style.cssText=po;const tr=n.length<17;
  z.innerHTML=G.map(([t,r])=>{const s=`<i style="left:${r.left}px;top:${r.top}px;line-height:${r.height}px">${t==='<'?'&lt;':t==='&'?'&amp;':t}</i>`;return tr?s+s:s}).join('');hote.parentNode.insertBefore(z,hote.nextSibling);
  const S=o.s||1,p1=Math.min(24,330/G.length),K=(d,a)=>p=>({opacity:Math.max(0,Math.min(1,p*1.8))*a,transform:`perspective(700px) translate3d(${((1-p)*d*S).toFixed(2)}px,0,0) rotateY(${((1-p)*-58*S).toFixed(2)}deg)`});let a;[...z.children].forEach((e,i)=>{const j=tr?i>>1:i,q1=qq+j*p1;if(tr&&!(i&1)){/* la traînée : la même lettre, plus loin, qui s'éteint */an(e,p=>({opacity:Math.max(0,.34*Math.min(1,p*3)*(1-p)),transform:`translate3d(${((1-p)*96*S).toFixed(2)}px,0,0)`}),SOUPLE,{q:q1+26,f:'both'})}else a=an(e,K(46,1),SOUPLE,{q:q1})});
  const fin=qq+G.length*p1+SOUPLE.d,v=hote.animate([{opacity:0},{opacity:0}],{duration:fin});h._lt?.();const ote=()=>{z.remove();v.cancel();if(h._lt===ote)h._lt=null};h._lt=ote;v.onfinish=ote;return ote};return o.apres?joue:joue()}
/* ce qu'on touche grandit et devient la page. e : la page, r : le rectangle touché, c0 : sa couleur. Un petit bouton rond grandit en rond */
function plaque(e,r,inv,c0){const W=e.clientWidth,Hh=e.clientHeight,b=e.getBoundingClientRect(),z=document.createElement('div'),x0=r.left-b.left,y0=r.top-b.top,gr=innerWidth>=900,rd=gr||r.width<130&&Math.abs(r.width-r.height)<26||r.width<90;z.className='plq'+(rd?' rd':'');z.setAttribute('aria-hidden','true');if(c0)z.innerHTML=`<i style="background:${c0}"></i>`;let K;const l=(a,c,p)=>a+(c-a)*p;
  if(rd){const x=x0+r.width/2,y=y0+r.height/2,R=Math.hypot(Math.max(x,W-x),Math.max(y,Hh-y))+24,s0=(gr?Math.min:Math.max)(r.width,r.height)/2/R;z.style.cssText=`left:${x-R}px;top:${e.scrollTop+y-R}px;width:${2*R}px;height:${2*R}px;border-radius:50%`;K=p=>`scale(${l(s0,1,p).toFixed(4)})`;halo(x+b.left,y+b.top,{R,k0:s0,inv,s:inv?ressort(300,34):ressort(210,28)})}
  else{const ra=Math.min(24,r.height/2,r.width*.2),ex=ra*W/(r.width-2*ra)+2,L=-ex,LW=W+2*ex,sx=r.width/LW,sy=r.height/Hh;z.style.cssText=`left:${L}px;top:${e.scrollTop}px;width:${LW}px;height:${Hh}px;border-radius:${ra/sx}px / ${ra/sy}px;transform-origin:0 0`;K=p=>`translate3d(${l(x0-L,0,p).toFixed(2)}px,${l(y0,0,p).toFixed(2)}px,0) scale(${l(sx,1,p).toFixed(4)},${l(sy,1,p).toFixed(4)})`}
  e.prepend(z);const s=inv?ressort(300,34):ressort(210,28),a=an(z,p=>({transform:K(inv?1-p:Math.min(1.004,p))}),s,{f:'both'});if(c0)fondu(z.firstChild,inv?110:0,inv?200:190,inv?0:1,inv?1:0,'both');return{z,a}}
/* un mot vole d'une ligne au titre de la page */
function vol(h,r,fr,q,inv){const R=h.getBoundingClientRect(),k=fr/parseFloat(getComputedStyle(h).fontSize),x=r.left-R.left,y=r.top-R.top+(r.height-R.height*k)/2;return h.animate(ressort(inv?300:210,inv?34:28).p.map(p=>{p=inv?1-p:p;const m=1-p;return{transformOrigin:'0 0',transform:`translate3d(${(x*m).toFixed(2)}px,${(y*m).toFixed(2)}px,0) scale(${(k+(1-k)*p).toFixed(4)})`}}),{duration:ressort(inv?300:210,inv?34:28).d,delay:q||0,fill:'both',easing:'linear'})}
/* trois anneaux et un éclat de traits, quand quelque chose est fini */
function eclat(x,y,R=170,C=['#ff7f3f','#ffc48f','#7fb2e6']){if(calme())return;const z=document.createElement('div'),n=30;z.className='eclt';z.setAttribute('aria-hidden','true');z.style.cssText=`left:${x}px;top:${y}px`;z.innerHTML=C.map((c,i)=>`<b style="--R:${R*(1-.22*i)}px;color:${c}"></b>`).join('')+Array.from({length:n},(_,i)=>`<u style="rotate:${i*360/n}deg"><i style="background:${C[i%3]}"></i></u>`).join('');document.body.append(z);
  $$_(z,'b').forEach((e,i)=>an(e,p=>({transform:`scale(${(.12+.88*p).toFixed(4)})`,opacity:Math.min(1,p*6)*(1-Math.pow(Math.min(1,Math.max(0,p)),3))}),pose(980,4),{q:i*85,f:'both'}));let a;
  $$_(z,'u>i').forEach((e,i)=>{const L=R*(.92+(i%3)*.17);a=an(e,p=>{const q=Math.min(1,Math.max(0,p));return{transform:`translate3d(0,${(-R*.34-(L-R*.34)*q).toFixed(1)}px,0) scaleY(${(q<.3?.2+q/.3*.8:Math.max(.05,1-(q-.3)/.7)).toFixed(3)})`,opacity:Math.min(1,p*8)}},pose(860,3.4),{q:70+(i%3)*32,f:'both'})});setTimeout(()=>z.remove(),1350)}
const $$_=(z,s)=>[...z.querySelectorAll(s)];
window.MV={place,ressort,pose,deux,DOUX,VIF,REB,LENT,GLISSE,an,monte,cote,pop,fondu,roule,rideau,compte,ou,origine,pilule,photo,disque,onde,vole,SOUPLE,bascule,coupe,passage,halo,flaque,ecarte,rassemble,lettres,plaque,vol,eclat};
})();
