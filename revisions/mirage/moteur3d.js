/* Révisions Mirage : le moteur 3D des cours. Acier, fonte, béton, eau, verre : une seule lumière de studio, de vraies ombres, un seul canevas qu'on déplace d'une page à l'autre.
   Il ne dessine que s'il est visible et que quelque chose bouge. Les scènes sont dans cours3d.js. */
(function(){
'use strict';
const calme=()=>document.documentElement.classList.contains('calme'),nuit=()=>document.documentElement.dataset.th==='n',PI=Math.PI,lim=(x,a,b)=>Math.max(a,Math.min(b,x)),doux=x=>x*x*(3-2*x);
const N3=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)},X3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],D3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const mul=(a,b)=>{const r=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)r[j*4+i]=a[i]*b[j*4]+a[4+i]*b[j*4+1]+a[8+i]*b[j*4+2]+a[12+i]*b[j*4+3];return r};
const persp=(f,a,n,z)=>{const t=1/Math.tan(f/2);return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(z+n)/(n-z),-1,0,0,2*z*n/(n-z),0])},ortho=(r,n,z)=>new Float32Array([1/r,0,0,0,0,1/r,0,0,0,0,2/(n-z),0,0,0,(z+n)/(n-z),1]);
const regard=(o,c,h=[0,0,1])=>{const f=N3([c[0]-o[0],c[1]-o[1],c[2]-o[2]]),r=N3(X3(f,h)),u=X3(r,f);return{f,r,u,m:new Float32Array([r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,-D3(r,o),-D3(u,o),D3(f,o),1])}};
/* place un objet : position, taille (nombre ou 3), et vers où pointe son axe z */
const pose=(p,s=1,z)=>{const [a,b,c]=typeof s==='number'?[s,s,s]:s;let X=[1,0,0],Y=[0,1,0],Z=[0,0,1];if(z){Z=N3(z);X=N3(X3(Math.abs(Z[2])>.95?[0,1,0]:[0,0,1],Z));Y=X3(Z,X)}return new Float32Array([X[0]*a,X[1]*a,X[2]*a,0,Y[0]*b,Y[1]*b,Y[2]*b,0,Z[0]*c,Z[1]*c,Z[2]*c,0,p[0],p[1],p[2],1])};

/* ---------- la lumière et les matières ---------- */
const BRUIT=`float ha(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float no(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(ha(i),ha(i+vec3(1,0,0)),f.x),mix(ha(i+vec3(0,1,0)),ha(i+vec3(1,1,0)),f.x),f.y),mix(mix(ha(i+vec3(0,0,1)),ha(i+vec3(1,0,1)),f.x),mix(ha(i+vec3(0,1,1)),ha(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return no(p)*.5+no(p*2.03+3.1)*.25+no(p*4.1+7.7)*.125+no(p*8.3+1.3)*.0625;}`;
const VS=(d,f)=>`#version 300 es
${d}
precision highp float;layout(location=0)in vec3 p;layout(location=1)in vec3 n;uniform mat4 V,G,S;uniform vec4 A,B,C;out vec3 w,m,l;out vec4 so;
${f}
void main(){vec3 q=p,k=n;l=p;
#ifdef POUTRE
 float x=p.x<-.5?C.w:p.x*A.x,e=.002*A.x,y=fle(x),d=(fle(min(x+e,A.x))-fle(max(x-e,0.)))/(min(x+e,A.x)-max(x-e,0.));vec2 t=normalize(vec2(1.,-d));l=vec3(x,p.yz);q=vec3(x+p.z*d,p.y,-y+p.z*t.x);k=vec3(n.x*t.x-n.z*t.y,n.y,n.x*t.y+n.z*t.x);
#endif
#ifdef NAPPE
 vec2 u=vec2(mix(A.x,A.y,p.x),mix(A.z,A.w,p.y));float h=F(u);l=vec3(u,h);float z=B.w>.5?(p.z>.5?B.y:min(h,B.y)):(p.z>.5?h:B.x);q=vec3((p.x-.5)*C.x,(p.y-.5)*C.y,z*C.z);k=n;
#endif
 vec4 g=G*vec4(q,1.);w=g.xyz;m=mat3(G)*k;so=S*g;gl_Position=V*g;}`;
