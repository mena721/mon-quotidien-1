/* Révisions Ω : le paysage de l'accueil. Le vrai massif du Mont-Blanc vu du Brévent (relief LiDAR et photos aériennes de l'IGN), éclairé d'avance pour sept moments
   par tools/montagne. Ici on pose seulement les couches : ciel, nuages, montagne, sapins, neige. Rien n'est redessiné, tout glisse. */
(function(){
'use strict';
const {P,$,$$,E,calme,large,auj,dt,plus,ecart,s,maj,seances,fait,EXAMS}=RV;
/* haut du ciel et horizon, montrés tant que les images arrivent */
const CIEL={nuit:['#060d1f','#16233f'],aube:['#27406e','#c9a094'],matin:['#2c66a8','#a9cbe4'],midi:['#235fa6','#9cc4e2'],gouter:['#2d63a2','#c4cfd6'],soir:['#1d3862','#6f9cb4'],veille:['#0c1a3a','#40507c']};
const quand=()=>{const h=new Date().getHours()+new Date().getMinutes()/60;return h<6.7||h>=21?'nuit':h<8.9?'aube':h<11.5?'matin':h<14.7?'midi':h<16.3?'gouter':h<17.9?'soir':'veille'};
/* sommets, vus du Brévent : azimut et hauteur, en degrés. Les images vont de 78 à 182 degrés */
const SOM={midi:[145,10.5],tacul:[152.8,10.5],mb:[166.5,11.4]},A0=78,A1=182,NS=['midi','tacul','mb'];
const exd=()=>[...new Set(EXAMS.map(e=>e.d))],nom=d=>NS.slice(-exd().length)[exd().indexOf(d)]||'mb';
/* les jours du bandeau : d'avant-hier au dernier examen */
RV.jours_=()=>{const t=auj(),d=P.days.find(x=>seances(x.d).length)?.d||t,a=[t,[d,plus(t,-2)].sort()[1]].sort()[0],z=[EXAMS.at(-1).d,plus(t,3)].sort()[1],r=[];for(let x=a;x<=z;x=plus(x,1))r.push(x);return r};
/* vers où regarder ce jour-là : on avance vers le premier sommet, puis de sommet en sommet */
function cap(d){const x=exd(),a=large()?134:139,t=[auj(),x[0]].sort()[0];if(!x.length||d<=t)return a;let p=t,v=a;for(const e of x){const w=SOM[nom(e)][0];if(d<=e)return v+(w-v)*ecart(p,d)/Math.max(1,ecart(p,e));p=e;v=w}return v}
const flocon=(_,i)=>`<i style="left:${(i*61.8)%100}%;--t:${(13+i%7*2.6).toFixed(1)}s;--q:-${(i*2.37).toFixed(1)}s;--z:${[2,3,2,5,3,2,8][i%7]}px;--x:${-30-i%5*28}px;--o:${[.8,.7,.6,.5,.8,.6,.28][i%7]}"></i>`;
/* grand écran fin : la montagne en 5200 points de large */
const fic=q=>q==='mont'&&large()&&devicePixelRatio>1.3?'mont2':q;
RV.paysage=()=>{const k=quand(),C=CIEL[k],n=large()?26:15,im=q=>`<img class="c_ ${q}" src="mo/${k}/${fic(q)}.webp" alt="" draggable="false">`;
  return`<div class="pay" id="pay" data-k="${k}" style="--h0:${C[0]};--h1:${C[1]}" aria-hidden="true">${im('ciel')}<div class="c_ nua"><i style="background-image:url(mo/${k}/nu.webp)"></i></div>${im('mont')}${im('sap')}${calme()?'':`<div class="nei">${Array.from({length:n},flocon).join('')}</div>`}<div class="vo"></div></div>
  <div class="soms">${exd().map(d=>`<button class="som_" data-a="pasj" data-d="${d}" data-s="${nom(d)}" tabindex="-1"><b>${maj(dt(d,{weekday:'long',day:'numeric'}))}</b><small>${EXAMS.filter(e=>e.d===d).map(e=>RV.CR[e.sid]).join(', ')}</small></button>`).join('')}</div>`};
RV.CR={methodes:'Méthodes',fourier:'Fourier',bdd:'BDD',python:'Python',structures:'Structures',optimisation:'Optimisation',marches:'Marchés',eco:'Éco'};
let az=null,vu=0,Z=null;
/* pose les couches et suit : le jour choisi, puis la souris */
RV.pose_=(el,jour)=>{const p=$('#pay',el);if(!p)return;
  let [ci,nu,mo,sa]=['.ciel','.nua','.mont','.sap'].map(q=>$(q,p));const so=$$('.som_',el);let W,Hh,q,ys,mx,an=0,dx=0,dy=0,vx=0,vy=0,mon=0;
  const mes=()=>{W=p.clientWidth;Hh=p.clientHeight;const l=large();q=Math.max(l?Hh*1.13/48:Hh/43,W/(A1-A0)*1.09);ys=l?Hh*.315:Hh*.63;mx=(A1-A0)*q-W;
    const pose=(e,w,h)=>{const D=devicePixelRatio||1;e.style.width=Math.round(w*D)/D+'px';e.style.height=Math.round(h*D)/D+'px'};pose(ci,(A1-A0)*q,50*q);pose(nu,(A1-A0)*q,36*q);pose(mo,(A1-A0)*q,48*q);pose(sa,120*q,48*q)};
  const pan=a=>Math.max(0,Math.min(mx,(a-A0)*q-W*(large()?.66:.52)));
  const peint=(net=1)=>{const D=devicePixelRatio||1,r=v=>net?Math.round(v*D)/D:v,x=pan(az),y=ys-15.2*q,t=(e,a,b)=>{a=r(a);b=r(b);e.style.transform=`translate3d(${a.toFixed(2)}px,${b.toFixed(2)}px,0)`};
    t(ci,-x*.99,ys-39.2*q+mon*8);t(nu,-x*.98+dx*4,ys-29.2*q+mon*14);t(mo,-x+dx*7,y+dy*3+mon*26);t(sa,-x*1.1-8*q+dx*24,Math.min(y,Hh-48*q)+(large()?0:.8*q)+dy*9+mon*90);
    for(const e of so){const S=SOM[e.dataset.s],X=(S[0]-A0)*q-x+dx*7,Y=ys-(S[1]-10.8)*q+dy*3+mon*26,v=X>(large()?Math.max(W*.44,(Z?.ti||0)+90):50)&&X<W-(large()?70:46)&&(large()||Y-76>(Z?.bas||0));e.hidden=!v;if(v)e.style.transform=`translate3d(${X.toFixed(1)}px,${Y.toFixed(1)}px,0) translate(-50%,-100%)`}};
  const cible={a:cap(jour)};if(az==null)az=cible.a;mes();
  const pas=()=>{const e=cible.a-az;az+=e*.085;dx+=(vx-dx)*.07;dy+=(vy-dy)*.07;const fini=Math.abs(e)<.01&&Math.abs(vx-dx)<.003&&Math.abs(vy-dy)<.003;if(fini){az=cible.a;dx=vx;dy=vy}if(p.isConnected)peint(fini);an=fini||!p.isConnected?0:requestAnimationFrame(pas)};
  const suit=()=>{if(calme()){az=cible.a;peint()}else if(!an)an=requestAnimationFrame(pas)};
  Z={ti:0,bas:0,va(d){cible.a=cap(d);so.forEach(e=>e.classList.toggle('on',e.dataset.d===d));suit()},mes(){mes();const h=$('.ti h2',el);if(h&&large()){const r=document.createRange();r.selectNodeContents(h);Z.ti=r.getBoundingClientRect().right-p.getBoundingClientRect().left}const b=$('.tb_',el);if(b)Z.bas=b.getBoundingClientRect().bottom-p.getBoundingClientRect().top;peint()}};
  /* le navigateur ramollit une grande image qu'il réduit à la volée : on la réduit une fois, avec soin, au point d'écran près */
  const im={m:mo,s:sa};let pret=0,fini_=0;const finit=()=>{if(!pret)return;clearTimeout(fini_);fini_=setTimeout(async()=>{for(const k of ['m','s']){if(!p.isConnected)return;const i=im[k],v=k==='m'?mo:sa,D=devicePixelRatio||1,w=Math.round(parseFloat(v.style.width)*D),h=Math.round(parseFloat(v.style.height)*D);if(!i.naturalWidth||w>i.naturalWidth*1.02||w<50||v.width===w&&v!==i)continue;
    try{const b=await createImageBitmap(i,{resizeWidth:w,resizeHeight:h,resizeQuality:'high'}),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(b,0,0);b.close();if(!p.isConnected)return;c.className=v.className;c.style.cssText=v.style.cssText;c.style.width=w/D+'px';c.style.height=h/D+'px';v.replaceWith(c);if(k==='m')mo=c;else sa=c;peint(!an)}catch(e){}}},280)};
  Z.mes();Z.va(jour);Promise.all([mo,ci].map(i=>i.decode().catch(()=>{}))).then(()=>{p.classList.add('la');return sa.decode().catch(()=>{})}).then(()=>{p.classList.add('ls');pret=1;finit()});
  new ResizeObserver(()=>{if(p.isConnected){Z.mes();finit()}}).observe(p);
  if(!calme()&&matchMedia('(hover:hover) and (pointer:fine)').matches)$('.hero',el).addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;vx=-(e.clientX/innerWidth-.5)*2;vy=-(e.clientY/innerHeight-.5)*2;suit()});
  /* la première fois, la montagne monte en place */
  if(!vu){vu=1;if(!calme()){const t0=performance.now()+(document.documentElement.classList.contains('intro')?1350:0),m=t=>{const k=Math.max(0,Math.min(1,(t-t0)/1500));mon=Math.pow(1-k,3.2);if(p.isConnected)peint(k>=1);if(k<1)requestAnimationFrame(m)};requestAnimationFrame(m)}}};
