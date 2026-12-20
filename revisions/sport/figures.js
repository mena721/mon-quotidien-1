/* Petites animations qui montrent chaque exercice (bonhomme vu de profil, dessiné en SVG).
   Chaque exercice a deux positions (a → b) ; les coudes et les genoux sont calculés automatiquement. */
(function(){
const ARM=21,LEG=21,FLOOR=110;
/* coude / genou : point à distance L de A et de B, du côté choisi (s = 1 ou -1) */
function joint(A,B,L,s){
  const dx=B[0]-A[0],dy=B[1]-A[1],d=Math.hypot(dx,dy)||1;
  if(d>=2*L)return[(A[0]+B[0])/2,(A[1]+B[1])/2];
  const h=Math.sqrt(L*L-d*d/4),mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;
  return[mx-s*h*dy/d,my+s*h*dx/d];
}
const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
/* props */
const chair=(x,y=78)=>`<g class="pr"><path d="M${x} ${y}h34M${x+3} ${y}v32M${x+31} ${y}v32M${x+31} ${y}v-40"/></g>`;
const table=`<g class="pr"><path d="M18 38h150M26 38v72M160 38v72"/></g>`;
const door=`<g class="pr"><path d="M32 4v106M32 4h-24"/></g>`;
const bag=(W,r=0)=>`<g transform="translate(${W[0]} ${W[1]}) rotate(${r})"><rect class="bag" x="-8" y="2" width="16" height="19" rx="5"/><path class="pr" d="M-4 3q4-7 8 0"/></g>`;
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
/* vue de face : épaules et hanches de chaque côté, coudes vers l'extérieur */
function out(A,B,L,cx){const c1=joint(A,B,L,1),c2=joint(A,B,L,-1);return Math.abs(c1[0]-cx)>=Math.abs(c2[0]-cx)?c1:c2}
function frontSvg(f,t){
  const p=pose(f,t),cx=100,N=[100,32],P=[100,70],SL=[86,34],SR=[114,34],HL=[93,70],HR=[107,70];
  const EL=out(SL,p.WL,ARM,cx),ER=out(SR,p.WR,ARM,cx);
  let s=`<path class="lb" d="M${N}L${P}M${SL}L${SR}M${HL}L${HR}M${HL}L91 110M${HR}L109 110M${SL}L${EL}L${p.WL}M${SR}L${ER}L${p.WR}"/><circle class="hd" cx="100" cy="18" r="9"/>`;
  if(f.bag){const m=lerp(p.WL,p.WR,.5);s+=`<g transform="translate(${m[0]} ${m[1]})"><rect class="bag" x="-11" y="1" width="22" height="22" rx="6"/></g>`}
  if(f.wring){const w=Math.sin(t*Math.PI)*7;s+=`<path class="tw" d="M${p.WL[0]-6} ${p.WL[1]}C${p.WL[0]+6} ${p.WL[1]-w} ${p.WR[0]-6} ${p.WR[1]+w} ${p.WR[0]+6} ${p.WR[1]}"/>`}
  return `<line class="fl" x1="4" y1="${FLOOR+2}" x2="196" y2="${FLOOR+2}"/>`+s;
}
function svgFor(id,t){
  const f=F[id];if(!f)return'';if(f.front)return frontSvg(f,t);const p=pose(f,t);
  const E=joint(p.N,p.W,ARM,f.ab),K=joint(p.P,p.F,f.leg||LEG,f.lb);
  const dx=p.N[0]-p.P[0],dy=p.N[1]-p.P[1],d=Math.hypot(dx,dy)||1,H=[p.N[0]+dx/d*12,p.N[1]+dy/d*12];
  let s=f.props||'';
  if(f.far){const E2=joint(p.N,f.far,ARM,f.ab);s+=`<path class="far" d="M${p.N}L${E2}L${f.far}"/>`}
  if(f.towel)s+=`<path class="tw" d="M${p.F[0]-6} ${FLOOR}Q${p.F[0]+2} ${p.F[1]+4} ${p.W[0]-2} ${p.W[1]+2}"/>`;
  s+=`<path class="lb" d="M${p.N}L${p.P}M${p.P}L${K}L${p.F}M${p.N}L${E}L${p.W}"/><circle class="hd" cx="${H[0]}" cy="${H[1]}" r="8"/>`;
  if(f.bag)s+=bag(p.W,f.bagR||0);
  if(f.wring){const w=Math.sin(t*Math.PI)*8;s+=`<path class="tw" d="M${p.W[0]-12} ${p.W[1]+w/2}L${p.W[0]+12} ${p.W[1]-w/2}"/>`}
  return `<line class="fl" x1="4" y1="${FLOOR+2}" x2="196" y2="${FLOOR+2}"/>`+s;
}
const STYLE='.fig{display:block;width:100%;height:auto;overflow:visible}.fig .lb{fill:none;stroke:currentColor;stroke-width:7;stroke-linecap:round;stroke-linejoin:round}.fig .far{fill:none;stroke:currentColor;stroke-width:6;stroke-linecap:round;opacity:.35}.fig .hd{fill:currentColor}.fig .fl{stroke:currentColor;stroke-width:2;opacity:.25}.fig .pr path,.fig path.pr{fill:none;stroke:currentColor;stroke-width:4;stroke-linecap:round;opacity:.45}.fig .bag{fill:var(--fig-acc,#ff5a36)}.fig .tw{fill:none;stroke:var(--fig-acc,#ff5a36);stroke-width:4;stroke-linecap:round}';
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
