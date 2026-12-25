/* Objectifs quotidiens (bêta) : données, score et synchronisation.
   Stockage 'obj-v1' : {d:{'AAAA-MM-JJ':{items:{id:{t,r,x,o,u,del}}}},at}
   r = obligatoire (1) ou bonus (0) · x = fait · o = ordre · u = dernière modif (pour fusionner entre appareils) */
(function(){
const KEY='obj-v1';
const load=()=>{try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&s.d)return s}catch(e){}return{d:{},at:0}};
let S=load();
function save(){S.at=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}window.REVSYNC?.dirty?.();dispatchEvent(new Event('obj:changed'))}
addEventListener('revsync:updated',e=>{if(e.detail?.keys?.includes(KEY)){S=load();dispatchEvent(new Event('obj:changed'))}});
addEventListener('storage',e=>{if(e.key===KEY){S=load();dispatchEvent(new Event('obj:changed'))}});
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return iso(d)};
const shift=(day,o)=>{const d=new Date(day+'T12:00:00');d.setDate(d.getDate()+o);return iso(d)};
const diff=(a,b)=>Math.round((new Date(a+'T12:00:00')-new Date(b+'T12:00:00'))/864e5);
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const dayObj=day=>(S.d[day]||(S.d[day]={items:{}}));
function list(day){const it=S.d[day]?.items||{};
  return Object.entries(it).filter(([,x])=>!x.del).map(([id,x])=>({id,...x})).sort((a,b)=>(b.r-a.r)||(a.o-b.o))}
function add(day,t,r,fixed){t=String(t||'').trim().slice(0,140);if(!t)return null;const L=list(day),id=fixed||uid();if(fixed&&S.d[day]?.items?.[fixed])return null;
  dayObj(day).items[id]={t,r:r?1:0,x:0,o:(L.length?Math.max(...L.map(i=>i.o)):0)+1,u:Date.now()};save();return id}
function upd(day,id,p){const x=S.d[day]?.items?.[id];if(!x)return;Object.assign(x,p,{u:Date.now()});save()}
const toggle=(day,id)=>{const x=S.d[day]?.items?.[id];if(x)upd(day,id,{x:x.x?0:1})};
const del=(day,id)=>upd(day,id,{del:1});
const undel=(day,id)=>upd(day,id,{del:0});
/* score : un obligatoire compte double ; la journée est validée quand tous les obligatoires sont faits
   (s'il n'y en a aucun : quand tout est fait) */
function score(day){const L=list(day),R=L.filter(i=>i.r),B=L.filter(i=>!i.r);
  const w=L.reduce((s,i)=>s+(i.r?2:1),0),k=L.reduce((s,i)=>s+(i.x?(i.r?2:1):0),0);
  const rk=R.filter(i=>i.x).length,bk=B.filter(i=>i.x).length;
  const valid=L.length>0&&(R.length?rk===R.length:bk===B.length);
  return{n:L.length,k:L.filter(i=>i.x).length,pct:w?k/w*100:0,req:{n:R.length,k:rk,list:R.map(i=>!!i.x)},bonus:{n:B.length,k:bk},valid,all:L.length>0&&L.every(i=>i.x)}}
function streak(){let s=0,d=today();if(!score(d).valid)d=shift(d,-1);
  while(score(d).valid){s++;d=shift(d,-1)}return s}
/* liste la plus récente avant ce jour (pour la reprendre) */
function lastBefore(day){const ds=Object.keys(S.d).filter(d=>d<day&&list(d).length).sort();return ds.at(-1)||null}
function copy(from,to){const L=list(from),have=new Set(list(to).map(i=>i.t.toLowerCase()));let n=0;
  for(const i of L)if(!have.has(i.t.toLowerCase())){const id=uid();dayObj(to).items[id]={t:i.t,r:i.r,x:0,o:i.o,u:Date.now()};n++}
  if(n)save();return n}
/* objectifs habituels : les plus fréquents sur 30 jours, absents du jour */
function usual(day,max=6){const have=new Set(list(day).map(i=>i.t.toLowerCase())),c=new Map();
  for(const d of Object.keys(S.d))if(diff(day,d)>0&&diff(day,d)<=30)for(const i of list(d)){const k=i.t.toLowerCase();if(have.has(k))continue;const o=c.get(k)||{t:i.t,r:i.r,n:0,at:d};o.n++;if(d>o.at){o.at=d;o.r=i.r}c.set(k,o)}
  return[...c.values()].sort((a,b)=>b.n-a.n||b.at.localeCompare(a.at)).slice(0,max)}
function merge(A,B){if(!A||!B)return A||B;const d={};
  for(const day of new Set([...Object.keys(A.d||{}),...Object.keys(B.d||{})])){const a=A.d?.[day]?.items||{},b=B.d?.[day]?.items||{},it={};
    for(const id of new Set([...Object.keys(a),...Object.keys(b)]))it[id]=!a[id]?b[id]:!b[id]?a[id]:((b[id].u||0)>(a[id].u||0)?b[id]:a[id]);
    d[day]={items:it}}
  return{d,at:Math.max(A.at||0,B.at||0)}}
window.OBJ={KEY,today,shift,diff,list,add,upd,toggle,del,undel,score,streak,lastBefore,copy,usual,merge,state:()=>S};
})();
