/* Révisions Mirage : l'ascension en vraie 3D. Relief laser de l'IGN (un point tous les 3 m environ), lumière calculée d'avance par tools/sigma-relief.
   Un seul canevas pour toute l'appli, qu'on déplace d'une page à l'autre. Il ne dessine que s'il est visible et que quelque chose bouge. */
(function(){
'use strict';
const calme=()=>document.documentElement.classList.contains('calme'),nuit=()=>document.documentElement.dataset.th==='n',PI=Math.PI,lim=(x,a,b)=>Math.max(a,Math.min(b,x)),doux=x=>x*x*(3-2*x),K=768;
const TV=`#version 300 es
precision highp float;layout(location=0)in float h;uniform mat4 M;uniform float H;out vec3 w;void main(){float n=${K}.;float i=float(gl_VertexID%${K}),j=float(gl_VertexID/${K});w=vec3(i/(n-1.)*2.-1.,1.-j/(n-1.)*2.,h*H);gl_Position=M*vec4(w,1.);}`;
const TF=`#version 300 es
precision highp float;precision highp sampler2D;in vec3 w;out vec4 o;uniform sampler2D T;uniform vec3 O;uniform float nu,vo;uniform vec3 br;
float ha(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float no(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(ha(i),ha(i+vec3(1,0,0)),f.x),mix(ha(i+vec3(0,1,0)),ha(i+vec3(1,1,0)),f.x),f.y),mix(mix(ha(i+vec3(0,0,1)),ha(i+vec3(1,0,1)),f.x),mix(ha(i+vec3(0,1,1)),ha(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec2 u=vec2(w.x*.5+.5,.5-w.y*.5);vec3 c=texture(T,u).rgb;
 /* les parois, vues de dessus, manquent de points : on y ajoute le grain de la roche */
 vec3 n=normalize(cross(dFdx(w),dFdy(w)));float d=length(O-w),ra=smoothstep(.55,.88,1.-abs(n.z)),l=dot(c,vec3(.3,.6,.1));float v=smoothstep(.50,.80,1.-abs(n.z)),g=(no(w*vec3(150.,150.,62.))-.5)*.55+(no(w*vec3(420.,420.,170.))-.5)*.42*smoothstep(3.4,1.6,d);if(v>.0){vec2 k=vec2(no(w*vec3(26.,26.,40.)),no(w*vec3(31.,29.,44.)+7.))-.5;vec3 q=textureLod(T,u+k*.012,3.6).rgb;vec3 y=w+(vec3(no(w*17.),no(w*17.+5.),no(w*17.+9.))-.5)*.05+(vec3(no(w*61.),no(w*61.+3.),no(w*61.+6.))-.5)*.022;float cr=no(vec3(y.xy*58.,y.z*11.)),st=(no(vec3(y.xy*9.,y.z*70.))-.5)*.34+(cr-.5)*.42-.42*smoothstep(.30,.14,cr)+(no(y*vec3(150.,150.,120.))-.5)*.44+(no(w*vec3(390.,390.,300.))-.5)*.30;c=mix(c,q*(1.+st),v*.86);l=dot(c,vec3(.3,.6,.1));}c*=1.+g*ra*smoothstep(.95,.5,l);
 c*=mix(1.55,1.,smoothstep(.02,.34,l));
 float r=length(w.xy),e=r+(no(vec3(w.xy*5.,1.))-.5)*.16;float b=smoothstep(.66,.93,e);
 /* clair de lune : presque plus de couleur, des ombres profondes, une neige froide */
 float lu=dot(c,vec3(.3,.6,.1));vec3 m=mix(vec3(lu),c,.22)*vec3(.70,.86,1.10);m=pow(m,vec3(1.55))*.62+vec3(.010,.016,.034);c=mix(c,m,nu);
 c=mix(c,br,b*.75);float a=(1.-smoothstep(.76,.97,e))*vo;o=vec4(c*a,a);}`;
const LV=`#version 300 es
precision highp float;layout(location=0)in vec3 p;layout(location=1)in vec3 q;layout(location=2)in vec2 s;uniform mat4 M;uniform vec2 R;uniform float L,H;out vec2 v;out float d;void main(){vec4 a=M*vec4(p.xy,p.z*H,1.),b=M*vec4(q.xy,q.z*H,1.);vec2 x=a.xy/a.w*R,y=b.xy/b.w*R,t=y-x;t=length(t)>1e-4?normalize(t):vec2(1,0);a.xy+=vec2(-t.y,t.x)*s.x*L/R*a.w;a.z-=.0016*a.w;gl_Position=a;v=s;d=s.y;}`;
const LF=`#version 300 es
precision highp float;in vec2 v;in float d;uniform float U,V,A,dr,te;uniform vec3 C;out vec4 o;void main(){if(d>V)discard;float x=abs(v.x),e=fwidth(v.x)*1.2,a=1.-smoothstep(1.-e,1.,x);vec3 c;if(d<=U){float k=smoothstep(.56-e,.56+e,x);c=mix(C,vec3(1),k);}else{float t=fract(d*te)-.5,q=length(vec2(t/max(fwidth(d*te),1e-5),v.x/max(fwidth(v.x),1e-5))),z=.62/max(fwidth(v.x),1e-5);a=1.-smoothstep(z-1.,z+.6,q);c=vec3(1);}a*=A;o=vec4(c*a,a);}`;
const DV=`#version 300 es
precision highp float;layout(location=0)in vec3 p;uniform mat4 M;uniform vec3 P,X,Y;uniform float E,t;out float l;out vec2 u;void main(){vec3 q;l=1.;u=p.xy;if(p.z>.5){float a=p.x*5.2-t*5.6,k=p.x*.16;float f=sin(a)*k+sin(a*1.7+p.y*2.)*k*.35;l=.86+.30*cos(a)*min(1.,p.x*2.);q=X*(p.x*1.02)+Y*0.+vec3(0,0,1)*(1.42+p.y*.58+f*.22-p.x*.05)+cross(X,vec3(0,0,1))*f;}else q=(X*p.x*.045)+vec3(0,0,1)*p.y*2.04;gl_Position=M*vec4(P+q*E,1.);gl_Position.z-=.004*gl_Position.w;}`;
const DF=`#version 300 es
precision highp float;in float l;in vec2 u;uniform vec3 C;uniform float A,pl;out vec4 o;void main(){vec3 c=pl>.5?vec3(.96):C*l;o=vec4(c*A,A);}`;
/* petites matrices, colonne par colonne */
const mul=(a,b)=>{const r=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)r[j*4+i]=a[i]*b[j*4]+a[4+i]*b[j*4+1]+a[8+i]*b[j*4+2]+a[12+i]*b[j*4+3];return r};
const persp=(f,a,n,z)=>{const t=1/Math.tan(f/2);return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(z+n)/(n-z),-1,0,0,2*z*n/(n-z),0])};
const N3=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)},X3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],D3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
let cv,gl,pr={},ibo,ni=0,hbo,tex,lbo,nl=0,dbo,nd=0,perdu=0;
const prog=(v,f)=>{const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));gl.attachShader(p,x)}gl.linkProgram(p);const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a]=gl.getUniformLocation(p,a)}return{p,u}};
function init(){if(cv&&!perdu)return true;cv?.remove();cv=document.createElement('canvas');cv.className='r3c';cv.setAttribute('aria-hidden','true');gl=cv.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'high-performance'});if(!gl)return false;perdu=0;id=null;
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();perdu=1;id=null;S?.echec?.()});
  pr={t:prog(TV,TF),l:prog(LV,LF),d:prog(DV,DF)};
  /* le sol, par bandes étroites pour que la carte graphique réutilise ses points ; on ne garde que le disque visible */
  const I=[],c=(K-1)/2;for(let b=0;b<K-1;b+=24)for(let j=0;j<K-1;j++)for(let i=b;i<Math.min(b+24,K-1);i++){if(Math.hypot(i-c+.5,j-c+.5)>c*1.0)continue;const a=j*K+i;I.push(a,a+K,a+1,a+1,a+K,a+K+1)}
  ni=I.length;ibo=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibo);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(I),gl.STATIC_DRAW);hbo=gl.createBuffer();lbo=gl.createBuffer();
  const F=[],q=(a,b,x,y,z)=>F.push(a,x,z,a,y,z,b,x,z,b,x,z,a,y,z,b,y,z);q(-1,1,0,1,0);for(let i=0;i<14;i++)for(let j=0;j<4;j++)q(i/14,(i+1)/14,j/4,(j+1)/4,1);nd=F.length/3;dbo=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,dbo);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(F),gl.STATIC_DRAW);return true}
