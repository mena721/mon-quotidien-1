/* Révisions Σ : le mode focus. Une carte propose de laisser le téléphone dans une autre pièce. On la touche : dix secondes de compte à rebours,
   l'écran s'éteint peu à peu et les étoiles s'étirent en traits blancs, comme un vaisseau qui passe en vitesse lumière.
   Tout le ciel est dessiné par la carte graphique, en un seul appel par image. */
(function(){
'use strict';
const {$,E,ic,A,lit,ecrit,calme,large,auj,iso,hub,hsave,hm,dire,vibre,haut,seances,fait,nomM,va,modal,TOUCHE,perime,rafraichit}=RV,{an,monte,fondu,DOUX,VIF}=MV,app=$('#app');
const DUR=10,CLE='rev-s-foc',MAXI=4*36e5,lis=()=>{const o=lit(CLE,{});return o&&typeof o==='object'?o:{}},garde=o=>ecrit(CLE,{...lis(),...o});
/* départ encore valable ? Au-delà de quatre heures, il a été oublié : on ne compte rien */
const depart=()=>{const t=+lis().t||0,d=Date.now()-t;if(!t)return 0;if(d<0||d>MAXI){garde({t:0});return 0}return t};

/* ---------- le ciel ---------- */
const VS=`#version 300 es
layout(location=0) in vec4 a;uniform vec2 r;uniform vec4 u;uniform float d;out vec3 p;out float o;out float b;flat out float w;
const float Z=40.;void main(){float t=float(gl_VertexID>>1),c=float(gl_VertexID&1)*2.-1.;float zt=mod(a.z-u.x,Z)+.28,zh=max(zt-u.y,.28);
vec2 k=vec2(r.y)*.5*u.z,T=a.xy*k/zt,H=a.xy*k/zh,v=H-T;float l=length(v);vec2 n=l>.01?v/l:normalize(a.xy);
float s=(.55+1.5*a.w*a.w)*d,q=clamp(s*7./zh,.7*d,2.1*d);w=q;vec2 P=mix(T,H,t)+n*(t*2.-1.)*q*2.+vec2(-n.y,n.x)*c*q*2.;
p=vec3(mix(-q*2.,l+q*2.,t),c*q*2.,l);o=t;b=smoothstep(Z,Z*.72,zt)*(.35+.65*a.w)*clamp(9./zh,.3,1.)*u.w;gl_Position=vec4(P/(r*.5),0.,1.);}`,
FS=`#version 300 es
precision highp float;in vec3 p;in float o;in float b;flat in float w;out vec4 f;void main(){float x=length(vec2(p.x-clamp(p.x,0.,p.z),p.y))/w,i=exp(-x*x*2.2)*b*mix(.12,1.,smoothstep(0.,1.,o));f=vec4(vec3(.9,.95,1.)*i,i);}`,
VG=`#version 300 es
void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(q,0.,1.);}`,
FG=`#version 300 es
precision highp float;uniform vec2 r;uniform float g;out vec4 f;void main(){float x=length(gl_FragCoord.xy-r*.5)/r.y;float i=g*(exp(-x*x*mix(60.,2.2,g))+.18*g);vec3 c=mix(vec3(.55,.75,1.),vec3(1.),clamp(i*1.2,0.,1.))*min(i,1.);f=vec4(c,min(i,1.));}`;
function ciel(cv){const g=cv.getContext('webgl2',{alpha:true,antialias:false,depth:false,powerPreference:'high-performance'});if(!g)return null;
  const pr=(v,f)=>{const p=g.createProgram();for(const [t,s] of [[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);g.attachShader(p,x)}g.linkProgram(p);return g.getProgramParameter(p,g.LINK_STATUS)?p:null},P=pr(VS,FS),G=pr(VG,FG);if(!P||!G)return null;
  const N=1500,A_=new Float32Array(N*4);for(let i=0;i<N;i++){const an_=Math.random()*Math.PI*2,R=.55+Math.sqrt(Math.random())*11;A_.set([Math.cos(an_)*R,Math.sin(an_)*R,Math.random()*40,Math.random()],i*4)}
  const V=g.createVertexArray();g.bindVertexArray(V);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,A_,g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,0,0);g.vertexAttribDivisor(0,1);const V0=g.createVertexArray();
  const U=(p,n)=>g.getUniformLocation(p,n),u={r:U(P,'r'),u:U(P,'u'),d:U(P,'d'),gr:U(G,'r'),g:U(G,'g')};g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);let D=1;
  const taille=()=>{D=Math.min(devicePixelRatio||1,2);cv.width=Math.round(cv.clientWidth*D);cv.height=Math.round(cv.clientHeight*D)};taille();
  return{taille,dessine(s){g.viewport(0,0,cv.width,cv.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.useProgram(P);g.bindVertexArray(V);g.uniform2f(u.r,cv.width,cv.height);g.uniform4f(u.u,s.s,s.l,s.f,s.i);g.uniform1f(u.d,D);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,N);
    if(s.g>.002){g.useProgram(G);g.bindVertexArray(V0);g.uniform2f(u.gr,cv.width,cv.height);g.uniform1f(u.g,s.g);g.drawArrays(g.TRIANGLES,0,3)}},fin(){g.getExtension('WEBGL_lose_context')?.loseContext()}}}
/* où en est le voyage à la seconde t : chemin parcouru, longueur des traits, ouverture, éclat des étoiles, lueur du centre */
const lis_=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},V0=.22,K=.56,che=t=>V0/K*(Math.exp(K*t)-1),SAUT=DUR+1.5;
const etat=t=>{if(t<SAUT){const x=Math.min(t,DUR+.3),v=V0*Math.exp(K*x),j=lis_(DUR-.15,DUR+.6,t);return{s:che(x)+(t-x)*v,l:.01+v*.11+j*32,f:1.05-.3*lis_(4,DUR,t),i:lis_(0,1.6,t)*(1-lis_(DUR+.45,DUR+1.35,t)),g:.16*lis_(6,DUR-.2,t)*(1-j)+j*(1-lis_(DUR+.5,DUR+1.45,t))}}
  return{s:7+(t-SAUT)*.16,l:.01,f:1.05,i:.62*lis_(SAUT,SAUT+1.8,t),g:0}};