const FS=(d,f)=>`#version 300 es
${d}
precision highp float;precision highp sampler2DShadow;in vec3 w,m,l;in vec4 so;out vec4 o;uniform vec3 O,K;uniform vec4 A,B,C,T;uniform float mt,nu,vo,sr;uniform highp sampler2DShadow om;
${BRUIT}
${f}
/* un studio photo : un ciel doux, une grande boîte à lumière au-dessus, une autre sur le côté, un liseré derrière */
float boite(vec3 d,vec3 n,vec3 x,vec2 t,float f){float k=dot(d,n);if(k<=.02)return 0.;vec3 y=cross(n,x);vec2 p=vec2(dot(d,x),dot(d,y))/k;vec2 e=smoothstep(t+f,t-f*.6,abs(p));return e.x*e.y;}
vec3 ciel(vec3 d,float r){float f=.05+r*.9;vec3 c=mix(vec3(.27,.28,.30),vec3(.60,.64,.70),smoothstep(-.35-r*.6,.75+r*.4,d.z));
 c+=vec3(2.5,2.45,2.35)*boite(d,normalize(vec3(-.35,-.45,.82)),normalize(vec3(.92,-.39,.0)),vec2(.62,.34),f)/(1.+r*1.6);
 c+=vec3(1.15,1.22,1.35)*boite(d,normalize(vec3(.9,-.25,.35)),vec3(0,0,1),vec2(.75,.22),f)/(1.+r*1.4);
 c+=vec3(.9,.92,1.)*boite(d,normalize(vec3(-.2,.95,.30)),vec3(0,0,1),vec2(.30,1.1),f)/(1.+r*1.4);
 c*=mix(1.,.55,smoothstep(.05,-.5,d.z));return c*mix(1.,.80,nu);}
float ombre(vec3 N){vec3 s=so.xyz/so.w*.5+.5;if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.)return 1.;s.z-=.0012+.0022*(1.-max(0.,dot(N,K)));float a=0.;float g=6.283*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);mat2 R=mat2(cos(g),sin(g),-sin(g),cos(g));
 for(int i=0;i<12;i++){float t=(float(i)+.5)/12.,h=float(i)*2.39996;a+=texture(om,vec3(s.xy+R*vec2(cos(h),sin(h))*sqrt(t)*sr,s.z));}return a/12.;}
vec3 matiere(vec3 c,float me,float r,vec3 N,vec3 Vw,float sh,float ao){float nv=max(dot(N,Vw),.001),nl=max(dot(N,K),0.);vec3 f0=mix(vec3(.04),c,me),R=reflect(-Vw,N),H=normalize(Vw+K);float nh=max(dot(N,H),0.),a=r*r,a2=a*a,dn=nh*nh*(a2-1.)+1.;
 vec3 F=f0+(max(vec3(1.-r),f0)-f0)*pow(1.-nv,5.);float k=(r+1.)*(r+1.)/8.,g=(nl/(nl*(1.-k)+k))*(nv/(nv*(1.-k)+k));vec3 sp=(f0+(1.-f0)*pow(1.-max(dot(H,Vw),0.),5.))*a2/(3.1416*dn*dn)*g/max(4.*nv*nl,.001);
 vec3 di=c*(1.-me)*(ciel(N,1.)*ao*1.02+vec3(1.40,1.33,1.22)*nl*sh);return di+ciel(R,r)*F*ao*mix(.62,1.,sh)+min(sp,vec3(6.))*vec3(2.6,2.5,2.35)*nl*sh;}
vec3 ton(vec3 x){x*=.92;x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);return pow(clamp(x,0.,1.),vec3(1./2.2));}
vec3 bosse(vec3 N,vec3 q,float e,float f){vec3 d=vec3(no(q+vec3(f,0,0))-no(q-vec3(f,0,0)),no(q+vec3(0,f,0))-no(q-vec3(0,f,0)),no(q+vec3(0,0,f))-no(q-vec3(0,0,f)));return normalize(N-(d-N*dot(d,N))*e);}
void main(){vec3 Vw=normalize(O-w),N=normalize(m);float al=1.;vec3 c=T.rgb;
#ifdef NAPPE
 {vec2 u=l.xy,e=vec2((A.y-A.x),(A.w-A.z))*.0016;if(l.z>-90.&&abs(m.z)>.5&&B.w<.5){float dx=(F(u+vec2(e.x,0.))-F(u-vec2(e.x,0.)))/(2.*e.x)*C.z*(A.y-A.x)/C.x,dy=(F(u+vec2(0.,e.y))-F(u-vec2(0.,e.y)))/(2.*e.y)*C.z*(A.w-A.z)/C.y;N=normalize(vec3(-dx,-dy,1.));}}
#endif
 if(dot(N,Vw)<0.&&mt<7.5)N=-N;float sh=ombre(N),ao=1.;
 if(mt<1.5){/* acier brossé, teinté par la contrainte */
#ifdef POUTRE
  float mo=mom(l.x),s=-mo*l.z*B.x,i=pow(min(abs(s),1.6),.70);vec3 te=s>0.?mix(vec3(.95,.30,.05),vec3(.62,.012,.004),smoothstep(.40,1.05,abs(s))):mix(vec3(.10,.36,.86),vec3(.008,.055,.42),smoothstep(.40,1.05,abs(s)));
  float br=no(vec3(l.x*9.,l.y*420.,l.z*420.))-.5;N=normalize(N+vec3(0.,br*.05,br*.05)*(1.-abs(m.x)));float j=smoothstep(.02,.50,i);vec3 q=mix(vec3(.62,.63,.645),te,j*.97);
  c=matiere(q,mix(.94,.22,j),.34+br*.10+.06*j,N,Vw,sh,1.);
#endif
 }else if(mt<2.5){/* fonte peinte, un peu usée */N=bosse(N,l*T.a,.10,.35);float u=fb(l*3.1+w*0.);c=matiere(c*(.80+.45*u),.18,.50+.16*u,N,Vw,sh,1.);
 }else if(mt<3.5){/* béton coulé : des bulles, des traces de planches */vec3 q=l*T.a;float g=fb(q*5.),b=smoothstep(.70,.78,no(q*15.))*smoothstep(.45,.7,no(q*2.3)),pl=smoothstep(.02,.0,abs(fract(l.z*T.a*2.2)-.5)-.0);N=bosse(N,q*24.,.10,.4);c*=.76+.42*g;c*=1.-.45*b;c*=1.-.10*pl;c=matiere(c,0.,.86,N,Vw,sh,1.);
 }else if(mt<4.5){/* métal lisse : T donne sa couleur, a son grain */c=matiere(c,1.,T.a,N,Vw,sh,1.);
 }else if(mt<5.5){/* plâtre teinté par la hauteur : la chaleur */
#ifdef NAPPE
  float h=clamp((l.z-B.x*0.)/B.z,0.,1.),g=fb(w*38.);float face=1.-step(.5,abs(m.z));vec3 fr=vec3(.30,.42,.56),ti=vec3(.86,.62,.36),ch=vec3(.93,.23,.035),br=vec3(.50,.018,.006);vec3 q=h<.38?mix(fr,ti,h/.38):h<.78?mix(ti,ch,(h-.38)/.40):mix(ch,br,(h-.78)/.22*.75);
  float li=abs(fract(l.y/T.x-.5)-.5)*T.x/max(fwidth(l.y),1e-5);q*=1.-(1.-face)*.24*(1.-smoothstep(.3,1.5,li));
  if(face>.5&&abs(m.y)>.5&&w.y<0.){float z=w.z/C.z;q=mix(q,q*.80+vec3(.03),1.-smoothstep(-.3,.9,z/max(l.z,.2)));}else if(face>.5)q*=.9;
  N=bosse(N,w*90.,.035,.4);c=matiere(q*(.93+.14*g),0.,.56,N,Vw,sh,1.);
#endif
 }else if(mt<6.5){/* le relief autour du lac : sable mouillé, herbe rase, roche, neige */
#ifdef NAPPE
  float h=l.z,face=max(1.-step(.5,abs(m.z)),step(B.z-.004/T.z,h)),pe=1.-N.z,g=fb(w*21.),g2=fb(w*66.+4.),d=(h-B.y)*T.z;vec3 ro=mix(vec3(.115,.108,.10),vec3(.27,.25,.22),g*1.25),he=mix(vec3(.052,.085,.022),vec3(.165,.185,.062),g2*1.1),sa=mix(vec3(.40,.31,.195),vec3(.58,.475,.325),g2);
  vec3 q=mix(he,ro,smoothstep(.20,.46,pe+(g-.45)*.6));q=mix(sa,q,smoothstep(.02,.12,d+(g-.45)*.10));q=mix(q,q*vec3(.42,.50,.48),smoothstep(.03,-.02,d));q=mix(q,vec3(.10,.23,.24),smoothstep(0.,-.8,d)*.75);
  if(face>.5){float st=fb(vec3(w.xy*3.,w.z*46.));q=mix(vec3(.30,.24,.185),vec3(.50,.43,.35),st);q=mix(vec3(.24,.21,.18),q,smoothstep(.0,.5,g*1.4));}
  vec2 fx=abs(l.xy)/max(fwidth(l.xy),vec2(1e-5));if(face<.5&&T.x>.5)q=mix(q,vec3(1.),.5*(1.-smoothstep(.5,1.5,min(fx.x,fx.y))));
  float fk=max(fwidth(l.x+l.y),1e-5);if(face<.5&&T.y>.5){float k=abs(l.x+l.y-T.y)/fk;q=mix(q,vec3(.55,.012,.006),.96*(1.-smoothstep(2.2,3.6,k)));}
  float bd=abs(h-B.y)/max(fwidth(h),1e-5);if(face<.5)q=mix(q,vec3(1.,.98,.94),.85*(1.-smoothstep(1.,2.4,bd)));
  N=bosse(N,w*70.,.20*(1.-face*.5),.4);c=matiere(q,0.,.84,N,Vw,sh,1.);
#endif
 }else if(mt<7.5){/* l'eau */
#ifdef NAPPE
  float h=l.z,pr=max(0.,B.y-h),face=1.-step(.5,abs(m.z));if(h>B.y-.0005||(face>.5&&dot(normalize(m),Vw)<0.))discard;vec3 q=vec3(w.xy*34.,T.w*.9);if(face<.5)N=normalize(vec3((no(q+vec3(.3,0,0))-no(q-vec3(.3,0,0)))*.05,(no(q+vec3(0,.3,0))-no(q-vec3(0,.3,0)))*.05,1.));float fr=.03+.97*pow(1.-max(dot(N,Vw),0.),5.);float pf=pr*T.x;vec3 ea=mix(vec3(.045,.20,.20),vec3(.008,.075,.115),1.-exp(-pf*5.));if(face>.5)ea=mix(vec3(.012,.10,.14),vec3(.03,.20,.235),clamp((w.z/C.z-l.z)/max(B.y-l.z,.01),0.,1.));al=face>.5?.80:mix(.34,.94,1.-exp(-pf*5.));vec3 di=ea*(ciel(N,1.)*.80+vec3(.9)*max(dot(N,K),0.)*sh);float g=pow(max(dot(reflect(-Vw,N),K),0.),420.)*sh;c=di*al+ciel(reflect(-Vw,N),.03)*fr*(face>.5?.4:1.)+vec3(3.)*g;al=max(al,fr);
#endif
 }else if(mt<8.5){/* le verre d'une boule : presque rien au centre, tout au bord */float s=gl_FrontFacing?1.:-1.;N*=s;float nv=max(dot(N,Vw),0.),fr=.04+.96*pow(1.-nv,5.),e=pow(1.-nv,2.6);vec3 R=ciel(reflect(-Vw,N),.02);c=R*fr*(s>0.?1.:.35)+vec3(.62,.74,.80)*e*.20*(s>0.?1.:.6)+vec3(2.)*pow(max(dot(reflect(-Vw,N),K),0.),700.)*(s>0.?1.:.2);al=clamp(fr*.9+e*.30+.035,0.,1.);
 }else if(mt<9.5){/* le sol : seulement l'ombre, qui s'efface au loin */float d=length(w.xy-A.xy)/A.z;al=(1.-sh)*mix(.34,.55,nu)*smoothstep(1.,.35,d);o=vec4(vec3(.05,.07,.11)*al*(1.-nu),al)*vo;return;
 }else{/* couleur pleine, un peu éclairée */c=pow(c,vec3(2.2))*(.55+.45*ciel(N,1.)+vec3(.45)*max(dot(N,K),0.)*sh);}
 c=ton(c);o=vec4(mt>6.5&&mt<8.5?c*1.:c*al,al)*vo;}`;
