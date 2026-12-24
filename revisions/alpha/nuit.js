/* 3.34 : bouton jour / nuit en verre. Tout est calculé ici par la carte graphique (WebGL2), sans image : un fond en métal brossé avec des plis de lumière,
   une capsule de verre dépoli, une pastille qui dévie la lumière, et le soleil qui devient éclipse puis croissant de lune.
   REVNUIT.mount(boîte) pose le bouton (Réglages) ; REVNUIT.scene() l'affiche en plein écran, le temps du changement. */
(function(){
const V='#version 300 es\nin vec2 p;out vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}';
/* teinte : C.rgb = couleur de l'appli ramenée à une clarté de 1, C.a = 0 (métal, comme l'original) ou 1 */
const H=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform vec4 C;
vec3 tnt(vec3 c,float N){float L=dot(c,vec3(.3,.59,.11));vec3 d=L*mix(mix(vec3(1.),C.rgb,.11),vec3(1.02,1.01,.94),smoothstep(.72,1.,L)),n=mix(L*mix(vec3(1.),C.rgb,.42)+C.rgb*.036,L*mix(vec3(1.),C.rgb,.07),smoothstep(.25,.85,L));return mix(c,mix(d,n,N),C.a);}
`;
/* le fond, une fois pour le jour et une fois pour la nuit */
const BG=H+`uniform vec2 S;uniform float N;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float br(float c,float s){return (n(vec2(c*70.,s*1.6))-.5)*.4+(n(vec2(c*170.,s*2.6+7.))-.5)*.5+(n(vec2(c*330.,s*4.+3.))-.5)*.35;}
void main(){vec2 q=v*S;
 float yb=.7072+.2106*q.x+.1093*q.x*q.x,a=q.x+.2,ya=.36+.62*a*a*step(a,0.)+.05*max(0.,-a)-.45*max(a,0.)*max(a,0.);
 float yy=clamp(q.y,-2.6,.6),xc=1.0131+1.5744*yy+.3185*yy*yy+.0166*yy*yy*yy;
 float dxc=1.5744+.637*yy+.05*yy*yy,d=(q.x-xc)/sqrt(1.+dxc*dxc);
 float A=(q.y-ya)/sqrt(1.+pow(1.24*min(a,0.),2.)),B=(q.y-yb)/sqrt(1.+pow(.21+.2186*q.x,2.));
 vec3 warm=vec3(1.,.84,.70),wh=vec3(1.,.96,.91);
 /* bas : pli principal */
 float s=q.y+q.x*.3,b1=br(d+.03*sin(q.y*2.),s);
 vec3 L=mix(vec3(.655,.605,.57),vec3(.115,.10,.095),N),Rr=mix(vec3(.64,.612,.595),vec3(.085,.074,.07),N);
 float along=.55+.45*smoothstep(-.1,-1.5,q.y);
 vec3 lo=mix(L,Rr,smoothstep(-.12,.2,d));
 float gl=d<0.?exp(d/.26):exp(-d/.085),core=exp(-d*d/(d<0.?.0016:.0005));
 vec3 sof=mix(vec3(1.,.90,.82),warm,gl);lo+=sof*(gl*mix(.30,.56,N)+(d<0.?exp(d/.6):0.)*.09*N)*along+wh*core*mix(.38,.55,N)*along;
 lo*=1.+b1*mix(.16,.42,N)*(1.-core*.8);
 lo*=1.-smoothstep(.5,1.6,q.x+q.y*.25)*mix(.05,.45,N);
 /* gauche : sous le pli A */
 vec3 le=mix(vec3(.60,.55,.515),vec3(.15,.128,.118),N);float b2=br(A*.9,q.x*1.5-q.y);
 float ga=exp(min(A,0.)/.075)*smoothstep(.45,.0,a),ca=exp(-A*A/.00022)*smoothstep(.3,.0,a);le+=warm*ga*mix(.30,.68,N);le*=1.+b2*mix(.16,.5,N)*(1.-ga);le+=wh*ca*mix(.35,.42,N);
 le+=warm*mix(.12,.22,N)*exp(-pow((q.y+.15)/.35,2.))*smoothstep(-.6,-1.3,q.x);
 /* droite : sous le pli B */
 float fx=smoothstep(-.7,1.3,q.x);vec3 ri=mix(vec3(.735,.70,.675),vec3(.105,.09,.083),N);float gb=exp(min(B,0.)/.17),cb=exp(-B*B/mix(.0002,.0016,fx));
 ri+=warm*gb*mix(.26,.62,N)*fx+wh*cb*mix(.32,.45,N)*fx*fx;ri*=1.+br(B,q.x)*mix(.05,.12,N);
 le=mix(le,ri,smoothstep(.0,.45,a));
 /* haut : ciel lisse */
 float fo=smoothstep(-.03,.10,(q.x-.12-.42*(q.y-.75)-.12*pow(max(q.y-.75,0.),2.)));
 vec3 to=mix(mix(vec3(.915,.895,.88),vec3(.775,.745,.73),fo*.75),mix(vec3(.018,.016,.017),vec3(.05,.045,.043),fo),N);
 to+=warm*mix(.05,.02,N)*exp(-max(A,0.)/.25)+wh*.05*(1.-N)*exp(-max(B,0.)/.2);
 float e=.0045;float mA=smoothstep(-e,e,A),mB=smoothstep(-e*2.,e*2.,B);
 vec3 up=mix(ri,to,mB);up+=warm*exp(-max(B,0.)/.035)*mB*fx*mix(.12,.22,N);up=mix(le,up,mA);up+=warm*exp(-max(A,0.)/.02)*mA*mix(.05,.16,N);
 vec3 c=mix(lo,up,smoothstep(-.32,.30,q.y+.12*q.x)*smoothstep(.03,-.05,d));
 c+=(h(gl_FragCoord.xy)-.5)*.012;o=vec4(clamp(tnt(c,N),0.,1.),1.);}`;
/* le bouton */
const FG=H+`uniform sampler2D D,E;uniform vec2 S;uniform vec4 U;uniform float X,W,PX,G;
/* U : nuit, éclipse, lune, éclat */
const float PI=3.14159265;
float box(vec2 p,vec2 b){vec2 q=abs(p)-vec2(b.x-b.y,0.);return length(max(q,0.))+min(q.x,0.)*0.-b.y;}
vec3 bg(vec2 q,float l){vec2 u=clamp(q/S*.5+.5,.002,.998);return mix(textureLod(D,u,l).rgb,textureLod(E,u,l).rgb,U.x);}
vec3 blur(vec2 q,float r){vec3 c=vec3(0.);float l=log2(max(1.,r/PX*.55));for(int i=0;i<12;i++){float f=float(i),a=f*2.39996,k=sqrt((f+.5)/12.)*r;c+=bg(q+vec2(cos(a),sin(a))*k,l);}return c/12.;}
/* les nappes de lumière qu'on devine à travers le verre dépoli */
vec3 gla(vec2 q,float w){float N=U.x,K=1.-U.y*.62;
 float a=smoothstep(w,-w,q.y+.20+.34*(q.x+.55)-.22*pow(min(q.x+.55,0.),2.)),b=exp(-pow((q.y-.42+.10*(q.x-.1))/.17,2.))*smoothstep(-.75,.0,q.x)*smoothstep(1.2,.4,q.x),r=smoothstep(w,-w*.6,q.y+.50-.46*(q.x-.35))*smoothstep(-.05,.5,q.x);
 vec3 ni=vec3(.068,.062,.062)+(vec3(.46,.41,.385)*a+vec3(.215,.19,.18)*b+vec3(.43,.375,.34)*r)*K;
 vec3 da=vec3(.765,.735,.72)+vec3(.13,.115,.10)*exp(-dot(q-vec2(.20,.24),q-vec2(.20,.24))/.09)+vec3(.075,.06,.045)*r-vec3(.09,.09,.088)*smoothstep(.55,-.1,q.x)*smoothstep(.2,-.3,q.y)+vec3(.05,.035,.02)*a;
 return tnt(mix(da,ni,N),N);}
float aa(float d){return clamp(.5-d/PX*.8,0.,1.);}
float seg(vec2 p,float a,float b,float w){p.x=abs(p.x);p.y-=clamp(p.y,a,b);return length(p)-w;}
float rays(vec2 p,float a,float b,float w){float t=atan(p.x,p.y),k=PI/4.;t=mod(t+k*.5,k)-k*.5;float r=length(p);return seg(vec2(sin(t),cos(t))*r,a,b,w);}
void main(){vec2 q=v*S;float N=U.x;vec3 c=bg(q,0.);
 vec2 T=vec2(1.166,.5);float d=box(q,T);
 vec2 e=vec2(.004,0.);vec2 g=normalize(vec2(box(q+e.xy,T)-box(q-e.xy,T),box(q+e.yx,T)-box(q-e.yx,T))+1e-6);
 /* ombre portée de la capsule */
 c*=1.-.20*(1.-N*.4)*exp(-max(d,0.)/.05)*smoothstep(.3,-1.,g.y);
 float m=aa(d);
 if(m>0.){float ed=smoothstep(.16,0.,-d);vec2 qr=q*vec2(.93,.80)-g*ed*ed*.22;vec3 t=blur(qr,.17);
  t=mix(gla(q,.24),t,mix(.30,.22,N));
  float lt=dot(g,normalize(vec2(-.55,.8)));
  /* creux sombre juste sous le bord, puis filet clair */
  t*=1.-mix(.34,.12,N)*exp(-pow((-d-.022)/.014,2.))*(.45+.55*max(g.y,abs(g.x)*.6));
  float rim=exp(-pow((d+.0062)/.0048,2.));t+=vec3(1.,.965,.93)*rim*(mix(.10,.30,N)+mix(.22,.46,N)*pow(abs(lt),2.));
  t+=vec3(1.,.93,.85)*exp(d/.03)*.10*pow(max(lt,0.),2.);
  c=mix(c,t,m);}
 /* symboles au repos */
 vec2 pm=q-vec2(.565,0.),ps=q-vec2(-.545,0.);float am=smoothstep(.30,.02,G),as=smoothstep(.72,.97,G);
 if(am>0.){float a=length(pm)-.105,b=length(pm-vec2(.062,.052))-.082;float mo=max(a,-b);c=mix(c,vec3(.17,.14,.13),aa(abs(mo+.004)-.0052)*am*.95);}
 if(as>0.){float k=min(abs(length(ps)-.046)-.0055,rays(ps,.078,.102,.0055));c=mix(c,vec3(.93,.91,.89),aa(k)*as*.92);}
 /* pastille */
 vec2 p=q-vec2(X,0.),B=vec2(W,.438);float f=box(p,B);vec2 k=normalize(vec2(box(p+e.xy,B)-box(p-e.xy,B),box(p+e.yx,B)-box(p-e.yx,B))+1e-6);
 float in1=aa(d);c*=1.-in1*mix(.30,.38,N)*exp(-max(f,0.)/.045)*(.55+.45*smoothstep(.4,-.9,k.y+k.x*-.3));
 float mm=aa(f);
 if(mm>0.){float ed=smoothstep(.20,0.,-f),be=smoothstep(.085,0.,-f);
  /* réfraction : le bord va chercher ce qu'il y a de l'autre côté */
  vec2 qr=vec2(X,0.)+p*.74-k*(ed*ed*.52+be*.10);vec3 t=blur(qr,.075+.05*(1.-ed));
  vec3 far=blur(vec2(X,0.)+p*.9+vec2(.32,-.42),.10);
  vec3 gg=gla(vec2(X,0.)+p*.8-k*ed*ed*.4,.05+.2*(1.-N));t=mix(gg*.87,mix(gg*.55+.055,gg*1.12+.03,smoothstep(.1,-.25,p.y)),N);t=mix(t,far*.9,.16);
  t+=mix(vec3(.045),vec3(.04,.036,.034),N)*smoothstep(.006,-.006,p.y+.05-.42*(p.x+.15)+.25*p.x*p.x)*step(-.6,p.x)*mix(-.35,.5,N);
  /* nappe chaude en bas à droite, la nuit */
  float hz=U.z*N*smoothstep(.62,.98,G);if(hz>0.){float y=p.y+.33-.53*p.x+.10*exp(-pow((p.x+.17)/.10,2.))*0.,z=smoothstep(.012,-.012,y)*smoothstep(-.30,.02,p.x);
   t+=hz*z*(vec3(.36,.315,.285)*(.62+.5*smoothstep(-.05,-.30,y))+vec3(.16,.13,.10)*exp(y/.02))+hz*vec3(.10,.085,.07)*exp(-pow((length((p-vec2(.62,-.52))*vec2(1.,1.5))-.52)/.02,2.))*z;}
  float lt=dot(k,normalize(vec2(-.62,.78))),up=k.y;
  /* bourrelet du verre */
  t*=1.-mix(.42,.16,N)*exp(-pow((-f-.040)/.022,2.))*(.35+.65*smoothstep(-.2,1.,up));
  t+=vec3(1.,.95,.9)*exp(-pow((-f-.085)/.030,2.))*mix(.07,.10,N)*smoothstep(-.1,1.,lt);
  /* reflets : en haut à gauche, et chaud en bas à droite */
  t+=vec3(1.,.97,.94)*exp(-pow((-f-.030)/.012,2.))*pow(max(lt,0.),7.)*mix(.50,.42,N);
  t+=vec3(1.,.80,.58)*exp(-pow((-f-.024)/.016,2.))*pow(max(-lt,0.),4.)*(mix(.40,.42,N)+.35*U.y);
  t+=vec3(1.,.96,.92)*mix(.05,.075,N)*exp(-dot(p-vec2(-.12,.30),p-vec2(-.12,.30))/.028)+vec3(.9,.95,1.)*.07*N*exp(-dot(p-vec2(-.44,-.14),p-vec2(-.44,-.14))/.006)+vec3(.9,.95,1.)*.09*N*exp(-dot(p-vec2(.40,.24),p-vec2(.40,.24))/.012);
  float rim=exp(-pow((f+.0060)/.0046,2.));t+=vec3(1.,.955,.91)*rim*(mix(.12,.16,N)+mix(.42,.62,N)*pow(abs(lt),2.2));
  /* halo doré de l'éclipse sur le verre */
  float r=length(p);t+=vec3(1.,.80,.50)*U.y*.16*exp(-r/.22);
  c=mix(c,t,mm);
  /* soleil, éclipse, lune */
  float R=mix(.077,.146,smoothstep(0.,.42,G));R=mix(R,.138,U.z);float day=1.-smoothstep(.40,.47,G);
  float gold=smoothstep(.33,.42,G);float a0=mix(.106,.125,smoothstep(0.,.36,G)),a1=mix(.155,.20,smoothstep(0.,.36,G)),sh=smoothstep(.36,.46,G);
  float ra=rays(p,mix(a0,.130,sh),mix(a1,.142,sh),mix(.0105,.006,sh));
  vec3 ink=mix(vec3(.09,.075,.07),vec3(.03,.026,.024),N);
  if(day>0.)c=mix(c,mix(ink,vec3(1.,.86,.62),gold),aa(ra)*day);
  if(U.z<1.){float gloss=.05*smoothstep(-.4,.6,dot(p,vec2(.6,.8))/R);c=mix(c,ink+gloss*(1.-U.y),aa(r-R)*(1.-U.z));}
  if(U.y>0.){vec2 dr=normalize(p+1e-5);float w=.5+.5*dot(dr,normalize(vec2(.8,.6)));vec3 gc=mix(vec3(1.,.66,.34),vec3(1.,.97,.88),w);
   float x=r-R;c+=gc*U.y*(exp(-pow(x/.0065,2.))*1.05+exp(-abs(x)/.020)*.30*step(-.012,x)+exp(-max(x,0.)/.075)*.16*step(0.,x));
   vec2 z=p-R*vec2(.84,.54);float l=length(z);c+=vec3(1.,.95,.84)*U.w*(exp(-l*l/.00022)*1.5+exp(-l/.030)*.55+exp(-abs(z.x*z.y)/.00006)*exp(-l/.03)*.35);}
  if(U.z>0.){float a=r-R,b=length(p-vec2(.098,.080)*smoothstep(0.,1.,U.z)*vec2(R/.138))-mix(R-.006,.112,U.z);float mo=max(a,-b);
   c+=vec3(1.,.9,.72)*exp(-max(mo,0.)/.03)*.14*(1.-U.z)*U.z*3.;c=mix(c,mix(vec3(1.,.93,.80),vec3(1.,.992,.98),U.z),aa(mo)*smoothstep(0.,.15,U.z));}}
 o=vec4(clamp(c,0.,1.),1.);}`;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
/* une surface : track = largeur de la capsule en pixels CSS */
function gl(cv){
  const g=cv.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});if(!g)return null;
  const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o};
  const pr=f=>{const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,V));g.attachShader(p,sh(g.FRAGMENT_SHADER,f));g.bindAttribLocation(p,0,'p');g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));const u={};return{p,u:n=>u[n]??=g.getUniformLocation(p,n)}};
  const A=pr(BG),B=pr(FG);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
  const tx=[g.createTexture(),g.createTexture()],fb=g.createFramebuffer();let S=[1,1],px=.01,w=0,hh=0,tint=[1,1,1,0];
  return{tint(t){tint=t},size(track){const D=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,Hh=cv.clientHeight;if(!W||!Hh)return false;w=cv.width=Math.round(W*D);hh=cv.height=Math.round(Hh*D);const un=track/2.332;S=[W/un/2,Hh/un/2];px=1/(un*D);
      /* fond : même cadrage que le bouton, agrandi s'il le faut pour couvrir l'écran */
      const z=Math.max(1,S[0]/1.42);g.useProgram(A.p);g.uniform2f(A.u('S'),S[0]/z,S[1]/z);g.viewport(0,0,w,hh);
      g.uniform4f(A.u('C'),...tint);
      tx.forEach((t,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,w,hh,0,g.RGBA,g.UNSIGNED_BYTE,null);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);
        g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);g.uniform1f(A.u('N'),i);g.drawArrays(g.TRIANGLES,0,3);g.bindFramebuffer(g.FRAMEBUFFER,null);g.bindTexture(g.TEXTURE_2D,t);g.generateMipmap(g.TEXTURE_2D)});return true},
    /* s : 0 = jour, 1 = nuit */
    draw(s,sq=0){g.useProgram(B.p);g.viewport(0,0,w,hh);g.uniform1i(B.u('D'),0);g.uniform1i(B.u('E'),1);g.uniform2f(B.u('S'),S[0],S[1]);g.uniform1f(B.u('PX'),px);g.uniform4f(B.u('C'),...tint);
      const n=ss(.16,.46,s),ec=ss(.38,.45,s)*(1-ss(.60,.74,s)),mo=ss(.56,.82,s),fl=ss(.45,.50,s)*(1-ss(.54,.60,s));
      g.uniform4f(B.u('U'),n,ec,mo,fl);g.uniform1f(B.u('G'),s);g.uniform1f(B.u('X'),-.545+1.09*s);g.uniform1f(B.u('W'),.553+sq*.03);g.drawArrays(g.TRIANGLES,0,3);if(window.REVHID?.())g.flush()},
    free(){g.getExtension('WEBGL_lose_context')?.loseContext()}}}

const st=document.createElement('style');st.textContent=`.nuit{position:relative;display:block;width:100%;overflow:hidden;border:0;padding:0;margin:0;background:#b9aea7;border-radius:22px;cursor:pointer;touch-action:pan-y;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;isolation:isolate}
.nuit.n{background:#171413}html.njt::view-transition,html.njf::view-transition{pointer-events:none}html:is(.njt,.njf)::view-transition-old(root){animation:none!important;opacity:1;mix-blend-mode:normal}html:is(.njt,.njf)::view-transition-new(root){animation:njin .82s cubic-bezier(.35,.1,.3,1) both!important;mix-blend-mode:normal}html.njf::view-transition-new(root){animation-duration:.3s!important}html.njt::view-transition-group(njb){animation:none!important;z-index:2}html.njt::view-transition-old(njb){display:none!important}html.njt::view-transition-new(njb){animation:none!important;opacity:1;mix-blend-mode:normal}@keyframes njin{from{opacity:0}}.nuit canvas{display:block;width:100%;height:100%;pointer-events:none}.nuit:focus-visible{outline:2px solid var(--accent,#2f8f6b);outline-offset:3px}
#dknj{position:fixed;z-index:900;width:340px;border-radius:26px;box-shadow:0 18px 50px rgba(0,0,0,.28),0 2px 8px rgba(0,0,0,.14);transform-origin:0 100%;transition:opacity .2s,transform .32s cubic-bezier(.2,.9,.3,1.1)}#dknj .nuit{border-radius:26px;height:190px}#dknj.of{opacity:0;transform:translateX(-10px) scale(.94);pointer-events:none}
@media(prefers-reduced-motion:reduce){#dknj{transition:none}}`;document.head.append(st);
const R=document.documentElement,mq=matchMedia('(prefers-color-scheme: dark)'),dark=()=>R.dataset.theme?R.dataset.theme==='dark':mq.matches;
let can=null;const ok=()=>can??=(()=>{try{const g=document.createElement('canvas').getContext('webgl2');g?.getExtension('WEBGL_lose_context')?.loseContext();return!!g}catch(e){return false}})();
/* le bouton prend la couleur de l'appli, sauf avec le style métal */
function teinte(){if(window.REVLOOK?.get?.()==='metal')return[1,1,1,0];const c=(window.REVLOOK?.get?.()==='vert'?'#0f7a5f':(REVUI.PRESETS[REVUI.get().preset]||REVUI.PRESETS.menthe).c2),v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255),L=v[0]*.3+v[1]*.59+v[2]*.11;return[...v.map(x=>x/L),1]}
/* pose le bouton dans une boîte ; rend null si l'appareil ne sait pas l'afficher */
function mount(box,o={}){
  if(!ok())return null;const b=document.createElement('button');b.type='button';b.className='nuit';b.setAttribute('role','switch');b.setAttribute('aria-label','Mode sombre');if(o.h)b.style.height=o.h+'px';
  const cv=document.createElement('canvas');b.append(cv);box.append(b);
  let g=null,s=dark()?1:0,to=s,raf=0,last=0,drag=null,sq=0,off=false,mine=false;
  const track=()=>Math.min(b.clientWidth*.80,(b.clientHeight-44)*2.332,o.max||420);
  const lab=()=>{b.setAttribute('aria-checked',to===1);b.classList.toggle('n',s>.4)},draw=()=>{g?.draw(s,sq);lab()};
  const init=()=>{if(off)return;try{g??=gl(cv)}catch(e){console.warn('jour/nuit',e.message)}g?.tint(teinte());if(g?.size(track()))draw()};
  /* 3.37 : le bouton et la page changent ensemble, d'un seul geste et sans arrêt. Au toucher, les nouvelles couleurs sont calculées tout de suite (les pages cachées
     attendent), puis la page se fond de l'ancien au nouveau mode pendant que le bouton glisse, vivant, par-dessus. Quand on fait glisser le bouton au doigt,
     la page s'assombrit ou s'éclaircit avec lui, et le changement se fait une fois qu'il est posé. */
  let veil=null,was=false;const TW=(()=>{try{return window.REVFRAME?parent:window}catch(e){return window}})();
  const mkv=()=>{if(veil||REVUI.reduced())return;was=dark();veil=TW.document.createElement('div');const q=b.getBoundingClientRect(),w=q.width,h=q.height,r=Math.min(parseFloat(getComputedStyle(b).borderTopLeftRadius)||22,h/2);let x=q.left+200,y=q.top+200;if(TW!==window&&window.frameElement){const f=frameElement.getBoundingClientRect();x+=f.left;y+=f.top}
    const W=TW.innerWidth+400,H=TW.innerHeight+400;veil.className='njv';veil.style.cssText=`position:fixed;inset:-200px;z-index:2147483000;pointer-events:none;background:${was?'#efe9e4':'#050404'};opacity:0;will-change:opacity`;
    veil.style.clipPath=`path(evenodd,"M0 0H${W}V${H}H0ZM${x+r} ${y}H${x+w-r}A${r} ${r} 0 0 1 ${x+w} ${y+r}V${y+h-r}A${r} ${r} 0 0 1 ${x+w-r} ${y+h}H${x+r}A${r} ${r} 0 0 1 ${x} ${y+h-r}V${y+r}A${r} ${r} 0 0 1 ${x+r} ${y}Z")`;TW.document.body.append(veil)};
  const rmv=()=>{veil?.remove();veil=null},sha=()=>{if(veil)veil.style.opacity=(was?.34:.42)*ss(.12,.92,was?1-s:s)};
  const all=n=>{REVUI.set({mode:n?'sombre':'clair'});try{TW.REVUI?.apply();for(const f of TW.document.querySelectorAll('iframe'))try{if(f.contentWindow!==window&&getComputedStyle(f).visibility!=='hidden')f.contentWindow.REVUI?.apply()}catch(e){}}catch(e){}o.change?.(n)};
  /* pendant le fondu le navigateur ne trouve plus le bouton sous le doigt : on se fie à l'endroit touché */
  const hit=e=>{const q=b.getBoundingClientRect();if(b.contains(e.target)||e.clientX<q.left||e.clientX>q.right||e.clientY<q.top||e.clientY>q.bottom)return;e.preventDefault();e.stopPropagation();go(to!==1)};
  let vt=null;const flow=n=>{const D=document;b.style.viewTransitionName='njb';R.classList.add('njt');let k=false;const st=()=>{if(k||off)return;k=true;last=0;run()};
    const v=vt=D.startViewTransition(()=>all(n));addEventListener('click',hit,true);v.ready.then(st,st);setTimeout(st,700);v.finished.catch(()=>{}).then(()=>{if(vt===v){vt=null;removeEventListener('click',hit,true);b.style.viewTransitionName='';R.classList.remove('njt')}})};
  /* bouton posé : on applique */
  const land=()=>{const n=to===1,m=mine;mine=false;if(!m||dark()===n){rmv();return}
    const D=TW.document,f=()=>{all(n);rmv()};if(REVUI.reduced()){f();return}
    if(D.startViewTransition){D.documentElement.classList.add('njf');const v=D.startViewTransition(f);v.ready.catch(()=>{});v.finished.catch(()=>{}).then(()=>D.documentElement.classList.remove('njf'))}
    else{all(n);const w=veil;veil=null;w?.animate([{opacity:w.style.opacity},{opacity:0}],{duration:300,easing:'ease-out',fill:'forwards'}).finished.then(()=>w.remove())}};
  /* vitesse : départ et arrivée doux, d'un seul geste */
  const sp=()=>{const e=Math.min(1,Math.min(s,1-s)/.17);return 1.3*(.12+.88*Math.sqrt(e))};
  function step(t){raf=0;const dt=Math.max(.001,Math.min(.12,(t-last)/1000||.008));last=t;if(!drag){/* petits pas : même sur un appareil lent, l'éclipse n'est jamais sautée */for(let k=Math.ceil(dt/.004),h=dt/k;k>0&&s!==to;k--){const d=to-s,v=sp()*h;s=Math.abs(d)<=v?to:s+Math.sign(d)*v}}
    sq+=((drag||Math.abs(to-s)>.22?1:0)-sq)*Math.min(1,dt*13);if(s===to&&!drag&&sq<.04)sq=0;draw();sha();if(drag||s!==to||sq)run();else{land();o.done?.()}}
  const run=()=>{if(!raf&&!off){if(!last||performance.now()-last>60)last=performance.now();raf=requestAnimationFrame(step)}};
  function go(n,u=true,dr=false){to=n?1:0;if(u)mine=true;if(REVUI.reduced()){s=to;sq=0;land();draw();o.done?.();return}if(u&&!dr&&dark()!==n&&document.startViewTransition){mine=false;rmv();flow(n);return}if(u&&dark()!==n)mkv();run()}
  b.addEventListener('pointerdown',e=>{if(e.button)return;drag={x:e.clientX,s,m:false};b._d=true});
  b.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(!drag.m){if(Math.abs(dx)<7)return;drag.m=true;mkv();try{b.setPointerCapture(e.pointerId)}catch(x){}}s=cl(drag.s+dx/(track()/2.332*1.09));to=s>.5?1:0;run()});
  const up=e=>{if(!drag)return;const m=drag.m;drag=null;if(m){b._s=performance.now();go(s>.5,true,true)}};b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);
  b.addEventListener('click',e=>{if(b._s&&performance.now()-b._s<300)return;go(to!==1)});
  b.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();go(e.key==='ArrowRight')}});
  for(const n of['touchstart','touchmove'])b.addEventListener(n,e=>{if(n==='touchstart'||drag?.m)e.stopPropagation()},{passive:true});
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();g=null});cv.addEventListener('webglcontextrestored',init);
  /* le mode a été changé ailleurs : le bouton suit */
  const syn=()=>{if(!drag&&!mine&&to!==(dark()?1:0))go(dark(),false)},mo=new MutationObserver(syn);mo.observe(R,{attributes:true,attributeFilter:['data-theme']});mq.addEventListener('change',syn);
  const ro=new ResizeObserver(init);ro.observe(b);addEventListener('revlook',init);
  return{el:b,go,get s(){return s},free(){off=true;vt?.skipTransition();cancelAnimationFrame(raf);rmv();ro.disconnect();mo.disconnect();removeEventListener('revlook',init);mq.removeEventListener('change',syn);g?.free();b.remove()}}}
