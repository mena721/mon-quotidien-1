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
/* ---- intro en musique : un extrait de la vidéo ou du son choisi par la personne. Il reste sur l'appareil (IndexedDB), rien n'est envoyé.
   L'appli s'ouvre au moment où la musique se calme ; l'extrait commence 4,8 s avant, puis continue derrière l'appli en baissant petit à petit. ---- */
const PRE=4.8,TAIL=8,HOP=.02,KM='rev-intro';
const zdb=()=>new Promise((ok,ko)=>{const r=indexedDB.open('rev-intro',1);r.onupgradeneeded=()=>r.result.createObjectStore('z');r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)});
const ztx=async(m,f)=>{const d=await zdb();return new Promise((ok,ko)=>{const t=d.transaction('z',m),q=f(t.objectStore('z'));t.oncomplete=()=>{d.close();ok(q?.result)};t.onerror=t.onabort=()=>{d.close();ko(t.error)}})};
const meta=()=>{try{return JSON.parse(localStorage.getItem(KM)||'null')}catch(e){return null}},setM=m=>{try{m?localStorage.setItem(KM,JSON.stringify(m)):localStorage.removeItem(KM)}catch(e){}};
/* « playback » : sur iPhone, la musique de l'intro s'entend même quand le téléphone est en silencieux */
const AC=()=>{try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}return new (window.AudioContext||window.webkitAudioContext)()};
/* une vidéo que le navigateur refuse de lire comme un son : on en sort la piste audio (AAC) pour la lui donner seule */
function aac(ab){
  const d=new DataView(ab),S=o=>String.fromCharCode(d.getUint8(o),d.getUint8(o+1),d.getUint8(o+2),d.getUint8(o+3)),kids=(a,b)=>{const o=[];while(a+8<=b){let n=d.getUint32(a),h=8;if(n===1){n=d.getUint32(a+8)*2**32+d.getUint32(a+12);h=16}else if(!n)n=b-a;if(n<h)break;o.push({t:S(a+4),a:a+h,b:Math.min(b,a+n)});a+=n}return o},one=(x,...p)=>{for(const t of p){x=x&&kids(x.a,x.b).find(k=>k.t===t)}return x};
  const mv=kids(0,ab.byteLength).find(k=>k.t==='moov');if(!mv)return null;
  for(const k of kids(mv.a,mv.b).filter(k=>k.t==='trak')){const h=one(k,'mdia','hdlr');if(!h||S(h.a+8)!=='soun')continue;const st=one(k,'mdia','minf','stbl'),g=t=>one(st,t),sd=g('stsd');if(!sd||S(sd.a+12)!=='mp4a')continue;
    /* réglages du codec : le petit bloc 05 dans « esds » */
    let e=-1;for(let i=sd.a+16;i<sd.b-4;i++)if(S(i)==='esds'){e=i+8;break}if(e<0)continue;const len=()=>{let n=0,c;do{c=d.getUint8(e++);n=n<<7|c&127}while(c&128);return n};let cfg=0;
    while(e<sd.b){const t=d.getUint8(e++),n=len();if(t===3){const f=d.getUint8(e+2);e+=3+(f&128?2:0)+(f&64?1+d.getUint8(e+3):0)+(f&32?2:0)}else if(t===4)e+=13;else if(t===5){cfg=d.getUint16(e);break}else e+=n}
    let ob=cfg>>11,sf=cfg>>7&15,cc=cfg>>3&15;if(!cfg||sf===15||!cc)continue;if(ob<1||ob>4)ob=2;
    const z=g('stsz'),c=g('stsc'),o4=g('stco'),o8=g('co64'),o=o4||o8;if(!z||!c||!o)continue;const fx=d.getUint32(z.a+4),N=d.getUint32(z.a+8),nc=d.getUint32(c.a+4),no=d.getUint32(o.a+4),out=[];let i=0,q=0;
    for(let j=0;j<no&&i<N;j++){while(q+1<nc&&d.getUint32(c.a+8+12*(q+1))<=j+1)q++;let p=o4?d.getUint32(o.a+8+4*j):d.getUint32(o.a+8+8*j)*2**32+d.getUint32(o.a+12+8*j);
      for(let m=d.getUint32(c.a+12+12*q);m--&&i<N;i++){const n=fx||d.getUint32(z.a+12+4*i),L=n+7;out.push(new Uint8Array([255,241,(ob-1)<<6|sf<<2|cc>>2,(cc&3)<<6|L>>11,L>>3&255,(L&7)<<5|31,252]),new Uint8Array(ab,p,n));p+=n}}
    if(out.length)return new Blob(out,{type:'audio/aac'})}
  return null}