let id=null,Z=null,D=null,H=0,Q=null,cours=0;
/* altitude (0 à 1) en un point de la carte, x et y de -1 à 1 */
const zed=(x,y)=>{const a=lim((x+1)/2*(K-1),0,K-1.01),b=lim((1-y)/2*(K-1),0,K-1.01),i=a|0,j=b|0,u=a-i,v=b-j,o=j*K+i;return((Z[o]*(1-u)+Z[o+1]*u)*(1-v)+(Z[o+K]*(1-u)+Z[o+K+1]*u)*v)/65535};
async function chargeM(n){if(id===n)return;const moi=++cours,B='mo/r/'+n,va=u=>fetch(u).then(r=>{if(!r.ok)throw new Error(u);return r});
  const [b,i]=await Promise.all([va(B+'.bin').then(r=>new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),va(B+'.webp').then(r=>r.blob()).then(x=>createImageBitmap(x))]);if(moi!==cours){i.close();throw 0}
  const o=new Uint8Array(b),m=K*K,z=new Uint16Array(m);for(let j=0;j<K;j++){let s=0;for(let k=0;k<K;k++){const p=j*K+k,d=o[p]|o[p+m]<<8;s=s+((d>>1)^-(d&1))&65535;z[p]=s}}
  Z=z;D=RELIEFS[n];H=(D.hi-D.lo)/D.R;gl.bindBuffer(gl.ARRAY_BUFFER,hbo);gl.bufferData(gl.ARRAY_BUFFER,z,gl.STATIC_DRAW);
  if(tex)gl.deleteTexture(tex);tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);i.close();gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);const x=gl.getExtension('EXT_texture_filter_anisotropic');if(x)gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(12,gl.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  /* le chemin : posé un peu au-dessus du sol, au plus haut de ce qui l'entoure */
  const n0=360,C=D.ch,P=[];for(let k=0;k<=n0;k++){const f=k/n0*(C.length-1),a=Math.min(f|0,C.length-2),t=f-a,x=(C[a][0]+(C[a+1][0]-C[a][0])*t)*2-1,y=1-(C[a][1]+(C[a+1][1]-C[a][1])*t)*2;let h=0;for(const [u,v] of [[0,0],[.004,0],[-.004,0],[0,.004],[0,-.004]])h=Math.max(h,zed(x+u,y+v));P.push([x,y,h+.0045/H])}
  Q=P;const l=[0];for(let k=1;k<P.length;k++)l.push(l[k-1]+Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1],(P[k][2]-P[k-1][2])*H));Q.l=l;Q.L=l.at(-1);
  const V=[];for(let k=0;k<P.length;k++){const a=P[k],b=P[k+1]||[2*a[0]-P[k-1][0],2*a[1]-P[k-1][1],2*a[2]-P[k-1][2]];for(const s of [-1,1])V.push(...a,...b,s,l[k]/Q.L)}nl=V.length/8;gl.bindBuffer(gl.ARRAY_BUFFER,lbo);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);id=n}
