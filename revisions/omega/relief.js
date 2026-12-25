/* Révisions Ω : le vrai massif du Mont-Blanc, vu du Grand Balcon Sud. Relief et images : données Copernicus (altitudes GLO-30, satellite Sentinel-2 du 4 mai 2023),
   préparées par tools/massif. La lumière et les ombres de chaque moment sont calculées d'avance ; ici on place seulement le regard, et on ne redessine que si quelque chose bouge. */
(function(){
'use strict';
const J={MA:600,MT:380,cam:[[2166.6,1697.3,2470],[-1164.5,-2493.7,2580]],vue:[123,160],som:{midi:[2705.6,-8573.2,3692],mb:[705.6,-13703.2,4811],tacul:[2575.6,-11083.2,4203],verte:[9135.6,-2593.2,4092],dru:[8205.6,-2693.2,3475],jorasses:[10425.6,-9993.2,4161],geant:[7625.6,-10693.2,3883]}};
/* haut du ciel, horizon, brume, force de la brume, mer de nuages [altitude, force], astre [azimut, hauteur, taille], couleur de l'astre, étoiles, nuages */
const T={aube:[[.15,.21,.42],[.93,.62,.55],[.62,.52,.62],.62,[1950,.95],[62,2,0],[1,.62,.48],.25,.5],matin:[[.22,.47,.80],[.80,.88,.93],[.66,.78,.90],.50,[1700,.9],[78,20,0],[1,.93,.78],0,.45],midi:[[.15,.40,.77],[.66,.81,.93],[.58,.73,.90],.38,[1250,.25],[218,33,0],[1,.97,.9],0,.55],gouter:[[.24,.44,.72],[.97,.86,.68],[.80,.76,.74],.48,[1300,.35],[246,21,0],[1,.88,.62],0,.6],soir:[[.17,.20,.45],[.98,.56,.36],[.62,.45,.56],.55,[1400,.45],[240,3,0],[1,.55,.30],.12,.8],veille:[[.045,.075,.21],[.36,.33,.52],[.21,.24,.42],.60,[1500,.6],[250,-3,0],[.75,.45,.5],.7,.4],nuit:[[.012,.024,.075],[.07,.11,.23],[.07,.105,.21],.55,[1500,.55],[176,27,1],[.93,.95,1],1,.22]};
let c=null,g=null,mort=0,pr,ps,vao,vs,nb=0,U={},V={},tex=null,cle='',pret=0,H=336,leg=null,ple=null,nl=0,niv=0,avt=0,len=0;/* niv : 0 tout, 1 moins de facettes, 2 et 3 moins de pixels. On descend si dix images de suite traînent */const rad=Math.PI/180;
const VS=`#version 300 es
precision highp float;in vec3 p;in vec2 u;uniform vec3 o;uniform vec4 r;uniform vec4 f;out vec2 q;out vec2 z;
void main(){vec3 d=p-o;float x=d.x*r.x-d.y*r.y,y=d.x*r.y+d.y*r.x;q=u;z=vec2(length(d),p.z);gl_Position=vec4(x*f.x,d.z*f.y+y*f.z,y-60.,y);gl_Position.z=y*(1.-2.*120./(y+120.));}`;
const FS=`#version 300 es
precision highp float;in vec2 q;in vec2 z;uniform sampler2D t;uniform vec4 b;uniform vec3 h;uniform vec4 m;uniform float tm;out vec4 o;
float r(vec2 a){return fract(sin(dot(a,vec2(12.989,78.233)))*43758.545);}float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(r(i),r(i+vec2(1,0)),f.x),mix(r(i+vec2(0,1)),r(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 k=texture(t,q).rgb;float a=1.-exp(-pow(z.x/15000.,1.35)*b.w);k=mix(k,b.rgb,a);float s=n(q*vec2(46.,30.))*.6+n(q*vec2(110.,70.)+3.)*.4,e=(m.x+(s-.5)*420.-z.y)/330.;k=mix(k,h,smoothstep(0.,1.6,e)*m.y);o=vec4(k,1.);}`;
const VC=`#version 300 es
in vec2 p;out vec2 q;void main(){q=p;gl_Position=vec4(p,.9999,1.);}`;
const FC=`#version 300 es
precision highp float;in vec2 q;uniform vec4 e;uniform vec3 a,h,l;uniform vec4 s;uniform vec4 v;out vec4 o;
float r(vec2 a){return fract(sin(dot(a,vec2(12.989,78.233)))*43758.545);}float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(r(i),r(i+vec2(1,0)),f.x),mix(r(i+vec2(0,1)),r(i+vec2(1,1)),f.x),f.y);}
float w(vec2 x){float s=0.,k=.5;for(int i=0;i<5;i++){s+=k*n(x);x=x*2.07+vec2(1.7,9.2);k*=.5;}return s;}
void main(){float az=e.x+atan(q.x*e.y),el=(q.y-e.w)*e.z;vec3 d=vec3(sin(az)*cos(el),cos(az)*cos(el),sin(el));float u=clamp(el/.62,0.,1.);vec3 k=mix(h,a,pow(u,.62));
float m=max(0.,dot(d,vec3(sin(s.x)*cos(s.y),cos(s.x)*cos(s.y),sin(s.y))));k+=l*(pow(m,6.)*.16+pow(m,60.)*.22)*(1.-s.z*.75);
if(v.x>0.){vec2 g=vec2(az,el)*230.,i=floor(g),f=fract(g)-.5;float t=r(i);vec2 j=vec2(r(i+3.),r(i+7.))-.5;float c=step(.965,t)*smoothstep(.17,.02,length(f-j*.6))*(.35+.65*r(i+11.));k+=vec3(.9,.94,1.)*c*v.x*smoothstep(.02,.2,el);}
if(s.z>.5){float c=acos(min(1.,m)),R=.0165;vec2 y=vec2(az-s.x,el-s.y)/R;float t=.80+.2*w(y*1.6+4.);k=mix(k,l*t,smoothstep(R,R*.94,c));}
if(v.y>0.&&el>.004){vec2 x=vec2(d.x,d.y)/(d.z+.10);x=x*mat2(.8,.6,-.6,.8)*vec2(.85,1.9)+v.z*.003;float c=w(x+w(x*1.7)*.7);c=smoothstep(.50,.86,c)*v.y*smoothstep(0.,.16,el);vec3 b=mix(h*1.04+.06,l*.98,.5);k=mix(k,b,c*.85);}
o=vec4(k,1.);}`;
const prog=(a,b)=>{const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));return x},p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,a));g.attachShader(p,sh(g.FRAGMENT_SHADER,b));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error('lien');return p};
function init(){c=document.createElement('canvas');c.className='rel';c.setAttribute('aria-hidden','true');g=c.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'low-power'});if(!g||!window.DecompressionStream){mort=1;return}
  pr=prog(VS,FS);ps=prog(VC,FC);for(const x of['o','r','f','b','h','m','t'])U[x]=g.getUniformLocation(pr,x);for(const x of['e','a','h','l','s','v'])V[x]=g.getUniformLocation(ps,x);
  vs=g.createVertexArray();g.bindVertexArray(vs);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(ps,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
  c.addEventListener('webglcontextlost',e=>{e.preventDefault();pret=0});c.addEventListener('webglcontextrestored',()=>{c=null;cle='';tex=null;pret=0;RV.rafraichit()});maille()}
