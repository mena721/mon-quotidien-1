/* Révisions Mirage : le paysage de l'accueil. Le vrai massif du Mont-Blanc vu du Brévent (relief LiDAR et photos aériennes de l'IGN), éclairé d'avance pour sept moments
   par tools/montagne. Ici on pose seulement les couches : ciel, nuages, montagne, sapins, neige. Rien n'est redessiné, tout glisse. */
(function(){
'use strict';
const {P,$,$$,E,H,calme,large,auj,dt,plus,ecart,s,maj,seances,fait,EXAMS}=RV,{an}=MV;
/* haut du ciel et horizon, montrés tant que les images arrivent */
const CIEL={nuit:['#060d1f','#16233f'],aube:['#27406e','#c9a094'],matin:['#2c66a8','#a9cbe4'],midi:['#235fa6','#9cc4e2'],gouter:['#2d63a2','#c4cfd6'],soir:['#1d3862','#6f9cb4'],veille:['#0c1a3a','#40507c'],fa:['#03050b','#152238'],fb:['#0d0c15','#c06c36']};
const quand=()=>{const h=new Date().getHours()+new Date().getMinutes()/60,v=RV.soleil7?.();/* météo activée : le vrai lever et le vrai coucher */if(v)return h<v.aube||h>=v.nuit?'nuit':h<v.matin?'aube':h<v.midi?'matin':h<v.gouter?'midi':h<v.soir?'gouter':h<v.veille?'soir':'veille';return h<6.7||h>=21?'nuit':h<8.9?'aube':h<11.5?'matin':h<14.7?'midi':h<16.3?'gouter':h<17.9?'soir':'veille'};
/* l'heure du paysage suit aussi le fond choisi : clair la nuit, on garde le soir ; sombre le jour, aussi */
const lumiere=()=>{if(H.dataset.fo)return'f'+H.dataset.fo;const k=quand(),n=H.dataset.th==='n',nu=k==='nuit'||k==='veille';return n===nu?k:n?'nuit':'soir'};RV.lumiere=lumiere;RV.moment=lumiere;RV.nuit=()=>{const k=quand();return k==='nuit'||k==='veille'};
/* sommets, vus du Brévent : azimut et hauteur, en degrés. Les images vont de 78 à 182 degrés */
const SOM={midi:[145,10.5],tacul:[152.8,10.5],mb:[166.5,11.4]},A0=78,A1=182,NS=['midi','tacul','mb'];
const exd=()=>[...new Set(EXAMS.map(e=>e.d))],nom=d=>NS.slice(-exd().length)[exd().indexOf(d)]||'mb';
/* les jours du bandeau : d'avant-hier au dernier examen */
RV.jours_=()=>{const t=auj(),d=P.days.find(x=>seances(x.d).length)?.d||t,a=[t,[d,plus(t,-2)].sort()[1]].sort()[0],z=[EXAMS.at(-1).d,plus(t,3)].sort()[1],r=[];for(let x=a;x<=z;x=plus(x,1))r.push(x);return r};
/* vers où regarder ce jour-là : on avance vers le premier sommet, puis de sommet en sommet */
function cap(d){const x=exd(),a=large()?134:139,t=[auj(),x[0]].sort()[0];if(!x.length||d<=t)return a;let p=t,v=a;for(const e of x){const w=SOM[nom(e)][0];if(d<=e)return v+(w-v)*ecart(p,d)/Math.max(1,ecart(p,e));p=e;v=w}return v}
const flocon=(_,i)=>`<i style="left:${(i*61.8)%100}%;--t:${(13+i%7*2.6).toFixed(1)}s;--q:-${(i*2.37).toFixed(1)}s;--z:${[2,3,2,5,3,2,8][i%7]}px;--x:${-30-i%5*28}px;--o:${[.8,.7,.6,.5,.8,.6,.28][i%7]}"></i>`;
/* la montagne fait 5200 points de large, les sapins 8400. Les images restent sur l'appareil : une image refaite change de nom */
const fic=q=>q+({sap:6,mont:5}[q]||4);
/* l'image des sapins s'arrête au-dessus du plus grand : 58 % des 48 degrés, le reste était vide */
const SH=1949/3360*48;
/* m : la montagne de la semaine (sinon le massif du Mont-Blanc). v : ce que la météo change */
RV.paysage=()=>{const k=lumiere(),C=CIEL[k],n=large()?26:24,m=RV.sem?.(),v=RV.voile?.(k)||{nu:1,nei:1,h1:'',h2:''},im=(q,u=`mo/${k}/${fic(q)}.webp`,f='')=>`<div class="lc l_${q}"><img class="c_ ${q}" src="${u}" alt="" draggable="false"${f?` data-g="1" style="filter:${f}"`:''}></div>`;
  return`<div class="pay${v.ciel?' met_':''}" id="pay" data-k="${k}" data-z="${RV.decorZ?.()||''}"${m?` data-m="${m.id}"`:''} style="--h0:${C[0]};--h1:${C[1]}" aria-hidden="true">${v.ciel?`<div class="lc l_ciel"><img class="tci" src="${v.ciel}" alt="" draggable="false"></div>`:im('ciel')}<div class="lc l_nua">${k==='fa'||!v.nu?'':`<div class="c_ nua"><i style="background-image:url(mo/${k}/${fic('nu')}.webp)"></i></div>`}</div>${m?im('mont',RV.semSrc(m,k),v.mc):im('mont',void 0,v.mc)}${v.h1}${im('sap',void 0,v.sc)}${v.h2}${calme()||!v.nei?'':`<div class="nei">${Array.from({length:n},flocon).join('')}</div>`}<div class="vo"></div>${m?'<div class="lc l_ch"><svg class="chm"></svg></div>':''}</div>${m?'<button class="smt" data-a="som7" tabindex="-1" aria-hidden="true"></button>':''}
  <div class="soms">${m||RV.tempsT?.()?`<div class="inf_">${RV.semH?.()||''}${RV.tempsT?.()?`<small class="tmp_">${E(RV.tempsT())}</small>`:''}</div>`:''}${m?'':exd().map(d=>`<button class="som_" data-a="pasj" data-d="${d}" data-s="${nom(d)}" tabindex="-1"><b>${maj(dt(d,{weekday:'long',day:'numeric'}))}</b><small>${EXAMS.filter(e=>e.d===d).map(e=>RV.CR[e.sid]).join(', ')}</small></button>`).join('')}</div>`};
RV.CR={methodes:'Méthodes',fourier:'Fourier',bdd:'BDD',python:'Python',structures:'Structures',optimisation:'Optimisation',marches:'Marchés',eco:'Éco'};
let Z=null;
/* les images finies : on garde les dernières, l'accueil revient net d'un coup */
const FIN=new Map(),att=new Map();let ouv=null,no_=0;
RV.prete=c=>{const b=FIN.get(c);if(b){FIN.delete(c);FIN.set(c,b)}return b};
RV.copie=s=>{const c=document.createElement('canvas');c.width=s.width;c.height=s.height;c.getContext('2d').drawImage(s,0,0);c._c=s._c;return c};
RV.fin_=(u,w,h,c,p,mi,g)=>{const d=RV.prete(c);if(d)return Promise.resolve(d);if(att.has(c))return att.get(c);if(!window.OffscreenCanvas||!window.Worker)return Promise.resolve(null);
  ouv||=[0,1].map(()=>new Worker('finesse.js'));const o=ouv[no_++%2],i=no_,q=new Promise(ok=>{const f=e=>{if(e.type==='message'&&e.data.i!==i)return;o.removeEventListener('message',f);o.removeEventListener('error',f);ok(e.data?.b)};o.addEventListener('message',f);o.addEventListener('error',f);o.postMessage({i,u:new URL(u,location).href,w,h,p,mi,g})}).then(b=>{att.delete(c);if(!b)return null;
    const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('bitmaprenderer');if(x)x.transferFromImageBitmap(b);else{k.getContext('2d').drawImage(b,0,0);b.close()}k._c=c;FIN.set(c,k);while(FIN.size>4)FIN.delete(FIN.keys().next().value);return k});att.set(c,q);return q};
/* Pose les couches et suit le jour choisi. Rien n'est calculé pendant le trajet : on donne au navigateur le départ et l'arrivée, il fait glisser les images seul.
   Le défilement est en CSS (scroll-timeline). Seule la souris, sur ordinateur, demande un calcul. */
RV.pose_=(el,jour)=>{const p=$('#pay',el);if(!p)return;
  let [ci,nu,mo,sa]=['.ciel','.nua','.mont','.sap'].map(q=>$(q,p));const S7=p.dataset.m&&RV.sem(),chm=$('.chm',p),G7=RV.voile?.(p.dataset.k)||{};if(S7)mo.addEventListener('error',()=>RV.semKo());
  const so=$$('.som_',el),L=[['.l_ciel',0,0,8],['.l_nua',4,0,14],['.l_mont',7,3,34],['.l_sap',24,9,110],...(S7?[['.l_ch',7,3,34]]:[])].map(([q,...m])=>[$(q,p),...m]);L.push([$('.soms',el),7,3,34]);
  /* sans internet la toute première fois, l'ambiance du focus n'est pas encore sur l'appareil : on prend une autre heure, assombrie */
  if(/^f/.test(p.dataset.k))for(const i of [ci,mo,sa]){const l=[...new Set([p.dataset.k==='fa'?'nuit':'soir',quand(),'soir','nuit'])];if(i&&!(S7&&i===mo))i.addEventListener('error',()=>{const k=l.shift();if(!k){i.style.visibility='hidden';return}i.classList.add('sec_');i.src=i.src.replace(/\/mo\/[a-z]+\//,`/mo/${k}/`)})}
  let W,Hh,q,ys,mx,az=cap(jour);const D=()=>devicePixelRatio||1,r=Math.round;
  const mes=()=>{W=p.clientWidth;Hh=p.clientHeight;const l=large();q=l?Math.max(W/78,Hh/34):Math.max(Hh/35,W/(W>Hh?58:30));ys=l?Hh*.40:Hh*.50;mx=(A1-A0)*q-W;
    const pose=(e,w,h)=>{e.style.width=r(w)+'px';e.style.height=r(h)+'px'};if(ci)pose(ci,(A1-A0)*q,50*q);if(nu)pose(nu,(A1-A0)*q,36*q);S7?cad7(l):pose(mo,(A1-A0)*q,48*q);pose(sa,120*q,SH*q)};
  /* la montagne de la semaine : son sommet sous le titre, aux trois cinquièmes de l'écran */
  let m7={x:0,y:0};const cad7=l=>{const w=r(Math.max(Hh*(l?1.02:1.10)/S7.r,W*(l?1.1:1.02))),h=r(w*S7.r),x=r(Math.max(W-w,Math.min(0,W*(l?.63:.60)-S7.sx*w))),y=r(Math.max(Hh*1.02-h,(l?Hh*(S7.yl||.24):Hh<360?Hh*.30:Hh*(el.classList.contains('jj_')?.445:.36))-S7.sy*h));m7={x,y};mo.style.width=w+'px';mo.style.height=h+'px';RV.chemin(chm,S7,w,h)};
  const pan=a=>Math.max(0,Math.min(mx,(a-A0)*q-W*(large()?.60:.40)));
  /* place tout pour le regard az ; doux : en glissant depuis la place actuelle, même en plein mouvement */
  const lire=e=>{const m=/matrix\(([^)]+)\)/.exec(getComputedStyle(e).transform);return m?m[1].split(',').slice(4).map(Number):[0,0]};
  const met=(e,x,y,doux,fin='')=>{const a=doux?lire(e):0,T=(u,v)=>`translate3d(${u}px,${v}px,0)${fin}`;x=r(x);y=r(y);e.getAnimations().forEach(k=>k.cancel());e.style.transform=T(x,y);if(a&&!calme()&&(Math.abs(a[0]-x)>.5||Math.abs(a[1]-y)>.5))an(e,k=>({transform:T(a[0]+(x-a[0])*k,a[1]+(y-a[1])*k)}),MV.LENT)};
  const place=doux=>{const x=pan(az),b=large();if(ci)met(ci,-x*.99,ys-39.2*q,doux);if(nu)met(nu,-x*.98,ys-29.2*q,doux);if(S7){met(mo,m7.x,m7.y);met(chm,m7.x,m7.y)}else met(mo,-x,ys-15.2*q,doux);met(sa,-x*1.1-8*q,Math.min(ys-15.2*q,Math.max(Hh-48*q,ys-38.7*q))+((b?2.2:3.4)+48-SH)*q,doux);
    let px=-1e4;for(const e of so){const S=SOM[e.dataset.s],X=(S[0]-A0)*q-x,Y=ys-(S[1]-10.8)*q,l=e.offsetWidth/2+10,bo=X>(b?W*.36:l+108)&&X<W-l,g=bo&&X-l<px+10?66:0,v=bo&&(!g||Y-g-34-e.offsetHeight>(b?100:document.documentElement.classList.contains('ios')?130:84));if(v)px=X+l;e.style.setProperty('--g',g+'px');
      const V=e.dataset.v==='1';e.dataset.v=v?1:0;e.style.visibility=v?'':'hidden';met(e,X,Y,doux&&V&&v);if(v&&!V&&doux&&!calme())MV.fondu(e,180,300)}};
  Z={va(d){az=cap(d);so.forEach(e=>e.classList.toggle('on',e.dataset.d===d));place(1)},mes(){mes();place()}};
  /* le navigateur ramollit une grande image qu'il réduit à la volée : finesse.js la réduit une fois, au point d'écran près. Le résultat resservira à la prochaine visite */
  const im={c:ci,m:mo,s:sa},gr={m:G7.m,s:G7.s},KS=ci?['s','m','c']:['s','m'];let fini_=0;const vus={c:()=>ci,m:()=>mo,s:()=>sa},cle=k=>{const v=vus[k](),w=Math.round(parseFloat(v.style.width)*D()),h=Math.round(parseFloat(v.style.height)*D());return{w,h,c:`${im[k].src} ${w} ${h} ${gr[k]||''}`}};
  const pose=(k,b)=>{const v=vus[k](),c=b.isConnected?RV.copie(b):b;c.className=v.className;c.style.cssText=v.style.cssText;/* la météo est déjà dans l'image finie ; l'image de départ, elle, a besoin du filtre */c.style.filter=b._c?'':im[k].dataset.g?(k==='m'?G7.mc:G7.sc):'';v.replaceWith(c);if(k==='m')mo=c;else if(k==='s')sa=c;else ci=c};
  const finit=(t=0)=>{clearTimeout(fini_);fini_=setTimeout(()=>KS.forEach(async k=>{if(!p.isConnected||im[k].classList.contains('sec_'))return;const {w,h,c}=cle(k);if(w<50||vus[k]()._c===c)return;
    const b=w*h>16.7e6?null:await RV.fin_(im[k].src,w,h,c,k==='c'?0:.45,.62,gr[k]);if(!p.isConnected||cle(k).c!==c)return;if(!b){if(vus[k]()!==im[k])pose(k,im[k]);return}await im[k].decode().catch(()=>{});
    /* jamais au milieu d'un mouvement (le défilement, lui, ne finit jamais : on ne l'attend pas) */
    await Promise.all([vus[k](),vus[k]().parentElement].flatMap(e=>e.getAnimations()).filter(a=>a.timeline===document.timeline).map(a=>a.finished.catch(()=>{})));if(p.isConnected&&cle(k).c===c)pose(k,b)}),t)};
  Z.mes();so.forEach(e=>e.classList.toggle('on',e.dataset.d===jour));Promise.all([im.m,im.c||$('.tci',p)].map(i=>i.decode().catch(()=>{}))).then(()=>{p.classList.add('la');return im.s.decode().catch(()=>{})}).then(()=>{p.classList.add('ls');});
  /* déjà prête d'une visite précédente : elle est là tout de suite */
  for(const k of KS){const b=RV.prete(cle(k).c);if(b)pose(k,b)}finit();
  let w0=p.clientWidth,h0=p.clientHeight;new ResizeObserver(()=>{if(!p.isConnected||!p.clientWidth||p.clientWidth===w0&&p.clientHeight===h0)return;w0=p.clientWidth;h0=p.clientHeight;Z.mes();finit(350)}).observe(p);
  /* la montagne monte en place, une fois */
  Z.leve=s0=>{RV.grimpe?.(chm,s0+1100);if(calme())return;for(const [e,,,m] of L)an(e,[{transform:`translate3d(0,${m}px,0)`},{transform:'none'}],MV.LENT,{q:s0})};
  /* la souris : les plans se décalent un peu */
  if(!calme()&&matchMedia('(hover:hover) and (pointer:fine)').matches){let dx=0,dy=0,vx=0,vy=0,a=0;const pas=()=>{dx+=(vx-dx)*.07;dy+=(vy-dy)*.07;const f=Math.abs(vx-dx)<.008&&Math.abs(vy-dy)<.008,z=x=>f?Math.round(x):x.toFixed(2);for(const [e,u,v] of L)if(u)e.style.transform=`translate3d(${z(dx*u)}px,${z(dy*v)}px,0)`;a=f||!p.isConnected?0:requestAnimationFrame(pas)};
    $('.hero',el).addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;vx=-(e.clientX/innerWidth-.5)*2;vy=-(e.clientY/innerHeight-.5)*2;if(!a)a=requestAnimationFrame(pas)})}};
/* une séance cochée ou un degré de plus : le texte et le chemin bougent, pas le paysage */
RV.decorMaj=el=>{const i=$('.inf_',el),g=$('.chm',el);if(i){const t=$('.tmp_',i),h=RV.semH?.(),b=$('.somn',i);if(t&&RV.tempsT())t.textContent=RV.tempsT();if(h&&b&&b.outerHTML!==h)b.outerHTML=h}if(g?._met){g._a=RV.monte();if(g._j){g._j=0}RV.grimpe(g,500)}};
RV.vers=d=>Z?.va(d);RV.leve=q=>Z?.leve(q);RV.remesure=()=>Z?.mes();
/* un appel doux pour le rendez-vous : deux notes de cloche */
let ac;RV.sonne=()=>{try{ac??=new(window.AudioContext||webkitAudioContext)();ac.resume();for(const [f,q] of [[660,0],[990,.28]])for(const [m,v,l] of [[1,.06,1.6],[2.76,.012,.5]]){const t=ac.currentTime+.03+q,o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+l);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1.7)}}catch(e){}};
/* l'altitude : de Chamonix (1 035 m) au Mont Blanc (4 806 m), une séance après l'autre */
RV.altitude=()=>{const n=P.tasks.length,k=P.tasks.filter(fait).length;return Math.round((1035+3771*k/n)/5)*5};
/* les autres moments se rangent sur l'appareil quand rien ne presse : le paysage marche alors sans internet, à toute heure */
setTimeout(async()=>{if(!navigator.serviceWorker?.controller||!navigator.onLine||navigator.connection?.saveData)return;const l=[...Object.keys(CIEL).sort((a,b)=>(b==='f'+(UI.fo||'a'))-(a==='f'+(UI.fo||'a'))).flatMap(k=>['ciel',...(k==='fa'?[]:['nu']),'mont','sap'].map(n=>`mo/${k}/${fic(n)}.webp`)),'mo/fa/vig.webp','mo/fb/vig.webp',...Object.keys(SOMMET).flatMap(i=>[`mo/s/${i}7.webp`,`mo/c/${i}.webp`]),'mo/plan/maplibre-5.24.2.js',...(window.REVPY?.fichiers||[])];for(const u of l){try{if(!await caches.match(u)){await(await fetch(u)).arrayBuffer();await new Promise(r=>setTimeout(r,700))}}catch(e){return}}
  /* tout est rangé : on jette les anciennes images */
  try{const c=await caches.open('revm-paysage-1');for(const q of await c.keys())if(/\/mirage\/mo\/([a-z]+\/(ciel3?|nu3?|mont[234]?|sap[345]?)|s\/[a-z]+)\.webp$/.test(new URL(q.url).pathname))await c.delete(q)}catch(e){}},12000);
})();
