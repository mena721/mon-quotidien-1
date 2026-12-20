/* Jauge arrondie réutilisable : un arc qui se remplit comme monte un compteur de vitesse
   (accélération puis léger dépassement et retour, grâce à un ressort amorti).
   const g=Gauge(el,{mini:false}); g.set({pct:72,req:[true,false],valid:false,label:null,unit:'%',state:'En cours'}); */
(function(){
const NS='http://www.w3.org/2000/svg';
const A0=-125,A1=125,CX=160,CY=150,R=118;
const pt=(a,r)=>[CX+r*Math.sin(a*Math.PI/180),CY-r*Math.cos(a*Math.PI/180)];
const ang=p=>A0+(A1-A0)*p/100;
function arc(r,a,b){const[x0,y0]=pt(a,r),[x1,y1]=pt(b,r);return`M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${b-a>180?1:0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`}
let uid=0;
const CSS=`
.gg{--g-track:light-dark(#ebe7df,#23262e);--g-ink:light-dark(#17191e,#f1efe9);--g-mute:light-dark(#7a7d86,#8d909a);--g-seg:light-dark(#e3dfd6,#2a2d35);
  display:block;width:100%;height:auto;overflow:visible;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display",system-ui,sans-serif;-webkit-user-select:none;user-select:none}
.gg .tr{fill:none;stroke:var(--g-track);stroke-linecap:round}
.gg .fl{fill:none;stroke-linecap:round}
.gg .c0{transition:stop-color .5s}
.gg .val{fill:var(--g-ink);font-size:56px;font-weight:300;text-anchor:middle;font-variant-numeric:tabular-nums;letter-spacing:-.03em}
.gg .unit{fill:var(--g-mute);font-size:20px;font-weight:500}
.gg .st{fill:var(--g-mute);font-size:12px;font-weight:650;letter-spacing:.16em;text-anchor:middle;text-transform:uppercase;transition:fill .4s}
.gg.ok .st{fill:var(--g-okt)}
.gg .sg{stroke:var(--g-seg);stroke-width:5;stroke-linecap:round;fill:none;transition:stroke .45s}
.gg .sg.on{stroke:var(--g-a)}
.gg.ok .sg.on{stroke:var(--g-ok)}
.gg .tip{transition:fill .5s}
.gg .halo{opacity:0;transform-origin:${CX}px ${CY}px}
.gg.flash .halo{animation:gg-halo 1.1s cubic-bezier(.2,.7,.2,1)}
@keyframes gg-halo{0%{opacity:.55}100%{opacity:0;stroke-width:44px}}
.gg.mini .val{font-size:66px}
.gg.mini .st{font-size:17px;letter-spacing:.1em}
.gg.mini .unit{font-size:26px}
`;
function css(){if(document.getElementById('gg-css'))return;const s=document.createElement('style');s.id='gg-css';s.textContent=CSS;document.head.appendChild(s)}
function el(tag,at,parent){const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);if(parent)parent.appendChild(e);return e}

window.Gauge=function(host,opt={}){
  css();const id='g'+(++uid),mini=!!opt.mini,W=mini?26:22;
  const svg=el('svg',{viewBox:'0 0 320 262',class:'gg'+(mini?' mini':''),role:'img'});
  const A=opt.a||'#ffb020',B=opt.b||'#ff6a2b',OK=opt.ok||'#2fbf71';
  svg.style.setProperty('--g-a',A);svg.style.setProperty('--g-ok',OK);svg.style.setProperty('--g-okt',opt.okText||'light-dark(#1f9d5a,#4fe39a)');
  const d=el('defs',{},svg);
  d.innerHTML=`<linearGradient id="${id}l" gradientUnits="userSpaceOnUse" x1="${CX-R}" y1="0" x2="${CX+R}" y2="0"><stop class="c0" offset="0" stop-color="${A}"/><stop class="c0" offset="1" stop-color="${B}"/></linearGradient>
   <filter id="${id}s" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="${B}" flood-opacity=".28"/></filter>`;
  const stops=d.querySelectorAll('.c0');
  el('path',{class:'tr',d:arc(R,A0,A1),'stroke-width':W},svg);
  const halo=el('path',{class:'halo',d:arc(R,A0,A1),fill:'none',stroke:OK,'stroke-width':W,'stroke-linecap':'round'},svg);
  const fl=el('path',{class:'fl',d:arc(R,A0,A1),stroke:`url(#${id}l)`,'stroke-width':W,filter:`url(#${id}s)`},svg);
  const PL=Math.PI*R*(A1-A0)/180;fl.style.strokeDasharray=PL+' '+(PL+10);fl.style.strokeDashoffset=PL;
  const tip=el('circle',{class:'tip',r:W/2-6,fill:'#fff',opacity:.9},svg);
  const segG=el('g',{},svg);
  const val=el('text',{class:'val',x:CX,y:CY+(mini?30:22)},svg);
  const vt=el('tspan',{},val),ut=el('tspan',{class:'unit',dx:2},val);
  const st=el('text',{class:'st',x:CX,y:CY+(mini?72:56)},svg);
  host.innerHTML='';host.appendChild(svg);

  const reduce=()=>window.REVUI?.reduced?.()||matchMedia('(prefers-reduced-motion: reduce)').matches;
  let v=0,vel=0,target=0,raf=0,last=0,shown=null,label=null,wasOk=null;
  function paint(){
    const c=Math.max(0,Math.min(100,v)),f=Math.max(0,Math.min(101,v));
    fl.style.strokeDashoffset=PL*(1-f/100);fl.style.opacity=c<.3?0:1;
    const[x,y]=pt(ang(Math.min(100,f)),R);tip.setAttribute('cx',x);tip.setAttribute('cy',y);tip.style.opacity=c<4?0:.9;
    if(label==null){const s=Math.round(c);if(s!==shown){shown=s;vt.textContent=s}}
  }
  function step(t){const dt=Math.min(.033,(t-(last||t))/1000);last=t;
    vel+=(55*(target-v)-11.5*vel)*dt;v+=vel*dt;paint();
    if(Math.abs(target-v)<.05&&Math.abs(vel)<.05){v=target;vel=0;paint();raf=0;last=0;return}
    raf=requestAnimationFrame(step)}
  function go(x){target=x;if(reduce()){v=x;vel=0;paint();return}if(!raf){last=0;raf=requestAnimationFrame(step)}}
  const api={
    set(o){
      label=o.label??null;if(label!=null){vt.textContent=label;shown=null}
      ut.textContent=o.unit??'%';st.textContent=o.state||'';svg.setAttribute('aria-label',o.aria||'');
      const ok=!!o.valid;svg.classList.toggle('ok',ok);
      stops[0].setAttribute('stop-color',ok?'#58d68d':A);stops[1].setAttribute('stop-color',ok?OK:B);
      if(ok&&wasOk===false&&!reduce()){svg.classList.remove('flash');void svg.getBBox();svg.classList.add('flash')}
      wasOk=ok;
      const req=o.req||[],n=req.length;segG.innerHTML='';
      if(n){const r=R-W/2-(mini?18:16),gap=n>1?Math.min(7,120/n):0,span=(A1-A0-gap*(n-1))/n;
        req.forEach((on,i)=>{const a=A0+i*(span+gap)+1.5,b=a+span-3;el('path',{class:'sg'+(on?' on':''),d:arc(r,a,Math.max(a+.5,b))},segG)})}
      go(Math.max(0,Math.min(100,o.pct||0)));
    },
    sweep(){},
    get value(){return target}
  };
  paint();return api;
};
})();
