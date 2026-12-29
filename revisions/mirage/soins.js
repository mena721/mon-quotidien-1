/* Révisions Mirage : avant tout le reste, on vérifie que ce qui est enregistré a la bonne forme. Un fichier abîmé ne doit jamais empêcher l'appli de s'ouvrir.
   L'original est toujours mis de côté sous « rev-m-abime:clé » : rien n'est perdu. */
(function(){
const ob=x=>!!x&&typeof x==='object'&&!Array.isArray(x),nb=x=>typeof x==='number'&&isFinite(x);
/* une liste d'objets : ceux qui n'en sont pas s'en vont */
const trie=(o,ok=ob)=>Object.fromEntries(Object.entries(o).filter(([,v])=>ok(v)));
const F={
'part-v1':x=>ob(x)&&ob(x.k)?{...x,k:trie(x.k)}:null,
'mat-v1':x=>ob(x)?{...x,c:ob(x.c)?trie(x.c):{},t:ob(x.t)?trie(x.t):{}}:null,
'obj-v1':x=>ob(x)&&ob(x.d)?{...x,d:trie(x.d,v=>ob(v)&&ob(v.items))}:null,
'hub-v1':x=>{if(!ob(x))return null;const r={...x};for(const k of ['tx','goals','exams'])if(k in r)r[k]=ob(r[k])?trie(r[k]):{};for(const k of ['focus','del'])if(k in r&&!ob(r[k]))r[k]={};if('tx' in r)r.tx=trie(r.tx,t=>typeof t.date==='string'&&nb(+t.amount));if('exams' in r)r.exams=trie(r.exams,t=>typeof t.date==='string');return r},
'efe-v1':x=>{if(!ob(x))return null;const r={...x};for(const k of ['p','log','new','nq','bp','chk','hard','rs','del'])if(k in r&&!ob(r[k]))r[k]={};if('mine' in r)r.mine=Array.isArray(r.mine)?r.mine.filter(m=>ob(m)&&m.id&&m.en):[];return r},
'sport-v1':x=>{if(!ob(x))return null;const r={...x};for(const k of ['log','plan','meas','chat'])if(k in r)r[k]=Array.isArray(r[k])?r[k].filter(ob):[];if('lv' in r&&!ob(r.lv))r.lv={};if(r.log)r.log=r.log.filter(l=>typeof l.d==='string');if(r.plan)r.plan=r.plan.filter(l=>typeof l.d==='string');return r},
'rev-m-tm':x=>ob(x)&&/^[tp]$/.test(x.m)&&nb(x.l)&&x.l>0&&nb(x.r)&&nb(x.f)?x:null,
'rev-m-ou':x=>ob(x)&&nb(x.la)&&nb(x.lo)&&nb(x.t)?x:null,
'rev-m-foc':x=>ob(x)&&nb(x.t??0)&&nb(x.v??0)?x:null,
'rev-m-cur':x=>x===null||ob(x)&&x.id?x:null,
'rev-m-et':x=>ob(x)?x:null,'rev-m-br':x=>ob(x)?x:null,'rev-m-prod':x=>ob(x)?trie(x):null,'rev-m-calc':x=>Array.isArray(x)?x.filter(ob):null,'rev-ui-m':x=>ob(x)?x:null};
for(const k in F){try{const s=localStorage.getItem(k);if(s===null)continue;let x;try{x=JSON.parse(s)}catch(e){x=undefined}const r=x===undefined?null:F[k](x);if(r!==null&&JSON.stringify(r)===JSON.stringify(x)||r===null&&x===null)continue;
  try{localStorage.setItem('rev-m-abime:'+k,s)}catch(e){}if(r===null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(r))}catch(e){}}
})();