/* un point du chemin, u de 0 (départ) à 1 (sommet) */
const pt=u=>{const s=lim(u,0,1)*Q.L;let i=1;while(i<Q.l.length-1&&Q.l[i]<s)i++;const t=(s-Q.l[i-1])/(Q.l[i]-Q.l[i-1]||1),a=Q[i-1],b=Q[i];return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,(a[2]+(b[2]-a[2])*t)*H]};
let S=null,raf=0,t0=0,ech=1,lent=0;
const oeil=c=>{const e=c.e*PI/180,a=c.a*PI/180;return[c.x+Math.sin(a)*Math.cos(e)*c.d,c.y+Math.cos(a)*Math.cos(e)*c.d,c.z+Math.sin(e)*c.d]};
function dessine(t){raf=0;const s=S;if(!s||!s.el.isConnected||perdu)return;if(document.hidden||!s.vu)return;const dt=Math.min(50,t-t0||16);t0=t;let bouge=0;
  /* élan du doigt, et trajets de caméra */
  if(!s.tenu&&(Math.abs(s.va)>.002||Math.abs(s.ve)>.002)){s.c.a+=s.va*dt;s.c.e=lim(s.c.e+s.ve*dt,s.e0,72);const f=Math.pow(.9955,dt);s.va*=f;s.ve*=f*.96;bouge=1}
  if(s.tr){const k=lim((t-s.tr.t)/s.tr.d,0,1),q=s.tr.f(k);for(const x in s.tr.b)s.c[x]=s.tr.a[x]+(s.tr.b[x]-s.tr.a[x])*q;if(s.tr.pas)s.tr.pas(k);if(k>=1){const f=s.tr.fin;s.tr=null;f?.()}bouge=1}
  if(s.mu){const k=lim((t-s.mu.t)/s.mu.d,0,1);s.u=s.mu.a+(s.mu.b-s.mu.a)*doux(k);if(k>=1){const f=s.mu.fin;s.mu=null;f?.()}bouge=1}
  if(s.vo<1){s.vo=calme()?1:Math.min(1,s.vo+dt/420);bouge=1}
  const w=s.el.clientWidth,h=s.el.clientHeight;if(!w||!h)return;const dp=Math.min(devicePixelRatio||1,3)*ech,W=Math.round(w*dp),Hh=Math.round(h*dp);if(cv.width!==W||cv.height!==Hh){cv.width=W;cv.height=Hh}
  /* l'œil reste au-dessus du sol */
  let o=oeil(s.c);if(Math.abs(o[0])<1&&Math.abs(o[1])<1){const g=zed(o[0],o[1])*H+.05;if(o[2]<g)o[2]=g}
  const c=[s.c.x,s.c.y,s.c.z],f=N3([c[0]-o[0],c[1]-o[1],c[2]-o[2]]),r=N3(X3(f,[0,0,1])),u=X3(r,f),fo=(w/h>1.05?27:31)*PI/180,Pm=persp(fo,w/h,.08,14),Vm=new Float32Array([r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,-D3(r,o),-D3(u,o),D3(f,o),1]);
  Pm[9]=s.dy||0;const M=mul(Pm,Vm),nu=nuit()?1:0;
  gl.viewport(0,0,W,Hh);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthFunc(gl.LEQUAL);gl.depthMask(true);
  let p=pr.t;gl.useProgram(p.p);gl.bindBuffer(gl.ARRAY_BUFFER,hbo);gl.enableVertexAttribArray(0);gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2);gl.vertexAttribPointer(0,1,gl.UNSIGNED_SHORT,true,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibo);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniformMatrix4fv(p.u.M,false,M);gl.uniform1f(p.u.H,H);gl.uniform3fv(p.u.O,o);gl.uniform1f(p.u.nu,nu);gl.uniform1f(p.u.vo,s.vo);gl.uniform3fv(p.u.br,nu?[.13,.19,.32]:[.86,.90,.96]);gl.drawElements(gl.TRIANGLES,ni,gl.UNSIGNED_INT,0);
  /* le chemin : derrière la montagne, il reste deviné */
  gl.depthMask(false);p=pr.l;gl.useProgram(p.p);gl.bindBuffer(gl.ARRAY_BUFFER,lbo);for(const [i,n,q] of [[0,3,0],[1,3,12],[2,2,24]]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,32,q)}gl.uniformMatrix4fv(p.u.M,false,M);gl.uniform1f(p.u.H,H);gl.uniform2f(p.u.R,W/2,Hh/2);gl.uniform1f(p.u.L,3.6*dp);gl.uniform1f(p.u.U,s.u);gl.uniform1f(p.u.V,s.tra);gl.uniform1f(p.u.te,Math.round(Q.L/.036));gl.uniform3f(p.u.C,1,.45,.16);
  for(const [q,a] of [[gl.GREATER,.26],[gl.LEQUAL,1]]){gl.depthFunc(q);gl.uniform1f(p.u.A,a*s.vo);gl.drawArrays(gl.TRIANGLE_STRIP,0,nl)}gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2);
  /* le drapeau, tourné vers toi, qui bat au vent */
  const P=pt(s.u),di=Math.hypot(P[0]-o[0],P[1]-o[1],P[2]-o[2]),E=di*Math.tan(fo/2)*2*(s.dr||17)/h;p=pr.d;gl.useProgram(p.p);gl.bindBuffer(gl.ARRAY_BUFFER,dbo);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.uniformMatrix4fv(p.u.M,false,M);gl.uniform3fv(p.u.P,P);gl.uniform3fv(p.u.X,r);gl.uniform1f(p.u.E,E*Math.min(1,s.vo));gl.uniform1f(p.u.t,calme()?.6:t/1000);gl.uniform3f(p.u.C,1,.43,.13);
  for(const [q,a] of [[gl.GREATER,.3],[gl.LEQUAL,1]]){gl.depthFunc(q);gl.depthMask(a===1);gl.uniform1f(p.u.A,a*s.vo);gl.uniform1f(p.u.pl,1);gl.drawArrays(gl.TRIANGLES,0,6);gl.uniform1f(p.u.pl,0);gl.drawArrays(gl.TRIANGLES,6,nd-6)}
  /* les étiquettes suivent leur point ; cachées par la roche, elles s'effacent */
  for(const m of s.eti){const q=m.u==='d'?pt(s.u):m.p,k=[0,1,3].map(i=>M[i]*q[0]+M[4+i]*q[1]+M[8+i]*q[2]+M[12+i]),x=(k[0]/k[2]*.5+.5)*w,y=(.5-k[1]/k[2]*.5)*h;let vu=1;const v=[o[0]-q[0],o[1]-q[1],o[2]-q[2]];for(let i=1;i<46&&vu;i++){const t=.012+i*i*.0011,a=q[0]+v[0]*t,b=q[1]+v[1]*t,z=q[2]+v[2]*t+.006;if(Math.abs(a)>.99||Math.abs(b)>.99||t>1)break;if(zed(a,b)*H>z)vu=0}
    m.e.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;m.x=x;m.y=y;let a=m.t?(vu?1:.0):(vu?1:.25);/* deux étiquettes ne se touchent jamais : celle du camp passe devant */
    if(m.u===1&&m.t){const c=s.eti.find(q=>q.u==='d');if(c){const q=pt(s.u),k=[0,1,3].map(i=>M[i]*q[0]+M[4+i]*q[1]+M[8+i]*q[2]+M[12+i]),X=(k[0]/k[2]*.5+.5)*w,Y=(.5-k[1]/k[2]*.5)*h;if(Math.abs(X-x)<(m.e.firstChild.offsetWidth+c.e.firstChild.offsetWidth)/2+8&&Y-42-34<y-8&&Y-36>y-62)a=0}}if(m.a!==a){m.a=a;m.e.style.opacity=a*(s.vo<1?0:1)}else if(s.vo>=1&&!m.o){m.o=1;m.e.style.opacity=a}}
  /* trop lent : on dessine un peu moins de points, jamais moins des deux tiers */
  if(bouge&&dt<50){lent=lent*.94+dt*.06;if(lent>21&&ech>.67){ech=Math.max(.66,ech-.12);lent=12}}
  if(bouge||s.tenu)enc();else if(!calme())s.at=setTimeout(enc,34)}
