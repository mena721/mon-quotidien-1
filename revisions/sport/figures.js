/* Petites animations qui montrent chaque exercice (personnage dessiné en SVG, de profil ou de face).
   Chaque exercice a deux positions (a → b) ; les coudes et les genoux sont calculés automatiquement. */
(function(){
const ARM=22,LEG=21,FLOOR=110;
/* coude / genou : point à distance L de A et de B, du côté choisi (s = 1 ou -1) */
function joint(A,B,L,s){
  const dx=B[0]-A[0],dy=B[1]-A[1],d=Math.hypot(dx,dy)||1;
  if(d>=2*L)return[(A[0]+B[0])/2,(A[1]+B[1])/2];
  const h=Math.sqrt(L*L-d*d/4),mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;
  return[mx-s*h*dy/d,my+s*h*dx/d];
}
const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
/* objets (chaise, table, cadre de porte, sac) */
const chair=(x,y=78)=>`<g><rect class="wd2" x="${x+28}" y="${y-42}" width="5" height="74" rx="2"/><rect class="wd2" x="${x+1}" y="${y}" width="4" height="32" rx="1.5"/><rect class="wd" x="${x}" y="${y-3}" width="34" height="6" rx="2"/><rect class="wd" x="${x+28}" y="${y}" width="4" height="32" rx="1.5"/></g>`;
const table=`<g><rect class="wd2" x="152" y="40" width="6" height="70" rx="2"/><rect class="wd" x="14" y="34" width="156" height="7" rx="2.5"/><rect class="wd" x="24" y="40" width="6" height="70" rx="2"/></g>`;
const door=`<g><rect class="wd" x="26" y="2" width="8" height="108" rx="2"/><rect class="wd2" x="4" y="2" width="26" height="7" rx="2"/></g>`;
const bag=(W,r=0)=>`<g transform="translate(${W[0]} ${W[1]}) rotate(${r})"><rect class="bg" x="-8.5" y="2" width="17" height="21" rx="6"/><rect class="bg2" x="-5.5" y="11" width="11" height="8" rx="3"/><path class="st" d="M-4 3.5q4-7 8 0"/></g>`;
/* positions : N = épaule, W = main, P = bassin, F = pied ; ab / lb = côté du coude / du genou */
const F={
  pompes:{a:{N:[52,69],W:[50,110],P:[108,82],F:[164,108]},b:{N:[46,92],W:[50,110],P:[106,97],F:[164,108]},ab:-1,lb:1,txt:'Descends la poitrine près du sol, puis pousse'},
  diamant:{a:{N:[54,69],W:[54,110],P:[110,82],F:[166,108]},b:{N:[48,92],W:[54,110],P:[108,97],F:[166,108]},ab:-1,lb:1,txt:'Mains serrées sous la poitrine, coudes le long du corps'},
  dips:{a:{N:[110,40],W:[124,78],P:[112,82],F:[58,110]},b:{N:[110,60],W:[124,78],P:[112,102],F:[58,110]},ab:-1,lb:-1,leg:30,props:chair(122),txt:'Mains au bord de la chaise, descends les fesses puis remonte'},
  sphinx:{a:{N:[66,93],W:[44,110],P:[118,99],F:[168,108]},b:{N:[52,72],W:[44,110],P:[112,86],F:[168,108]},ab:-1,lb:1,txt:'Des avant-bras aux mains : pousse pour tendre les bras'},
  pike:{a:{N:[70,74],W:[58,110],P:[108,44],F:[150,110]},b:{N:[62,96],W:[58,110],P:[106,52],F:[150,110]},ab:-1,lb:1,txt:'Fesses en l’air, la tête descend entre les mains'},
  tirage:{a:{N:[80,84],W:[78,42],P:[128,96],F:[174,108]},b:{N:[84,58],W:[78,42],P:[130,86],F:[174,108]},ab:1,lb:1,props:table,txt:'Sous la table, tire la poitrine jusqu’au bord'},
  serviette:{a:{N:[112,36],W:[86,84],P:[116,76],F:[82,110]},b:{N:[112,36],W:[90,64],P:[116,76],F:[82,110]},ab:1,lb:-1,leg:28,props:chair(106),towel:true,txt:'Le pied bloque la serviette, tire de toutes tes forces'},
  porte:{a:{N:[80,34],W:[38,40],P:[72,70],F:[60,110]},b:{N:[56,32],W:[38,40],P:[62,70],F:[60,110]},ab:1,lb:1,props:door,txt:'Penché en arrière, tire-toi vers le cadre'},
  poignets:{a:{N:[112,36],W:[84,80],P:[116,76],F:[82,110]},b:{N:[112,36],W:[82,70],P:[116,76],F:[82,110]},ab:1,lb:-1,leg:28,props:chair(106),bag:true,txt:'Avant-bras sur les cuisses, seuls les poignets bougent'},
  curlsac:{front:1,a:{WL:[93,74],WR:[107,74]},b:{WL:[93,40],WR:[107,40]},bag:2,txt:'Coudes collés au corps, monte le sac sans balancer'},
  marteau:{front:1,a:{WL:[93,74],WR:[107,74]},b:{WL:[93,40],WR:[107,40]},bag:2,txt:'Pouces en haut, comme si tu tenais un marteau'},
  essore:{front:1,a:{WL:[90,52],WR:[110,52]},b:{WL:[91,50],WR:[109,54]},wring:true,txt:'Tords la serviette dans un sens puis dans l’autre'},
  warm:{front:1,a:{WL:[80,72],WR:[120,72]},b:{WL:[78,-8],WR:[122,-8]},txt:'Monte et descends les bras sur les côtés, puis fais des cercles'},
  cool:{front:1,a:{WL:[96,22],WR:[116,40]},b:{WL:[98,20],WR:[112,36]},txt:'Main dans le dos, l’autre main tire doucement le coude'},
  planche:{a:{N:[50,70],W:[48,110],P:[106,82],F:[162,108]},b:{N:[50,70],W:[54,72],P:[106,82],F:[162,108]},ab:-1,lb:1,far:[46,110],txt:'Bras tendus, touche l’épaule opposée'},
};
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function pose(f,t){
  const a=f.a,b=f.b||f.a,p={};
  for(const k of Object.keys(a))p[k]=lerp(a[k],b[k],t);
  if(f.circle){const ang=t*Math.PI*2;p.W=[p.N[0]-Math.sin(ang)*42,p.N[1]+Math.cos(ang)*42]}
  return p;
}
/* ---------- dessin du corps : segments « gélules » avec volume ---------- */
const P2=v=>v[0].toFixed(1)+' '+v[1].toFixed(1);
function limb(A,B,w1,w2,c){
  const dx=B[0]-A[0],dy=B[1]-A[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d;
  const a1=[A[0]+nx*w1/2,A[1]+ny*w1/2],a2=[A[0]-nx*w1/2,A[1]-ny*w1/2],b1=[B[0]+nx*w2/2,B[1]+ny*w2/2],b2=[B[0]-nx*w2/2,B[1]-ny*w2/2];
  return `<path class="${c}" d="M${P2(a1)}L${P2(b1)}A${w2/2} ${w2/2} 0 0 0 ${P2(b2)}L${P2(a2)}A${w1/2} ${w1/2} 0 0 0 ${P2(a1)}Z"/>`;
}
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
function unit(a,b){const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;return[dx/d,dy/d]}
/* pied : perpendiculaire au tibia, plutôt vers l'avant (gauche) ou vers le sol */
function foot(K,Fp,c){const u=unit(K,Fp),c1=[-u[1],u[0]],c2=[u[1],-u[0]],sc=v=>-v[0]+v[1]*.8,d=sc(c1)>=sc(c2)?c1:c2;
  return limb(add(Fp,[u[0]*-1,u[1]*-1]),add(Fp,[d[0]*9,d[1]*9]),7,6,c)}
function arm(N,E,W,far){const k=far?'2':'';
  return limb(N,E,8.6,7,'sk'+k)+limb(N,mix(N,E,.5),10.5,9.5,'sh'+k)+limb(E,W,7,5.4,'sk'+k)+`<circle class="sk${k}" cx="${W[0].toFixed(1)}" cy="${W[1].toFixed(1)}" r="3.8"/>`}
function leg(P,K,Fp,far){const k=far?'2':'';
  return limb(P,K,13,10,'pa'+k)+limb(K,Fp,9.5,6.5,'sk'+k)+limb(mix(P,K,.62),K,10.6,10,'sk'+k)+foot(K,Fp,'so')}
function head(N,u){const H=add(N,[u[0]*14,u[1]*14]);
  return limb(N,add(N,[u[0]*8,u[1]*8]),7,6.5,'sk')+`<circle class="sk" cx="${H[0].toFixed(1)}" cy="${H[1].toFixed(1)}" r="9.2"/><path class="hr" d="M${P2(add(H,[-u[1]*9.4,u[0]*9.4]))}A9.4 9.4 0 0 1 ${P2(add(H,[u[1]*9.4,-u[0]*9.4]))}Q${P2(add(H,[u[0]*3,u[1]*3]))} ${P2(add(H,[-u[1]*9.4,u[0]*9.4]))}Z"/>`}
const shadow=(cx,rx)=>`<ellipse class="sw" cx="${cx}" cy="${FLOOR+1.5}" rx="${rx}" ry="3.2"/>`;
const floorL=`<line class="fl" x1="4" y1="${FLOOR+2}" x2="196" y2="${FLOOR+2}"/>`;
/* vue de face : épaules et hanches de chaque côté, coudes vers l'extérieur */
function out(A,B,L,cx){const c1=joint(A,B,L,1),c2=joint(A,B,L,-1);return Math.abs(c1[0]-cx)>=Math.abs(c2[0]-cx)?c1:c2}
function frontSvg(f,t){
  const p=pose(f,t),cx=100,SL=[86,33],SR=[114,33];
  const EL=out(SL,p.WL,ARM,cx),ER=out(SR,p.WR,ARM,cx);
  let s=floorL+shadow(100,26);
  s+=leg([93.5,64],[92.5,87],[92,108],false)+leg([106.5,64],[107.5,87],[108,108],false);
  s+=`<path class="pa" d="M88 60L112 60L114 78L102 79L100 70L98 79L86 78Z"/>`;
  s+=`<path class="sh" d="M84 30Q100 26 116 30L113 63Q100 66 87 63Z"/>`;
  s+=limb([100,30],[100,22],7,6.5,'sk')+`<circle class="sk" cx="100" cy="14" r="9.6"/><path class="hr" d="M90.4 13.5A9.6 9.6 0 0 1 109.6 13.5Q106 8.5 100 9.4Q94 8.5 90.4 13.5Z"/>`;
  const arms=arm(SL,EL,p.WL,false)+arm(SR,ER,p.WR,false);
  if(f.bag){const m=mix(p.WL,p.WR,.5);s+=arms+bag(m,0).replace('-8.5" y="2" width="17" height="21"','-11" y="1" width="22" height="22"')}
  else s+=arms;
  if(f.wring){const w=Math.sin(t*Math.PI)*7;s+=`<path class="tw" d="M${p.WL[0]-6} ${p.WL[1]}C${p.WL[0]+6} ${p.WL[1]-w} ${p.WR[0]-6} ${p.WR[1]+w} ${p.WR[0]+6} ${p.WR[1]}"/>`}
  return s;
}
function svgFor(id,t){
  const f=F[id];if(!f)return'';if(f.front)return frontSvg(f,t);const p=pose(f,t);
  const E=joint(p.N,p.W,ARM,f.ab),K=joint(p.P,p.F,f.leg||LEG,f.lb),u=unit(p.P,p.N);
  const o=[2.2,-2.4],FK=add(K,o),FF=add(p.F,o),FP=add(p.P,o);
  const xs=[p.N[0],p.P[0],p.F[0],p.W[0]],cx=(Math.min(...xs)+Math.max(...xs))/2,rx=(Math.max(...xs)-Math.min(...xs))/2+8;
  let s=floorL+shadow(cx,rx)+(f.props||'');
  if(f.towel)s+=`<path class="tw" d="M${p.F[0]-6} ${FLOOR}Q${p.F[0]+2} ${p.F[1]+4} ${p.W[0]-2} ${p.W[1]+2}"/>`;
  /* membres du côté éloigné, plus sombres */
  s+=leg(FP,FK,FF,true);
  if(f.far){const E2=joint(p.N,f.far,ARM,f.ab);s+=arm(add(p.N,o),add(E2,o),add(f.far,o),true)}
  else if(!f.bag)s+=arm(add(p.N,o),add(E,o),add(p.W,o),true);
  /* corps */
  s+=limb(p.P,p.N,17,21,'sh')+limb(p.P,mix(p.P,p.N,.22),18.5,18,'pa');
  s+=leg(p.P,K,p.F,false)+head(p.N,u)+arm(p.N,E,p.W,false);
  if(f.bag)s+=bag(p.W,f.bagR||0);
  if(f.wring){const w=Math.sin(t*Math.PI)*8;s+=`<path class="tw" d="M${p.W[0]-12} ${p.W[1]+w/2}L${p.W[0]+12} ${p.W[1]-w/2}"/>`}
  return s;
}
const STYLE='.fig{display:block;width:100%;height:auto;overflow:visible}.fig path,.fig circle,.fig rect{stroke:rgba(20,16,30,.28);stroke-width:.7;stroke-linejoin:round}'+
 '.fig .sk{fill:#f0bf98}.fig .sk2{fill:#cf9670}.fig .sh{fill:var(--fig-acc,#ff5a36)}.fig .sh2{fill:color-mix(in srgb,var(--fig-acc,#ff5a36) 70%,#000)}'+
 '.fig .pa{fill:#2d3a5c}.fig .pa2{fill:#1f2943}.fig .so{fill:#f4f4f6}.fig .hr{fill:#2b1c14}.fig .sw{fill:#000;opacity:.16;stroke:none}'+
 '.fig .fl{stroke:currentColor;stroke-width:1.5;opacity:.2}.fig .wd{fill:#b98250}.fig .wd2{fill:#94643a}.fig .bg{fill:#3d5bc4}.fig .bg2{fill:#2c449c}.fig .st{fill:none;stroke:#2c449c;stroke-width:2.2}'+
 '.fig .tw{fill:none;stroke:#5ac8fa;stroke-width:4.5;stroke-linecap:round}';
let styled=false;
const live=new Set();
/* place une animation dans el ; renvoie une fonction pour l'arrêter */
function mount(el,id,opt={}){
  if(!styled){const st=document.createElement('style');st.textContent=STYLE;document.head.appendChild(st);styled=true}
  if(!F[id]){el.innerHTML='';return()=>{}}
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 200 120');svg.setAttribute('class','fig');svg.setAttribute('role','img');svg.setAttribute('aria-label',F[id].txt);
  el.innerHTML='';el.appendChild(svg);
  const period=opt.period||(F[id].circle?2.4:2.6),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches||window.REVUI?.reduced?.();
  const o={svg,id,t0:performance.now(),period,stop:false};
  if(reduce){svg.innerHTML=svgFor(id,F[id].circle?.3:1);return()=>{}}
  live.add(o);if(live.size===1)requestAnimationFrame(loop);
  return()=>{o.stop=true;live.delete(o)};
}
function loop(now){
  for(const o of live){if(!o.svg.isConnected){live.delete(o);continue}
    const ph=((now-o.t0)/1000/o.period)%1,f=F[o.id];
    const t=f.circle?ph:ease(ph<.5?ph*2:2-ph*2);
    o.svg.innerHTML=svgFor(o.id,t)}
  if(live.size)requestAnimationFrame(loop);
}
window.FIG={draw:svgFor,mount,has:id=>!!F[id],txt:id=>F[id]?.txt||''};
})();