/* le relief : 228 000 points, en 250 ko */
async function maille(){try{const r=await fetch('mb/relief.bin');if(!r.ok)throw 0;const b=new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()),{MA,MT}=J,N=MA*MT;
  const dec=o=>{const m=new Int32Array(N);for(let i=0;i<MA;i++)for(let j=0;j<MT;j++){const k=i*MT+j,u=b[o+k]|b[o+N+k]<<8,d=(u>>1)^-(u&1);m[k]=d+(i?m[k-MT]:0)+(j?m[k-1]:0)-(i&&j?m[k-MT-1]:0)}return m},R=dec(0),Z=dec(2*N),P=new Float32Array(N*5);
  for(let i=0;i<MA;i++){const a=(62+170*i/(MA-1))*rad,s=Math.sin(a),q=Math.cos(a);for(let j=0;j<MT;j++){const k=i*MT+j,r=Math.exp(R[k]/4000);P.set([s*r,q*r,Z[k]/4,i/(MA-1),j/(MT-1)],k*5)}}
  const I=new Uint32Array((MA-1)*(MT-1)*6);let n=0;for(let i=0;i<MA-1;i++)for(let j=0;j<MT-1;j++){const k=i*MT+j;I[n++]=k;I[n++]=k+1;I[n++]=k+MT;I[n++]=k+1;I[n++]=k+MT+1;I[n++]=k+MT}
  vao=g.createVertexArray();g.bindVertexArray(vao);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,P,g.STATIC_DRAW);const p=g.getAttribLocation(pr,'p'),u=g.getAttribLocation(pr,'u');g.enableVertexAttribArray(p);g.vertexAttribPointer(p,3,g.FLOAT,false,20,0);g.enableVertexAttribArray(u);g.vertexAttribPointer(u,2,g.FLOAT,false,20,12);
  g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,I,g.STATIC_DRAW);/* la même montagne avec quatre fois moins de facettes, pour un appareil qui peine */
  const L=new Uint32Array(Math.floor((MA-1)/2)*Math.floor((MT-1)/2)*6);let m=0;for(let i=0;i<MA-2;i+=2)for(let j=0;j<MT-2;j+=2){const k=i*MT+j,a=k+2*MT;L[m++]=k;L[m++]=k+2;L[m++]=a;L[m++]=k+2;L[m++]=a+2;L[m++]=a}
  g.bindVertexArray(null);leg=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,leg);g.bufferData(g.ELEMENT_ARRAY_BUFFER,L.subarray(0,m),g.STATIC_DRAW);nl=m;g.bindVertexArray(vao);ple=g.getParameter(g.ELEMENT_ARRAY_BUFFER_BINDING);g.bindVertexArray(null);nb=n;voit()}catch(e){console.warn('relief',e)}}