const enc=()=>{if(S)clearTimeout(S.at);if(!raf)raf=requestAnimationFrame(dessine)};
/* le cadrage de départ : face au chemin, le sommet au tiers haut */
/* ce point est-il à l'écran, et pas caché par la roche ? */
function net_(s,c,q){const o=oeil(c),w=s.el.clientWidth,h=s.el.clientHeight;if(Math.abs(o[0])<1&&Math.abs(o[1])<1)o[2]=Math.max(o[2],zed(o[0],o[1])*H+.05);const f=N3([c.x-o[0],c.y-o[1],c.z-o[2]]),r=N3(X3(f,[0,0,1])),u=X3(r,f),t=Math.tan((w/h>1.05?27:31)*PI/360),v=[q[0]-o[0],q[1]-o[1],q[2]-o[2]],z=D3(v,f),x=D3(v,r)/(z*t*w/h),y=D3(v,u)/(z*t)-(s.dy||0);
  if(z<=0||Math.abs(x)>.80||y>.80||y<-.30)return 0;for(let i=1;i<60;i++){const k=.012+i*i*.0011,a=q[0]-v[0]*k,b=q[1]-v[1]*k;if(k>1||Math.abs(a)>.99||Math.abs(b)>.99)break;if(zed(a,b)*H>q[2]-v[2]*k+.006)return 0}return 2+y}
