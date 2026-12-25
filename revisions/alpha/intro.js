/* Intro en verre (alpha) : une goutte de verre s'ouvre en tuile sur le fond du style choisi, qu'elle déforme vraiment sur ses bords
   (réfraction calculée pour chaque pixel, reflets), sans flou. Le logo s'y dessine d'un trait net, puis la tuile grandit et se dissout sur
   l'accueil ; sur ordinateur, le logo va se poser dans la barre. Sans WebGL 2, l'intro de la bêta prend le relais. */
(function(){
if(window.REVFRAME)return;
const BASE=new URL('./',document.currentScript.src).href,R=document.documentElement;
const VS='#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`#version 300 es
precision highp float;
uniform sampler2D T;uniform vec3 B;uniform vec2 C,O,V,I;uniform float K,Z,N,Q,X;out vec4 o;
/* B demi-largeur, demi-hauteur et arrondi de la tuile ; C taille du dessin (px), O coin à l'écran, V écran, I image, K px par unité, Z échelle, N nuit, Q reflet, X force */
float sd(vec2 p){vec2 q=abs(p)-(B.xy-B.z),m=max(q,0.);return pow(pow(m.x,2.5)+pow(m.y,2.5),.4)+min(max(q.x,q.y),0.)-B.z;}
vec3 bg(vec2 s){float r=max(V.x/I.x,V.y/I.y);vec2 u=(s-V*.5)/(I*r)+.5;vec3 c=texture(T,clamp(u,.002,.998)).rgb;return mix(c,vec3(1.-N),mix(.10,.22,N));}
void main(){vec2 f=vec2(gl_FragCoord.x,C.y-gl_FragCoord.y),p=(f-C*.5)/K,s=O+f*Z;float d=sd(p),aa=.75/K;
 float w1=max(0.,sd(p-vec2(0.,1.6))),w2=max(0.,sd(p-vec2(0.,.4)));float sh=(exp(-w1*w1*.045)*mix(.11,.34,N)+exp(-w2*w2*1.2)*mix(.07,.16,N))*X;
 if(d>aa){o=vec4(0.,0.,0.,sh);return;}
 vec2 e=vec2(.05,0.),g=vec2(sd(p+e.xy)-sd(p-e.xy),sd(p+e.yx)-sd(p-e.yx));g/=max(length(g),1e-4);
 /* le bord est une lentille : il replie le fond vers l'intérieur ; le centre reste clair et grossit à peine */
 float W=min(4.6,B.x*.62),t=clamp(-d/W,0.,1.),c1=1.-t,h=c1*c1*c1;vec2 k=(-g*h*9.5-p*.09)*K*Z*X;
 vec3 c=vec3(bg(s+k*.93).r,bg(s+k).g,bg(s+k*1.07).b);
 c=mix(c,vec3(1.),mix(.20,.07,N))+(1.-smoothstep(-B.y,B.y,p.y))*mix(.07,.05,N);
 vec2 l=normalize(vec2(-.62,-.78)+vec2(cos(Q*1.6),sin(Q*1.6))*.22);float a1=max(0.,dot(g,l)),a2=max(0.,-dot(g,l));
 float ri=exp(-pow((d+.16)*7.,2.)),gl=exp(-pow((d+.2)*.95,2.));
 c+=ri*(.07+pow(a1,1.6)*.95+pow(a2,2.2)*.62);c+=gl*(pow(a1,3.)*.24+pow(a2,3.)*.15);
 c-=exp(-pow((d+1.15)*1.5,2.))*mix(.09,.05,N)*(1.-a1);
 float b=p.x*.86+p.y*.5-(Q-.5)*46.;c+=exp(-b*b*.055)*mix(.22,.16,N);
 float m=smoothstep(aa,-aa,d);o=vec4(clamp(c,0.,1.)*m,mix(sh,1.,m));}`;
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
      G.u={};for(const k of ['B','C','O','V','I','K','Z','N','Q','X'])G.u[k]=g.getUniformLocation(P,k);g.uniform2f(G.u.I,im.naturalWidth,im.naturalHeight);g.uniform1f(G.u.N,n?1:0);ready=true;frame({w:1,h:1,r:1,q:-1,x:1});g.finish()},()=>{failed=true})};fin()}
/* ---- intro en musique : un extrait de la vidéo ou du son choisi par la personne. Il reste sur l'appareil (IndexedDB), rien n'est envoyé.
   L'appli s'ouvre au moment où la musique se calme ; l'intro joue la mesure juste avant (2,4 s), puis continue derrière l'appli en baissant petit à petit. ---- */
const PRE=4.8,VU=2.4,TAIL=8,HOP=.02,KM='rev-intro';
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
function play(c,r){const s=c.createBufferSource(),g=c.createGain(),t=c.currentTime+.02,L=r.ch[0].length/r.sr-(r.off||0);s.buffer=r.buf||toBuf(c,r);s.connect(g).connect(c.destination);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.95*(1-(r.p0||0))**1.7,t+(r.p0===undefined?.05:.28));
  /* après l'ouverture : le volume descend sans à-coup jusqu'à la fin */
  const f=Math.max(.3,Math.min(r.lead,L-.2)),D=L-f-.02,p0=r.p0||0,K=Float32Array.from({length:128},(_,i)=>.95*(1-p0-(1-p0)*i/127)**1.7);g.gain.setValueCurveAtTime(K,t+f,D);s.start(t,r.off||0);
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
  const hear=async()=>{ess?.stop();const c=AC();c.resume();const r=await ztx('readonly',s=>s.get('extrait'));if(r){r.off=Math.max(0,r.lead-VU);r.lead-=r.off;ess=play(c,r)}};
  B.oninput=e=>{if(e.target.type==='range')B.querySelector('.iv').textContent=hm(+e.target.value)};
  B.onchange=async e=>{if(e.target.type==='range'){const f=await ztx('readonly',s=>s.get('tout'));if(f){await cut(f,+e.target.value);hear()}return}
    const f=e.target.files?.[0];if(!f)return;busy=true;msg='';draw();try{const m=await choose(f);msg=`C’est prêt : l’appli s’ouvrira à ${hm(m.at)}. Tu peux décaler ce moment avec le curseur.`}catch(x){msg=err(x)}busy=false;draw()};
  B.onclick=async e=>{const k=e.target.closest('[data-i]')?.dataset.i;if(k==='on'){const m=meta();setM({...m,on:!m.on});draw()}else if(k==='ec')hear();else if(k==='col')navigator.clipboard.readText().then(async t=>{if(recu(t)){await prends();msg='C’est installé. Touche « Voir l’intro ».'}else msg='Il n’y a pas de son copié. Touche d’abord « Copier » sur la page de ton son.';draw()}).catch(()=>{msg='Le collage a été refusé. Réessaie et accepte « Coller ».';draw()});else if(k==='re'){const m=meta();setM({...m,on:true});location.reload()}else if(k==='del'){ess?.stop();setM(null);msg='';draw();ztx('readwrite',s=>s.clear()).catch(()=>{})}}}
/* au démarrage : prête l'extrait, et regarde si le navigateur accepte le son tout de suite */
const Zk={done:true,mute:false,r:null,c:null};
if(R.classList.contains('dk-boot')&&(meta()?.on||neuf())){Zk.done=false;(async()=>{try{await prends().catch(e=>console.warn('son',e));if(!meta()?.on)throw 0;const r=await ztx('readonly',s=>s.get('extrait'));if(!r)throw 0;r.off=Math.max(0,r.lead-VU);r.lead-=r.off;const c=Zk.c=AC();c.resume().catch(()=>{});for(let i=0;i<6&&c.state!=='running';i++)await new Promise(k=>setTimeout(k,50));r.buf=toBuf(c,r);Zk.r=r;Zk.mute=c.state!=='running';Zk.done=true}catch(e){Zk.r=null;Zk.done=true}})();setTimeout(()=>{if(!Zk.r)Zk.done=true},4000)}
/* une image : tuile de demi-côtés w et h, arrondi r, reflet q, force du verre x */
let BR=null;function frame(m){const {g,cv,u}=G,r=BR||{left:0,top:0,width:1};
  g.viewport(0,0,cv.width,cv.height);g.uniform3f(u.B,Math.max(.4,m.w),Math.max(.4,m.h),Math.max(.4,Math.min(m.r,m.w,m.h)));g.uniform2f(u.C,cv.width,cv.height);g.uniform2f(u.O,r.left,r.top);g.uniform2f(u.V,innerWidth,innerHeight);g.uniform1f(u.Z,r.width/cv.width);g.uniform1f(u.K,cv.width/G.cu);g.uniform1f(u.Q,m.q);g.uniform1f(u.X,m.x);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.TRIANGLES,0,3)}
/* ressort : de 0 à 1, un seul petit dépassement */
const rs=(t,w=11,z=.62)=>{if(t<=0)return 0;const d=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*t)*(Math.cos(d*t)+z*w/d*Math.sin(d*t))};
const LG='<svg class="gy" viewBox="0 0 32 32" aria-hidden="true"><path pathLength="1" d="M7 24V9"/><path pathLength="1" d="M7 24c3-3 6.5-3 9 0V9c-2.5-3-6-3-9 0"/><path pathLength="1" d="M16 24c2.5-3 6-3 9 0V12"/><circle cx="25" cy="6.5" r="2.3"/></svg>';
const st=document.createElement('style');st.textContent=`#dkspl.vr{background:none!important;color:light-dark(#1d1815,#fff);-webkit-mask:none;mask:none;border-radius:0;inset:0;overflow:hidden}html[data-theme=dark] #dkspl.vr{color:#fff}html[data-theme=light] #dkspl.vr{color:#1d1815}#dkspl.vr .vf{position:absolute;inset:0;background:var(--vf) center/cover no-repeat}
#dkspl.vr .m{position:relative;gap:0}#dkspl.vr .lo,#dkspl.vr.tel .lo{width:var(--lo);height:var(--lo);position:relative}#dkspl.vr canvas{position:absolute;left:50%;top:50%;width:var(--cw);height:var(--cw);margin:calc(var(--cw)/-2) 0 0 calc(var(--cw)/-2)}
#dkspl.vr .ser{font:600 clamp(1.15rem,2.2vw,1.5rem)/1.2 Geist,system-ui,sans-serif!important;letter-spacing:-.02em;color:inherit!important;margin-top:.2rem;opacity:0;animation:none!important}#dkspl.vr .gy{position:absolute;inset:0;margin:auto;width:47%;height:47%;overflow:visible;fill:none;stroke:currentColor;stroke-width:2.3!important;stroke-linecap:round;stroke-linejoin:round}#dkspl.vr .gy path{stroke-dasharray:1 2;stroke-dashoffset:1;opacity:0;animation:none!important}#dkspl.vr .gy circle{fill:#ff8a4c;stroke:none;transform-box:fill-box;transform-origin:center;transform:scale(0);animation:none!important}#dkspl.vr canvas{will-change:transform,opacity;transform:scale(0)}#dkspl.vr .lu{position:absolute;inset:0;margin:auto;width:calc(var(--cw)*.476);height:calc(var(--cw)*.476);border-radius:29%;overflow:hidden}#dkspl.vr .lu i{position:absolute;inset:-10% auto -10% 0;width:62%;background:linear-gradient(90deg,transparent,rgb(255 255 255/.34),transparent);transform:translateX(-130%);will-change:transform}#dkspl.vr .lo{will-change:transform}#dkspl.vr .vf{will-change:opacity}`;document.head.append(st);
/* remplace l'intro de la bêta ; « faux » si l'appareil ne sait pas faire */
function run({INTRO,anim,later}){
  if(failed||!G)return false;const {cv,mob,n}=G,lg=R.classList.contains('lg'),s=document.createElement('div');s.id='dkspl';s.className='wait vr'+(mob?' tel':'');
  const lo=mob?Math.min(196,innerWidth*.48):Math.min(216,innerHeight*.3),cw=lo*1.7,dp=Math.min(2,devicePixelRatio||1);G.cu=1.7*27;cv.width=cv.height=Math.round(cw*dp);
  s.style.cssText=`visibility:visible;--lo:${lo}px;--cw:${cw}px;--vf:linear-gradient(${n?'rgb(0 0 0/.22),rgb(0 0 0/.22)':'rgb(255 255 255/.1),rgb(255 255 255/.1)'}) center/cover no-repeat,url("${G.url}")`;
  s.innerHTML='<div class="vf"></div><div class="m"><div class="lo"></div><span class="ser">Mes révisions</span></div>';const q=k=>s.querySelector(k);q('.lo').append(cv);q('.lo').insertAdjacentHTML('beforeend','<span class="lu"><i></i></span>'+LG);document.body.append(s);const mes=()=>{const b=q('.lo').getBoundingClientRect();BR={left:b.left+(b.width-cw)/2,top:b.top+(b.height-cw)/2,width:cw}};mes();
  let end=false;const fin=()=>{if(end)return;end=true;s.remove();G.g.getExtension('WEBGL_lose_context')?.loseContext()};
  /* toucher l'écran passe l'intro */
  let son=null;s.addEventListener('pointerdown',()=>{if(Zk.mute)return;son?.stop(.9);const l=!!son;fin();if(l)REVA.stop()});
  /* la tuile est dessinée une seule fois, avant le départ : pendant l'intro, plus rien n'est recalculé, tout est déplacé par la carte graphique */
  let fait=false;const pret=()=>{if(!(ready||failed))return false;if(!fait&&!failed){fait=true;mes();frame({w:11,h:11,r:6.4,q:-2,x:1});G.g.flush();return false}if(!Zk.done)return null;if(Zk.r&&!Zk.mute&&!failed)REVINTRO.lead=Math.round(Zk.r.lead*1000);return true};
  /* son bloqué par le navigateur : l'intro part quand même, et la musique la rejoint au premier geste, là où elle en serait */
  const rejoint=()=>{const c=Zk.c,z=Zk.r,I=INTRO/1000,el=()=>(performance.now()-REVSPL)/1000,E=['click','touchend','keydown'];let ok=false;const off=()=>E.forEach(n=>removeEventListener(n,go,true));
    const go=()=>{c.resume().then(()=>{if(ok)return;ok=true;off();Zk.mute=false;const t=el(),P=z.off+z.lead,q=Math.max(0,P-I+t);if(t>I+6){c.close();return}son=play(c,{...z,off:q,lead:Math.max(0,P-q),p0:Math.max(0,(t-I)/TAIL)})}).catch(()=>{})};
    E.forEach(n=>addEventListener(n,go,true));setTimeout(()=>{if(!ok){ok=true;off();Zk.mute=false;c.close().catch(()=>{})}},INTRO+6000)};
  REVA.intro(()=>{if(end)return;
    if(failed){fin();return}s.classList.remove('wait');window.REVSPL=performance.now();const Z=Zk.mute?null:Zk.r;if(Zk.mute)rejoint();if(Z){INTRO=REVINTRO.lead;son=play(Zk.c,Z);}
    const I=INTRO/1000,S=(k,f,o)=>q('.gy').querySelectorAll('path')[k].animate(f,{fill:'forwards',...o}),D0=Z?260:150,DU=Z?900:430,mv=(e,f,o)=>e.animate(f,{fill:'forwards',...o});
    /* la goutte s'étire et devient une tuile de verre (ressort calculé d'avance) ; une lumière la traverse une fois le logo dessiné */
    const n=54,KF=[...Array(n+1)].map((_,i)=>{const t=i*.9/n;return{transform:i===n?'none':`scale(${Math.max(.02,rs(t,12.5,.66)).toFixed(4)},${Math.max(.02,rs(t-.035,12.5,.6)).toFixed(4)})`}});mv(cv,KF,{duration:900});
    mv(q('.lu i'),[{transform:'translateX(-130%) skewX(-24deg)'},{transform:'translateX(230%) skewX(-24deg)'}],{duration:620,delay:INTRO-700,easing:'cubic-bezier(.4,0,.4,1)'});
    /* avec la musique, la tuile bat avec les graves */
    if(Z){let me=0;const B=[],N=Math.floor((INTRO-200)/40);for(let i=0;i<=N;i++){const e=Z.env[Math.floor((i*.04+Z.off)/.02)]||0;me+=(e-me)*(e>me?.6:.22);B.push({transform:`scale(${(1+.024*me*(1-ei((i-N+5)/5))).toFixed(4)})`})}mv(q('.lo'),B,{duration:N*40})}
    /* le logo : un trait fin et net, dessiné d'un geste, puis le point */
    [0,1,2].forEach(k=>{const d=D0+k*DU*.16;S(k,[{opacity:0},{opacity:1}],{duration:60,delay:d});S(k,[{strokeDashoffset:1},{strokeDashoffset:0}],{duration:DU,delay:d,easing:'cubic-bezier(.5,.05,.15,1)'})});
    mv(q('.gy circle'),[{transform:'scale(0)'},{transform:'scale(1.28)',offset:.5},{transform:'scale(1)'}],{duration:380,delay:Z?INTRO-600:D0+DU*.95,easing:'cubic-bezier(.3,.6,.3,1)'});
    mv(q('.ser'),[{opacity:0,transform:'translateY(8px)'},{opacity:.92,transform:'none'}],{duration:380,delay:Z?700:300,easing:'cubic-bezier(.2,.8,.2,1)'});
    /* l'ouverture : la tuile grandit et se dissout sur l'accueil. Que des calques déplacés, rien à redessiner */
    setTimeout(()=>{if(end)return;s.style.pointerEvents='none';const E='cubic-bezier(.5,0,.15,1)';
      mv(q('.ser'),[{opacity:.92},{opacity:0}],{duration:140,easing:'ease-in'});
      mv(cv,[{transform:'none',opacity:1},{opacity:.9,offset:.35},{transform:`scale(${mob?3.6:4.4})`,opacity:0}],{duration:560,easing:E});
      q('.lu').style.display='none';mv(q('.vf'),[{opacity:1},{opacity:0}],{duration:400,delay:90,easing:'ease-in-out'});
      const y=q('.gy'),b=mob?null:document.querySelector('#dkbar .lg svg');
      if(!b){mv(y,[{transform:'none',opacity:1},{transform:'scale(1.5)',opacity:0}],{duration:340,easing:E});setTimeout(fin,600);return}
      const a=y.getBoundingClientRect(),z=b.getBoundingClientRect();b.style.opacity=0;setTimeout(()=>b.style.opacity='',1200);
      mv(y,[{transform:'none'},{transform:`translate(${z.left+z.width/2-a.left-a.width/2}px,${z.top+z.height/2-a.top-a.height/2}px) scale(${z.width/a.width})`}],{duration:520,easing:'cubic-bezier(.55,0,.12,1)'}).onfinish=()=>{b.style.opacity='';b.animate([{opacity:0},{opacity:1}],{duration:120});mv(y,[{opacity:1},{opacity:0}],{duration:140}).onfinish=fin}},INTRO-200)},pret);
  return true}
if(R.classList.contains('dk-boot'))prep();
window.REVINTRO={run,ui,carte,aac,lead:0,choose};
})();