async function dec(c,file){const ab=await file.arrayBuffer();try{const b=await c.decodeAudioData(ab.slice(0));if(b?.duration)return b}catch(e){}const x=aac(ab);if(!x)throw Error('format');return c.decodeAudioData(await x.arrayBuffer())}
/* son reçu tout prêt (« zik=durée~son ») par un lien personnel ou un collage : jamais dans le site, il reste sur l'appareil de la personne */
let PZ=null;try{localStorage.removeItem('zik-v1')}catch(e){}
function recu(t){const m=/zik=(\d+(?:\.\d+)?)~([\w-]{2000,2000000})/.exec(t||'');if(!m)return false;PZ={lead:+m[1],s:m[2]};return true}
const neuf=()=>!!PZ;
async function prends(){const z=PZ;if(!z)return;PZ=null;
  const c=AC();let b;try{b=await c.decodeAudioData(Uint8Array.from(atob(z.s.replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0)).buffer)}finally{c.close()}
  const f={sr:b.sampleRate,ch:[...Array(b.numberOfChannels)].map((_,i)=>Int16Array.from(b.getChannelData(i),v=>Math.max(-1,Math.min(1,v))*32767)),n:'Ma musique'};await ztx('readwrite',s=>s.put(f,'tout'));await cut(f,z.lead)}
if(location.hash.startsWith('#zik=')){recu(location.hash);history.replaceState(null,'',location.pathname+location.search)}
addEventListener('hashchange',()=>{if(location.hash.startsWith('#zik='))location.reload()});
/* la carte de l'accueil, tant qu'aucune musique n'est choisie */
let fait=false;const non=()=>{try{return localStorage.getItem('rev-intro-non')}catch(e){return 1}};
const carte=()=>fait&&meta()?'<div><b>La musique de l’intro est prête</b><p>L’appli s’ouvrira quand elle se calme.</p></div><div class="bb"><button data-im="non">Fermer</button><button class="go" data-im="voir">Voir l’intro</button></div>'
  :meta()||non()?'':'<div><b>Mets ta musique dans l’intro</b><p role="status">Choisis ta vidéo une seule fois, l’appli prend le bon passage. Rien n’est envoyé.</p></div><div class="bb"><button data-im="non">Plus tard</button><button data-im="col">Coller</button><button class="go" data-im="ch">Choisir ma vidéo</button></div>';
document.addEventListener('click',e=>{const k=e.target.closest?.('[data-im]')?.dataset.im;if(!k)return;const B=e.target.closest('.bnt');
  if(k==='voir'){location.reload();return}if(k==='non'){fait=false;try{localStorage.setItem('rev-intro-non',1)}catch(x){}B.innerHTML='';B.style.display='none';return}
  if(k==='col'){const p=B.querySelector('p');navigator.clipboard.readText().then(async t=>{if(!recu(t)){p.textContent='Il n’y a pas de son copié. Touche d’abord « Copier » sur la page de ton son.';return}await prends();fait=true;B.innerHTML=carte()}).catch(()=>{p.textContent='Le collage a été refusé. Réessaie et accepte « Coller ».'});return}
  let i=document.getElementById('imf');if(!i){i=document.createElement('input');i.type='file';i.id='imf';i.accept='video/*,audio/*';i.style.cssText='position:fixed;left:-99px;width:1px;opacity:0';document.body.append(i)}
  i.onchange=async()=>{const f=i.files?.[0];if(!f)return;const p=B.querySelector('p');p.textContent='Un instant, je prépare la musique…';try{await choose(f);fait=true;B.innerHTML=carte()}catch(x){p.textContent=err(x)}i.value=''};i.click()});