/* l'angle le plus proche du cadrage habituel d'où l'on voit à la fois où j'en suis et, plus haut, le sommet */
function cadre(s){const b=cadre0(s);if(!s.re)return b;const p=pt(s.but||0),q=pt(1);const bas=.16*(1-(s.but||0));for(const m of [bas,-9])for(const k of [1,1.12,1.25])for(let i=0;i<=30;i++)for(const g of i?[1,-1]:[1]){const c={...b,a:b.a+g*i*6,d:b.d*k};const y=net_(s,c,p),z=y&&net_(s,c,q);if(z&&z-y>=m)return c}return b}
function cadre0(s){const w=s.el.clientWidth,h=s.el.clientHeight,p=pt(.55),q=pt(1),a=Math.atan2(p[0],p[1])*180/PI,l=w/h;return{a:RELIEFS[id].v??a+18,e:s.plein?20:19,d:(l<.75?3.9:l<1.05?3.45:3.1)*(RELIEFS[id].k||1)*(s.re||1),x:q[0]*.35,y:q[1]*.35,z:H*(l<.75?.42:.46)}}
const trajet=(s,b,d,o={})=>{s.va=s.ve=0;if(calme()){Object.assign(s.c,b);o.fin?.();enc();return}s.tr={a:{...s.c},b,t:performance.now(),d,f:o.f||(x=>1-Math.pow(1-x,3.2)),...o};if(!o.f)delete s.tr.f,s.tr.f=x=>1-Math.pow(1-x,3.2);enc()};
function gestes(s){const e=s.el,P=new Map();let d0=0,z0=0,tap=0;e.style.touchAction=s.plein?'none':'pan-y';
  e.addEventListener('pointerdown',v=>{if(v.target.closest('button'))return;P.set(v.pointerId,[v.clientX,v.clientY,v.timeStamp]);try{e.setPointerCapture(v.pointerId)}catch(_){}s.tenu=1;s.tr=null;s.va=s.ve=0;if(P.size===2){const [a,b]=[...P.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1]);z0=s.c.d}enc()});
  e.addEventListener('pointermove',v=>{const a=P.get(v.pointerId);if(!a)return;const dx=v.clientX-a[0],dy=v.clientY-a[1],t=Math.max(4,v.timeStamp-a[2]);P.set(v.pointerId,[v.clientX,v.clientY,v.timeStamp]);if(P.size===2){const [p,q]=[...P.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(s.plein&&d0)s.c.d=lim(z0*d0/d,s.d0*.34,s.d0*1.25);s.c.a+=dx*.13;enc();return}
    const k=.42*lim(s.c.d/s.d0,.4,1);s.c.a+=dx*k;s.va=s.va*.5+dx*k/t*.5;if(s.plein||v.pointerType==='mouse'){s.c.e=lim(s.c.e+dy*.26,s.e0,72);s.ve=s.ve*.5+dy*.26/t*.5}enc()});
  const fin=v=>{if(!P.delete(v.pointerId))return;if(!P.size){s.tenu=0;if(v.type==='pointercancel')s.ve=0;enc()}};for(const x of ['pointerup','pointercancel','lostpointercapture'])e.addEventListener(x,fin);
  if(s.plein){e.addEventListener('wheel',v=>{v.preventDefault();s.tr=null;s.c.d=lim(s.c.d*Math.exp(v.deltaY*.0012),s.d0*.34,s.d0*1.25);enc()},{passive:false});
    e.addEventListener('pointerup',v=>{if(v.pointerType==='mouse'||P.size)return;if(v.timeStamp-tap<300){tap=0;const pr_=s.c.d>s.d0*.7,q=pt(s.u);trajet(s,pr_?{d:s.d0*.45,x:q[0],y:q[1],z:q[2]}:cadre(s),900)}else tap=v.timeStamp})}}
