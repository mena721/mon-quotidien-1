/* Assistant Gemini partagé : la clé reste dans ce téléphone (localStorage), jamais dans le code. */
(function(){
const AK='gemini-key',MK='gemini-model',API='https://generativelanguage.googleapis.com/v1beta/';
const getKey=()=>{try{return (localStorage.getItem(AK)||'').trim()}catch(e){return ''}};
const setKey=k=>{try{if(k)localStorage.setItem(AK,k.trim());else localStorage.removeItem(AK);localStorage.removeItem(MK);localStorage.removeItem('gemini-models');localStorage.removeItem('gemini-raced')}catch(e){}};
const cached=()=>{try{return localStorage.getItem(MK)||''}catch(e){return ''}};
function explain(status,msg){
  msg=msg||'';
  if(/API key not valid|API_KEY_INVALID/i.test(msg))return 'Clé invalide : vérifie que tu as copié toute la clé (elle commence par « AIza »).';
  if(status===403&&/not been used|disabled|SERVICE_DISABLED/i.test(msg))return 'L\'API Gemini n\'est pas activée pour cette clé. Recrée une clé sur aistudio.google.com/apikey.';
  if(status===403)return 'Accès refusé par Google pour cette clé.';
  if(/location is not supported|User location/i.test(msg))return 'Gemini n\'est pas disponible depuis ce pays avec cette clé.';
  if(status===429)return 'Limite gratuite atteinte pour le moment : réessaie dans une minute.';
  if(status>=500)return 'Les serveurs de Gemini ont un souci, réessaie dans un instant.';
  return 'Erreur de Gemini ('+status+').';
}
async function req(path,key,body){
  let res;const ac=new AbortController(),z=setTimeout(()=>ac.abort(),50000);
  try{res=await fetch(API+path,{method:body?'POST':'GET',headers:{'x-goog-api-key':key,...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined,signal:ac.signal})}
  catch(e){clearTimeout(z);const er=new Error(ac.signal.aborted?'Gemini met trop de temps à répondre.':navigator.onLine?'Impossible de joindre Gemini (connexion bloquée ou instable).':'Pas de connexion : l\'assistant a besoin d\'internet.');er.raw=String(e&&e.message||e);throw er}
  const j=await res.json().catch(()=>({}));clearTimeout(z);if(ac.signal.aborted)throw new Error('Gemini met trop de temps à répondre.');
  if(!res.ok){const raw=j?.error?.message||'';const er=new Error(explain(res.status,raw));er.status=res.status;er.raw=raw;throw er}
  return j;
}
function rank(models){
  const ok=models.filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent')).map(m=>m.name.replace(/^models\//,'')).filter(n=>/^gemini/.test(n)&&!/(image|tts|audio|live|embed|vision|robotics|computer|nano|thinking)/i.test(n));
  const score=n=>{const v=parseFloat((n.match(/gemini-(\d+(?:\.\d+)?)/)||[])[1]||0);
    return (/flash/.test(n)?1000:0)+(/lite/.test(n)?60:0)+(/(preview|exp)/.test(n)?-500:0)+(/latest/.test(n)?-80:0)+(/-\d{3}$/.test(n)?-20:0)+v*10};
  return ok.sort((a,b)=>score(b)-score(a));
}
const LK='gemini-models';
const list=()=>{try{return JSON.parse(localStorage.getItem(LK)||'[]')}catch(e){return []}};
async function findModel(key,force){
  if(!force&&cached()&&list().length)return cached();
  const j=await req('models?pageSize=1000',key);
  const all=rank(j.models||[]);
  if(!all.length)throw new Error('Aucun modèle Gemini disponible pour cette clé.');
  try{localStorage.setItem(LK,JSON.stringify(all.slice(0,8)));localStorage.setItem(MK,all[0])}catch(e){}
  return all[0];
}
const busy=e=>e.status===429||e.status>=500||e.timeout||/high demand|overloaded|unavailable/i.test(e.raw||'');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
/* réflexion désactivée = réponse beaucoup plus rapide */
function tune(body,model){
  const g={...(body.generationConfig||{})};
  if(/gemini-3/.test(model))g.thinkingConfig={thinkingLevel:'low'};
  else if(/flash/.test(model))g.thinkingConfig={thinkingBudget:0};
  return {...body,generationConfig:g};
}
async function stream(model,key,body,onText){
  const ac=new AbortController();let first=false;
  const t=setTimeout(()=>{if(!first)ac.abort()},15000);
  let res;
  try{res=await fetch(API+'models/'+model+':streamGenerateContent?alt=sse',{method:'POST',signal:ac.signal,headers:{'x-goog-api-key':key,'Content-Type':'application/json'},body:JSON.stringify(body)})}
  catch(e){clearTimeout(t);const er=new Error(ac.signal.aborted?'Gemini met trop de temps à répondre.':navigator.onLine?'Impossible de joindre Gemini (connexion bloquée ou instable).':'Pas de connexion : l\'assistant a besoin d\'internet.');er.timeout=ac.signal.aborted;er.raw=String(e&&e.message||e);throw er}
  if(!res.ok){clearTimeout(t);const j=await res.json().catch(()=>({}));const raw=(Array.isArray(j)?j[0]:j)?.error?.message||'';const er=new Error(explain(res.status,raw));er.status=res.status;er.raw=raw;throw er}
  const rd=res.body.getReader(),dec=new TextDecoder();let buf='',out='',mu=0;
  try{
    for(let end=false;!end;){const {done,value}=await Promise.race([rd.read(),new Promise((_,n)=>{clearTimeout(mu);mu=setTimeout(()=>{ac.abort();n(new Error('coupé'))},first?20000:16000)})]);if(done){end=true;buf+='\n'}
      else buf+=dec.decode(value,{stream:true});let i;
      while((i=buf.indexOf('\n'))>=0){const line=buf.slice(0,i).trim();buf=buf.slice(i+1);
        if(!line.startsWith('data:'))continue;
        let j;try{j=JSON.parse(line.slice(5))}catch(e){continue}
        if(j.error){const er=new Error(explain(j.error.code||500,j.error.message));er.status=j.error.code;er.raw=j.error.message;throw er}
        const txt=(j.candidates?.[0]?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||'').join('');
        if(txt){if(!first){first=true;clearTimeout(t)}out+=txt;onText(out)}
        if(j.candidates?.[0]?.finishReason==='MAX_TOKENS'){out+=' …';onText(out)}
      }}
  }catch(e){clearTimeout(t);clearTimeout(mu);if(first){e.partial=out}if(ac.signal.aborted&&!first){const er=new Error('Gemini met trop de temps à répondre.');er.timeout=true;throw er}throw e}
  clearTimeout(t);clearTimeout(mu);
  return {candidates:[{content:{parts:[{text:out}]}}]};
}
async function generate(body,key,onText){
  key=key||getKey();if(!key)throw new Error('Aucune clé Gemini enregistrée.');
  let first=await findModel(key);
  try{if(!localStorage.getItem('gemini-raced')){localStorage.setItem('gemini-raced','1');race(key).catch(()=>{})}}catch(e){}
  let order=[first,...list().filter(m=>m!==first)].slice(0,6);
  let last;
  for(let round=0;round<2;round++){
    for(let i=0;i<order.length;i++){
      const model=order[i];const b=tune(body,model);
      try{const j=onText?await stream(model,key,b,onText):await req('models/'+model+':generateContent',key,b);
        try{localStorage.setItem(MK,model)}catch(e){}
        return {model,j}}
      catch(e){last=e;
        if(e.partial)throw e;
        if(e.status===400&&/thinking/i.test(e.raw||'')){try{const j=onText?await stream(model,key,body,onText):await req('models/'+model+':generateContent',key,body);localStorage.setItem(MK,model);return {model,j}}catch(e2){last=e2;if(!busy(e2))throw e2;continue}}
        if(e.status===404||e.status===400&&/model/i.test(e.raw||'')){if(round===0&&i===0){await findModel(key,true);order=[...new Set([...order,...list()])].slice(0,6)}continue}
        if(!busy(e))throw e;
      }
    }
    if(round===0)await wait(2000);
  }
  if(last&&busy(last))last.message='Gemini est surchargé en ce moment (tous les modèles essayés). Réessaie dans une minute.';
  throw last;
}
/* course : envoie un mini message à plusieurs modèles en même temps et garde le plus rapide */
async function race(key){
  key=key||getKey();if(!key)throw new Error('Aucune clé Gemini enregistrée.');
  await findModel(key,true);
  const cands=list().filter(m=>!/pro/.test(m)).slice(0,5);
  const res=await Promise.all(cands.map(async m=>{const t0=performance.now();
    try{await req('models/'+m+':generateContent',key,tune({contents:[{role:'user',parts:[{text:'Say OK'}]}],generationConfig:{maxOutputTokens:5}},m));return {m,ms:Math.round(performance.now()-t0)}}
    catch(e){return {m,err:e}}}));
  const ok=res.filter(r=>!r.err).sort((a,b)=>a.ms-b.ms);
  if(!ok.length){throw res[0].err}
  try{localStorage.setItem(MK,ok[0].m);localStorage.setItem(LK,JSON.stringify([...ok.map(r=>r.m),...list().filter(m=>!ok.some(r=>r.m===m))]));localStorage.setItem('gemini-raced','1')}catch(e){}
  return {model:ok[0].m,ms:ok[0].ms,all:res};
}
async function test(key){
  const {model,j}=await generate({contents:[{role:'user',parts:[{text:'Reply with the single word: ready'}]}],generationConfig:{maxOutputTokens:256}},key);
  return {model,text:(j.candidates?.[0]?.content?.parts||[]).map(p=>p.text||'').join('').trim()};
}
window.REVIA={getKey,setKey,findModel,generate,test,race,model:cached};
})();