const FO=`#version 300 es
precision highp float;in vec3 w,m,l;in vec4 so;void main(){}`;

/* ---------- les formes ---------- */
const G={
 /* un profil [r,z] qui tourne autour de z ; deux points égaux font une arête vive */
 tour(P,n=64){const p=[],k=[],i=[];for(let a=0;a<P.length;a++){const A=P[Math.max(0,a-(a&&P[a][0]===P[a-1][0]&&P[a][1]===P[a-1][1]?0:1))],B=P[Math.min(P.length-1,a+(a<P.length-1&&P[a][0]===P[a+1][0]&&P[a][1]===P[a+1][1]?0:1))];let nr=B[1]-A[1],nz=A[0]-B[0];const q=Math.hypot(nr,nz)||1;nr/=q;nz/=q;for(let j=0;j<=n;j++){const t=j/n*2*PI;p.push(P[a][0]*Math.cos(t),P[a][0]*Math.sin(t),P[a][1]);k.push(nr*Math.cos(t),nr*Math.sin(t),nz)}}for(let a=0;a<P.length-1;a++)for(let j=0;j<n;j++){const u=a*(n+1)+j,v=u+n+1;i.push(u,u+1,v,v,u+1,v+1)}return{p,k,i}},
 boite(a,b,c,r=.0){const p=[],k=[],i=[],h=[a/2,b/2,c/2];for(const [x,s] of [[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]]){const y=(x+1)%3,z=(x+2)%3,o=p.length/3;for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const q=[0,0,0],n=[0,0,0];q[x]=s*h[x];q[y]=u*(h[y]-r);q[z]=v*(h[z]-r);n[x]=s;p.push(...q);k.push(...n)}s>0?i.push(o,o+1,o+2,o,o+2,o+3):i.push(o,o+2,o+1,o,o+3,o+2)}
  if(r)for(const x of [0,1,2]){const y=(x+1)%3,z=(x+2)%3;for(const u of [-1,1])for(const v of [-1,1]){const o=p.length/3;for(const [e,f] of [[-1,0],[1,0],[1,1],[-1,1]]){const q=[0,0,0],n=[0,0,0];q[x]=e*(h[x]-r);q[y]=u*(h[y]-(f?r:0));q[z]=v*(h[z]-(f?0:r));n[y]=u*(f?.3:.95);n[z]=v*(f?.95:.3);p.push(...q);k.push(...n)}i.push(o,o+1,o+2,o,o+2,o+3)}}
  return{p,k,i}},
 anneau(R,r,n=72,m=18){const p=[],k=[],i=[];for(let a=0;a<=n;a++)for(let b=0;b<=m;b++){const s=a/n*2*PI,t=b/m*2*PI,c=Math.cos(t);p.push((R+r*c)*Math.cos(s),(R+r*c)*Math.sin(s),r*Math.sin(t));k.push(c*Math.cos(s),c*Math.sin(s),Math.sin(t))}for(let a=0;a<n;a++)for(let b=0;b<m;b++){const u=a*(m+1)+b,v=u+m+1;i.push(u,v,u+1,u+1,v,v+1)}return{p,k,i}},
 /* maillon de chaîne : un anneau étiré */
 maillon(R,r,e){const g=G.anneau(R,r,40,12);for(let j=0;j<g.p.length;j+=3)g.p[j]+=g.p[j]>0?e:-e;return g},
 boule(n=48){const P=[];for(let a=0;a<=n;a++){const t=-PI/2+a/n*PI;P.push([Math.max(0,Math.cos(t)),Math.sin(t)])}const g=G.tour(P,n*2);g.k=g.p.slice();return g},
 sol(){return{p:[-1,-1,0,1,-1,0,1,1,0,-1,1,0],k:[0,0,1,0,0,1,0,0,1,0,0,1],i:[0,1,2,0,2,3]}},
 /* une poutre : contour fait de morceaux lisses [y,z,ny,nz], N tranches de 0 à 1 ; les triangles sont rangés tranche par tranche */
 poutre(M,N=160){const p=[],k=[],i=[],s=M.reduce((a,m)=>a+m.length,0);for(let a=0;a<=N;a++)for(const m of M)for(const [y,z,u,v] of m){p.push(a/N,y,z);k.push(0,u,v)}for(let a=0;a<N;a++){let o=a*s;for(const m of M){for(let j=0;j<m.length-1;j++){const u=o+j,v=u+s;i.push(u,u+1,v,v,u+1,v+1)}o+=m.length}}return{p,k,i,t:i.length/N}},
 /* le bout d'une poutre, coupé en C.w : des rectangles et des coins */
 bout(R,sens){const p=[],k=[],i=[];for(const q of R){const o=p.length/3;for(const [y,z] of q){p.push(-1,y,z);k.push(sens,0,0)}for(let j=1;j<q.length-1;j++)i.push(o,o+j,o+j+1)}return{p,k,i}},
 /* un bloc dont le dessus suit une fonction : p.z = 1 dessus, 0 dessous */
 bloc(n=230,q=n){const p=[],k=[],i=[];for(let b=0;b<=q;b++)for(let a=0;a<=n;a++){p.push(a/n,b/q,1);k.push(0,0,1)}for(let b=0;b<q;b++)for(let a=0;a<n;a++){const u=b*(n+1)+a,v=u+n+1;i.push(u,u+1,v,v,u+1,v+1)}
  for(const [f,nx,ny,e] of [[t=>[t,0],0,-1,n],[t=>[t,1],0,1,n],[t=>[0,t],-1,0,q],[t=>[1,t],1,0,q]]){const o=p.length/3;for(let a=0;a<=e;a++)for(const z of [0,1]){p.push(...f(a/e),z);k.push(nx,ny,0)}for(let a=0;a<e;a++){const u=o+a*2;i.push(u,u+2,u+1,u+1,u+2,u+3)}}return{p,k,i}}
};