/* pose la montagne dans un élément. o : id, n camps, k camp atteint, plein (tous les gestes), de (camp d'où l'on monte), dit(texte des étiquettes), echec() */
async function pose(el,o){if(!window.RELIEFS?.[o.id]||typeof DecompressionStream==='undefined'||!init())return false;
  const s={el,plein:!!o.plein,re:o.re,c:null,va:0,ve:0,vo:0,u:0,tra:1,eti:[],vu:1,e0:5,dr:o.plein?20:17,dy:o.dy||0,echec:o.echec};
  try{await chargeM(o.id)}catch(e){return false}if(!el.isConnected)return false;
  S?.io?.disconnect();clearTimeout(S?.at);S=s;el.prepend(cv);s.but=o.n?lim(o.k/o.n,0,1):0;const b=cadre(s);s.d0=b.d;s.c={...b};const but=o.n?lim(o.k/o.n,0,1):0,de=o.de!=null?lim(o.de/o.n,0,1):but;s.u=de;s.tra=1;
  const eti=(h,u,t,c)=>{const e=document.createElement('div');e.className='r3e '+(c||'');e.innerHTML=h;e.style.opacity=0;el.append(e);s.eti.push({e,u,t,p:u==='d'?null:pt(u)})};
  for(let i=0;i<o.n;i++)eti('<i></i>',i/o.n,0,i/o.n<=but?'f':'');if(o.haut)eti(o.haut,1,1,'h');if(o.ici)eti(o.ici,'d',1,'ic_');
  gestes(s);s.io=new IntersectionObserver(l=>{s.vu=l.at(-1).isIntersecting;if(s.vu)enc()});s.io.observe(el);s.ro=new ResizeObserver(()=>enc());s.ro.observe(el);
  el.classList.add('la');
  if(calme())s.u=but;else if(o.de!=null){const a=pt(de),z=pt(but),m=[0,1,2].map(i=>(a[i]+z[i])/2);s.c={a:b.a-26,e:26,d:b.d*.5,x:m[0],y:m[1],z:m[2]};trajet(s,{a:b.a-8,e:22,d:b.d*.46,x:z[0],y:z[1],z:z[2]},2100,{f:doux,fin:()=>{o.fin?.();trajet(s,b,1900,{f:doux})}});s.mu={a:de,b:but,t:performance.now()+350,d:1700}}
  else{s.c={...b,a:b.a+(o.saut?26:64),e:b.e+(o.saut?6:22),d:b.d*(o.saut?1.08:1.32)};trajet(s,b,o.saut?1100:1900)}
  enc();return true}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(perdu&&S?.el.isConnected)S.echec?.();enc()}});new MutationObserver(()=>enc()).observe(document.documentElement,{attributes:true,attributeFilter:['data-th']});
window.RELIEF={pose,encore:enc,etat:()=>({id,ech,lent,c:S?.c,u:S?.u,perdu,n:ni/3}),cam:c=>{S.tr=null;Object.assign(S.c,c);enc()}};
})();
