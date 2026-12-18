/* Stockage de l'appli : gros fichiers (cours, photos, PDF…) rangés dans IndexedDB, sur ce téléphone.
   localStorage reste réservé aux petites données (progression, budget) : il est limité à environ 5 Mo,
   alors qu'IndexedDB peut contenir plusieurs Go (selon l'espace libre de l'appareil).
   API : REVSTORE.add(fichier) · list() · get(id) · del(id) · estimate() · persist() · persisted() · breakdown() · clearAppCache() */
(function(){
const DB='rev-files',ST='files';let dbp=null;
function db(){return dbp||(dbp=new Promise((ok,ko)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains(ST))d.createObjectStore(ST,{keyPath:'id'})};r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)}))}
async function tx(mode,fn){const d=await db();return new Promise((ok,ko)=>{const t=d.transaction(ST,mode),s=t.objectStore(ST);let out;Promise.resolve(fn(s)).then(v=>out=v);t.oncomplete=()=>ok(out);t.onerror=()=>ko(t.error);t.onabort=()=>ko(t.error)})}
const req=r=>new Promise((ok,ko)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)});
async function add(file){
  const meta={id:'f'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),name:file.name||'fichier',type:file.type||'',size:file.size||0,added:Date.now()};
  /* on copie le contenu (un File d'iOS peut devenir illisible plus tard) */
  const blob=new Blob([await file.arrayBuffer()],{type:meta.type});
  await tx('readwrite',s=>s.put({...meta,blob}));persist();return meta;
}
async function list(){const all=await tx('readonly',s=>req(s.getAll()));return all.map(({blob,...m})=>m).sort((a,b)=>b.added-a.added)}
async function get(id){return (await tx('readonly',s=>req(s.get(id))))?.blob||null}
async function del(id){await tx('readwrite',s=>s.delete(id))}
async function estimate(){try{const e=await navigator.storage.estimate();return {usage:e.usage||0,quota:e.quota||0}}catch(e){return {usage:0,quota:0}}}
async function persist(){try{return await navigator.storage?.persist?.()}catch(e){return false}}
async function persisted(){try{return await navigator.storage?.persisted?.()}catch(e){return false}}
async function breakdown(){
  let app=0,files=0,data=0;
  try{for(const k of await caches.keys()){const c=await caches.open(k);for(const r of await c.keys()){const x=await c.match(r);const n=+x.headers.get('content-length');app+=n||(await x.clone().blob()).size}}}catch(e){}
  try{files=(await list()).reduce((s,f)=>s+f.size,0)}catch(e){}
  try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);data+=(k.length+(localStorage.getItem(k)||'').length)*2}}catch(e){}
  return {app,files,data};
}
/* vide seulement le cache du code (il se retélécharge) ; ne touche ni la progression ni les fichiers */
async function clearAppCache(){for(const k of await caches.keys())if(k.startsWith('revb-'))await caches.delete(k)}
const size=n=>n<1024?n+' o':n<1048576?(n/1024).toFixed(0)+' Ko':n<1073741824?(n/1048576).toFixed(n<10485760?1:0).replace('.',',')+' Mo':(n/1073741824).toFixed(1).replace('.',',')+' Go';
window.REVSTORE={add,list,get,del,estimate,persist,persisted,breakdown,clearAppCache,size};
})();
