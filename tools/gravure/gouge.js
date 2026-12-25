/* La gouge : transforme des formes simples en linogravure (bords taillés à la main, hachures en coups de gouge).
   Tourne dans une page (outils géométriques du navigateur). Les sorties sont des <path> tout prêts. */
(function(){
const NS='http://www.w3.org/2000/svg',svg=document.body.appendChild(document.createElementNS(NS,'svg'));svg.setAttribute('viewBox','0 0 400 400');svg.style.cssText='width:400px;height:400px;position:absolute;left:-9999px';
let g=1;const R=()=>(g=(g*48271)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*R();window.graine=n=>{g=(n*7919+13)%2147483647||1;for(let i=0;i<5;i++)R()};window.RR=rr;
const el=d=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',d);svg.append(p);return p};
let K=1;window.precision=k=>{K=k};const n=x=>{const v=Math.round(x*10*K)/(10*K);return String(v)};
const out=l=>{let s='',a=null;for(const [x,y] of l){s+=(a?'L':'M')+n(x)+' '+n(y);a=1}return s+'z'};
/* bruit doux le long d'un trait */
const bruit=()=>{const a=rr(0,6.28),b=rr(0,6.28),f=rr(.025,.05),h=rr(.09,.16);return l=>.62*Math.sin(l*f+a)+.38*Math.sin(l*h+b)};
/* sous-chemins */
const subs=d=>d.match(/M[^M]+/g)||[];
/* points d'un contour : les angles sont gardés, les courbes deviennent des facettes de gouge */
function pts(d,pas){const p=el(d),L=p.getTotalLength(),r=[];let l=0,t=null;const at=x=>p.getPointAtLength(x),dir=x=>{const a=at(Math.max(0,x-.6)),b=at(Math.min(L,x+.6));return Math.atan2(b.y-a.y,b.x-a.x)};
  const coin=[];let pd=dir(0);const e=Math.max(1,L/900);for(let x=e;x<=L;x+=e){const q=dir(x);let z=Math.abs(q-pd);if(z>Math.PI)z=2*Math.PI-z;if(z>.42)coin.push(x-e*.5);pd=q}
  let c=0;while(l<L-.5){const a=at(l);r.push([a.x,a.y,l]);let s=pas*rr(.65,1.4);while(c<coin.length&&coin[c]<=l+.8)c++;if(c<coin.length&&l+s>coin[c]-pas*.25){l=coin[c];c++}else l+=s}
  const z=at(L);r.push([z.x,z.y,L]);p.remove();r.L=L;return r}
/* forme pleine, bords taillés */
window.F=(d,c,o={})=>{const pas=o.p||11,a=o.t??1.5;return`<path fill="${c}"${o.o?` opacity="${o.o}"`:''} d="${subs(d).map(q=>{const P=pts(q,pas),b=bruit(),b2=bruit();P.pop();return out(P.map(([x,y,l])=>[x+b(l)*a+rr(-.35,.35)*a,y+b2(l)*a+rr(-.35,.35)*a]))}).join('')}"/>`};
/* trait : largeur vivante, bouts affinés */
window.S=(d,w,c,o={})=>{let s='';for(const q of subs(d)){const P=pts(q,o.p||Math.max(5,w*1.5)),L=P.L,b=bruit(),A=[],B=[],bo=o.b??.55,tt=o.t??Math.min(1.3,w*.12);const cl=/z\s*$/i.test(q);
  P.forEach(([x,y,l],i)=>{const a=P[Math.max(0,i-1)],z=P[Math.min(P.length-1,i+1)],h=Math.hypot(z[0]-a[0],z[1]-a[1])||1,nx=-(z[1]-a[1])/h,ny=(z[0]-a[0])/h,e=cl?1:Math.min(1,bo+(1-bo)*Math.min(l,L-l)/(w*1.6)),k=w/2*e*(1+b(l)*.16+rr(-.05,.05)),m=b(l+90)*tt;A.push([x+nx*(k+m),y+ny*(k+m)]);B.push([x-nx*(k-m),y-ny*(k-m)])});
  if(!cl){const f=P[0],f2=P[1],e=P.at(-1),e2=P.at(-2),u=(a,b,k)=>{const h=Math.hypot(a[0]-b[0],a[1]-b[1])||1;return[a[0]+(a[0]-b[0])/h*k,a[1]+(a[1]-b[1])/h*k]};if(!o.net){A.unshift(u(f,f2,w*.28));A.push(u(e,e2,w*.28))}}
  s+=cl?out(A)+out(B.reverse()):out([...A,...B.reverse()])}return`<path fill="${c}"${cl_(d)} d="${s}"/>`};
const cl_=d=>/z/i.test(d)?' fill-rule="evenodd"':'';
/* un coup de gouge : fin, ventru, fin */
const coup=(x,y,a,l,w)=>{const c=Math.cos(a),s=Math.sin(a),t=rr(.3,.6),j=rr(-.25,.25)*w;const q=(u,v)=>[x+c*u-s*v,y+s*u+c*v];return out([q(-l/2,j),q(-l/2+l*t*.55,-w*.42),q(-l/2+l*t,-w/2),q(l/2,-j),q(-l/2+l*t,w/2),q(-l/2+l*t*.5,w*.38)])};
/* hachures dans une forme : a angle en degrés, e écart, l longueurs, w largeur, d densité (nombre ou f(x,y)), r retrait du bord, sauf : formes à éviter */
window.H=(d,c,o={})=>{const p=el(d),B=p.getBBox(),a=(o.a??0)*Math.PI/180,e=o.e||9,[l0,l1]=o.l||[14,40],w=o.w||3,cx=B.x+B.width/2,cy=B.y+B.height/2,D=Math.hypot(B.width,B.height)/2+4,non=(o.sauf||[]).map(el),pt=svg.createSVGPoint();let s='';
  const inn=(x,y)=>{pt.x=x;pt.y=y;return p.isPointInFill(pt)&&!non.some(q=>q.isPointInFill(pt))};
  for(let v=-D+rr(0,e);v<D;v+=e*rr(.8,1.2)){let u=-D+rr(0,l0);while(u<D){const l=rr(l0,l1),X=u+l/2,x=cx+Math.cos(a)*X-Math.sin(a)*v,y=cy+Math.sin(a)*X+Math.cos(a)*v,co=Math.cos(a)*l/2,si=Math.sin(a)*l/2,q=typeof o.d==='function'?o.d(x,y):o.d??1;
    if(q>0&&R()<Math.min(1,q*1.3)&&inn(x,y)&&inn(x+co,y+si)&&inn(x-co,y-si)){const aa=a+rr(-.05,.05)+(o.co?o.co(x,y):0);s+=coup(x,y,aa,l,w*rr(.7,1.25)*Math.min(1,.45+q*.6))}u+=l+rr(3,o.v||9)}}
  p.remove();non.forEach(q=>q.remove());return`<path fill="${c}" d="${s}"/>`};
/* rayons autour d'un centre */
window.RAY=(x,y,r0,r1,k,c,w=4)=>{let s='';for(let i=0;i<k;i++){const a=i/k*6.283+rr(-.05,.05),l=(r1-r0)*rr(.6,1.1),m=r0+l/2+rr(0,4);s+=coup(x+Math.cos(a)*m,y+Math.sin(a)*m,a,l,w*rr(.8,1.3))}return`<path fill="${c}" d="${s}"/>`};
window.COUP=(l,c)=>`<path fill="${c}" d="${l.map(([x,y,a,k,w])=>coup(x,y,a*Math.PI/180,k,w)).join('')}"/>`;
window.cercle=(x,y,r,k=r)=>`M${x-r} ${y}A${r} ${k} 0 1 1 ${x+r} ${y}A${r} ${k} 0 1 1 ${x-r} ${y}z`;
})();