let cv,gl,tv=0,perdu=0,om,fbo,TO=2048,PR=new Map(),S=null,raf=0,t0=0,ech=1,lent=0;
const prog=(v,f)=>{const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));gl.attachShader(p,x)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a]=gl.getUniformLocation(p,a)}return{p,u}};
/* d : '', 'POUTRE' ou 'NAPPE' ; f : les fonctions de la scène */
const progs=(d,f)=>{const k=d+f;if(!PR.has(k)){const q=d?'#define '+d:'';PR.set(k,{c:prog(VS(q,f),FS(q,f)),o:prog(VS(q,f),FO)})}return PR.get(k)};
const forme=g=>{const v=gl.createVertexArray();gl.bindVertexArray(v);const b=(a,i)=>{const x=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,x);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,0,0)};b(g.p,0);b(g.k,1);const e=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,e);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(g.i),gl.STATIC_DRAW);gl.bindVertexArray(null);return{v,n:g.i.length,t:g.t}};
function init(){if(cv&&!perdu)return true;cv?.remove();cv=document.createElement('canvas');cv.className='c3c';cv.setAttribute('aria-hidden','true');gl=cv.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'high-performance'});if(!gl)return false;perdu=0;PR=new Map();for(const s of Object.values(M3.scenes))delete s._g;
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();perdu=1;S?.echec?.()});
  om=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,om);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,TO,TO);for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  fbo=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,om,0);gl.drawBuffers([gl.NONE]);gl.bindFramebuffer(gl.FRAMEBUFFER,null);return true}
