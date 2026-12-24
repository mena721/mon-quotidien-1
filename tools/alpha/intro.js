/* Intro en verre (alpha) : le logo coule comme du verre liquide sur le fond du style choisi. Il le déforme vraiment (réfraction calculée
   pour chaque pixel, couleurs séparées sur les bords, reflets), sans flou. Puis il va se poser dans la barre (ordinateur) ou s'ouvre comme
   une goutte (téléphone) pendant que l'accueil se construit. Sans WebGL 2, l'intro de la bêta prend le relais. */
(function(){
if(window.REVFRAME)return;
const BASE=new URL('./',document.currentScript.src).href,R=document.documentElement;
const VS='#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`#version 300 es
precision highp float;
uniform sampler2D T;uniform vec4 S[6];uniform float W[6];uniform vec3 D;uniform vec2 C,O,V,I;uniform float K,Z,N,Q,X;out vec4 o;
/* S : trois traits droits (x, y1, y2) puis trois arcs (centre, angles), W leur épaisseur */
/* C taille du dessin (px), O coin à l'écran, V écran, I image, K px par unité, Z échelle, N nuit, Q temps, X force */
float smn(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float sd(vec2 p){float d=1e3;
 for(int i=0;i<6;i++){float w=W[i];if(w<=0.)continue;vec4 a=S[i];vec2 q;
  if(i<3)q=p-vec2(a.x,clamp(p.y,min(a.y,a.z),max(a.y,a.z)));else{vec2 v=p-a.xy;float t=clamp(atan(v.x,-v.y),a.z,a.w);q=v-5.625*vec2(sin(t),-cos(t));}
  d=smn(d,length(q)-w,1.);}
 if(D.z>0.)d=smn(d,length(p-D.xy)-D.z,.8);return d;}
vec3 bg(vec2 s){float r=max(V.x/I.x,V.y/I.y);vec2 u=(s-V*.5)/(I*r)+.5;vec3 c=texture(T,clamp(u,.002,.998)).rgb;return mix(c,vec3(1.-N),mix(.10,.22,N));}
void main(){vec2 f=vec2(gl_FragCoord.x,C.y-gl_FragCoord.y),p=(f-C*.5)/K+vec2(16.,15.),s=O+f*Z;float d=sd(p),aa=.75/K;
 /* ombre portée et lumière concentrée sous le verre */
 float ds=sd(p-vec2(.5,1.5)),sh=(1.-smoothstep(-1.2,2.6,ds))*mix(.30,.55,N),ca=exp(-pow(abs(ds+.25)*1.5,2.))*mix(.20,.16,N);
 if(d>aa){float a=sh*X;o=vec4(vec3(ca*X)*smoothstep(0.,1.4,d),a*(1.-ca));return;}
 vec2 e=vec2(.12,0.);vec2 g=vec2(sd(p+e.xy)-sd(p-e.xy),sd(p+e.yx)-sd(p-e.yx));float gl=length(g);g/=max(gl,1e-4);g*=smoothstep(0.,.12,gl);
 float R0=2.05,t=clamp(-d/R0,0.,1.),h=sqrt(max(0.,1.-(1.-t)*(1.-t))),sl=(1.-t)/max(h,.22);vec3 n=normalize(vec3(g*sl*1.05,1.));
 /* réfraction : le fond est ramené vers le centre, plus fort au bord ; rouge, vert et bleu ne dévient pas pareil */
 vec2 k=-n.xy*(9.+26.*(1.-t)*(1.-t))*(K/7.)*Z*X;vec3 c=vec3(bg(s+k*.86).r,bg(s+k).g,bg(s+k*1.16).b);
 c=mix(c,c*c*(3.-2.*c),.35);c=c*mix(1.05,1.18,N)+mix(.045,.03,N);
 /* reflets : une lumière qui tourne, son écho en face, et l'arête brillante */
 float an=-2.2+Q*1.25;vec2 l=vec2(cos(an),sin(an));float rim=pow(1.-n.z,1.3),a1=max(0.,dot(n.xy,l)),a2=max(0.,-dot(n.xy,l));
 float sp=pow(a1,5.)*1.15+pow(a2,7.)*.6;c+=sp*vec3(1.,.985,.96);c+=rim*mix(.16,.20,N);
 vec3 hv=normalize(vec3(l*.62,1.));c+=pow(max(0.,dot(n,hv)),90.)*.85;
 /* bande de lumière qui traverse le logo une fois formé */
 float b=(p.x*.8+p.y*.45)-(Q-.62)*62.;c+=exp(-b*b*.07)*.2*(.4+.6*h);
 c*=1.-.30*smoothstep(.35,1.,dot(n.xy,-l))*rim;c*=1.-(1.-N)*(.10+.34*pow(1.-t,2.2)*(1.-min(1.,sp)));
 float m=smoothstep(aa,-aa,d);o=vec4(clamp(c,0.,1.)*m,mix(sh*X,1.,m));}`;
/* le logo : trois traits, faits de lignes et d'arcs de cercle exacts (0 à 2 : lignes, 3 à 5 : arcs), avec leur place le long du trait */
const H=.9273,AL=10.43,TR=[{L:15,s:[[0,0,15]]},{L:2*AL+15,s:[[3,0,AL],[1,AL,15],[4,AL+15,AL]]},{L:AL+12,s:[[5,0,AL],[2,AL,12]]}],
  PR=[f=>[7,24,24-15*f,0],f=>[16,24,24-15*f,0],f=>[25,24,24-12*f,0],f=>[11.5,27.375,-H,-H+2*H*f],f=>[11.5,12.375,H-2*H*f,H],f=>[20.5,27.375,-H,-H+2*H*f]];
const cl=x=>x<0?0:x>1?1:x,eo=x=>1-(1-cl(x))**3,ei=x=>{x=cl(x);return x*x*(3-2*x)};
let G=null,ready=false,failed=false;
const dark=()=>R.dataset.theme?R.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
function prep(){
  const mob=R.classList.contains('mob'),n=dark(),look=window.REVLOOK?.get(),url=`${BASE}img/verre-${look==='metal'?'metal':'vert'}-${mob?'tel':'pc'}-${n?'nuit':'jour'}.webp`,cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');
  const g=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'high-performance'});if(!g){failed=true;return}
  const P=g.createProgram(),sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);g.attachShader(P,x);return x},a=sh(g.VERTEX_SHADER,VS),b=sh(g.FRAGMENT_SHADER,FS);g.linkProgram(P);
  const im=new Image();im.src=url;G={cv,g,P,url,n,mob,im};
  const X=g.getExtension('KHR_parallel_shader_compile'),fin=()=>{if(X&&!g.getProgramParameter(P,X.COMPLETION_STATUS_KHR)){setTimeout(fin,16);return}
    if(!g.getProgramParameter(P,g.LINK_STATUS)){console.warn('intro',g.getShaderInfoLog(b)||g.getProgramInfoLog(P));failed=true;return}
    im.decode().then(()=>{g.useProgram(P);const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);for(const [k,v] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);
      const q=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,q);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const i=g.getAttribLocation(P,'a');g.enableVertexAttribArray(i);g.vertexAttribPointer(i,2,g.FLOAT,false,0,0);
      G.u={};for(const k of ['S','W','D','C','O','V','I','K','Z','N','Q','X'])G.u[k]=g.getUniformLocation(P,k);g.uniform2f(G.u.I,im.naturalWidth,im.naturalHeight);g.uniform1f(G.u.N,n?1:0);ready=true;frame(-1);g.finish()},()=>{failed=true})};fin()}
const SG=new Float32Array(24),WI=new Float32Array(6);
/* une image : t en secondes depuis le début, x = force du verre */
function frame(t,x=1){const {g,cv,u}=G,r=cv.isConnected?cv.getBoundingClientRect():{left:0,top:0,width:1};WI.fill(0);
  TR.forEach((T,i)=>{const v=eo((t-.05-i*.13)/.62)*T.L,wob=t>.6?1+.09*Math.exp(-(t-.6)*4.5)*Math.sin((t-.6)*17-i*.9):1;for(const [j,l,d] of T.s){const f=cl((v-l)/d);if(f<=0)continue;SG.set(PR[j](f),j*4);WI[j]=(1.6+.5*(1-v/T.L))*wob}});
  /* le point tombe comme une goutte et rebondit */
  const q=(t-.42)/.62,dy=q<=0?-9:6.1-15*Math.exp(-q*4.6)*Math.cos(q*8.5),dr=q<=0?0:2.35*eo(q*2.6);
  g.viewport(0,0,cv.width,cv.height);g.uniform4fv(u.S,SG);g.uniform1fv(u.W,WI);g.uniform3f(u.D,25,dy,dr);g.uniform2f(u.C,cv.width,cv.height);g.uniform2f(u.O,r.left,r.top);g.uniform2f(u.V,innerWidth,innerHeight);g.uniform1f(u.Z,r.width/cv.width);g.uniform1f(u.K,cv.width/G.cu);g.uniform1f(u.Q,t);g.uniform1f(u.X,x);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.TRIANGLES,0,3)}
const st=document.createElement('style');st.textContent=`#dkspl.vr{background:none!important;color:light-dark(#1d1815,#fff);-webkit-mask:none;mask:none;border-radius:0;inset:0;overflow:hidden}html[data-theme=dark] #dkspl.vr{color:#fff}html[data-theme=light] #dkspl.vr{color:#1d1815}#dkspl.vr .vf{position:absolute;inset:0;background:var(--vf) center/cover no-repeat}
#dkspl.vr .m{position:relative;gap:0}#dkspl.vr .lo,#dkspl.vr.tel .lo{width:var(--lo);height:var(--lo);position:relative}#dkspl.vr canvas{position:absolute;left:50%;top:50%;width:var(--cw);height:var(--cw);margin:calc(var(--cw)/-2) 0 0 calc(var(--cw)/-2)}
#dkspl.vr .ser{font:600 clamp(1.15rem,2.2vw,1.5rem)/1.2 Geist,system-ui,sans-serif!important;letter-spacing:-.02em;color:inherit!important;margin-top:.2rem;opacity:0;animation:none!important}
#dkspl.vr.rond{-webkit-mask:radial-gradient(circle at var(--x) var(--y),transparent calc(var(--r) - .8px),#000 var(--r));mask:radial-gradient(circle at var(--x) var(--y),transparent calc(var(--r) - .8px),#000 var(--r))}`;document.head.append(st);
/* remplace l'intro de la bêta ; « faux » si l'appareil ne sait pas faire */
function run({INTRO,anim,later}){
  if(failed||!G)return false;const {cv,mob,n}=G,lg=R.classList.contains('lg'),s=document.createElement('div');s.id='dkspl';s.className='wait vr'+(mob?' tel':'');
  const lo=mob?Math.min(210,innerWidth*.5):Math.min(270,innerHeight*.36),cw=lo*1.7,dp=Math.min(mob?2:1.5,devicePixelRatio||1);G.cu=1.7*27;cv.width=cv.height=Math.round(cw*dp);
  s.style.cssText=`visibility:visible;--lo:${lo}px;--cw:${cw}px;--vf:linear-gradient(${n?'rgb(0 0 0/.22),rgb(0 0 0/.22)':'rgb(255 255 255/.1),rgb(255 255 255/.1)'}) center/cover no-repeat,url("${G.url}")`;
  s.innerHTML='<div class="vf"></div><div class="m"><div class="lo"></div><span class="ser">Mes révisions</span></div>';const q=k=>s.querySelector(k);q('.lo').append(cv);document.body.append(s);
  let end=false,raf=0;const fin=()=>{if(end)return;end=true;cancelAnimationFrame(raf);s.remove();G.g.getExtension('WEBGL_lose_context')?.loseContext()};s.addEventListener('pointerdown',fin);
  REVA.intro(()=>{if(end)return;
    if(failed){fin();return}s.classList.remove('wait');window.REVSPL=performance.now();let t0=0,x=1,out=0,nf=0;
    const loop=a=>{if(end)return;t0=t0||a;const t=(a-t0)/1000;if(++nf===9&&t>.2){cv.width=cv.height=Math.round(cv.width*.6)}if(out)x=1-ei((a-out)/360);frame(t,x);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
    anim(q('.ser'),[{opacity:0,transform:'translateY(10px)'},{opacity:.92,transform:'none'}],{duration:420,delay:430,easing:'cubic-bezier(.2,.8,.2,1)',fill:'forwards'});
    setTimeout(()=>{if(end)return;s.style.pointerEvents='none';anim(q('.ser'),[{opacity:.92},{opacity:0,transform:'translateY(-6px)'}],{duration:200,easing:'ease-in',fill:'forwards'})},INTRO-(mob?120:380));
    if(mob)setTimeout(()=>{if(end)return;out=performance.now();anim(q('.lo'),[{transform:'none',opacity:1},{transform:'scale(1.55)',opacity:0}],{duration:430,easing:'cubic-bezier(.35,0,.3,1)',fill:'forwards'});
      if(lg)anim(q('.vf'),[{opacity:1},{opacity:0}],{duration:340,easing:'ease-out',fill:'forwards'});else anim(q('.vf'),[{transform:'none'},{transform:'translateY(-102%)'}],{duration:540,easing:'cubic-bezier(.6,.02,.2,1)',fill:'forwards'});setTimeout(fin,600)},INTRO);
    else setTimeout(()=>{if(end)return;const b=document.querySelector('#dkbar .lg svg'),L=q('.lo'),a=L.getBoundingClientRect(),z=b.getBoundingClientRect(),X=z.left+z.width/2,Y=z.top+z.height/2;b.style.opacity=0;
      s.style.setProperty('--x',X+'px');s.style.setProperty('--y',Y+'px');s.style.setProperty('--R',Math.hypot(innerWidth-X,innerHeight-Y)+20+'px');
      const f=anim(L,[{transform:'none'},{transform:`translate(${X-a.left-a.width/2}px,${Y-a.top-a.height/2}px) scale(${z.width*.86/a.width})`}],{duration:520,easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'});
      setTimeout(()=>{if(lg)anim(q('.vf'),[{opacity:1},{opacity:0}],{duration:360,easing:'ease-out',fill:'forwards'});else{s.classList.add('rond');void s.offsetWidth;s.classList.add('op')}},lg?300:500);
      const la=()=>{b.style.opacity='';anim(b,[{opacity:0},{opacity:1}],{duration:180,easing:'ease-out'});anim(L,[{opacity:1},{opacity:0}],{duration:200,easing:'ease-out',fill:'forwards'});setTimeout(fin,lg?260:1000)};f?f.onfinish=la:la();setTimeout(()=>b.style.opacity='',900)},INTRO-420)},()=>ready||failed);
  return true}
if(R.classList.contains('dk-boot'))prep();
window.REVINTRO={run};
})();
