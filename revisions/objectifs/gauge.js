/* Cadran façon compteur de voiture, réutilisable dans toute l'app.
   const g=Gauge(el,{mini:false}); g.set({pct:72,req:[true,false],valid:false,label:'72',unit:'%',state:'En cours'}); g.sweep();
   L'aiguille suit un ressort amorti (léger dépassement puis retour, comme une vraie aiguille). */
(function(){
const NS='http://www.w3.org/2000/svg';
const A0=-120,A1=120;                 // débattement : 240°, ouverture en bas
const CX=160,CY=158,R=118;
const pt=(a,r)=>[CX+r*Math.sin(a*Math.PI/180),CY-r*Math.cos(a*Math.PI/180)];
const ang=p=>A0+(A1-A0)*p/100;
function arc(r,a,b){const[x0,y0]=pt(a,r),[x1,y1]=pt(b,r);return`M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${b-a>180?1:0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`}
let uid=0;
const CSS=`
.gg{--g-lit:var(--g-lit0);display:block;width:100%;height:auto;overflow:visible;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display",system-ui,sans-serif;-webkit-user-select:none;user-select:none}
.gg .tk{stroke:#3a3f4b;stroke-linecap:round;transition:stroke .35s,filter .35s}
.gg .tk.on{stroke:var(--g-lit)}
.gg .tk.mj{stroke:#5a6070}.gg .tk.mj.on{stroke:var(--g-lit)}
.gg .nm{fill:#7d8496;font-size:15px;font-weight:500;text-anchor:middle;dominant-baseline:central;font-variant-numeric:tabular-nums;transition:fill .4s}
.gg .nm.on{fill:#e9e6df}
.gg .val{fill:#f4f1ea;font-size:46px;font-weight:250;text-anchor:middle;font-variant-numeric:tabular-nums;letter-spacing:-.02em}
.gg .unit{fill:#8b91a1;font-size:16px;font-weight:500}
.gg .st{fill:#8b91a1;font-size:10.5px;font-weight:700;letter-spacing:.2em;text-anchor:middle;text-transform:uppercase;transition:fill .4s}
.gg .sg{stroke:#2b2f39;stroke-width:6;stroke-linecap:butt;fill:none;transition:stroke .45s}
.gg .sg.on{stroke:var(--g-req)}
.gg .pg{fill:none;stroke:var(--g-lit);stroke-width:4;stroke-linecap:round;opacity:.9;transition:stroke .45s}
.gg .nd{transition:none}
.gg.ok{--g-lit:var(--g-ok)}
.gg.ok .st{fill:var(--g-ok)}
.gg .halo{opacity:0;transform-origin:${CX}px ${CY}px}
.gg.flash .halo{animation:gg-halo 1.2s cubic-bezier(.2,.7,.2,1)}
@keyframes gg-halo{0%{opacity:.8;transform:scale(.6)}100%{opacity:0;transform:scale(1.25)}}
.gg.mini .nm,.gg.mini .unit{display:none}
.gg.mini .val{font-size:58px;font-weight:300}
.gg.mini .st{font-size:15px}
`;
function css(){if(document.getElementById('gg-css'))return;const s=document.createElement('style');s.id='gg-css';s.textContent=CSS;document.head.appendChild(s)}
function el(tag,at,parent){const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);if(parent)parent.appendChild(e);return e}

window.Gauge=function(host,opt={}){
  css();const id='g'+(++uid),mini=!!opt.mini;
  const svg=el('svg',{viewBox:'0 0 320 300',class:'gg'+(mini?' mini':''),role:'img'});
  svg.style.setProperty('--g-lit0',opt.lit||'#ffa630');svg.style.setProperty('--g-ok',opt.ok||'#3fe08f');svg.style.setProperty('--g-req',opt.req||'#ffd9a0');
  const d=el('defs',{},svg);
  d.innerHTML=`
   <radialGradient id="${id}f" cx="50%" cy="42%" r="62%"><stop offset="0" stop-color="#1d212a"/><stop offset=".75" stop-color="#101318"/><stop offset="1" stop-color="#0a0c10"/></radialGradient>
   <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a505c"/><stop offset=".45" stop-color="#1b1e25"/><stop offset="1" stop-color="#363a44"/></linearGradient>
   <radialGradient id="${id}h" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#5c616c"/><stop offset=".6" stop-color="#262a32"/><stop offset="1" stop-color="#121419"/></radialGradient>
   <linearGradient id="${id}n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a3d"/><stop offset="1" stop-color="#d6331a"/></linearGradient>
   <filter id="${id}g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <filter id="${id}s" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="2.5" stdDeviation="2.2" flood-color="#000" flood-opacity=".6"/></filter>`;
  /* boîtier et fond */
  el('circle',{cx:CX,cy:CY,r:146,fill:`url(#${id}b)`},svg);
  el('circle',{cx:CX,cy:CY,r:141,fill:`url(#${id}f)`},svg);
  el('circle',{cx:CX,cy:CY,r:141,fill:'none',stroke:'rgba(255,255,255,.05)','stroke-width':1},svg);
  el('circle',{class:'halo',cx:CX,cy:CY,r:128,fill:'none',stroke:'var(--g-ok)','stroke-width':10},svg);
  /* arc de progression (sous les graduations) */
  const pg=el('path',{class:'pg',d:arc(R+12,A0,A1),filter:`url(#${id}g)`},svg);
  const PL=Math.PI*(R+12)*(A1-A0)/180;pg.style.strokeDasharray=PL;pg.style.strokeDashoffset=PL;
  /* graduations : 41 traits, un grand tous les 10 % */
  const ticks=[];
  for(let i=0;i<=40;i++){const p=i*2.5,mj=i%4===0,a=ang(p),[x0,y0]=pt(a,R),[x1,y1]=pt(a,R-(mj?15:8));
    ticks.push({p,e:el('line',{class:'tk'+(mj?' mj':''),x1:x0,y1:y0,x2:x1,y2:y1,'stroke-width':mj?3:1.6},svg)})}
  const nums=[];
  if(!mini)for(let p=0;p<=100;p+=20){const[x,y]=pt(ang(p),R-32);nums.push({p,e:Object.assign(el('text',{class:'nm',x,y},svg),{textContent:p})})}
  /* segments des objectifs obligatoires (arc intérieur) */
  const segG=el('g',{},svg);
  /* lecture numérique */
  const val=el('text',{class:'val',x:CX,y:CY+(mini?78:70)},svg);
  const vt=el('tspan',{},val),ut=el('tspan',{class:'unit',dx:3},val);
  const st=el('text',{class:'st',x:CX,y:CY+(mini?112:96)},svg);
  /* aiguille */
  const nd=el('g',{class:'nd',filter:`url(#${id}s)`},svg);
  el('path',{d:`M${CX-4.2} ${CY+16}L${CX-1.3} ${CY-R+6}Q${CX} ${CY-R+2} ${CX+1.3} ${CY-R+6}L${CX+4.2} ${CY+16}Z`,fill:`url(#${id}n)`},nd);
  el('circle',{cx:CX,cy:CY,r:13,fill:`url(#${id}h)`,stroke:'#0a0b0e','stroke-width':1.5},svg);
  el('circle',{cx:CX,cy:CY,r:3.2,fill:'#0b0c10'},svg);
  host.innerHTML='';host.appendChild(svg);

  /* ---------- animation (ressort amorti) ---------- */
  const reduce=()=>window.REVUI?.reduced?.()||matchMedia('(prefers-reduced-motion: reduce)').matches;
  let v=0,vel=0,target=0,raf=0,last=0,fmt=x=>Math.round(x),shown=null;
  function paint(){
    const c=Math.max(0,Math.min(100,v));
    nd.setAttribute('transform',`rotate(${ang(Math.max(-1.5,Math.min(101.5,v)))} ${CX} ${CY})`);
    pg.style.strokeDashoffset=PL*(1-c/100);
    for(const t of ticks){const on=t.p<=c+.01&&c>0.4;if(t.on!==on){t.on=on;t.e.classList.toggle('on',on)}}
    for(const n of nums){const on=n.p<=c+.5&&c>0.4;if(n.on!==on){n.on=on;n.e.classList.toggle('on',on)}}
    if(label==null){const s=fmt(c);if(s!==shown){shown=s;vt.textContent=s}}
  }
  function step(t){const dt=Math.min(.033,(t-(last||t))/1000);last=t;
    const k=70,c=12.5;vel+=(k*(target-v)-c*vel)*dt;v+=vel*dt;paint();
    if(Math.abs(target-v)<.05&&Math.abs(vel)<.05){v=target;vel=0;paint();raf=0;last=0;return}
    raf=requestAnimationFrame(step)}
  function go(x){target=x;if(reduce()){v=x;vel=0;paint();return}if(!raf){last=0;raf=requestAnimationFrame(step)}}
  let label=null,wasOk=null,sweeping=0;
  const api={
    set(o){
      label=o.label??null;if(label!=null){vt.textContent=label;shown=null}
      ut.textContent=o.unit??'%';st.textContent=o.state||'';
      svg.setAttribute('aria-label',(o.aria||''));
      const ok=!!o.valid;svg.classList.toggle('ok',ok);
      if(ok&&wasOk===false&&!reduce()){svg.classList.remove('flash');void svg.getBBox();svg.classList.add('flash')}
      wasOk=ok;
      /* segments : un par objectif obligatoire */
      const req=o.req||[],n=req.length;segG.innerHTML='';
      if(n){const gap=n>1?Math.min(6,90/n):0,span=(A1-A0-gap*(n-1))/n,r=R-(mini?40:54);
        req.forEach((on,i)=>{const a=A0+i*(span+gap);el('path',{class:'sg'+(on?' on':''),d:arc(r,a,a+span)},segG)})}
      const p=Math.max(0,Math.min(100,o.pct||0));
      if(sweeping)api._after=p;else go(p);
    },
    /* test de démarrage : l'aiguille balaie tout le cadran puis revient, comme au contact */
    sweep(){if(reduce())return;sweeping=1;const keep=target;api._after=keep;go(100);
      setTimeout(()=>{sweeping=0;go(api._after??keep)},620)},
    get value(){return target}
  };
  paint();return api;
};
})();
