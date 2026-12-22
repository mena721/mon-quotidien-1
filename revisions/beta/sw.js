const C='revb-v11',F=['./','index.html','glass.css','desk.css','desk.js','fonts/geist.woff2','fonts/instrument-serif-italic.woff2','scene3d.js','tilt.js','store.js','img/terre-jour.jpg','img/terre-nuit.jpg','img/terre-relief.jpg','img/terre-rugosite.jpg','reglages.html','theme.js','../side.js','ia.js','sync.js','sync-config.js','manifest.json','version.json','icon-180.png','icon-192.png','icon-512.png','anglais/','anglais/index.html','anglais/data.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('revb-')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith((async()=>{
    try{const n=await Promise.race([fetch(e.request,{cache:'no-cache'}),new Promise((_,j)=>setTimeout(()=>j(new Error('lent')),4000))]);
      if(n.ok){const c=n.clone();caches.open(C).then(x=>x.put(e.request,c))}return n}
    catch(err){const r=await caches.match(e.request,{ignoreSearch:true});if(r)return r;throw err}})())});