RV.moment=quand;RV.vers=d=>Z?.va(d);RV.remesure=()=>Z?.mes();
/* un appel doux pour le rendez-vous : deux notes de cloche */
let ac;RV.sonne=()=>{try{ac??=new(window.AudioContext||webkitAudioContext)();ac.resume();for(const [f,q] of [[660,0],[990,.28]])for(const [m,v,l] of [[1,.06,1.6],[2.76,.012,.5]]){const t=ac.currentTime+.03+q,o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+l);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1.7)}}catch(e){}};
/* l'altitude : de Chamonix (1 035 m) au Mont Blanc (4 806 m), une séance après l'autre */
RV.altitude=()=>{const n=P.tasks.length,k=P.tasks.filter(fait).length;return Math.round((1035+3771*k/n)/5)*5};
/* les autres moments se rangent sur l'appareil quand rien ne presse : le paysage marche alors sans internet, à toute heure */
setTimeout(async()=>{if(!navigator.serviceWorker?.controller||!navigator.onLine||navigator.connection?.saveData)return;const l=[...Object.keys(CIEL).flatMap(k=>['ciel','nu',fic('mont'),'sap'].map(n=>`mo/${k}/${n}.webp`)),...Object.keys(SOMMET).map(i=>`mo/s/${i}.webp`)];for(const u of l){try{if(!await caches.match(u)){await fetch(u);await new Promise(r=>setTimeout(r,700))}}catch(e){return}}},12000);
})();
