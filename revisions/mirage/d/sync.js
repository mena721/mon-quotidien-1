/* Synchronisation de la progression entre appareils (Firebase Auth + Firestore, en REST).
   Hors ligne, tout continue de marcher : la synchro reprend au retour d'internet.
   La clé Gemini et les réglages d'apparence ne sont PAS synchronisés. */
(function(){
if(window.REVCOTE)return;
if(window.REVFRAME&&parent.REVSYNC){window.REVSYNC=parent.REVSYNC;return}   // une seule synchro, celle de la coquille
const CFG=window.REV_FIREBASE||{};
const ready=()=>!!(CFG.apiKey&&CFG.projectId);
const AK='rev-auth',META='rev-sync';
const KEYS=['efe-v1','hub-v1','mat-v1','obj-v1','part-v1','sport-v1'];  // mêmes données que la version actuelle + accueil (budget, contrôles, minuteur)
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
const J=(s,d)=>{try{return JSON.parse(s)??d}catch(e){return d}};
let auth=J(ls.get(AK),null);
const meta=()=>J(ls.get(META),{});
const setMeta=m=>ls.set(META,JSON.stringify({...meta(),...m}));
const subs=new Set();
let state='idle',lastErr='';
function emit(){subs.forEach(f=>{try{f(status())}catch(e){}})}
function status(){return {ready:ready(),user:auth?{email:auth.email,uid:auth.uid}:null,state,error:lastErr,last:meta().last||0,perdu:auth?'':meta().perdu||''}}

/* ---------- erreurs en français ---------- */
const MSG={EMAIL_EXISTS:'Un compte existe déjà avec cet e-mail : choisis « Se connecter ».',
 EMAIL_NOT_FOUND:'Aucun compte avec cet e-mail.',INVALID_PASSWORD:'Mot de passe incorrect.',
 INVALID_LOGIN_CREDENTIALS:'E-mail ou mot de passe incorrect.',INVALID_EMAIL:'Adresse e-mail invalide.',
 WEAK_PASSWORD:'Mot de passe trop court : au moins 6 caractères.',MISSING_PASSWORD:'Entre un mot de passe.',
 TOO_MANY_ATTEMPTS_TRY_LATER:'Trop d\'essais : réessaie dans quelques minutes.',USER_DISABLED:'Ce compte est désactivé.',
 OPERATION_NOT_ALLOWED:'La connexion par e-mail n\'est pas activée dans Firebase (Authentication → Email/Password).',
 CONFIGURATION_NOT_FOUND:'Firebase Authentication n\'est pas encore activé dans le projet.',
 TOKEN_EXPIRED:'Session expirée : reconnecte-toi.',INVALID_REFRESH_TOKEN:'Session expirée : reconnecte-toi.',USER_NOT_FOUND:'Compte introuvable : reconnecte-toi.'};
function fail(raw,status){const code=String(raw||'').split(/[ :]/)[0];const e=new Error(MSG[code]||(/API key not valid/i.test(raw)?'Configuration Firebase invalide (apiKey).':
  /database \(default\) does not exist|NOT_FOUND.*database/i.test(raw)?'La base Firestore n\'est pas encore créée dans le projet.':
  status===403||/PERMISSION_DENIED/.test(raw)?'Accès refusé par Firebase : vérifie les règles Firestore.':'Erreur de synchronisation'+(status?' ('+status+')':'')));e.raw=raw;e.code=code;e.status=status;return e}
async function call(url,opt){let r;
  try{r=await fetch(url,opt)}catch(e){const er=new Error(navigator.onLine?'Impossible de joindre le serveur.':'Pas de connexion internet.');er.offline=true;throw er}
  const j=await r.json().catch(()=>({}));
  if(!r.ok)throw fail(j?.error?.message||j?.error_description||'',r.status);
  return j}

/* ---------- compte ---------- */
const IDT='https://identitytoolkit.googleapis.com/v1/accounts:';
function keep(j,email){auth={uid:j.localId||j.user_id,email:email||j.email||auth?.email,id:j.idToken||j.id_token,rt:j.refreshToken||j.refresh_token,exp:Date.now()+((+j.expiresIn||+j.expires_in||3600)-120)*1000};ls.set(AK,JSON.stringify(auth))}
async function signIn(email,pw,create){
  if(!ready())throw new Error('La synchronisation n\'est pas encore configurée.');
  email=String(email||'').trim().toLowerCase();
  const j=await call(IDT+(create?'signUp':'signInWithPassword')+'?key='+CFG.apiKey,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password:pw,returnSecureToken:true})});
  keep(j,email);setMeta({last:0,perdu:''});lastErr='';emit();
  await sync(true);
  return status();
}
async function reset(email){if(!ready())throw new Error('La synchronisation n\'est pas encore configurée.');
  // Firebase envoie lui-même le lien, à usage unique : l'appli ne voit ni l'e-mail reçu ni le nouveau mot de passe
  try{await call(IDT+'sendOobCode?key='+CFG.apiKey,{method:'POST',headers:{'Content-Type':'application/json','X-Firebase-Locale':'fr'},body:JSON.stringify({requestType:'PASSWORD_RESET',email:String(email||'').trim().toLowerCase()})})}
  catch(e){if(e.code!=='EMAIL_NOT_FOUND')throw e.code==='RESET_PASSWORD_EXCEED_LIMIT'||e.code==='QUOTA_EXCEEDED'?new Error('Trop de demandes : réessaie plus tard.'):e}}   // on ne dit jamais si une adresse a un compte