/* ordi : le bouton soleil de la barre ouvre une petite carte qui bascule toute seule ; elle se referme ensuite */
let pop=null;
function open(btn){
  if(!ok()||REVUI.reduced())return false;if(pop){pop.w.go(!dark());return true}
  const e=document.createElement('div');e.id='dknj';e.className='of';const r=btn.getBoundingClientRect();e.style.left=r.right+14+'px';e.style.bottom=Math.max(14,innerHeight-r.bottom-40)+'px';document.body.append(e);
  let tm=0,hov=false;const close=()=>{if(!pop)return;const w=pop.w;pop=null;clearTimeout(tm);removeEventListener('pointerdown',out,true);removeEventListener('keydown',esc);e.classList.add('of');setTimeout(()=>{w.free();e.remove()},340)};
  const later=()=>{clearTimeout(tm);if(!hov)tm=setTimeout(close,1300)},out=x=>{if(!e.contains(x.target)&&!btn.contains(x.target))close()},esc=x=>{if(x.key==='Escape')close()};
  const w=mount(e,{done:later});if(!w){e.remove();return false}pop={w,close};
  e.onpointerenter=()=>{hov=true;clearTimeout(tm)};e.onpointerleave=()=>{hov=false;later()};addEventListener('pointerdown',out,true);addEventListener('keydown',esc);
  void e.offsetWidth;e.classList.remove('of');setTimeout(()=>w.go(!dark()),260);return true}
window.REVNUIT={gl,BG,ss,ok,mount,open,close:()=>pop?.close()};
})();
