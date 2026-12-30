/* Exécute les corrigés Python des séances ex-python.js (les <pre> du corrigé, à la suite) et compare aux vérifications de PY6.
   node tools/feuilles/verifie-python.js [chemin de python] */
const fs=require('fs'),vm=require('vm'),{execFileSync}=require('child_process'),os=require('os'),path=require('path');
const A=__dirname+'/../../revisions/sigma/',w={addEventListener(){},dispatchEvent(){},localStorage:{getItem:()=>null},setTimeout(){}};w.window=w;vm.createContext(w);
for(const m of fs.readFileSync(A+'index.html','utf8').matchAll(/<script src="(d\/[^"]+)"/g))if(!/sync|store|metro/.test(m[1]))try{vm.runInContext(fs.readFileSync(A+m[1],'utf8'),w)}catch(e){}
let ko=0;for(const k of ['y8a.0','y8b.0','y8b.1','y8b.2','y9.0','y9.1']){const[id,n]=k.split('.'),x=w.PY6[k],c=[...w.JOURS_S[id].ex[n].c.matchAll(/<pre[^>]*>([\s\S]*?)<\/pre>/g)].map(m=>m[1].replace(/&lt;/g,'<').replace(/&amp;/g,'&')).filter(s=>!s.includes('plt.')).join('\n\n');
  const d=fs.mkdtempSync(path.join(os.tmpdir(),'py-'));for(const[f,t]of Object.entries(x.f||{}))fs.writeFileSync(d+'/'+f,t);
  fs.writeFileSync(d+'/a.py',c+'\n'+x.t.map(([a,b])=>`_r=(${a})\nprint(${JSON.stringify(k)}, "ok" if _r==(${b}) and type(_r)==type(${b}) else "KO", ${JSON.stringify(a)}, repr(_r))`).join('\n'));
  try{const o=execFileSync(process.argv[2]||'python3',['a.py'],{cwd:d,encoding:'utf8'});console.log(o);if(/ KO /.test(o))ko++}catch(e){ko++;console.log(k,e.stderr)}}
console.log(ko?ko+' problème(s)':'tout est juste');