/* ---------- l'écran ---------- */
let Z=null;
const reste=()=>seances(auj()).find(x=>!fait(x)),mn=t=>Math.floor((Date.now()-t)/6e4);
const SVG=(()=>{let d='';for(let i=0;i<15;i++){const a=i*2.399,r=5+i%4*2.6,l=3.5+i%3*3.2;d+=`M${(20+Math.cos(a)*r).toFixed(1)} ${(20+Math.sin(a)*r).toFixed(1)}L${(20+Math.cos(a)*(r+l)).toFixed(1)} ${(20+Math.sin(a)*(r+l)).toFixed(1)}`}return`<svg viewBox="0 0 40 40" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`})();
RV.focIc=`<span class="tu foct">${SVG}</span>`;
function ouvre(pose_){if(Z)return;carteFin();const z=document.createElement('div');z.id='foc';z.setAttribute('role','dialog');z.setAttribute('aria-modal','true');z.setAttribute('aria-label','Mode focus');z.tabIndex=-1;
  z.innerHTML='<div class="fnuit"></div><canvas aria-hidden="true"></canvas><div class="fco"></div>';document.body.append(z);app.inert=true;const av=document.activeElement;av?.blur?.();z.focus({preventScroll:true});
  Z={z,co:$('.fco',z),c:null,q:0,t0:performance.now(),n:-1,ph:''};if(!calme())try{Z.c=ciel($('canvas',z))}catch(e){}
  if(pose_){$('.fnuit',z).style.opacity=1;Z.t0-=SAUT*1000;arrive();if(!calme())fondu(z,0,420)}else{app.classList.add('vfoc');/* la montagne reste seule derrière : on remonte jusqu'à elle */const e=haut()?.el;if(e?.scrollTop)e.scrollTo({top:0,behavior:calme()?'auto':'smooth'});compteur()}boucle()}