function signOut(){auth=null;ls.del(AK);setMeta({last:0,perdu:''});state='idle';lastErr='';emit()}
async function token(){
  if(!auth)throw new Error('Non connecté.');
  if(Date.now()<auth.exp)return auth.id;
  try{const j=await call('https://securetoken.googleapis.com/v1/token?key='+CFG.apiKey,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(auth.rt)});keep(j,auth.email);return auth.id}
  catch(e){if(!e.offline&&e.status&&e.status<500){const m=auth?.email;signOut();setMeta({perdu:m||''})}throw e}
}

/* ---------- fusion des progressions (téléphone + ordi) ---------- */
function mergeEfe(A,B){
  if(!A)return B;if(!B)return A;
  const R=Math.max(A.rall||0,B.rall||0);
  const alive=X=>!(R&&(X.at||0)<R);         // côté resté d'avant une remise à zéro totale
  const a=alive(A)?A:{at:A.at,rall:A.rall},b=alive(B)?B:{at:B.at,rall:B.rall};
  const newer=(A.at||0)>=(B.at||0)?A:B;
  const rs={};for(const X of [A,B])for(const k in X.rs||{})rs[k]=Math.max(rs[k]||0,X.rs[k]);
  const del={};for(const X of [A,B])for(const k in X.del||{})del[k]=Math.max(del[k]||0,X.del[k]);
  const before=(X,k)=>rs[k]&&(X.at||0)<rs[k];
  const out={...newer,rall:R||undefined,rs,del,at:Math.max(A.at||0,B.at||0)};
  // cartes : la révision la plus récente gagne ; les étapes remises à zéro effacent l'ancien
  const p={};for(const X of [a,b])for(const [id,v] of Object.entries(X.p||{})){
    if(!v)continue;if(v.d&&rs[v.d]&&(v.u||0)<rs[v.d])continue;
    const o=p[id];if(!o||(v.u||0)>(o.u||0)||((v.u||0)===(o.u||0)&&String(v.due)>String(o.due)))p[id]=v}
  out.p=p;
  const maxMap=f=>{const m={};for(const X of [a,b])for(const [k,v] of Object.entries(X[f]||{})){if(f==='nq'&&before(X,k))continue;if(f==='bp'&&k==='exam'&&before(X,'final'))continue;m[k]=Math.max(m[k]||0,+v||0)}return m};
  out.log=maxMap('log');out.new=maxMap('new');out.nq=maxMap('nq');out.bp=maxMap('bp');
  const chk={};for(const X of [a,b]){if(before(X,'para'))continue;for(const [k,v] of Object.entries(X.chk||{}))if(v)chk[k]=true}out.chk=chk;
  const hard={};for(const X of [A,B])for(const [k,v] of Object.entries(X.hard||{}))if(v&&(!hard[k]||(v.u||0)>(hard[k].u||0)))hard[k]=v;out.hard=hard;
  const mine=new Map();for(const X of [a,b])for(const m of X.mine||[])if(m&&!del[m.id]&&!mine.has(m.id))mine.set(m.id,m);out.mine=[...mine.values()];
  const ta=a.today,tb=b.today;
  if(ta&&tb&&ta.d===tb.d)out.today={d:ta.d,ids:[...new Set([...(ta.ids||[]),...(tb.ids||[])])],goal:ta.goal||tb.goal};
  else out.today=[ta,tb].filter(Boolean).sort((x,y)=>String(y.d).localeCompare(String(x.d)))[0]||null;
  if(out.today)out.log[out.today.d]=Math.max(out.log[out.today.d]||0,out.today.ids.length);
  if(!out.decks)out.decks=newer.decks;if(!out.dir)out.dir=newer.dir;
  return out;
}
/* accueil : budget, cagnottes, contrôles, minutes de concentration */
function mergeHub(A,B){
  if(!A)return B;if(!B)return A;
  const del={};for(const X of [A,B])for(const k in X.del||{})del[k]=Math.max(del[k]||0,X.del[k]);
  const mm=f=>{const m={};for(const X of [A,B])for(const [id,v] of Object.entries(X[f]||{})){
    if(!v||(del[id]&&del[id]>=(v.u||0)))continue;if(!m[id]||(v.u||0)>(m[id].u||0))m[id]=v}return m};
  const focus={};for(const X of [A,B])for(const [d,v] of Object.entries(X.focus||{}))focus[d]=Math.max(focus[d]||0,+v||0);
  const ba=A.budget,bb=B.budget,budget=!ba?bb:!bb?ba:((ba.u||0)>=(bb.u||0)?ba:bb);
  return {...((A.at||0)>=(B.at||0)?A:B),at:Math.max(A.at||0,B.at||0),del,tx:mm('tx'),goals:mm('goals'),exams:mm('exams'),focus,budget};
}
/* matières : pour chaque carte et chaque tâche, on garde la modification la plus récente */
function mergeMat(A,B){if(!A||!B)return A||B;const pick=(x,y)=>{const o={...x};for(const k in y)if(!o[k]||(y[k]?.u||0)>(o[k]?.u||0))o[k]=y[k];return o};
  const t={...A.t};for(const d in B.t||{})t[d]=pick(t[d]||{},B.t[d]);return{c:pick(A.c||{},B.c||{}),t,at:Math.max(A.at||0,B.at||0)}}