const ID=pose([0,0,0]),K0=N3([-.42,-.62,.86]);
/* un objet : {f forme, m matière (1 à 10), t couleur + réglage, g place, p programme, u {A,B,C}, a premier et n nombre d'indices, om 0 = sans ombre, dos 1 = les deux faces} */
function rend(L,V,Sh,oe,ph,s){let P=null;for(const x of L){if(ph==='o'?x.om===0:ph==='v'?!x.v:!!x.v)continue;const q=x.p||s.p0,p=ph==='o'?q.o:q.c;if(p!==P){P=p;gl.useProgram(p.p);gl.uniformMatrix4fv(p.u.V,false,V);if(p.u.S)gl.uniformMatrix4fv(p.u.S,false,Sh);if(ph!=='o'){gl.uniform3fv(p.u.O,oe);gl.uniform3fv(p.u.K,s.k||K0);gl.uniform1f(p.u.nu,nuit()?1:0);gl.uniform1f(p.u.vo,s.vo);gl.uniform1f(p.u.sr,s.sr);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,om);gl.uniform1i(p.u.om,0)}}
   gl.uniformMatrix4fv(p.u.G,false,x.g||ID);for(const k of 'ABC')if(p.u[k]&&x.u?.[k])gl.uniform4fv(p.u[k],x.u[k]);if(ph!=='o'){gl.uniform1f(p.u.mt,x.m);gl.uniform4fv(p.u.T,x.t||[1,1,1,1])}
   gl.bindVertexArray(x.f.v);const n=x.n??x.f.n,a=(x.a||0)*4;if(ph==='v'&&x.m===8){gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT);gl.drawElements(gl.TRIANGLES,n,gl.UNSIGNED_INT,a);gl.cullFace(gl.BACK);gl.drawElements(gl.TRIANGLES,n,gl.UNSIGNED_INT,a);gl.disable(gl.CULL_FACE)}else gl.drawElements(gl.TRIANGLES,n,gl.UNSIGNED_INT,a)}}
