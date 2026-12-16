/* Assistant Gemini partagé : la clé reste dans ce téléphone (localStorage), jamais dans le code. */
(function(){
const AK='gemini-key',MK='gemini-model',API='https://generativelanguage.googleapis.com/v1beta/';
const getKey=()=>{try{return (localStorage.getItem(AK)||'').trim()}catch(e){return ''}};
const setKey=k=>{try{if(k)localStorage.setItem(AK,k.trim());else localStorage.removeItem(AK);localStorage.removeItem(MK);localStorage.removeItem('gemini-models')}catch(e){}};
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
  let res;
  try{res=await fetch(API+path,{method:body?'POST':'GET',headers:{'x-goog-api-key':key,...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined})}
  catch(e){const er=new Error(navigator.onLine?'Impossible de joindre Gemini (connexion bloquée ou instable).':'Pas de connexion : l\'assistant a besoin d\'internet.');er.raw=String(e&&e.message||e);throw er}
  const j=await res.json().catch(()=>({}));
  if(!res.ok){const raw=j?.error?.message||'';const er=new Error(explain(res.status,raw));er.status=res.status;er.raw=raw;throw er}
  return j;
}
function rank(models){
  const ok=models.filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent')).map(m=>m.name.replace(/^models\//,'')).filter(n=>/^gemini/.test(n)&&!/(image|tts|audio|live|embed|vision|robotics|computer|nano|thinking)/i.test(n));
  const score=n=>{const v=parseFloat((n.match(/gemini-(\d+(?:\.\d+)?)/)||[])[1]||0);
    return (/flash/.test(n)?1000:0)+(/lite/.test(n)?-150:0)+(/(preview|exp)/.test(n)?-500:0)+(/latest/.test(n)?-80:0)+(/-\d{3}$/.test(n)?-20:0)+v*10};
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
const busy=e=>e.status===429||e.status>=500||/high demand|overloaded|unavailable/i.test(e.raw||'');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function generate(body,key,onTry){
  key=key||getKey();if(!key)throw new Error('Aucune clé Gemini enregistrée.');
  let first=await findModel(key);
  const order=[first,...list().filter(m=>m!==first)].slice(0,6);
  let last;
  for(let round=0;round<2;round++){
    for(let i=0;i<order.length;i++){
      const model=order[i];
      try{const j=await req('models/'+model+':generateContent',key,body);
        try{localStorage.setItem(MK,model)}catch(e){}
        return {model,j}}
      catch(e){last=e;
        if(e.status===404||e.status===400&&/model/i.test(e.raw||'')){if(round===0&&i===0){await findModel(key,true)}continue}
        if(!busy(e))throw e;
        onTry&&onTry(model);
      }
    }
    await wait(2500);
  }
  if(last&&busy(last))last.message='Gemini est surchargé en ce moment (tous les modèles essayés). Réessaie dans une minute.';
  throw last;
}
async function test(key){
  const {model,j}=await generate({contents:[{role:'user',parts:[{text:'Reply with the single word: ready'}]}],generationConfig:{maxOutputTokens:256}},key);
  return {model,text:(j.candidates?.[0]?.content?.parts||[]).map(p=>p.text||'').join('').trim()};
}
window.REVIA={getKey,setKey,findModel,generate,test,model:cached};
})();
