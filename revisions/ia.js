/* Assistant Gemini partagé : la clé reste dans ce téléphone (localStorage), jamais dans le code. */
(function(){
const AK='gemini-key',MK='gemini-model',API='https://generativelanguage.googleapis.com/v1beta/';
const getKey=()=>{try{return (localStorage.getItem(AK)||'').trim()}catch(e){return ''}};
const setKey=k=>{try{if(k)localStorage.setItem(AK,k.trim());else localStorage.removeItem(AK);localStorage.removeItem(MK)}catch(e){}};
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
  const ok=models.filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent')).map(m=>m.name.replace(/^models\//,'')).filter(n=>/^gemini/.test(n)&&!/(image|tts|audio|live|embed|vision|robotics|computer|nano)/i.test(n));
  const score=n=>{const v=parseFloat((n.match(/gemini-(\d+(?:\.\d+)?)/)||[])[1]||0);
    return (/flash/.test(n)?1000:0)+(/lite/.test(n)?-300:0)+(/(preview|exp)/.test(n)?-500:0)+(/latest/.test(n)?50:0)+v*10};
  return ok.sort((a,b)=>score(b)-score(a));
}
async function findModel(key,force){
  if(!force&&cached())return cached();
  const j=await req('models?pageSize=1000',key);
  const best=rank(j.models||[])[0];
  if(!best){const er=new Error('Aucun modèle Gemini disponible pour cette clé.');throw er}
  try{localStorage.setItem(MK,best)}catch(e){}
  return best;
}
async function generate(body,key){
  key=key||getKey();if(!key)throw new Error('Aucune clé Gemini enregistrée.');
  let model=await findModel(key);
  try{return {model,j:await req('models/'+model+':generateContent',key,body)}}
  catch(e){if(e.status===404||e.status===400&&/model/i.test(e.raw||'')){model=await findModel(key,true);return {model,j:await req('models/'+model+':generateContent',key,body)}}throw e}
}
async function test(key){
  const {model,j}=await generate({contents:[{role:'user',parts:[{text:'Reply with the single word: ready'}]}],generationConfig:{maxOutputTokens:256}},key);
  return {model,text:(j.candidates?.[0]?.content?.parts||[]).map(p=>p.text||'').join('').trim()};
}
window.REVIA={getKey,setKey,findModel,generate,test,model:cached};
})();
