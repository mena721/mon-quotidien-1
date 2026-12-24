/* Musiques d'ambiance (alpha) : quatre musiques originales (tools/alpha/src/musique.py) et celles que l'on ajoute depuis son appareil.
   Un vrai lecteur audio, dans la coquille : la musique continue quand on change de page, et quand l'écran s'éteint.
   Une musique ajoutée reste sur l'appareil (IndexedDB) : elle n'est jamais envoyée. */
(function(){
if(window.REVFRAME)return;
const BASE=new URL('./',document.currentScript.src).href;
const T=[['nuit','Nuit','Grave et profond'],['aube','Aube','Piano feutré, tout calme'],['pluie','Pluie','Sur un toit'],['vagues','Vagues','La mer, lentement']];
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let A=null,cur=null,url=null,mine=[],bad='';
const last=()=>{try{return localStorage.getItem('rev-son')||'nuit'}catch(e){return'nuit'}};
const on=()=>!!A&&!A.paused;
const say=()=>dispatchEvent(new Event('revson'));
/* base locale des musiques ajoutées */
const db=()=>new Promise((ok,ko)=>{const r=indexedDB.open('rev-son',1);r.onupgradeneeded=()=>r.result.createObjectStore('m',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)});
const tx=async(m,f)=>{const d=await db();return new Promise((ok,ko)=>{const t=d.transaction('m',m),q=f(t.objectStore('m'));t.oncomplete=()=>{d.close();ok(q.result)};t.onerror=t.onabort=()=>{d.close();ko(t.error)}})};
const load=async()=>{try{mine=await tx('readonly',s=>s.getAll())}catch(e){mine=[]}say()};
function el(){if(A)return A;A=new Audio();A.loop=true;A.preload='auto';for(const e of ['play','pause'])A.addEventListener(e,say);A.addEventListener('error',()=>{if(!A.getAttribute('src'))return;bad=cur;say()});return A}
const name=id=>T.find(t=>t[0]===id)?.[1]||mine.find(m=>m.id===id)?.n||'Musique';
function meta(){if(!('mediaSession' in navigator))return;try{navigator.mediaSession.metadata=new MediaMetadata({title:name(cur),artist:'Mes révisions',artwork:[{src:BASE+'icon-512.png',sizes:'512x512',type:'image/png'}]});navigator.mediaSession.setActionHandler('play',()=>play());navigator.mediaSession.setActionHandler('pause',()=>A.pause())}catch(e){}}
function play(id=cur||last()){
  const a=el(),m=mine.find(x=>x.id===id);if(!m&&!T.some(t=>t[0]===id))id='nuit';
  if(cur!==id||bad||!a.getAttribute('src')){bad='';cur=id;if(url){URL.revokeObjectURL(url);url=null}
    a.src=m?(url=URL.createObjectURL(m.b)):BASE+'son/'+id+'.m4a';
    /* le fichier entier est gardé pour la prochaine fois, même sans internet */
    if(!m)setTimeout(()=>fetch(BASE+'son/'+id+'.m4a').catch(()=>{}),2500)}
  try{localStorage.setItem('rev-son',id)}catch(e){}
  a.play().then(meta,e=>{if(e.name!=='AbortError'){bad=id;say()}});say()}
const stop=()=>A?.pause(),toggle=id=>on()&&(!id||id===cur)?stop():play(id);
async function add(f){if(!f)return;const id='m'+Date.now().toString(36),m={id,n:f.name.replace(/\.[^.]+$/,'').slice(0,60),b:f};try{await tx('readwrite',s=>s.put(m))}catch(e){return'Pas assez de place sur l’appareil pour cette musique.'}await load();play(id)}
async function del(id){if(cur===id){stop();A?.removeAttribute('src');cur=null}try{await tx('readwrite',s=>s.delete(id))}catch(e){}await load()}
const P='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',EQ='<span class="sneq" aria-hidden="true"><i></i><i></i><i></i></span>';
const st=document.createElement('style');st.textContent=`.snl{display:grid;gap:.55rem;margin:.3rem 0 .8rem}.snr{display:flex;align-items:center;gap:.5rem}.snb{flex:1;min-width:0;display:flex;align-items:center;gap:.9rem;min-height:3.7rem;padding:.55rem .9rem;border:0;border-radius:1.1rem;background:var(--soft,rgb(127 127 127/.12));color:inherit;font:inherit;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background-color .25s}.snb b{display:block;font-weight:600}.snb small{display:block;opacity:.72;font-size:.88rem}.snb>span:last-child{min-width:0;overflow:hidden;text-overflow:ellipsis}
.sni{flex:none;width:2.5rem;height:2.5rem;border-radius:50%;display:grid;place-items:center;background:var(--ink,#111);color:var(--sni,light-dark(#fff,#111))}.sni svg{width:1.2rem;height:1.2rem}.snb[aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--acc,currentColor)}.snx{flex:none;width:2.75rem;height:2.75rem;border:0;border-radius:50%;background:none;color:inherit;font-size:1.3rem;cursor:pointer;opacity:.7}
.sna{display:flex;align-items:center;justify-content:center;min-height:3.1rem;border-radius:1.1rem;border:1.5px dashed color-mix(in srgb,currentColor 35%,transparent);font-weight:600;cursor:pointer;position:relative}.sna input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%}.sna:focus-within{outline:3px solid var(--acc)}.snp{font-size:.88rem;opacity:.75;margin:.6rem .2rem 0}
.sneq{display:flex;align-items:flex-end;gap:3px;height:1rem}.sneq i{width:3px;height:100%;border-radius:2px;background:currentColor;transform-origin:bottom;animation:sneq 1.5s ease-in-out infinite alternate}.sneq i:nth-child(2){animation-duration:1.1s;animation-delay:-.6s}.sneq i:nth-child(3){animation-duration:1.8s;animation-delay:-.9s}@keyframes sneq{from{transform:scaleY(.25)}to{transform:scaleY(1)}}@media(prefers-reduced-motion:reduce){.sneq i{animation:none;transform:scaleY(.6)}}`;document.head.append(st);
/* la feuille « Musique » */
function open(){__hub.sheet('Musique d’ambiance','<div id="snS"></div><div id="snI"></div>',s=>{window.REVINTRO?.ui(s.querySelector('#snI'));const B=s.querySelector('#snS');let msg='';
  const row=(id,n,t,x)=>{const o=on()&&cur===id;return `<div class="snr"><button class="snb" data-p="${id}" aria-pressed="${o}"><span class="sni">${o?EQ:P}</span><span><b>${E(n)}</b><small>${bad===id?'Impossible de la lire pour le moment':o?'En cours, touche pour couper':t}</small></span></button>${x?`<button class="snx" data-x="${id}" aria-label="Enlever ${E(n)}">×</button>`:''}</div>`};
  const draw=()=>{if(!B.isConnected){removeEventListener('revson',draw);return}const f=document.activeElement?.dataset?.p;B.innerHTML=`<div class="snl">${T.map(t=>row(...t)).join('')}${mine.map(m=>row(m.id,m.n,'Ta musique',1)).join('')}</div><label class="sna">Ajouter une musique de mon appareil<input type="file" accept="audio/*,.mp3,.m4a,.wav,.aac,.flac"></label><p class="snp" role="status">${msg||'Elle reste sur ton appareil. Le volume se règle avec les boutons de l’appareil.'}</p>`;if(f)B.querySelector(`[data-p="${f}"]`)?.focus()};
  addEventListener('revson',draw);draw();
  B.onclick=e=>{const p=e.target.closest('[data-p]'),x=e.target.closest('[data-x]');if(p)toggle(p.dataset.p);if(x)del(x.dataset.x)};
  B.onchange=async e=>{const f=e.target.files?.[0];if(f){msg=await add(f)||'';draw()}}})}
load();
window.REVSON={open,play,stop,toggle,add,del,name:()=>name(cur||last()),get on(){return on()},get cur(){return cur},EQ};
})();