function mergeObj(A,B){if(!A||!B)return A||B;const d={};
  for(const day of new Set([...Object.keys(A.d||{}),...Object.keys(B.d||{})])){const a=A.d?.[day]?.items||{},b=B.d?.[day]?.items||{},it={};
    for(const id of new Set([...Object.keys(a),...Object.keys(b)]))it[id]=!a[id]?b[id]:!b[id]?a[id]:((b[id].u||0)>(a[id].u||0)?b[id]:a[id]);
    d[day]={items:it}}
  return{d,at:Math.max(A.at||0,B.at||0)}}
function mergePart(A,B){if(!A||!B)return A||B;const k={...(A.k||{})};for(const x in B.k||{})if(!k[x]||(B.k[x].u||0)>(k[x].u||0))k[x]=B.k[x];return{k,at:Math.max(A.at||0,B.at||0)}}
const MERGE={'part-v1':mergePart,'obj-v1':mergeObj,'mat-v1':mergeMat,'efe-v1':mergeEfe,'hub-v1':mergeHub,'sport-v1':(a,b)=>SPORT.merge(a,b)};
const same=(x,y)=>JSON.stringify(x)===JSON.stringify(y);

/* ---------- synchronisation ---------- */
const docURL=()=>`https://firestore.googleapis.com/v1/projects/${CFG.projectId}/databases/(default)/documents/users/${auth.uid}`;
const field=k=>k.replace(/[^a-z0-9]/gi,'_');
let running=null,again=false,timer=null;
async function sync(force){
  if(!ready()||!auth)return status();
  if(running){again=true;return running}
  running=(async()=>{
    state='sync';emit();
    try{
      const t=await token();
      let remote={};
      try{const d=await call(docURL(),{headers:{Authorization:'Bearer '+t}});for(const k of KEYS){const f=d.fields?.[field(k)]?.stringValue;if(f)remote[k]=J(f,null)}}
      catch(e){if(!(e.status===404&&!/does not exist/i.test(e.raw||'')))throw e}
      const changed=[],fields={},mask=[];
      for(const k of KEYS){
        if(k==='sport-v1'&&!window.SPORT)continue;   // fusionné seulement sur les pages qui savent le faire
        const local=J(ls.get(k),null),rem=remote[k]||null;
        const merged=(MERGE[k]||((x,y)=>((x?.at||0)>=(y?.at||0)?x:y)))(local,rem);
        if(!merged)continue;
        if(!same(merged,local)){ls.set(k,JSON.stringify(merged));changed.push(k)}
        if(force||!same(merged,rem)){fields[field(k)]={stringValue:JSON.stringify(merged)};mask.push(field(k))}
      }
      if(mask.length){fields.updatedAt={timestampValue:new Date().toISOString()};mask.push('updatedAt');
        await call(docURL()+'?'+mask.map(m=>'updateMask.fieldPaths='+m).join('&'),{method:'PATCH',headers:{Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({fields})})}
      setMeta({last:Date.now()});state='ok';lastErr='';
      if(changed.length)window.dispatchEvent(new CustomEvent('revsync:updated',{detail:{keys:changed}}));
    }catch(e){state=e.offline?'offline':'error';lastErr=e.message}
    finally{emit()}
  })();
  try{await running}finally{running=null;if(again){again=false;setTimeout(()=>sync(),50)}}
  return status();
}
function dirty(){if(!auth)return;clearTimeout(timer);timer=setTimeout(()=>sync(),2500)}
addEventListener('online',()=>sync());
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')sync();else if(timer){clearTimeout(timer);sync()}});
addEventListener('pagehide',()=>{if(timer){clearTimeout(timer);sync()}});
window.REVSYNC={ready,status,signIn:(e,p)=>signIn(e,p,false),signUp:(e,p)=>signIn(e,p,true),signOut,reset,sync,dirty,onChange:f=>{subs.add(f);return()=>subs.delete(f)},merge:mergeEfe,mergeHub};
if(auth)setTimeout(()=>sync(),400);
})();