const oeil=c=>{const e=c.e*PI/180,a=c.a*PI/180;return[c.x+Math.sin(a)*Math.cos(e)*c.d,c.y-Math.cos(a)*Math.cos(e)*c.d,c.z+Math.sin(e)*c.d]};
function dessine(t){raf=0;const s=S;if(!s||!s.el.isConnected||perdu||document.hidden||!s.vu)return;const dt=Math.min(50,t-t0||16);t0=t;let bouge=0;
  if(!s.tenu&&(Math.abs(s.va)>.002||Math.abs(s.ve)>.002)){s.c.a+=s.va*dt;s.c.e=lim(s.c.e+s.ve*dt,s.sc.e0??4,s.sc.e1??80);const f=Math.pow(.9955,dt);s.va*=f;s.ve*=f*.96;bouge=1}
  if(s.tr){const k=lim((t-s.tr.t)/s.tr.d,0,1),q=1-Math.pow(1-k,3.4);for(const x in s.tr.b)s.c[x]=s.tr.a[x]+(s.tr.b[x]-s.tr.a[x])*q;if(k>=1)s.tr=null;bouge=1}
  if(s.vo<1){s.vo=calme()?1:Math.min(1,s.vo+dt/380);bouge=1}
  const w=s.el.clientWidth,h=s.el.clientHeight;if(!w||!h)return;const dp=Math.min(devicePixelRatio||1,3)*ech,W=Math.round(w*dp),Hh=Math.round(h*dp);if(cv.width!==W||cv.height!==Hh){cv.width=W;cv.height=Hh}
  if(s.sc.vit?.(s,dt,t))bouge=1;
  /* le cadrage suit la scène : une poutre plus longue recule l'œil */
  const b=s.sc.cadre(s,w/h);for(const k of ['x','y','z']){const d=b[k]-s.c[k];if(Math.abs(d)>1e-4){s.c[k]+=calme()?d:d*(1-Math.pow(.992,dt));if(Math.abs(d)>.002)bouge=1}}if(Math.abs(b.d-s.dv)>1e-3){const q=calme()?b.d:s.dv+(b.d-s.dv)*(1-Math.pow(.992,dt));s.c.d*=q/s.dv;s.dv=q;bouge=1}
  const c=[s.c.x,s.c.y,s.c.z],o=oeil(s.c);if(o[2]<(s.sc.bas??.03))o[2]=s.sc.bas??.03;const v=regard(o,c),fo=26*PI/180,M=mul(persp(fo,w/h,s.c.d*.05,s.c.d*8),v.m);s.M=M;s.o=o;s.re=v;s.fo=fo;s.w=w;s.h=h;
  const L=s.sc.objets(s,t),[cx,cy,cz,R]=s.sc.bornes(s),k=s.k||K0,lo=[cx+k[0]*R*3,cy+k[1]*R*3,cz+k[2]*R*3],Sh=mul(ortho(R,R*1.2,R*5),regard(lo,[cx,cy,cz],[0,1,0]).m);s.sr=s.sc.flou??.0042;
  gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.depthFunc(gl.LEQUAL);
  gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,TO,TO);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.6,3);rend(L,Sh,Sh,o,'o',s);gl.disable(gl.POLYGON_OFFSET_FILL);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,Hh);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  s.sc.avant?.(s,M,o,nuit()?1:0);rend(L,M,Sh,o,'c',s);gl.depthMask(false);rend(L,M,Sh,o,'v',s);gl.depthMask(true);gl.bindVertexArray(null);
  /* les mots posés dans la scène */
  for(const m of s.eti){const q=m.p();if(!q){if(m.a!==0){m.a=0;m.e.style.opacity=0}continue}const r=projette(s,q);m.e.style.transform=`translate3d(${r[0].toFixed(1)}px,${r[1].toFixed(1)}px,0)`;const a=s.vo<1?0:q[3]??1;if(m.a!==a){m.a=a;m.e.style.opacity=a}if(m.t){const x=m.t();if(x!==m.x){m.x=x;m.e.firstChild.innerHTML=x}}}
  if(bouge&&dt<50){lent=lent*.94+dt*.06;if(lent>21&&ech>.67){ech=Math.max(.66,ech-.12);lent=12}}
  if(bouge||s.tenu)enc();else if(s.sc.vivant&&!calme()){clearTimeout(tv);tv=setTimeout(enc,30)}}
