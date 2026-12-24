/* « Mon mois » (alpha) : une case par jour pour chaque chose faite, qui s'allument l'une après l'autre, et la hauteur de chaque journée dessous.
   Une carte sur l'accueil, et le même tableau en plein écran, avec la musique d'ambiance.
   Rien n'est inventé : les cases viennent des séances, cartes, minuteur, sport et objectifs déjà enregistrés. Une case vide ne reproche rien. */
(function(){
if(window.REVFRAME)return;
const R=document.documentElement,RM=()=>!!window.REVUI?.reduced?.(),E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cap=s=>s[0].toUpperCase()+s.slice(1),pad=n=>String(n).padStart(2,'0'),S1=n=>n>1?'s':'',cl=x=>x<0?0:x>1?1:x;
const JS=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
/* les données d'un mois 'AAAA-MM' */
function data(ym){
  const h=window.__hub,[y,m]=ym.split('-').map(Number),n=new Date(y,m,0).getDate(),td=h.day(),D=[...Array(n)].map((_,i)=>ym+'-'+pad(i+1)),iso=u=>h.day(new Date(u));
  const row=(n,s,f)=>({n,s,v:D.map(d=>d<=td?f(d)||0:0)}),pk=JS('part-v1',{}).k||{},mc=JS('mat-v1',{}).c||{},log=h.efe().log||{},foc=h.H().focus||{};
  const se={},ca={};for(const x of window.PLAN2?.tasks||[]){const r=pk['p2:'+x.id];if(r?.v&&r.u){const d=iso(r.u);se[d]=(se[d]||0)+1}}
  for(const k in pk)if(k.startsWith('fc:')&&pk[k]?.u){const d=iso(pk[k].u);ca[d]=(ca[d]||0)+1}for(const k in mc)if(mc[k]?.u){const d=iso(mc[k].u);ca[d]=(ca[d]||0)+1}
  const sp={};for(const l of window.SPORT?.logs?.()||[])sp[l.d]=(sp[l.d]||0)+(+l.min||1);
  const rows=[row('Séances',['séance','séances'],d=>se[d]),row('Cartes',['carte','cartes'],d=>(log[d]||0)+(ca[d]||0)),row('Minuteur',['min au minuteur','min au minuteur'],d=>foc[d]),row('Sport',['min de sport','min de sport'],d=>sp[d])];
  /* objectifs : ceux qui reviennent au moins deux jours dans le mois ont leur ligne ; sinon une seule ligne pour tous */
  const O=window.OBJ;if(O){const c=new Map();for(const d of D)for(const i of O.list(d)){const k=i.t.toLowerCase(),o=c.get(k)||{t:i.t,n:0,d:{}};o.n++;if(i.x)o.d[d]=1;c.set(k,o)}
    const L=[...c.values()].filter(o=>o.n>1).sort((a,b)=>b.n-a.n).slice(0,4);
    if(L.length)L.forEach(o=>rows.push({...row(o.t,null,d=>o.d[d])}));else rows.push(row('Objectifs',['objectif','objectifs'],d=>O.list(d).filter(i=>i.x).length))}
  const sum=D.map((_,i)=>rows.filter(r=>r.v[i]).length);
  return {ym,n,D,rows,sum,mx:Math.max(3,...sum),t:D.indexOf(td),k:sum.filter(Boolean).length,title:cap(new Date(y,m-1,1).toLocaleDateString('fr-FR',{month:'long',year:'numeric'}))}}
/* couleurs de la page → canevas */
const css=(el,v)=>{const s=document.createElement('i');s.style.cssText='position:absolute;visibility:hidden;color:'+v;el.append(s);const c=getComputedStyle(s).color;s.remove();return c};
/* le dessin. t = temps écoulé (s), pas = temps par jour (s) */
function draw(c,d,o,t){
  const w=c.clientWidth;if(!w)return true;const st=w<560,lab=st?0:Math.min(190,w*.19),G=(w-lab)/d.n,s=Math.min(G*.8,o.big?26:20),r=s*.27;
  const nh=o.big||!st?20:0,rh=st?s+(o.big?24:21):Math.max(s+(o.big?16:9),o.big?36:27),bh=o.big?(st?70:120):st?38:46,gp=o.big?st?14:26:12,H=Math.round(nh+rh*d.rows.length+gp+bh+(o.big?0:2));
  const dp=Math.min(2,devicePixelRatio||1);const neu=c.width!==Math.round(w*dp)||c.height!==Math.round(H*dp);if(neu){c.width=Math.round(w*dp);c.height=Math.round(H*dp);c.style.height=H+'px'}
  const x=c.getContext('2d');x.setTransform(dp,0,0,dp,0,0);const F='Geist,system-ui,sans-serif',P=o.pas,X=i=>lab+i*G+(G-s)/2;
  /* pendant l'animation, seules les colonnes qui bougent et les compteurs sont redessinés */
  const part=!neu&&o.lt>0&&t>o.lt&&t<1e3,i0=part?Math.max(0,Math.floor((o.lt-1.3)/P)):0,i1=part?Math.min(d.n-1,Math.ceil(t/P)+1):d.n-1;o.lt=t<1e3?t:0;
  x.save();x.beginPath();if(part){x.rect(X(i0)-6,0,X(i1)+s+12-X(i0),H);x.rect(st?w-44:lab-44,0,44,H);x.clip()}x.clearRect(0,0,w,H);
  x.textBaseline='middle';
  const lim=d.t<0?(d.D[0]>window.__hub.day()?0:d.n):d.t+1;
  if(nh){x.font=`500 ${Math.min(12,Math.max(8,G*.56))}px ${F}`;x.textAlign='center';for(let i=0;i<d.n;i++){if(st&&i&&(i+1)%5)continue;x.fillStyle=i===d.t?o.ink:o.mute;x.fillText(i+1,X(i)+s/2,6)}}
  /* cases vides et cases posées : dessinées d'un seul coup ; seules celles qui bougent le sont une par une */
  let run=false;const V1=new Path2D,V2=new Path2D,PL=new Path2D,late=[];
  d.rows.forEach((q,j)=>{const y0=nh+j*rh,y=st?y0+(o.big?18:15):y0+(rh-s)/2,seen=Math.min(d.n,Math.max(0,Math.floor((t-j*.05)/P)+1)),k=q.v.slice(0,seen).filter(Boolean).length;
    x.textAlign='left';x.fillStyle=o.ink;x.font=`600 ${o.big?14:12.5}px ${F}`;let nm=q.n;const mxw=st?w-46:lab-46;if(x.measureText(nm).width>mxw){while(nm.length>3&&x.measureText(nm+'…').width>mxw)nm=nm.slice(0,-1);nm=nm.trim()+'…'}
    const ty=st?y0+(o.big?8:6):y+s/2;x.fillText(nm,0,ty);x.textAlign='right';x.fillStyle=o.mute;x.font=`500 ${o.big?13:12}px ${F}`;x.fillText(k,st?w:lab-14,ty);
    for(let i=i0;i<d.n;i++){if(i>i1&&X(i)+s<w-46)continue;const X0=X(i),a=t-i*P-j*.05,on=q.v[i]&&a>0;
      if(!on||a<.12)(i<lim?V1:V2).roundRect(X0+.5,y+.5,s-1,s-1,r);
      if(on&&a>.84)PL.roundRect(X0,y,s,s,r);else if(on)late.push(()=>{const p=cl(a/.42),z=p<1?1+.34*Math.sin(p*Math.PI)*(1-p*.5)-(1-cl(a/.1))*.7:1,q2=s*z,O=(s-q2)/2;
        if(p<1)run=true;x.fillStyle=o.cell;x.beginPath();x.roundRect(X0+O,y+O,q2,q2,r*z);x.fill();
        /* la case s'allume blanche, puis prend sa couleur */
        const wh=1-cl((a-.08)/.75);if(wh>0){run=true;x.globalAlpha=wh*.85;x.fillStyle=o.hot;x.fill();if(o.big){x.globalAlpha=wh*.3;x.beginPath();x.roundRect(X0+O-3,y+O-3,q2+6,q2+6,r*z+3);x.fill()}x.globalAlpha=1}})}});
  x.strokeStyle=o.line;x.lineWidth=1.1;x.stroke(V1);x.globalAlpha=.45;x.stroke(V2);x.globalAlpha=1;x.fillStyle=o.cell;x.fill(PL);if(late.length)run=true;late.forEach(f=>f());
  /* les journées */
  const yb=H-1;x.fillStyle=o.line;x.fillRect(lab,yb,w-lab,1);
  if(o.big&&!st){x.textAlign='left';x.fillStyle=o.mute;x.font=`500 13px ${F}`;x.fillText('Tes journées',0,yb-bh+10)}
  for(let i=i0;i<=i1;i++){const a=t-i*P-.08;if(!d.sum[i]||a<=0)continue;const p=cl(a/.55),e=1-(1-p)**4,hh=(bh-4)*d.sum[i]/d.mx*e;if(p<1)run=true;x.globalAlpha=.5+.5*d.sum[i]/d.mx;x.fillStyle=o.cell;x.beginPath();x.roundRect(X(i),yb-hh,s,hh,[Math.min(r,hh/2),Math.min(r,hh/2),0,0]);x.fill();x.globalAlpha=1}
  if(o.sel!=null){x.strokeStyle=o.ink;x.lineWidth=1.4;x.globalAlpha=.8;x.beginPath();x.roundRect(X(o.sel)-3,nh-1,s+6,H-nh,r+3);x.stroke();x.globalAlpha=1}
  x.restore();o.geo={lab,G};o.cnt?.(d.sum.slice(0,Math.max(0,Math.min(d.n,Math.floor(t/P)+1))).filter(Boolean).length);
  return !run&&t>=P*Math.max(1,lim)+.2}
/* une image après l'autre, jusqu'à la fin */
function film(c,d,o){let raf=0,t0=0;const stop=()=>{cancelAnimationFrame(raf);raf=0},still=()=>{stop();draw(c,d,o,1e4)};
  const f=n=>{raf=0;if(!c.isConnected)return;t0=t0||n;if(!draw(c,d,o,Math.max(0,(n-t0)/1000)))raf=requestAnimationFrame(f);else draw(c,d,o,1e4)};
  return {go(){stop();if(RM()){still();return}t0=0;o.lt=0;raf=requestAnimationFrame(f)},still,stop,get on(){return !!raf}}}
const txt=d=>`${d.k} jour${S1(d.k)} avancé${S1(d.k)} sur ${d.n}. `+d.rows.map(r=>r.n+' : '+r.v.filter(Boolean).length+' jours').join(', ');

/* ---------- la carte de l'accueil ---------- */
let K=null,sig='',wait=null;
const lookC=el=>({cell:css(el,'var(--g)'),ink:css(el,'var(--ink)'),mute:css(el,'var(--mute)'),line:css(el,'color-mix(in srgb,var(--ink) 24%,transparent)'),hot:css(el,'light-dark(var(--mint),#fff)')});
function card(){
  const b=document.getElementById('m-mo');if(!b||!window.__hub)return;const d=data(__hub.ym()),mx=R.classList.contains('mob')?4:6;
  /* accueil : les lignes les plus remplies ; toutes sont dans la vue en grand */
  if(d.rows.length>mx){const q=x=>x.v.filter(Boolean).length,ks=new Set([...d.rows].sort((a,b)=>q(b)-q(a)).slice(0,mx));d.rows=d.rows.filter(x=>ks.has(x))}
  if(!b.firstChild){b.innerHTML='<button class="mo-b" type="button"><span class="dhead"><span class="mo-t"></span><span class="mo-k"><b></b><small></small></span></span><canvas aria-hidden="true"></canvas><span class="mo-s"></span></button>';b.firstChild.onclick=()=>open();
    new ResizeObserver(()=>{if(K&&!K.f.on)K.f.still()}).observe(b)}
  const g=JSON.stringify([d.rows,d.t,['la','lg','lgm','lgv','mob'].map(x=>R.classList.contains(x)),R.dataset.theme,R.style.cssText]);if(g===sig&&K)return;sig=g;const c=b.querySelector('canvas'),k=b.querySelector('.mo-k b');
  b.querySelector('.mo-t').textContent=d.title;b.querySelector('.mo-k small').textContent=' / '+d.n+' jours';b.firstChild.setAttribute('aria-label','Mon mois. '+txt(d)+'. Voir en grand');
  b.querySelector('.mo-s').textContent=d.k?'':'Ta première case s’allumera dès que tu feras quelque chose, même petit.';b.querySelector('.mo-s').hidden=!!d.k;
  K?.f.stop();const o={...lookC(b),pas:.045,cnt:n=>{if(k.textContent!==String(n))k.textContent=n}};K={d,o,f:film(c,d,o)};if(!wait)K.f.still()}
/* l'accueil se construit : la carte se remplit une fois arrivée */
function play(ms){if(!K||RM())return;clearTimeout(wait);K.f.stop();draw(document.querySelector('#m-mo canvas'),K.d,K.o,0);wait=setTimeout(()=>{wait=null;K.f.go()},ms)}
function still(){if(wait){clearTimeout(wait);wait=null;K?.f.still()}}
let tT,tk='';const recol=()=>{const k=[R.dataset.theme,R.style.cssText,...['la','lg','lgm','lgv','mob'].map(x=>R.classList.contains(x))].join();if(k===tk)return;tk=k;clearTimeout(tT);tT=setTimeout(()=>{sig='';card()},60)};
new MutationObserver(recol).observe(R,{attributes:true,attributeFilter:['data-theme','class','style']});matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{tk='';recol()});

/* ---------- en grand ---------- */
let V=null;
const AR=p=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`,NOTE=AR('M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM19 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z');
function open(){
  if(V)return;const from=document.activeElement,v=document.createElement('div');v.id='mois';v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');v.setAttribute('aria-label','Mon mois');
  v.innerHTML=`<div class="mv"><div class="mt1"><button data-m="son" class="mson"></button><span></span><button data-m="re" aria-label="Revoir l’animation">${AR('M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5')}</button><button data-m="x" aria-label="Fermer">${AR('M6 6l12 12M18 6L6 18')}</button></div>
   <p class="mph">Un peu chaque jour, ça paie</p>
   <div class="mh"><div><h2></h2><div class="mar"><button data-m="-1" aria-label="Mois précédent">${AR('M15 6l-6 6 6 6')}</button><button data-m="1" aria-label="Mois suivant">${AR('M9 6l6 6-6 6')}</button></div></div><div class="mc"><b>0</b><i></i><small>jours avancés</small></div></div>
   <canvas role="img"></canvas><p class="mi" role="status"></p></div>`;document.body.append(v);
  const $=s=>v.querySelector(s),cv=$('canvas'),NOW=__hub.ym();let ym=NOW,F=null,d,o;
  const mt=document.querySelector('meta[name=theme-color]'),mc=mt?.content,ov=document.body.style.overflow;if(mt)mt.content='#060807';document.body.style.overflow='hidden';
  const info=i=>{if(i==null){$('.mi').textContent=d.k?'Touche un jour pour voir ce que tu as fait.':'Chaque petite chose faite allumera une case. Même cinq minutes comptent.';return}
    const l=d.rows.filter(r=>r.v[i]).map(r=>r.s?r.v[i]+' '+r.s[r.v[i]>1?1:0]:r.n);$('.mi').textContent=cap(__hub.parseDay(d.D[i]).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}))+' : '+(l.length?l.join(', '):d.t>=0&&i>d.t?'à venir':'rien de noté')+'.'};
  const show=()=>{F?.stop();d=data(ym);o={big:true,pas:.13,cell:css(v,'var(--mcell)'),hot:'#fbffe9',ink:'#f4f7f5',mute:'rgba(235,245,240,.62)',line:'rgba(235,245,240,.27)',cnt:n=>{const e=$('.mc b');if(e.textContent!==String(n))e.textContent=n}};
    $('h2').textContent=d.title;$('.mc i').textContent='/'+d.n;cv.setAttribute('aria-label',txt(d));$('[data-m="1"]').disabled=ym>=NOW;info(null);F=film(cv,d,o);F.go()};
  const son=()=>{const b=$('.mson'),a=REVSON.on;b.innerHTML=(a?REVSON.EQ:NOTE)+`<span>${a?E(REVSON.name()):'Musique'}</span>`;b.setAttribute('aria-pressed',a);b.setAttribute('aria-label',a?'Couper la musique : '+REVSON.name():'Mettre la musique d’ambiance : '+REVSON.name())};
  const close=()=>{if(!V)return;V=null;F?.stop();ro.disconnect();removeEventListener('revson',son);removeEventListener('keydown',key,true);if(mt)mt.content=mc;document.body.style.overflow=ov;v.style.pointerEvents='none';const end=()=>v.remove();if(RM())end();else v.animate([{opacity:1},{opacity:0}],{duration:240,easing:'ease-out',fill:'forwards'}).onfinish=end;from?.focus?.({preventScroll:true})};
  const key=e=>{if(e.key==='Escape'){e.stopPropagation();close()}else if(e.key==='Tab'){const f=[...v.querySelectorAll('button:not(:disabled)')],i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}};
  const step=n=>{const [y,m]=ym.split('-').map(Number),x=new Date(y,m-1+n,1),k=x.getFullYear()+'-'+pad(x.getMonth()+1);if(k>NOW)return;ym=k;show()};
  v.onclick=e=>{const m=e.target.closest('[data-m]')?.dataset.m;
    if(m==='x')close();else if(m==='re')show();else if(m==='son')REVSON.toggle();else if(m)step(+m);
    else if(e.target===cv&&o.geo){const i=Math.floor((e.clientX-cv.getBoundingClientRect().left-o.geo.lab)/o.geo.G);if(i>=0&&i<d.n){o.sel=i;F.still();info(i)}else F.still()}
    else if(F.on)F.still()};
  const ro=new ResizeObserver(()=>{if(!F.on)F.still()});V={close};son();addEventListener('revson',son);addEventListener('keydown',key,true);show();ro.observe(v);$('[data-m=x]').focus({preventScroll:true});
  if(!RM())v.animate([{opacity:0},{opacity:1}],{duration:320,easing:'ease-out'})}
const st=document.createElement('style');st.textContent=`#m-mo{display:none}.mob #m-mo{display:block;order:2;grid-column:1/-1}html:not(.mob) #dk-home:not(.mo) #m-mo{display:block;grid-area:4/1/5/-1}html:not(.mob) #dk-home:not(.mo) .bnt:not(.ok){grid-area:6/1/7/-1}
.dk #m-mo .mo-b{display:block;width:100%;border:0;background:none;padding:0;color:inherit;font:inherit;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}#m-mo .mo-t{font-size:1.25rem;font-weight:600;letter-spacing:-.02em}#m-mo .mo-k b{font-size:1.5rem;font-weight:650;font-variant-numeric:tabular-nums;letter-spacing:-.03em}#m-mo .mo-k small{color:var(--mute);font-size:.88rem}#m-mo canvas{display:block;width:100%;margin-top:.85rem}#m-mo .mo-s{display:block;color:var(--mute);font-size:.9rem;margin-top:.8rem}#m-mo .mo-s[hidden]{display:none}
#mois{--mcell:oklch(from var(--c2,#7fdcb4) .83 max(c,.15) h);position:fixed;inset:0;z-index:9300;overflow:auto;overscroll-behavior:contain;color:#f4f7f5;color-scheme:dark;background:radial-gradient(90% 46% at 50% 0%,oklch(from var(--c2,#7fdcb4) .27 .05 h),transparent 100%),radial-gradient(70% 40% at 100% 100%,oklch(from var(--c2,#7fdcb4) .2 .04 h),transparent 100%),#060807;font-family:Geist,system-ui,sans-serif}
#mois .mv{min-height:100%;box-sizing:border-box;max-width:1180px;margin:0 auto;padding:calc(env(safe-area-inset-top,0px) + 14px) max(18px,env(safe-area-inset-right,0px)) calc(env(safe-area-inset-bottom,0px) + 22px) max(18px,env(safe-area-inset-left,0px));display:flex;flex-direction:column}
#mois button{border:0;background:none;color:inherit;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}#mois button:focus-visible{outline:2px solid var(--mcell);outline-offset:2px}#mois svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#mois .mt1{display:flex;align-items:center;gap:8px}#mois .mt1>span{flex:1}#mois .mt1 button{min-width:46px;height:46px;border-radius:99px;display:flex;align-items:center;justify-content:center;gap:9px;background:rgb(255 255 255/.09)}#mois .mson{padding:0 18px 0 15px;font-weight:600;max-width:60vw}#mois .mson>span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#mois .mson[aria-pressed=true]{background:var(--mcell);color:#07110c}
#mois .mph{margin:auto 0 0;padding:clamp(12px,3vh,26px) 0 clamp(12px,3vh,24px);font-size:clamp(1.7rem,5.4vw,3.1rem);line-height:1.08;font-weight:650;letter-spacing:-.035em;text-align:center;text-wrap:balance}
#mois .mh{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:18px}#mois .mh>div:first-child{display:flex;align-items:center;gap:8px;flex-wrap:wrap}#mois h2{margin:0;font-size:clamp(1.25rem,3vw,1.9rem);font-weight:650;letter-spacing:-.025em}#mois .mar{display:flex}#mois .mar button{width:44px;height:44px;display:grid;place-items:center}#mois .mar button:disabled{opacity:.28;cursor:default}
#mois .mc{text-align:right;white-space:nowrap;line-height:1}#mois .mc b{font-size:clamp(2rem,5vw,3rem);font-weight:700;letter-spacing:-.045em;font-variant-numeric:tabular-nums}#mois .mc i{font-style:normal;font-size:clamp(1.2rem,3vw,1.8rem);font-weight:600;opacity:.6}#mois .mc small{display:block;font-size:.85rem;opacity:.68;margin-top:5px}
#mois canvas{display:block;width:100%;flex:none;touch-action:pan-y;cursor:pointer}#mois .mi{margin:14px 0 auto;min-height:2.8em;font-size:1rem;line-height:1.4;color:rgb(235 245 240/.78);text-wrap:pretty}`;document.head.append(st);
window.REVMOIS={card,play,still,open,data,close:()=>V?.close()};
})();