function compteur(){Z.ph='cpt';Z.co.innerHTML=`<p class="fdi">${large()?'Pose ton tel dans une autre pièce':'Va poser ton tel dans une autre pièce'}</p><div class="fnb" aria-hidden="true"></div><button class="fan" data-a="focx">Annuler</button>`;vibre(12);
  if(!calme()){monte([$('.fdi',Z.co)],180,0,18);fondu($('.fan',Z.co),600,500)}}
function chiffre(n){const b=$('.fnb',Z.co),o=b.firstElementChild,e=document.createElement('b');e.textContent=n;b.append(e);if(n<4)vibre(10);if(calme()){o?.remove();return}
  if(o)an(o,[{transform:'none',opacity:1},{transform:'scale(1.7)',opacity:0}],MV.pose(260,2),{f:'both'}).onfinish=()=>o.remove();an(e,[{transform:'scale(.6)',opacity:0},{transform:'none',opacity:1}],VIF)}
/* la nuit est tombée : on y reste jusqu'à « J'ai fini » */
function arrive(){Z.ph='pose';if(!depart())garde({t:Date.now(),n:reste()?.id||''});texte(1)}
function texte(neuf){const t=depart();if(!t)return quitte();const m=mn(t),x=reste(),g=large();Z.m=m;
  Z.co.innerHTML=`<div class="fpo"><h2>${m?`${m<60?m+' min':hm(m)}`:'C’est parti'}</h2><p>${m?'sans ton tel. Continue, ou arrête-toi là.':g?'Ton tel est loin\u00a0? À toi de jouer.':'Verrouille ton tel et <span style="white-space:nowrap">laisse-le</span> dans une autre pièce.'}</p>${x&&!m?`<p class="fsu">À faire\u00a0: ${E(nomM(x.sid))}, ${hm(x.min)}</p>`:''}</div><div class="fbt">${g&&x?`<button class="fgo" data-a="focs" data-id="${x.id}">Commencer ${E(nomM(x.sid))}</button>`:''}<button class="fan" data-a="focf">J’ai fini</button></div>`;
  if(neuf&&!calme()){monte([...$('.fpo',Z.co).children],60,90,26);fondu($('.fbt',Z.co),700,600)}}
function boucle(){if(!Z)return;cancelAnimationFrame(Z.q);const z=Z,nu=$('.fnuit',z.z),pas=()=>{if(Z!==z)return;const t=(performance.now()-z.t0)/1000;
    if(z.ph==='cpt'){const n=Math.ceil(DUR-t);if(n>0&&n!==z.n){z.n=n;chiffre(n)}{const x=1-Math.min(1,t/7.5);nu.style.opacity=.97*(1-x*x)+.03*lis_(8,DUR,t)};if(n<=0&&!z.fi){z.fi=1;vibre([30,40,60]);nu.style.opacity=1;const e=$('.fco',z.z);calme()?e.innerHTML='':an(e,[{opacity:1,transform:'none'},{opacity:0,transform:'scale(1.5)'}],MV.pose(300,2),{f:'both'})}
      if(t>=(calme()?DUR:DUR+1.15)){z.co.getAnimations().forEach(a=>a.cancel());arrive()}}
    z.c?.dessine(etat(t));
    /* une fois les étoiles posées, plus rien ne bouge : on arrête de dessiner, la batterie dit merci */
    if(z.ph==='pose'&&(!z.c||t>SAUT+7))return z.q=0;z.q=requestAnimationFrame(pas)};z.q=requestAnimationFrame(pas)}