const projette=(s,q)=>{const M=s.M,k=[0,1,3].map(i=>M[i]*q[0]+M[4+i]*q[1]+M[8+i]*q[2]+M[12+i]);return[(k[0]/k[2]*.5+.5)*s.w,(.5-k[1]/k[2]*.5)*s.h,k[2]]};
/* le rayon qui part de l'œil et passe sous le doigt */
const rayon=(s,x,y)=>{const t=Math.tan(s.fo/2),a=(x/s.w*2-1)*t*s.w/s.h,b=(1-y/s.h*2)*t,{f,r,u}=s.re;return N3([0,1,2].map(i=>f[i]+r[i]*a+u[i]*b))};
const enc=()=>{if(S&&!raf)raf=requestAnimationFrame(dessine)};
function gestes(e){const P=new Map();let d0=0,z0=0,pr=null,b0=0;const loc=v=>{const r=e.getBoundingClientRect();return[v.clientX-r.left,v.clientY-r.top]};
  e.addEventListener('pointerdown',v=>{if(v.target.closest('button,input,a')||!S)return;const s=S;P.set(v.pointerId,[v.clientX,v.clientY,v.timeStamp]);try{e.setPointerCapture(v.pointerId)}catch(_){}s.tenu=1;s.tr=null;s.va=s.ve=0;b0=0;if(P.size===1&&s.M)pr=s.sc.prise?.(s,...loc(v),v.pointerType!=='mouse')||null;else pr=null;e.classList.toggle('tire',!!pr);if(P.size===2){const [a,b]=[...P.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1]);z0=s.c.d}enc()});
  e.addEventListener('pointermove',v=>{const a=P.get(v.pointerId),s=S;if(!a||!s)return;const dx=v.clientX-a[0],dy=v.clientY-a[1],t=Math.max(4,v.timeStamp-a[2]);b0+=Math.abs(dx)+Math.abs(dy);P.set(v.pointerId,[v.clientX,v.clientY,v.timeStamp]);if(P.size===2){const [p,q]=[...P.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d0)s.c.d=lim(z0*d0/d,s.dv*.4,s.dv*1.5);s.c.a-=dx*.13;enc();return}
    if(pr){pr(...loc(v),s);enc();return}
    const k=.42*lim(s.c.d/s.dv,.4,1);s.c.a-=dx*k;s.va=s.va*.5-dx*k/t*.5;s.c.e=lim(s.c.e+dy*.26,s.sc.e0??4,s.sc.e1??80);s.ve=s.ve*.5+dy*.26/t*.5;enc()});
  const fin=v=>{const s=S;if(!P.delete(v.pointerId)||!s)return;if(!P.size){s.tenu=0;e.classList.remove('tire');if(!pr&&b0<7&&v.type==='pointerup')s.sc.touche?.(s,...loc(v));pr=null;enc()}};for(const x of ['pointerup','pointercancel','lostpointercapture'])e.addEventListener(x,fin);
  e.addEventListener('wheel',v=>{if(!v.ctrlKey&&Math.abs(v.deltaY)<Math.abs(v.deltaX))return;const s=S;if(!v.ctrlKey||!s)return;v.preventDefault();s.tr=null;s.c.d=lim(s.c.d*Math.exp(v.deltaY*.008),s.dv*.4,s.dv*1.5);enc()},{passive:false})}