const err=x=>x.message==='court'?'Ce son est trop court, il faut au moins 3 secondes.':x.name==='QuotaExceededError'?'Pas assez de place sur l’appareil.':'Impossible de lire le son de ce fichier sur cet appareil. Essaie un autre fichier, par exemple un mp3.';
/* graves seuls : c'est eux qui portent le rythme et qui disparaissent quand ça se calme */
async function low(buf){const O=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,buf.length,buf.sampleRate),s=O.createBufferSource();s.buffer=buf;let n=s;for(let i=0;i<2;i++){const f=O.createBiquadFilter();f.type='lowpass';f.frequency.value=150;n.connect(f);n=f}n.connect(O.destination);s.start();
  const d=(await O.startRendering()).getChannelData(0),h=Math.round(buf.sampleRate*HOP),e=new Float32Array(Math.floor(d.length/h));for(let i=0;i<e.length;i++){let a=0;for(let k=i*h;k<(i+1)*h;k++)a+=d[k]*d[k];e[i]=Math.sqrt(a/h)}return e}
/* le moment où ça se calme : la plus forte chute des graves après un passage plein */
function calm(e){const n=e.length,D=Float32Array.from(e,v=>20*Math.log10(v+1e-4)),S=new Float64Array(n+1);for(let i=0;i<n;i++)S[i+1]=S[i]+D[i];const m=(a,b)=>(S[b]-S[a])/(b-a),A=Math.round(2.4/HOP),B=Math.round(.8/HOP),i0=Math.min(Math.round(PRE/HOP),Math.floor(n*.5));let top=-99;for(let i=A;i<n;i+=10)top=Math.max(top,m(i-A,i));
  let best=0,at=-1;for(let i=Math.max(A,i0);i<n-B;i++){const p=m(i-A,i);if(p<top-9)continue;const g=p-m(i,i+B);if(g>best){best=g;at=i}}
  /* puis l'instant exact de la chute, tout près */
  if(at>0){let g=-99,q=at;for(let i=Math.max(4,at-15);i<Math.min(n-4,at+15);i++){const v=m(i-4,i)-m(i,i+4);if(v>g){g=v;q=i}}at=q}
  return best>8?at*HOP:Math.min(n*HOP*.9,Math.max(PRE,n*HOP*.5))}
/* le son entier (60 s autour du moment choisi) est gardé pour pouvoir changer d'avis, et l'extrait à part pour s'ouvrir vite */
async function choose(file){const c=AC();let b;try{b=await dec(c,file)}finally{c.close()}if(!b||b.duration<3)throw Error('court');
  const at=calm(await low(b)),sr=b.sampleRate,a=Math.floor(Math.max(0,Math.min(at-45,b.duration-60))*sr),n=Math.min(b.length-a,60*sr),ch=[...Array(Math.min(2,b.numberOfChannels))].map((_,i)=>Int16Array.from(b.getChannelData(i).subarray(a,a+n),v=>Math.max(-1,Math.min(1,v))*32767));
  const f={sr,ch,n:file.name.replace(/\.[^.]+$/,'').slice(0,40)};await ztx('readwrite',s=>s.put(f,'tout'));return cut(f,at-a/sr)}
const toBuf=(c,r)=>{const b=c.createBuffer(r.ch.length,r.ch[0].length,r.sr);r.ch.forEach((d,i)=>{const o=b.getChannelData(i);for(let k=0;k<d.length;k++)o[k]=d[k]/32767});return b};
async function cut(f,at){const L=f.ch[0].length/f.sr;at=Math.max(1.5,Math.min(L-.1,at));const s=Math.max(0,at-PRE),z=Math.min(L,at+TAIL),r={sr:f.sr,ch:f.ch.map(d=>d.slice(Math.floor(s*f.sr),Math.floor(z*f.sr))),lead:at-s};
  const O=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,f.sr),e=await low(toBuf(O,r)),m=Math.max(...e,1e-4);r.env=Float32Array.from(e,v=>v/m);await ztx('readwrite',o=>o.put(r,'extrait'));const M={on:true,at,len:L,n:f.n};setM(M);return M}
