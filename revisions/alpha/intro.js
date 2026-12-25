/* Intro de l'alpha : celle de la bêta (logo qui se dessine et rejoint la barre), avec la musique choisie par la personne. */
(function(){
if(window.REVFRAME)return;
const R=document.documentElement;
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
/* l'intro de la bêta : le logo se dessine, rejoint la barre, puis l'accueil s'ouvre (le rideau se lève sur téléphone). La musique en plus.
   Sur ordinateur, l'écran sombre est un grand disque qui se referme dans le logo : un seul calque réduit par la carte graphique, rien n'est redessiné. */
const LG='<svg class="dklogo" viewBox="0 0 32 32" aria-hidden="true"><path pathLength="1" d="M7 24V9"/><path pathLength="1" d="M7 24c3-3 6.5-3 9 0V9c-2.5-3-6-3-9 0"/><path pathLength="1" d="M16 24c2.5-3 6-3 9 0V12"/><circle cx="25" cy="6.5" r="2.3"/></svg>';
const st=document.createElement('style');st.textContent=`#dkspl.vr{-webkit-mask:none;mask:none}#dkspl.vr:not(.tel){background:none!important;overflow:hidden}#dkspl.vr .dq{position:absolute;border-radius:50%;background:oklch(from var(--c2) .25 calc(min(c,.11)*.38) h);will-change:transform}#dkspl.vr .m{position:relative}#dkspl.vr .lo{width:4.8rem;height:4.8rem}#dkspl.vr :is(.lo,.ser){will-change:transform,opacity}#dkspl.vr path{stroke-dasharray:1 2;animation:none!important}#dkspl.vr circle,#dkspl.vr .ser{animation:none!important}#dkspl.vr circle{transform:scale(0)}#dkspl.vr .ser{opacity:0}`;document.head.append(st);
function run({INTRO}){
  const mob=R.classList.contains('mob'),s=document.createElement('div');s.id='dkspl';s.className='wait vr'+(mob?' tel':'');s.style.visibility='visible';
  s.innerHTML=(mob?'':'<div class="dq"></div>')+'<div class="m"><div class="lo">'+LG+'</div><span class="ser">Mes révisions</span></div>';document.body.append(s);const q=k=>s.querySelector(k),ctr=e=>{const b=e.getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2,b.width]};
  let C=null;const mes=()=>{const b=document.querySelector('#dkbar .lg svg');if(mob||!b)return;C=ctr(b);const r=Math.ceil(Math.hypot(Math.max(C[0],innerWidth-C[0]),Math.max(C[1],innerHeight-C[1])))+20;q('.dq').style.cssText=`width:${2*r}px;height:${2*r}px;left:${C[0]-r}px;top:${C[1]-r}px`;C[3]=r};mes();
  if(!mob&&!C){s.remove();return false}
  let end=false,son=null;const fin=()=>{if(end)return;end=true;s.remove()};
  /* toucher l'écran passe l'intro */
  s.addEventListener('pointerdown',()=>{if(Zk.mute)return;son?.stop(.9);const l=!!son;fin();if(l)REVA.stop()});
  const pret=()=>{if(!Zk.done)return null;if(Zk.r&&!Zk.mute)REVINTRO.lead=Math.round(Zk.r.lead*1000);return true};
  /* son bloqué par le navigateur : l'intro part quand même, et la musique la rejoint au premier geste, là où elle en serait */
  const rejoint=()=>{const c=Zk.c,z=Zk.r,I=INTRO/1000,el=()=>(performance.now()-REVSPL)/1000,E=['click','touchend','keydown'];let ok=false;const off=()=>E.forEach(n=>removeEventListener(n,go,true));
    const go=()=>{c.resume().then(()=>{if(ok)return;ok=true;off();Zk.mute=false;const t=el(),P=z.off+z.lead,q=Math.max(0,P-I+t);if(t>I+6){c.close();return}son=play(c,{...z,off:q,lead:Math.max(0,P-q),p0:Math.max(0,(t-I)/TAIL)})}).catch(()=>{})};
    E.forEach(n=>addEventListener(n,go,true));setTimeout(()=>{if(!ok){ok=true;off();Zk.mute=false;c.close().catch(()=>{})}},INTRO+6000)};
  REVA.intro(()=>{if(end)return;mes();s.classList.remove('wait');window.REVSPL=performance.now();const Z=Zk.mute?null:Zk.r;if(Zk.mute)rejoint();if(Z){INTRO=REVINTRO.lead;son=play(Zk.c,Z)}
    const mv=(e,f,o)=>e.animate(f,{fill:'forwards',...o}),k=Z?1.7:1,P=s.querySelectorAll('path'),lo=q('.lo'),OUT='cubic-bezier(.2,.8,.2,1)';
    P.forEach((p,i)=>mv(p,[{strokeDashoffset:1},{strokeDashoffset:0}],{duration:520*k,delay:(20+i*70)*k,easing:'cubic-bezier(.3,.7,.2,1)'}));
    mv(q('circle'),[{transform:'scale(0)'},{transform:'scale(1.25)',offset:.55},{transform:'scale(1)'}],{duration:360,delay:400*k,easing:'ease-out'});
    mv(q('.ser'),[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:420,delay:240*k,easing:OUT});
    if(mob){setTimeout(()=>{if(end)return;s.style.pointerEvents='none';mv(q('.m'),[{opacity:1},{opacity:0}],{duration:240,easing:'ease-in'});mv(s,[{transform:'none'},{transform:'translateY(-102%)'}],{duration:520,easing:'cubic-bezier(.6,.02,.2,1)'}).onfinish=fin},INTRO);return}
    const a=ctr(lo),b=document.querySelector('#dkbar .lg svg');
    mv(q('.ser'),[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(8px)'}],{duration:220,delay:INTRO-440,easing:'ease-in'});
    mv(lo,[{transform:'none'},{transform:`translate(${C[0]-a[0]}px,${C[1]-a[1]}px) scale(${C[2]/a[2]})`}],{duration:460,delay:INTRO-420,easing:'cubic-bezier(.6,0,.2,1)'});
    setTimeout(()=>{if(end)return;s.style.pointerEvents='none';lo.style.visibility='hidden';mv(q('.dq'),[{transform:'none'},{transform:`scale(${Math.max(.001,18/C[3])})`,opacity:1,offset:.94},{transform:'scale(0)',opacity:0}],{duration:760,easing:'cubic-bezier(.6,.02,.2,1)'}).onfinish=fin},INTRO+60)},pret);
  return true}
window.REVINTRO={run,ui,carte,aac,lead:0,choose};
})();