/* met une scène dans un élément. v : les réglages, partagés avec la page ; dit() quand la scène change un réglage elle-même */
async function monte(el,id,v,o={}){const sc=M3.scenes[id];if(!sc)return null;try{if(!init())return null}catch(e){return null}
  const s={el,id,sc,v,dit:o.dit||(()=>{}),echec:o.echec,va:0,ve:0,vo:0,eti:[],vu:1,c:null};
  try{s.p0=progs('','');sc._g??=await sc.formes(s)}catch(e){console.warn(e);return null}if(!el.isConnected)return null;
  S?.io?.disconnect();S=s;s.g=sc._g;el.prepend(cv);const b=sc.cadre(s,(el.clientWidth/el.clientHeight)||1);s.dv=b.d;s.c={...b};
  for(const q of sc.mots?.(s)||[]){const e=document.createElement('div');e.className='c3e '+(q.c||'');e.innerHTML=`<span>${q.h||''}</span>`;e.style.opacity=0;el.append(e);s.eti.push({e,p:q.p,t:q.t})}
  if(!el._c3){el._c3=1;gestes(el)}
  s.io=new IntersectionObserver(l=>{s.vu=l.at(-1).isIntersecting;if(s.vu)enc()});s.io.observe(el);s.ro=new ResizeObserver(()=>enc());s.ro.observe(el);el.classList.add('la');
  if(!calme()){s.c={...b,a:b.a+(sc.tour??34),e:b.e+10,d:b.d*1.14};s.tr={a:{...s.c},b,t:performance.now(),d:1500}}
  enc();return{enc,s,vue(){s.va=s.ve=0;const b=sc.cadre(s,s.w/s.h);b.d=s.dv;b.a=s.c.a+((b.a-s.c.a+540)%360-180);s.tr={a:{...s.c},b,t:performance.now(),d:900};enc()}}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(perdu&&S?.el.isConnected)S.echec?.();enc()}});new MutationObserver(()=>enc()).observe(document.documentElement,{attributes:true,attributeFilter:['data-th']});
const M3=window.M3={scenes:{},monte,enc,progs,forme,G,pose,mul,N3,X3,D3,lim,doux,rayon,projette,gl:()=>gl,prog,BRUIT,calme,etat:()=>({ech,lent,perdu,c:S?.c}),image:()=>cv};
})();