function play(c,r){const s=c.createBufferSource(),g=c.createGain(),t=c.currentTime+.02,L=r.ch[0].length/r.sr;s.buffer=toBuf(c,r);s.connect(g).connect(c.destination);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.95,t+.05);
  /* après l'ouverture : le volume descend sans à-coup jusqu'à la fin */
  const f=Math.min(r.lead,L-.2),D=L-f-.02,K=Float32Array.from({length:128},(_,i)=>.95*(1-i/127)**1.7);g.gain.setValueCurveAtTime(K,t+f,D);s.start(t);
  /* on quitte l'appli : la musique ne reste pas seule */
  const ch=()=>{if(document.hidden)me.stop(.12)};document.addEventListener('visibilitychange',ch);
  s.onended=()=>{document.removeEventListener('visibilitychange',ch);c.close().catch(()=>{})};
  const me={stop(k=.07){try{const n=c.currentTime,v=g.gain.value;g.gain.cancelScheduledValues(0);g.gain.setValueAtTime(v,n);g.gain.setTargetAtTime(0,n,k);s.stop(n+k*6)}catch(e){}}};return me}
/* la partie « Intro » de la feuille Musique */
let ess=null;
function ui(B){let msg='',busy=false;const hm=t=>String(Math.floor(t/60))+':'+(t%60).toFixed(1).padStart(4,'0').replace('.',',');
  const draw=()=>{const m=meta();B.innerHTML=`<h3 style="font-size:1.1rem;margin:1.4rem .2rem .5rem">Musique de l’intro</h3>`+(m?`<div class="snr"><button class="snb" data-i="on" role="switch" aria-checked="${m.on}"><span><b>${m.on?'Activée':'Coupée'}</b><small>L’appli s’ouvre quand la musique se calme</small></span></button><button class="snx" data-i="del" aria-label="Enlever la musique de l’intro">×</button></div>
    <label style="display:block;margin:.8rem .2rem 0">Moment où l’appli s’ouvre : <b class="iv">${hm(m.at)}</b><input type="range" min="1.5" max="${(m.len-.1).toFixed(2)}" step=".05" value="${m.at}" style="width:100%;min-height:2.75rem"></label><div class="snr" style="margin:.3rem 0 .7rem"><button class="snb" data-i="ec" style="justify-content:center"><b>Écouter</b></button><button class="snb" data-i="re" style="justify-content:center"><b>Voir l’intro</b></button></div>`:'')+
    `<button class="snb" data-i="col" style="justify-content:center;width:100%;margin:0 0 .55rem"><b>Coller</b></button><label class="sna">${busy?'Un instant…':m?'Changer de vidéo ou de musique':'Choisir une vidéo ou une musique'}<input type="file" accept="video/*,audio/*" ${busy?'disabled':''}></label><p class="snp" role="status">${msg||(m?'':'L’appli trouve toute seule le moment où ça se calme. ')+'Le son reste sur cet appareil.'}</p>`};draw();
  const hear=async()=>{ess?.stop();const c=AC();c.resume();const r=await ztx('readonly',s=>s.get('extrait'));if(r)ess=play(c,r)};
  B.oninput=e=>{if(e.target.type==='range')B.querySelector('.iv').textContent=hm(+e.target.value)};
  B.onchange=async e=>{if(e.target.type==='range'){const f=await ztx('readonly',s=>s.get('tout'));if(f){await cut(f,+e.target.value);hear()}return}
    const f=e.target.files?.[0];if(!f)return;busy=true;msg='';draw();try{const m=await choose(f);msg=`C’est prêt : l’appli s’ouvrira à ${hm(m.at)}. Tu peux décaler ce moment avec le curseur.`}catch(x){msg=err(x)}busy=false;draw()};
  B.onclick=async e=>{const k=e.target.closest('[data-i]')?.dataset.i;if(k==='on'){const m=meta();setM({...m,on:!m.on});draw()}else if(k==='ec')hear();else if(k==='col')navigator.clipboard.readText().then(async t=>{if(recu(t)){await prends();msg='C’est installé. Touche « Voir l’intro ».'}else msg='Il n’y a pas de son copié. Touche d’abord « Copier » sur la page de ton son.';draw()}).catch(()=>{msg='Le collage a été refusé. Réessaie et accepte « Coller ».';draw()});else if(k==='re'){const m=meta();setM({...m,on:true});location.reload()}else if(k==='del'){ess?.stop();setM(null);msg='';draw();ztx('readwrite',s=>s.clear()).catch(()=>{})}}}