async function lumiere(k){cle=k;try{const r=await fetch(`mb/${k}.webp`);if(!r.ok)throw 0;const i=await createImageBitmap(await r.blob());if(cle!==k)return;const x=g.createTexture();g.bindTexture(g.TEXTURE_2D,x);g.texImage2D(g.TEXTURE_2D,0,g.RGB8,g.RGB,g.UNSIGNED_BYTE,i);i.close();g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);const a=g.getExtension('EXT_texture_filter_anisotropic');if(a)g.texParameteri(g.TEXTURE_2D,a.TEXTURE_MAX_ANISOTROPY_EXT,4);if(tex)g.deleteTexture(tex);tex=x;voit()}catch(e){console.warn('lumière',e);cle=''}}
const voit=()=>{if(tex&&nb){if(!pret){pret=1;c.classList.add('la')}RV.repeint?.()}};
/* où est l'œil : t de 0 (premier jour) à 1 (dernier examen), dx petit décalage, mo hauteur en plus */
const oeil=(t,w,dx,mo)=>{const [A,B]=J.cam,a=(J.vue[0]+(J.vue[1]-J.vue[0])*t+dx*5)*rad,f=w<700?w*.96:Math.min(w,1900)*.64;return{o:[A[0]+(B[0]-A[0])*t+Math.cos(a)*dx*260,A[1]+(B[1]-A[1])*t-Math.sin(a)*dx*260,A[2]+(B[2]-A[2])*t+mo*420],a,f,hz:H*(w<700?.585:.60)}};
addEventListener('resize',()=>RV.repeint?.());
/* les autres lumières se rangent sur l'appareil quand rien ne presse : la montagne marche alors sans internet, à toute heure */
setTimeout(async()=>{if(mort||!navigator.serviceWorker?.controller||!navigator.onLine||navigator.connection?.saveData)return;for(const k in T){try{if(!await caches.match(`mb/${k}.webp`)){await fetch(`mb/${k}.webp`);await new Promise(r=>setTimeout(r,1500))}}catch(e){return}}},12000);
window.RELIEF={som:J.som,
  /* renvoie la toile, ou rien si l'appareil ne sait pas faire */
  pose(k,h){try{if(!c&&!mort)init()}catch(e){console.warn(e);mort=1}if(mort)return null;H=h;if(cle!==k)lumiere(k);c._k=k;return c},toile:()=>mort?null:c,niveau:()=>niv,
  peint(t,w,dx=0,mo=0){if(mort||!c?.isConnected||!w||!pret)return;const n0=performance.now(),dt=n0-avt;avt=n0;if(dt<250){len=dt>21?len+1:Math.max(0,len-1);if(len>10&&niv<3){niv++;len=-4}}const k=T[cle]||T.midi,d=Math.min(devicePixelRatio||1,innerWidth>=900?1.5:2)*[1,1,.7,.5][niv],W=Math.round(w*d),Hh=Math.round(H*d);if(c.width!==W||c.height!==Hh){c.width=W;c.height=Hh}const e=oeil(t,w,dx,mo),hz=1-2*e.hz/H;
    g.viewport(0,0,W,Hh);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.clear(g.DEPTH_BUFFER_BIT);
    g.useProgram(pr);g.bindVertexArray(vao);g.uniform3f(U.o,...e.o);g.uniform4f(U.r,Math.cos(e.a),Math.sin(e.a),0,0);g.uniform4f(U.f,2*e.f/w,2*e.f/H,hz,0);g.uniform4f(U.b,...k[2],k[3]);g.uniform3f(U.h,...k[2].map((v,i)=>v*.45+k[1][i]*.55));g.uniform4f(U.m,...k[4],0,0);g.bindTexture(g.TEXTURE_2D,tex);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,niv?leg:ple);g.drawElements(g.TRIANGLES,niv?nl:nb,g.UNSIGNED_INT,0);
    g.useProgram(ps);g.bindVertexArray(vs);g.uniform4f(V.e,e.a,w/2/e.f,H/2/e.f,hz);g.uniform3f(V.a,...k[0]);g.uniform3f(V.h,...k[1]);g.uniform3f(V.l,...k[6]);g.uniform4f(V.s,k[5][0]*rad,k[5][1]*rad,k[5][2],0);g.uniform4f(V.v,k[7],k[8],new Date().getDate()*37,0);g.drawArrays(g.TRIANGLES,0,3)},
  /* où tombe un sommet sur l'écran */
  ou(n,t,w,dx=0,mo=0){const e=oeil(t,w,dx,mo),p=J.som[n],x=p[0]-e.o[0],y=p[1]-e.o[1],X=x*Math.cos(e.a)-y*Math.sin(e.a),Y=x*Math.sin(e.a)+y*Math.cos(e.a);return Y>0?[w/2+X/Y*e.f,e.hz-(p[2]-e.o[2])/Y*e.f]:[-999,0]}};
})();
