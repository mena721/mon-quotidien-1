/* Progression des matières (fiches + cartes) : enregistrée sur le téléphone sous « mat-v1 » et synchronisée. */
(function(){
const KEY='mat-v1',DAY=864e5;
const GAP=[0,1,2,4,8,16,30];                       // jours avant de revoir une carte, selon sa boîte
const F=window.FICHES||{subjects:[],days:[]};
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{c:{},t:{}}}catch(e){return{c:{},t:{}}}}
let S=load();if(!S.c)S.c={};if(!S.t)S.t={};
function save(){S.at=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}window.REVSYNC?.dirty?.()}
addEventListener('revsync:updated',e=>{if(e.detail?.keys?.includes(KEY)){S=load();if(!S.c)S.c={};if(!S.t)S.t={};dispatchEvent(new Event('mat:changed'))}});
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const subj=id=>F.subjects.find(s=>s.id===id);
const days=id=>F.days.filter(d=>!id||d.subject===id);
const cards=id=>days(id).flatMap(d=>d.cards.map(c=>({...c,subject:d.subject})));
const box=id=>S.c[id]?.b||0;
const due=c=>{const r=S.c[c.id];return !r||r.n<=Date.now()};
function grade(id,ok){const b=ok?Math.min(box(id)+1,GAP.length-1):0;S.c[id]={b,n:Date.now()+GAP[b]*DAY-36e5,u:Date.now()};save()}
const known=c=>box(c.id)>=2;
function progress(id){const cs=cards(id);const k=cs.filter(known).length;return{n:cs.length,k,pct:cs.length?Math.round(k/cs.length*100):0,due:cs.filter(due).length}}
const todo=(day,i)=>!!S.t[day]?.[i]?.v;
function setTodo(day,i,v){(S.t[day]||(S.t[day]={}))[i]={v,u:Date.now()};save()}
function dayDone(d){const n=d.todo.length;return{n,k:d.todo.filter((_,i)=>todo(d.id,i)).length}}
/* fiche du jour : celle d'aujourd'hui, sinon la prochaine, sinon la dernière */
function current(){const t=today();return F.days.find(d=>d.date===t)||F.days.find(d=>d.date>t)||F.days[F.days.length-1]||null}
function when(date){const t=new Date(today()),d=new Date(date),n=Math.round((d-t)/DAY);
  return n===0?"Aujourd'hui":n===1?'Demain':n===-1?'Hier':n>1&&n<7?'Dans '+n+' jours':n<0?'Il y a '+(-n)+' jours':'Dans '+n+' jours'}
function texAll(root){if(!window.katex)return;(root||document).querySelectorAll('.tex:not([data-ok])').forEach(el=>{
  try{katex.render(el.dataset.tex,el,{displayMode:el.classList.contains('d'),throwOnError:false})}catch(e){el.textContent=el.dataset.tex}el.dataset.ok=1})}
window.MAT={F,KEY,subj,days,cards,box,due,grade,known,progress,todo,setTodo,dayDone,current,when,today,texAll,state:()=>S};
})();