/* au démarrage : prête l'extrait, puis attend l'accord du navigateur (souvent un toucher) */
const Zk={done:true,ask:false,r:null,c:null};
if(R.classList.contains('dk-boot')&&(meta()?.on||neuf())){Zk.done=false;(async()=>{try{await prends().catch(e=>console.warn('son',e));if(!meta()?.on)throw 0;const r=await ztx('readonly',s=>s.get('extrait'));if(!r)throw 0;const c=Zk.c=AC();c.resume().catch(()=>{});for(let i=0;i<6&&c.state!=='running';i++)await new Promise(k=>setTimeout(k,50));Zk.r=r;if(c.state==='running')Zk.done=true;else Zk.ask=true}catch(e){Zk.r=null;Zk.done=true}})();setTimeout(()=>{if(!Zk.r)Zk.done=true},4000)}
const SG=new Float32Array(24),WI=new Float32Array(6);
/* une image : t en secondes depuis le début, x = force du verre */
function frame(t,x=1,m=null){const {g,cv,u}=G,r=cv.isConnected?cv.getBoundingClientRect():{left:0,top:0,width:1};WI.fill(0);
  TR.forEach((T,i)=>{const v=eo((t-.05-i*.13)/.62)*T.L,wob=t>.6?1+.09*Math.exp(-(t-.6)*4.5)*Math.sin((t-.6)*17-i*.9):1;for(const [j,l,d] of T.s){const f=cl((v-l)/d);if(f<=0)continue;SG.set(PR[j](f),j*4);WI[j]=(1.6+.5*(1-v/T.L))*wob*(1+.07*(m?m.e:0))}});
  /* le point tombe comme une goutte et rebondit */
  const q=((m?m.d:t)-.42)/.62;let dx=25,dy=q<=0?-9:6.1-15*Math.exp(-q*4.6)*Math.cos(q*8.5),dr=q<=0?0:2.35*eo(q*2.6);
  if(m?.w>0){dx=16;dy=15+Math.sin(m.a*2.2)*.5;dr=3.6*m.w}
  g.viewport(0,0,cv.width,cv.height);g.uniform4fv(u.S,SG);g.uniform1fv(u.W,WI);g.uniform3f(u.D,dx,dy,dr);g.uniform2f(u.C,cv.width,cv.height);g.uniform2f(u.O,r.left,r.top);g.uniform2f(u.V,innerWidth,innerHeight);g.uniform1f(u.Z,r.width/cv.width);g.uniform1f(u.K,cv.width/G.cu);g.uniform1f(u.Q,m?m.q:t);g.uniform1f(u.X,x);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.TRIANGLES,0,3)}
