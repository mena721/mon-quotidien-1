/* Révisions Mirage : le mode focus. Une carte propose de laisser le téléphone dans une autre pièce. On la touche : dix secondes de compte à rebours,
   l'écran s'éteint peu à peu et les étoiles s'étirent en traits blancs, comme un vaisseau qui passe en vitesse lumière.
   Aucune image n'est calculée en route : la puce graphique joue tout seule un trajet préparé. */
(function(){
'use strict';
const {$,$$,E,ic,A,lit,ecrit,calme,large,auj,iso,hub,hsave,hm,dire,vibre,haut,seances,fait,nomM,va,modal,TOUCHE,perime,rafraichit,regle,H}=RV,{an,monte,fondu,DOUX,VIF}=MV,app=$('#app');
const DUR=10,CLE='rev-m-foc',MAXI=4*36e5,lis=()=>{const o=lit(CLE,{});return o&&typeof o==='object'?o:{}},garde=o=>ecrit(CLE,{...lis(),...o});
/* départ encore valable ? Au-delà de quatre heures, il a été oublié : on ne compte rien */
const depart=()=>{const t=+lis().t||0,d=Date.now()-t;if(!t)return 0;if(d<0||d>MAXI){garde({t:0});return 0}return t};

/* ---------- le ciel ----------
   Safari limite à 60 images par seconde tout ce qu'une page redessine elle-même. Ici, rien n'est redessiné : le trajet de chaque étoile est calculé d'avance,
   puis confié d'un bloc à la puce graphique (transform et opacity seulement), qui le joue seule à la vitesse de l'écran, 120 images par seconde sur un iPhone Pro. */
const lis_=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},V0=.22,K=.56,FINI=DUR+1.6,Z_=40,ZV=25,PRES=.28;
/* chemin parcouru, longueur des traits, ouverture : le vaisseau part presque à l'arrêt et accélère sans cesse */
const vit=t=>V0*Math.exp(K*Math.min(t,DUR+.3)),che=t=>{const x=Math.min(t,DUR+.3);return V0/K*(Math.exp(K*x)-1)+(t-x)*vit(t)},saut=t=>lis_(DUR-.15,DUR+.6,t),
 trait=t=>.01+vit(t)*.11+saut(t)*32,ouv=t=>1.05-.3*lis_(4,DUR,t),ecl=t=>lis_(0,1.6,t)*(1-lis_(DUR+.45,DUR+1.35,t));
const IPS=60,NT=Math.round(FINI*IPS),T_=Array.from({length:NT+1},(_,i)=>i/IPS),PAS=T_.map(t=>[che(t),trait(t),ouv(t),ecl(t)]);
/* f(i) donne l'état à l'image i, [a,b,c…]. On ne garde que les étapes utiles : entre deux, une ligne droite suffit, à tol près */
function etapes(f,tol,css){const P=T_.map((_,i)=>f(i)),R=[];let a=0;const met=i=>R.push({offset:i/NT,...css(P[i])});met(0);
  while(a<NT){if(P[a+1].saute){met(a+1);R.at(-1).offset=(a+1)/NT;a++;continue}let b=a+1;for(;b<NT&&!P[b+1].saute&&b-a<90;b++){const c=b+1;let ok=1;for(let k=1;k<4&&ok;k++){const m=a+Math.round((c-a)*k/4),q=(m-a)/(c-a);for(let n=0;n<tol.length;n++)if(Math.abs(P[a][n]+(P[c][n]-P[a][n])*q-P[m][n])>tol[n]){ok=0;break}}if(!ok)break}met(b);a=b}return R}
let SEM=1;const has=()=>{SEM=(SEM*16807)%2147483647;return SEM/2147483647};
let PL=null;/* le plan de vol, préparé pendant que la carte est à l'écran : au toucher, tout est déjà prêt */
function plan(w,h){if(PL&&PL.w===w&&PL.h===h)return PL;SEM=20261229;const H2=h/2,D=Math.hypot(w,h)/2,N=w<900?260:330,E_=[];
  for(let n=0;n<N;n++){const an_=has()*360,R=.55+Math.pow(has(),.75)*7,z0=has()*Z_,s=has(),ep=(.8+1.5*s*s)*1.5;let av=null;
    E_.push({an_,ep,k:etapes(i=>{const [S,L,F,I]=PAS[i],zt=((z0-S)%Z_+Z_)%Z_+PRES,zh=Math.max(zt-L,PRES),k=H2*F*R,a=Math.min(k/zt,D*1.1),b=Math.min(k/zh,D*1.25),y=Math.max(.5,Math.min(1.5,7/zh))/1.5,p=[a,Math.max(b-a,ep*y),y,lis_(Z_,Z_*.72,zt)*(.4+.6*s)*Math.max(.35,Math.min(1,9/zh))*I];p.saute=av!==null&&zt>av;av=zt;return p},[1.2,1.6,.12,.03],([a,l,y,o])=>({transform:`rotate(${an_.toFixed(1)}deg) translateX(${a.toFixed(1)}px) scale(${(l/100).toFixed(4)},${y.toFixed(3)})`,opacity:+o.toFixed(3)}))})}
  /* les voiles : des plaques d'étoiles entières qui viennent vers nous, avec des traits de plus en plus longs */
  const V=[];[[1,6.8,.04,3,1],[5,8.6,.22,4,1],[7,DUR+.7,.8,8,1]].forEach(([t0,t1,e,q,o],c)=>{for(let n=0;n<q;n++){const z0=ZV*(n+.5*(c%2))/q+1;let av=null;V.push({e,k:etapes(i=>{const [S,,F,I]=PAS[i],t=T_[i],zt=((z0-S)%ZV+ZV)%ZV+PRES,s=Math.min(7*F/zt,1.9),p=[s,o*lis_(t0,t0+1.4,t)*(1-lis_(t1-1,t1,t))*lis_(ZV,ZV*.78,zt)*(1-lis_(1.35,1.88,s))*(c===2?1-lis_(DUR+.45,DUR+.7,t):1)*Math.min(1,I*1.2)];p.saute=av!==null&&zt>av;av=zt;return p},[.02,.03],([s,o])=>({transform:`scale(${s.toFixed(3)})`,opacity:+o.toFixed(3)}))})}});
  const un=(f,tol,css)=>etapes(i=>f(T_[i]),tol,css),so=([s,o])=>({transform:`scale(${s.toFixed(3)})`,opacity:+o.toFixed(3)});
  const lu=t=>.16*lis_(6,DUR-.2,t)*(1-saut(t))+saut(t)*(1-lis_(DUR+.5,DUR+1.45,t));
  return PL={w,h,E_,V,G:[0,1].map(n=>un(t=>[1+n*.12+Math.max(0,t-DUR+.2)*(.6+n*.25),saut(t)*(1-lis_(DUR+.45,DUR+1.35,t))],[.02,.03],so)),L:un(t=>[.35+1.9*lu(t),Math.min(1,lu(t)*1.35)],[.03,.03],so),
    N:un(t=>{const x=1-Math.min(1,t/7.5);return[.97*(1-x*x)+.03*lis_(8,DUR,t)]},[.01],([o])=>({opacity:+o.toFixed(3)}))}}
/* une plaque d'étoiles, peinte une fois. e : longueur d'un trait par rapport à sa distance au centre */
function plaque(w,h,n,e,g){const c=document.createElement('canvas'),d=Math.min(devicePixelRatio||1,w>=900?1.6:2.6),x=c.getContext('2d'),D=Math.hypot(w,h)/2;c.width=Math.round(w*d);c.height=Math.round(h*d);x.scale(d,d);x.translate(w/2,h/2);x.lineCap='round';
  for(let i=0;i<n;i++){const a=has()*6.2832;let r=g?D*(.02+.25*has()):D*(.09+.95*Math.sqrt(has())),l_=1+e*(.6+.8*has()),R=r*l_+.6;const o=.35+.65*has(),C=Math.cos(a),S=Math.sin(a),B=Math.min(w/2/Math.abs(C),h/2/Math.abs(S))*(.55+.44*has());/* jamais coupé net au bord de la plaque */if(!g&&R>B){R=B;r=R/l_}let s=`rgba(${has()<.3?'205,226,255':'255,255,255'},${o})`;if(e>.1){const l=x.createLinearGradient(C*r,S*r,C*R,S*R);l.addColorStop(0,'rgba(214,231,255,0)');l.addColorStop(1,s);s=l}x.strokeStyle=s;x.lineWidth=(g?.5:.7)+has()*(g?1.15:.8);x.beginPath();x.moveTo(C*r,S*r);x.lineTo(C*R,S*R);x.stroke()}return c}
/* le décompte part tout de suite ; le ciel, encore invisible, se construit derrière par petits morceaux. Chaque morceau rejoint le même départ (T0) : rien ne se décale */
function ciel(z){const w=innerWidth,h=innerHeight,T0=document.timeline.currentTime,o={duration:FINI*1000,fill:'both',easing:'linear'},F=Z.F=[],d=c=>{const e=document.createElement('div');e.className=c;return e},l=d('flu'),v=d('fvo'),e=d('fet');let p;
  const joue=(x,k)=>{x.animate(k,o).startTime=T0};$('.fnuit',z).after(l,v,e);
  F.push(()=>{p=plan(w,h);joue($('.fnuit',z),p.N);joue(l,p.L)});
  for(let n=0;n<5;n++)F.push(()=>{const f=document.createDocumentFragment(),L=p.E_.slice(Math.ceil(p.E_.length*n/5),Math.ceil(p.E_.length*(n+1)/5)).map(x=>{const i=document.createElement('i');i.style.cssText=`height:${(x.ep+2).toFixed(1)}px;margin-top:${(-x.ep/2-1).toFixed(2)}px`;f.append(i);return[i,x.k]});e.append(f);for(const [i,k] of L)joue(i,k)});
  for(let n=0;n<15;n++)F.push(()=>{const x=p.V[n];if(!x)return;const c=plaque(w,h,w<900?130:210,x.e);v.append(c);joue(c,x.k)});
  for(let n=0;n<2;n++)F.push(()=>{const c=plaque(w,h,w<900?430:620,7,1);v.append(c);joue(c,p.G[n])});
  const pas=()=>{if(!Z||Z.z!==z||!F.length)return;F.shift()();setTimeout(pas,70)};requestAnimationFrame(()=>setTimeout(pas,30))}
const tout=()=>{while(Z?.F?.length)Z.F.shift()()};
/* ---------- l'écran ---------- */
let Z=null;
const reste=()=>seances(auj()).find(x=>!fait(x)),mn=t=>Math.floor((Date.now()-t)/6e4);
const SVG=(()=>{let d='';for(let i=0;i<15;i++){const a=i*2.399,r=5+i%4*2.6,l=3.5+i%3*3.2;d+=`M${(20+Math.cos(a)*r).toFixed(1)} ${(20+Math.sin(a)*r).toFixed(1)}L${(20+Math.cos(a)*(r+l)).toFixed(1)} ${(20+Math.sin(a)*(r+l)).toFixed(1)}`}return`<svg viewBox="0 0 40 40" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`})();
RV.focIc=`<span class="tu foct">${SVG}</span>`;
function ouvre(){if(Z)return;carteFin(1);const z=document.createElement('div');z.id='foc';z.setAttribute('role','dialog');z.setAttribute('aria-modal','true');z.setAttribute('aria-label','Mode focus');z.tabIndex=-1;
  z.innerHTML='<div class="fnuit"></div><div class="fco"></div>';document.body.append(z);app.inert=true;chauffe();const av=document.activeElement;av?.blur?.();z.focus({preventScroll:true});Z={z,co:$('.fco',z),ph:'',H:[]};
  app.classList.add('vfoc');/* la montagne reste seule derrière : on remonte jusqu'à elle */const e=haut()?.el;if(e?.scrollTop)e.scrollTo({top:0,behavior:calme()?'auto':'smooth'});compteur()}
/* t : seconde où l'on prend le voyage en route (0, sauf dans les essais) */
function compteur(){Z.ph='cpt';const z=Z.z;Z.co.innerHTML=`<p class="fdi">${large()?'Pose ton tel dans une autre pièce':'Va poser ton tel dans une autre pièce'}</p><div class="fnb" aria-hidden="true">${Array.from({length:DUR},(_,i)=>`<b>${DUR-i}</b>`).join('')}</div><button class="fan" data-a="focx">Annuler</button>`;vibre(12);const B=$('.fnb',z).children;
  if(calme()){[...B].forEach((b,i)=>b.animate([{opacity:1},{opacity:1}],{delay:i*1000,duration:1000}));$('.fnuit',z).animate([{opacity:0},{opacity:1}],{duration:DUR*1000,fill:'both'})}
  else{ciel(z);monte([$('.fdi',z)],180,0,18);fondu($('.fan',z),600,500);
    [...B].forEach((b,i)=>b.animate([{opacity:0,transform:'scale(.6)',easing:'cubic-bezier(.2,.9,.3,1.25)'},{opacity:1,transform:'scale(1)',offset:.22,easing:'linear'},{opacity:1,transform:'scale(1.03)',offset:.86,easing:'cubic-bezier(.3,.2,.6,1)'},{opacity:0,transform:'scale(1.5)'}],{delay:i*1000,duration:1030,fill:'both'}));
    for(const e of [$('.fdi',z),$('.fan',z)])e.animate([{opacity:1,transform:'none'},{opacity:0,transform:`translate3d(0,${e.matches('p')?-60:60}px,0) scale(1.2)`}],{delay:DUR*1000,duration:300,easing:'ease-in',fill:'forwards'})}
  horaire(0)}
function horaire(t){Z.H.forEach(clearTimeout);const a=(s,f)=>{if(s>=t)Z.H.push(setTimeout(f,(s-t)*1000))};a(DUR-3,()=>vibre(10));a(DUR-2,()=>vibre(10));a(DUR-1,()=>vibre(10));a(DUR,()=>vibre([30,40,60]));Z.H.push(setTimeout(arrive,Math.max(0,((calme()?DUR:DUR+1.2)-t)*1000)))}
/* on est arrivé : derrière la nuit, l'appli a changé d'ambiance. On attend que la montagne soit prête, puis la nuit se lève sur elle */
async function arrive(){if(!Z||Z.ph==='pose')return;Z.ph='pose';const {z}=Z,S=t=>new Promise(r=>setTimeout(r,t)),t0=Date.now();if(!depart())garde({t:Date.now(),n:reste()?.id||''});
  app.classList.remove('vfoc');REVUI.apply();const e=haut()?.el;if(e)e.scrollTop=0;if(!calme())await S(450);while($('#pay',e)&&!$('#pay.ls',e)&&Date.now()-t0<2200)await S(40);if(Z?.z!==z)return;
  const n=$('.fnuit',z);n.getAnimations().forEach(a=>a.cancel());n.style.opacity=1;for(const x of $$('.fvo,.fet,.flu,.fco',z))x.remove();vibre(8);
  Z=null;app.inert=!modal.hidden;z.style.pointerEvents='none';if(calme())return z.remove();an(z,[{opacity:1},{opacity:0}],MV.pose(1100,2),{f:'both'}).onfinish=()=>z.remove();RV.leve(0);if(e)monte([$('.nb',e),$('#ti',e)].filter(Boolean),260,140,26)}
function quitte(f){if(!Z)return;const z=Z;Z=null;z.H.forEach(clearTimeout);app.inert=!modal.hidden;app.classList.remove('vfoc');const fin=()=>z.z.remove();z.z.style.pointerEvents='none';if(calme())fin();else an(z.z,[{opacity:1},{opacity:0}],MV.pose(420,2),{f:'both'}).onfinish=fin;f?.()}
/* ---------- l'ambiance ----------
   Tant que le focus dure, toute l'appli change de couleurs et de ciel (focus.css, mo/fa, mo/fb). RV.foc() : a, nuit étoilée ; b, dernière lumière ; vide sinon. */
const AMB=[['a','Nuit étoilée'],['b','Dernière lumière']],choisie=()=>UI.fo==='b'?'b':'a';
RV.foc=()=>depart()?choisie():'';
/* les images de l'ambiance arrivent sur l'appareil pendant le compte à rebours */
const chauffe=()=>{const k=choisie(),m=devicePixelRatio>1.3?'mont4':'mont3';for(const n of ['ciel3',m,'sap4',...(k==='b'?['nu3']:[])])fetch(`mo/f${k}/${n}.webp`).catch(()=>{})};
RV.focN=()=>{const m=mn(depart());return`<div class="nb fnn" data-m="${m}">${m<1?`<b class="mo_">C’est parti</b><span>${large()?'Ton tel est loin\u00a0? À toi de jouer':'Verrouille ton tel et laisse-le<br>dans une autre pièce'}</span>`:`<b>${m<60?m+'<small>min</small>':hm(m)}</b><span>sans ton tel</span>`}</div>`};
/* passe d'une ambiance à l'autre en fondu */
function change(){if(calme()||!document.startViewTransition||document.hidden)return REVUI.apply();H.classList.add('fvt');const v=document.startViewTransition(()=>REVUI.apply());v.ready.catch(()=>{});v.finished.catch(()=>{}).then(()=>H.classList.remove('fvt'))}
function finit(){const t=depart(),m=t?mn(t):0;garde({t:0,v:Date.now()});if(m){const h=hub(),j=iso(new Date(t));h.focus[j]=(h.focus[j]||0)+m;hsave(h);perime()}change();dire(m?`${m<60?m+' min':hm(m)} sans ton tel, bravo`:'Mode focus terminé')}
RV.focR=(groupe,ligne)=>groupe('Mode focus',[`<div class="fov" role="group" aria-label="Ambiance du mode focus">${AMB.map(([k,n])=>`<button class="t" data-a="fov" data-v="${k}" aria-pressed="${k===choisie()}"><span><img src="mo/f${k}/vig.webp" alt="" draggable="false" decoding="async"><i>${ic('ok')}</i></span><b>${n}</b></button>`).join('')}</div>`,...(RV.foc()?[ligne({a:'focf',t:'Arrêter le mode focus',nc:1})]:[])]);
Object.assign(A,{foc(){if(!depart())ouvre()},focx(){garde({v:Date.now()});quitte()},focf(){finit()},focn(){garde({v:Date.now()});carteFin(1)},fov(b){if(b.dataset.v===choisie())return;regle({fo:b.dataset.v});$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',x===b));if(depart())change()}});
TOUCHE.unshift(k=>{if(!Z)return false;if(k==='Escape'&&Z.ph==='cpt')A.focx();return true});

/* ---------- la carte de l'accueil ---------- */
let C=null,ci=0;const libre=()=>haut()?.h==='jour'&&haut().el.scrollTop<50&&modal.hidden&&!$('#feuille').open&&$('#aide').hidden&&$('#mini').dataset.k!=='t'&&!RV.H.classList.contains('intro')&&!Z;
function carte(){if(C||document.hidden||!libre()||depart()||Date.now()-(+lis().v||0)<3*36e5||!reste())return;const c=document.createElement('div');c.id='foca';c.innerHTML=`<button class="fcb" data-a="foc"><span class="foct">${SVG}</span><span class="lt"><b>Laisse ton tel dans une autre pièce</b><small>Touche pour passer en mode focus</small></span></button><button class="fcx" data-a="focn" aria-label="Pas maintenant">${ic('x')}</button>`;app.append(c);C=c;if(!calme())setTimeout(()=>{if(C===c){plan(innerWidth,innerHeight);chauffe()}},900);
  an(c,[{transform:'translate3d(0,150px,0) scale(.94)',opacity:0},{transform:'none',opacity:1}],DOUX);ci=setInterval(()=>{if(!libre())carteFin(1)},250);
  let y=null,d=0;c.addEventListener('touchstart',e=>{y=e.touches[0].clientY;d=0},{passive:true});c.addEventListener('touchmove',e=>{if(y==null)return;d=e.touches[0].clientY-y;c.style.transform=`translate3d(0,${d>0?d:d*.2}px,0)`},{passive:true});
  const f=()=>{if(y==null)return;y=null;if(d>34){garde({v:Date.now()});carteFin(1,d)}else if(d){an(c,[{transform:c.style.transform},{transform:'none'}],VIF);c.style.transform=''}};c.addEventListener('touchend',f);c.addEventListener('touchcancel',f)}
function carteFin(doux,d=0){clearInterval(ci);const c=C;C=null;if(!c)return;c.style.pointerEvents='none';if(!doux||calme())return c.remove();c.style.transform='';an(c,[{transform:`translate3d(0,${d}px,0)`,opacity:1},{transform:'translate3d(0,150px,0)',opacity:0}],MV.pose(260,2),{f:'both'}).onfinish=()=>c.remove()}

/* au lancement, puis à chaque vrai retour dans l'appli */
let part=0;RV.focus_=()=>{if(!depart())setTimeout(carte,H.classList.contains('intro')?3600:1800)};
/* les minutes avancent ; au bout de quatre heures sans nouvelles, l'ambiance normale revient */
const suit=()=>{if(Z||document.hidden)return;if(!depart()){if(H.dataset.fo)change();return}const n=$$('.fnn');if(n.length&&+n[0].dataset.m!==mn(depart()))n.forEach(e=>e.outerHTML=RV.focN())};
document.addEventListener('visibilitychange',()=>{if(document.hidden){part=Date.now();return}suit();if(!depart()&&Date.now()-part>12e5)setTimeout(carte,900)});
setInterval(suit,5e3);
RV.focT={tout,Z:()=>Z,carte,depart,plan,/* essais : se placer à la seconde t, à l'arrêt ou en marche */va(t,stop){tout();for(const a of Z.z.getAnimations({subtree:true})){a.currentTime=t*1000;if(stop)a.pause()}stop?Z.H.forEach(clearTimeout):horaire(t)}};
})();
