// node produits.mjs brut.jsonl : range les produits avec la même règle que l'appli (scan.js) -> revisions/sigma/ia/produits.json
import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
const R=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../revisions/sigma/'),rien=()=>new Proxy(function(){},{get:(_,k)=>k===Symbol.toPrimitive?()=>'':rien(),apply:()=>rien()});
globalThis.window=globalThis;globalThis.document={addEventListener(){},createElement:()=>({getContext:()=>({})})};globalThis.RV=new Proxy({FIN:[],A:{},MO:{}},{get:(o,k)=>o[k]??(()=>{})});
(0,eval)(fs.readFileSync(R+'/scan.js','utf8'));const o={},M=SCAN.mots;let n=0,j=0;
for(const l of fs.readFileSync(process.argv[2],'utf8').split('\n')){if(!l)continue;n++;const x=JSON.parse(l);let c=String(x.code||'').replace(/^0+(?=\d{13}$)/,'');if(c.length===12)c='0'+c;if(!SCAN.cle(c)||o[c])continue;const p=SCAN.comprend(x,c);if(!p||p.n==='Produit'){j++;continue}o[c]=[p.n.slice(0,48),p.b.slice(0,22),+p.s.toFixed(1),p.l,Math.round(p.po),Math.round(p.pa),p.u==='ml'?1:0,p.m.map(m=>M.indexOf(m)),p.pq]}
for(const k in o){const a=o[k];while(a.length&&(a.at(-1)===''||Array.isArray(a.at(-1))&&!a.at(-1).length))a.pop()}
fs.writeFileSync(R+'/ia/produits.json',JSON.stringify({de:'Open Food Facts, licence ODbL',p:o}));console.log(n,'lus',Object.keys(o).length,'gardés',j,'sans taux',fs.statSync(R+'/ia/produits.json').size/1e6,'Mo');
const T=Object.entries(o);for(const m of [/jus d.orange/i,/miel/i,/compote/i,/coca/i,/yaourt|yogourt/i,/nutella/i,/ketchup/i,/muesli|granola/i,/pain de mie/i,/lait/i])console.log(m+'',T.filter(([,a])=>m.test(a[0])).slice(0,3).map(([,a])=>a.slice(0,6).join('/')+' '+(a[7]||[]).map(i=>M[i])).join('  ||  '));
