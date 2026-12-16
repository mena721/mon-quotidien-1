const C='rev-v20',F=['./','maquettes/','index.html','reglages.html','theme.js','ia.js','sync.js','sync-config.js','manifest.json','icon-180.png','icon-192.png','icon-512.png','anglais/','anglais/index.html','anglais/data.js'];
/* installation : on force le téléchargement des fichiers neufs (pas le cache du navigateur) */
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rev-')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
/* réseau d'abord (toujours la dernière version en ligne), copie locale si pas d'internet */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith((async()=>{
    try{const n=await Promise.race([fetch(e.request,{cache:'no-cache'}),new Promise((_,j)=>setTimeout(()=>j(new Error('lent')),4000))]);
      if(n.ok){const c=n.clone();caches.open(C).then(x=>x.put(e.request,c))}return n}
    catch(err){const r=await caches.match(e.request,{ignoreSearch:true});if(r)return r;throw err}})())});