const st=document.createElement('style');st.textContent=`#dkspl.vr{background:none!important;color:light-dark(#1d1815,#fff);-webkit-mask:none;mask:none;border-radius:0;inset:0;overflow:hidden}html[data-theme=dark] #dkspl.vr{color:#fff}html[data-theme=light] #dkspl.vr{color:#1d1815}#dkspl.vr .vf{position:absolute;inset:0;background:var(--vf) center/cover no-repeat}
#dkspl.vr .m{position:relative;gap:0}#dkspl.vr .lo,#dkspl.vr.tel .lo{width:var(--lo);height:var(--lo);position:relative}#dkspl.vr canvas{position:absolute;left:50%;top:50%;width:var(--cw);height:var(--cw);margin:calc(var(--cw)/-2) 0 0 calc(var(--cw)/-2)}
#dkspl.vr .ser{font:600 clamp(1.15rem,2.2vw,1.5rem)/1.2 Geist,system-ui,sans-serif!important;letter-spacing:-.02em;color:inherit!important;margin-top:.2rem;opacity:0;animation:none!important}#dkspl.vr .ask{position:absolute;left:0;right:0;top:calc(50% + var(--lo)*.42);text-align:center;font:600 1.1rem/1.3 Geist,system-ui,sans-serif;transition:opacity .25s}#dkspl.vr.dem{cursor:pointer}
#dkspl.vr.rond{-webkit-mask:radial-gradient(circle at var(--x) var(--y),transparent calc(var(--r) - .8px),#000 var(--r));mask:radial-gradient(circle at var(--x) var(--y),transparent calc(var(--r) - .8px),#000 var(--r))}`;document.head.append(st);
/* remplace l'intro de la bêta ; « faux » si l'appareil ne sait pas faire */
function run({INTRO,anim,later}){
  if(failed||!G)return false;const {cv,mob,n}=G,lg=R.classList.contains('lg'),s=document.createElement('div');s.id='dkspl';s.className='wait vr'+(mob?' tel':'');
  const lo=mob?Math.min(210,innerWidth*.5):Math.min(270,innerHeight*.36),cw=lo*1.7,dp=Math.min(mob?2:1.5,devicePixelRatio||1);G.cu=1.7*27;cv.width=cv.height=Math.round(cw*dp);
  s.style.cssText=`visibility:visible;--lo:${lo}px;--cw:${cw}px;--vf:linear-gradient(${n?'rgb(0 0 0/.22),rgb(0 0 0/.22)':'rgb(255 255 255/.1),rgb(255 255 255/.1)'}) center/cover no-repeat,url("${G.url}")`;
  s.innerHTML='<div class="vf"></div><div class="m"><div class="lo"></div><span class="ser">Mes révisions</span></div>';const q=k=>s.querySelector(k);q('.lo').append(cv);document.body.append(s);
  let end=false,raf=0;const fin=()=>{if(end)return;end=true;cancelAnimationFrame(raf);s.remove();G.g.getExtension('WEBGL_lose_context')?.loseContext()};
  /* toucher l'écran passe l'intro ; tant qu'elle attend un toucher pour lancer la musique, c'est ce toucher qui la lance */
  let son=null,wa=0;s.addEventListener('pointerdown',()=>{if(Zk.ask)return;son?.stop(.9);const l=!!son;fin();if(l)REVA.stop()});
  const lance=async v=>{if(!Zk.ask)return;const a=s.querySelector('.ask');if(a)a.style.opacity=0;clearTimeout(tq);if(v)try{await Promise.race([Zk.c.resume(),new Promise(k=>setTimeout(k,600))])}catch(e){}if(Zk.c.state!=='running'){Zk.r=null;Zk.c.close().catch(()=>{})}Zk.ask=false;Zk.done=true};let tq=0;
  s.addEventListener('click',()=>lance(true));
  const pret=()=>{if(!(ready||failed))return false;if(Zk.ask&&!failed){if(!wa){wa=performance.now();s.classList.add('dem');const a=document.createElement('div');a.className='ask';a.textContent='Touche pour commencer';s.append(a);tq=setTimeout(()=>lance(false),8000);
      const w=()=>{if(end||!Zk.ask)return;const a=(performance.now()-wa)/1000;frame(0,1,{d:0,q:a*.35-.6,e:0,w:eo(a/.5),a});requestAnimationFrame(w)};w()}return null}
    if(!Zk.done)return null;if(Zk.r&&!failed)REVINTRO.lead=Math.round(Zk.r.lead*1000);return true};
  REVA.intro(()=>{if(end)return;
    if(failed){fin();return}s.classList.remove('wait');window.REVSPL=performance.now();let t0=0,x=1,out=0,nf=0;const Z=Zk.r,LD=Z?Z.lead:0;if(Z){INTRO=REVINTRO.lead;son=play(Zk.c,Z);s.querySelector('.ask')?.remove();s.classList.remove('dem')}
    let me=0;const loop=a=>{if(end)return;t0=t0||a;const t=(a-t0)/1000;if(++nf===9&&t>.2){cv.width=cv.height=Math.round(cv.width*.6)}if(out)x=1-ei((a-out)/360);if(Z){/* le logo se dessine sur la première partie, le point tombe un temps et demi avant le calme, et le verre bat avec les graves */
      const k=cl(t/(LD*.7)),e=Z.env[Math.floor(t/.02)]||0;me+=(e-me)*(e>me?.5:.14);frame(.05+.94*(1-(1-k)**.45),x*(1+.22*me),{d:t-(LD-1.25)+.42,q:.62+(t-LD+.5)*.6,e:me,w:wa?1-eo(t/.45):0,a:(performance.now()-wa)/1000})}else frame(t,x);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
    anim(q('.ser'),[{opacity:0,transform:'translateY(10px)'},{opacity:.92,transform:'none'}],{duration:420,delay:Z?LD*620:430,easing:'cubic-bezier(.2,.8,.2,1)',fill:'forwards'});
    setTimeout(()=>{if(end)return;s.style.pointerEvents='none';anim(q('.ser'),[{opacity:.92},{opacity:0,transform:'translateY(-6px)'}],{duration:200,easing:'ease-in',fill:'forwards'})},INTRO-(mob?120:380));
    if(mob)setTimeout(()=>{if(end)return;out=performance.now();anim(q('.lo'),[{transform:'none',opacity:1},{transform:'scale(1.55)',opacity:0}],{duration:430,easing:'cubic-bezier(.35,0,.3,1)',fill:'forwards'});
      if(lg)anim(q('.vf'),[{opacity:1},{opacity:0}],{duration:340,easing:'ease-out',fill:'forwards'});else anim(q('.vf'),[{transform:'none'},{transform:'translateY(-102%)'}],{duration:540,easing:'cubic-bezier(.6,.02,.2,1)',fill:'forwards'});setTimeout(fin,600)},INTRO);
    else setTimeout(()=>{if(end)return;const b=document.querySelector('#dkbar .lg svg'),L=q('.lo'),a=L.getBoundingClientRect(),z=b.getBoundingClientRect(),X=z.left+z.width/2,Y=z.top+z.height/2;b.style.opacity=0;
      s.style.setProperty('--x',X+'px');s.style.setProperty('--y',Y+'px');s.style.setProperty('--R',Math.hypot(innerWidth-X,innerHeight-Y)+20+'px');
      const f=anim(L,[{transform:'none'},{transform:`translate(${X-a.left-a.width/2}px,${Y-a.top-a.height/2}px) scale(${z.width*.86/a.width})`}],{duration:520,easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'});
      setTimeout(()=>{if(lg)anim(q('.vf'),[{opacity:1},{opacity:0}],{duration:360,easing:'ease-out',fill:'forwards'});else{s.classList.add('rond');void s.offsetWidth;s.classList.add('op')}},lg?300:500);
      const la=()=>{b.style.opacity='';anim(b,[{opacity:0},{opacity:1}],{duration:180,easing:'ease-out'});anim(L,[{opacity:1},{opacity:0}],{duration:200,easing:'ease-out',fill:'forwards'});setTimeout(fin,lg?260:1000)};f?f.onfinish=la:la();setTimeout(()=>b.style.opacity='',900)},INTRO-420)},pret);
  return true}
if(R.classList.contains('dk-boot'))prep();
window.REVINTRO={run,ui,carte,aac,lead:0,choose};
})();