function quitte(f){if(!Z)return;const z=Z;Z=null;cancelAnimationFrame(z.q);app.inert=!modal.hidden;app.classList.remove('vfoc');const fin=()=>{z.c?.fin();z.z.remove()};z.z.style.pointerEvents='none';if(calme())fin();else an(z.z,[{opacity:1},{opacity:0}],MV.pose(420,2),{f:'both'}).onfinish=fin;f?.()}
function finit(suite){const t=depart(),m=t?mn(t):0;garde({t:0,v:Date.now()});if(m){const h=hub(),j=iso(new Date(t));h.focus[j]=(h.focus[j]||0)+m;hsave(h);perime()}quitte(()=>{if(typeof suite==='function')suite();else if(m){rafraichit();dire(`${m<60?m+' min':hm(m)} sans ton tel, bravo`)}})}
Object.assign(A,{foc(){ouvre()},focx(){garde({v:Date.now()});quitte()},focf(){finit()},focs(b){const i=b.dataset.id;finit(()=>va('s/'+i))},focn(){garde({v:Date.now()});carteFin(1)}});
TOUCHE.unshift(k=>{if(!Z)return false;if(k==='Escape')Z.ph==='cpt'?A.focx():finit();return true});
addEventListener('resize',()=>{if(!Z)return;Z.c?.taille();if(!Z.q)Z.c?.dessine(etat((performance.now()-Z.t0)/1000));if(Z.ph==='pose')texte()});

/* ---------- la carte de l'accueil ---------- */
let C=null,ci=0;const libre=()=>haut()?.h==='jour'&&haut().el.scrollTop<50&&modal.hidden&&!$('#feuille').open&&$('#aide').hidden&&$('#mini').dataset.k!=='t'&&!RV.H.classList.contains('intro')&&!Z;
function carte(){if(C||document.hidden||!libre()||depart()||Date.now()-(+lis().v||0)<3*36e5||!reste())return;const c=document.createElement('div');c.id='foca';c.innerHTML=`<button class="fcb" data-a="foc"><span class="foct">${SVG}</span><span class="lt"><b>Laisse ton tel dans une autre pièce</b><small>Touche pour passer en mode focus</small></span></button><button class="fcx" data-a="focn" aria-label="Pas maintenant">${ic('x')}</button>`;app.append(c);C=c;
  an(c,[{transform:'translate3d(0,150px,0) scale(.94)',opacity:0},{transform:'none',opacity:1}],DOUX);ci=setInterval(()=>{if(!libre())carteFin(1)},250);
  let y=null,d=0;c.addEventListener('touchstart',e=>{y=e.touches[0].clientY;d=0},{passive:true});c.addEventListener('touchmove',e=>{if(y==null)return;d=e.touches[0].clientY-y;c.style.transform=`translate3d(0,${d>0?d:d*.2}px,0)`},{passive:true});
  const f=()=>{if(y==null)return;y=null;if(d>34){garde({v:Date.now()});carteFin(1,d)}else if(d){an(c,[{transform:c.style.transform},{transform:'none'}],VIF);c.style.transform=''}};c.addEventListener('touchend',f);c.addEventListener('touchcancel',f)}
function carteFin(doux,d=0){clearInterval(ci);const c=C;C=null;if(!c)return;c.style.pointerEvents='none';if(!doux||calme())return c.remove();c.style.transform='';an(c,[{transform:`translate3d(0,${d}px,0)`,opacity:1},{transform:'translate3d(0,150px,0)',opacity:0}],MV.pose(260,2),{f:'both'}).onfinish=()=>c.remove()}

/* au lancement, puis à chaque vrai retour dans l'appli */
let part=0;const reprend=()=>{if(depart()){if(Z){if(Z.ph==='pose'&&mn(depart())!==Z.m)texte()}else ouvre(1);return true}};
RV.focus_=()=>{if(!reprend())setTimeout(carte,RV.H.classList.contains('intro')?3600:1800)};
document.addEventListener('visibilitychange',()=>{if(document.hidden){part=Date.now();return}if(!reprend()&&Date.now()-part>12e5)setTimeout(carte,900)});
setInterval(()=>{if(Z?.ph==='pose'&&!document.hidden)reprend()},15e3);
RV.focT={etat,Z:()=>Z,carte,depart,relance:boucle};
})();
