/* 3.33 : curseurs au choix (Réglages, « Souris »), sur ordinateur seulement. Un seul moteur sert aux vrais curseurs et aux aperçus des réglages.
   Le dessin se fait sur une toile qui ne capte aucun clic, et s'arrête dès que plus rien ne bouge. */
(function(){
const LIST={normal:['Normal','Celui de ton ordinateur'],anneau:['Anneau','Un cercle suit avec un léger retard'],point:['Point','Un point précis et son anneau'],goutte:['Goutte','S’étire quand tu vas vite'],comete:['Comète','Une traînée de couleur'],encre:['Encre','Un trait de pinceau'],pixels:['Pixels','Des carrés qui s’effacent'],aimant:['Aimant','S’accroche aux boutons']};
const CLIC={non:'Aucun',onde:'Onde',eclat:'Éclats',confettis:'Confettis'};
const HIDE={point:1,goutte:1},FINE=matchMedia('(min-width:1000px) and (hover:hover) and (pointer:fine)');
const TAU=Math.PI*2,ex=(d,t)=>1-Math.exp(-d/t);
/* moteur : style + clic ; draw() rend faux quand tout est calme */
function mk(style,clic,col){
  let x=0,y=0,on=false,px=0,py=0,rx=0,ry=0,rw=17,rh=17,rr=17,op=0,tr=[],ps=[],cells=new Map(),tgt=null,box=null,last=0,press=0,dn=false;
  const mark=(X,Y,r)=>{if(!box)box=[X-r,Y-r,X+r,Y+r];else{box[0]=Math.min(box[0],X-r);box[1]=Math.min(box[1],Y-r);box[2]=Math.max(box[2],X+r);box[3]=Math.max(box[3],Y+r)}};
  return{
    move(X,Y,t){if(!on){on=true;rx=px=X;ry=py=Y;tr=[]}x=X;y=Y;if(style==='comete'||style==='encre'){const l=tr[tr.length-1];if(!l||Math.hypot(l[0]-X,l[1]-Y)>1.5)tr.push([X,Y,t]);if(tr.length>120)tr.shift()}
      if(style==='pixels'){const S=9,l=[px,py],n=Math.max(1,Math.ceil(Math.hypot(X-l[0],Y-l[1])/S));for(let i=1;i<=n;i++){const a=Math.floor((l[0]+(X-l[0])*i/n)/S),b=Math.floor((l[1]+(Y-l[1])*i/n)/S);cells.set(a+','+b,[a*S,b*S,t])}px=X;py=Y}},
    target(r){tgt=r},leave(){on=false;tr=[]},down(v){dn=v},
    click(X,Y,t){if(clic==='onde')ps.push({k:'o',x:X,y:Y,t,d:520});else if(clic==='eclat')for(let i=0;i<9;i++)ps.push({k:'e',x:X,y:Y,t,d:420,a:i/9*TAU});
      else if(clic==='confettis')for(let i=0;i<16;i++){const a=-Math.PI/2+(Math.random()-.5)*2.6,v=.16+Math.random()*.24;ps.push({k:'c',x:X,y:Y,t,d:900,vx:Math.cos(a)*v,vy:Math.sin(a)*v,s:4+Math.random()*4,r:Math.random()*TAU,vr:(Math.random()-.5)*.02,c:i%3})}},
    clear(g){if(box){g.clearRect(box[0]-3,box[1]-3,box[2]-box[0]+6,box[3]-box[1]+6);box=null}},
    draw(g,t){const dt=Math.min(40,Math.max(1,t-(last||t-8)));last=t;this.clear(g);let act=false;const C=col();op+=((on?1:0)-op)*ex(dt,70);press+=((dn?1:0)-press)*ex(dt,45);
      if(style==='anneau'||style==='point'||style==='aimant'){let tx=x,ty=y,w=style==='point'?15:17,h=w,r=w;const m=style==='aimant'&&tgt;
        if(m){w=tgt.w/2+5;h=tgt.h/2+5;r=Math.min(tgt.r+5,h);tx=tgt.x+(x-tgt.x)*.1;ty=tgt.y+(y-tgt.y)*.14}
        const k=ex(dt,m?52:style==='point'?48:78);rx+=(tx-rx)*k;ry+=(ty-ry)*k;rw+=(w-rw)*k;rh+=(h-rh)*k;rr+=(r-rr)*k;const s=1-press*.18;
        g.globalAlpha=op;g.lineWidth=2;g.strokeStyle=C.a;g.beginPath();g.roundRect(rx-rw*s,ry-rh*s,rw*2*s,rh*2*s,Math.max(0,Math.min(rr,rh,rw)*s));if(m||press>.02){g.fillStyle=C.a;g.globalAlpha=op*(m?.13:.2*press);g.fill();g.globalAlpha=op}g.stroke();mark(rx,ry,Math.max(rw,rh)+4);
        if(style==='point'){g.fillStyle=C.a;g.beginPath();g.arc(x,y,4,0,TAU);g.fill();mark(x,y,6)}
        act=Math.abs(tx-rx)+Math.abs(ty-ry)+Math.abs(w-rw)+Math.abs(h-rh)>.15}
      if(style==='goutte'){const k=ex(dt,34),ax=x-rx,ay=y-ry;rx+=ax*k;ry+=ay*k;const v=Math.hypot(ax,ay),st=Math.min(1.5,v/38),an=Math.atan2(ay,ax),b=10*(1-press*.25);
        g.save();g.globalAlpha=op;g.fillStyle=C.a;g.translate((rx+x)/2,(ry+y)/2);g.rotate(an);g.beginPath();g.ellipse(0,0,b*(1+st),b/(1+st*.55),0,0,TAU);g.fill();g.restore();
        g.globalAlpha=op;g.fillStyle=C.c;g.beginPath();g.arc(x,y,2.6,0,TAU);g.fill();mark(rx,ry,34);mark(x,y,34);act=v>.15}
      if(style==='comete'||style==='encre'){const L=style==='comete'?300:620;while(tr.length&&t-tr[0][2]>L)tr.shift();g.lineCap=style==='comete'?'butt':'round';g.lineJoin='round';g.strokeStyle=style==='comete'?C.a:C.i;
        for(let i=2;i<tr.length;i++){const a=tr[i-2],b=tr[i-1],c=tr[i],f=1-(t-c[2])/L,sp=Math.hypot(c[0]-b[0],c[1]-b[1]);g.globalAlpha=op*(style==='comete'?f*.85:Math.min(.8,f*1.5));g.lineWidth=style==='comete'?1+9*f*f*(i/tr.length):Math.max(1,(7-Math.min(4.5,sp*.3))*Math.min(1,f*1.6));
          g.beginPath();g.moveTo((a[0]+b[0])/2,(a[1]+b[1])/2);g.quadraticCurveTo(b[0],b[1],(b[0]+c[0])/2,(b[1]+c[1])/2);g.stroke();mark(b[0],b[1],14);mark(a[0],a[1],14);mark(c[0],c[1],14)}act=tr.length>0}
      if(style==='pixels'){g.fillStyle=C.a;for(const [k,c] of cells){const f=1-(t-c[2])/420;if(f<=0){cells.delete(k);continue}g.globalAlpha=f*.75;g.fillRect(c[0],c[1],8,8);mark(c[0]+4,c[1]+4,8)}act=cells.size>0}
      ps=ps.filter(p=>t-p.t<p.d);for(const p of ps){const f=(t-p.t)/p.d,e=1-(1-f)**3,q=Math.max(0,1-f);
        if(p.k==='o'){g.globalAlpha=q;g.strokeStyle=C.a;g.lineWidth=3*q+.5;g.beginPath();g.arc(p.x,p.y,6+34*e,0,TAU);g.stroke();mark(p.x,p.y,46)}
        else if(p.k==='e'){g.globalAlpha=q;g.strokeStyle=C.a;g.lineWidth=2.5;g.lineCap='round';const c=Math.cos(p.a),s=Math.sin(p.a),a=9+20*e,b=a+9*q;g.beginPath();g.moveTo(p.x+c*a,p.y+s*a);g.lineTo(p.x+c*b,p.y+s*b);g.stroke();mark(p.x,p.y,44)}
        else{const d=t-p.t,X=p.x+p.vx*d,Y=p.y+p.vy*d+.00042*d*d;g.save();g.globalAlpha=Math.min(1,q*2);g.translate(X,Y);g.rotate(p.r+p.vr*d);g.fillStyle=[C.a,C.g,C.i][p.c];g.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);g.restore();mark(X,Y,9)}}
      g.globalAlpha=1;return act||ps.length>0||Math.abs((on?1:0)-op)>.01||Math.abs((dn?1:0)-press)>.01}}}
/* couleurs de l'appli, relues quand on change de thème */
function cols(el){let C=null,k='';return()=>{const n=document.documentElement,z=n.className+n.dataset.theme+n.style.cssText+matchMedia('(prefers-color-scheme:dark)').matches;if(C&&z===k)return C;k=z;const e=document.createElement('i');e.style.display='none';(el||document.body).append(e);const f=v=>{e.style.color='';e.style.color=v;return getComputedStyle(e).color};C={a:f('light-dark(var(--hot),var(--hot2))'),i:f('var(--ink)'),g:f('var(--c2)'),c:f('light-dark(#fff,#111)')};e.remove();return C}}
/* vrai curseur de la page */
let cv=null,g=null,E=null,raf=0,cur='normal',clk='non',css=null,D=1;
const size=()=>{if(!cv)return;D=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*D;cv.height=innerHeight*D;g.setTransform(D,0,0,D,0,0)};
const loop=t=>{raf=0;if(E&&E.draw(g,t))kick()},kick=()=>{if(!raf&&E)raf=requestAnimationFrame(loop)};
const HIT='button,a[href],summary,[role=button],[role=tab],label:has(input[type=checkbox])';
const aim=e=>{const b=e.target.closest?.(HIT),r=b?.getBoundingClientRect();return r&&r.width<340&&r.height<90&&r.width>8?{x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height,r:parseFloat(getComputedStyle(b).borderTopLeftRadius)||6}:null};
const mv=e=>{if(!E||e.pointerType==='touch')return;const l=e.getCoalescedEvents?.()||[],n=performance.now();if(l.length>1&&l.length<30)l.forEach((c,i)=>E.move(c.clientX,c.clientY,n-(l.length-1-i)));else E.move(e.clientX,e.clientY,n);if(cur==='aimant')E.target(aim(e));kick()};
const out=()=>{E?.leave();E?.target(null);kick()},dwn=e=>{if(!E||e.pointerType==='touch'||e.button)return;E.down(true);E.click(e.clientX,e.clientY,performance.now());kick()},upp=()=>{E?.down(false);kick()},scr=()=>{if(cur==='aimant'){E?.target(null);kick()}};
function apply(){const u=window.REVUI?.get()||{},ok=FINE.matches&&!window.REVUI?.reduced();cur=ok&&LIST[u.cur]?u.cur:'normal';clk=ok&&CLIC[u.clic]?u.clic:'non';const use=cur!=='normal'||clk!=='non';
  if(!css){css=document.createElement('style');css.textContent='html.curx,html.curx *{cursor:none!important}html.curx :is(input:not([type=checkbox],[type=radio],[type=range]),textarea,[contenteditable]){cursor:text!important}#curx{position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:2147483000;pointer-events:none;display:block}';document.head.append(css)}
  document.documentElement.classList.toggle('curx',!!HIDE[cur]);
  if(use&&!cv){cv=document.createElement('canvas');cv.id='curx';cv.setAttribute('aria-hidden','true');document.documentElement.append(cv);g=cv.getContext('2d');size();addEventListener('resize',size);
    document.addEventListener('pointermove',mv,{passive:true,capture:true});document.addEventListener('pointerdown',dwn,{passive:true,capture:true});document.addEventListener('pointerup',upp,{passive:true,capture:true});document.addEventListener('pointercancel',upp,{passive:true,capture:true});document.documentElement.addEventListener('pointerleave',out);addEventListener('blur',out);document.addEventListener('scroll',scr,{passive:true,capture:true})}
  if(cv){g.clearRect(0,0,innerWidth,innerHeight);cv.style.display=use?'block':'none'}E=use?mk(cur,clk,cols()):null}
/* aperçu animé d'un réglage : la même flèche, qui se promène */
const ARROW=new Path2D('M0 0V15.5L4 11.8 6.6 17.8 9.3 16.6 6.7 10.8H12.2Z');
function demo(c,style,clic='non'){const W=c.clientWidth,H=c.clientHeight,d=Math.min(2,devicePixelRatio||1);c.width=W*d;c.height=H*d;const q=c.getContext('2d');q.scale(d,d);const C=cols(c.parentElement),e=mk(style,clic,C);let lc=-1,L=0,go=0,rf=0;
  new IntersectionObserver(l=>{const v=l[l.length-1].isIntersecting;clearTimeout(go);if(v)go=setTimeout(()=>{go=0;rf=rf||requestAnimationFrame(f)},380);else{cancelAnimationFrame(rf);rf=0}}).observe(c);
  const f=t=>{rf=0;if(!c.isConnected)return;rf=requestAnimationFrame(f);if(document.hidden)return;e.clear(q);q.clearRect(0,0,W,H);let a=t/1000*1.55,x,y;const sq=(t%4200)/4200;
    if(style==='aimant'){const b={x:W*.66,y:H*.5,w:58,h:26,r:9};const s=(1-Math.cos(sq*TAU))/2,z=s*s*(3-2*s);x=W*.2+(b.x-W*.2+6)*z;y=H*.78+(b.y-H*.78+3)*z;q.fillStyle=C().i;q.globalAlpha=.16;q.beginPath();q.roundRect(b.x-29,b.y-13,58,26,9);q.fill();q.globalAlpha=1;e.target(Math.abs(x-b.x)<29&&Math.abs(y-b.y)<13?b:null)}
    else if(clic!=='non'){x=W/2;y=H/2+(clic==='confettis'?12:0);const n=Math.floor(t/1500);if(n!==lc){lc=n;e.click(x,y,t)}}
    else{const s=style==='normal'?.55:1;x=W/2+Math.sin(a)*W*.31*(s+.1);y=H/2+Math.sin(a*2)*H*.24*s}
    e.move(x,y,t);e.draw(q,t);if(!HIDE[style]){q.save();q.translate(x,y);q.fillStyle=C().i;q.strokeStyle=C().c;q.lineWidth=1.6;q.lineJoin='round';q.fill(ARROW);q.stroke(ARROW);q.restore()}}}
window.REVCUR={LIST,CLIC,apply,demo,get ok(){return FINE.matches}};
FINE.addEventListener('change',apply);document.body?apply():addEventListener('DOMContentLoaded',apply);
})();
