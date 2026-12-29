/* Révisions Σ : l'œil de l'IA locale. Tourne à part (l'écran reste fluide), sur l'appareil, sans rien envoyer.
   Modèle : SigLIP 2 ViT-B/16 (Google, licence Apache 2.0), partie « image », réduite à 96 Mo. Moteur : ONNX Runtime Web (Microsoft, licence MIT). */
import * as ort from './ort.wasm.min.mjs';
ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=new URL('./',import.meta.url).href;
const D=768;let s,E,I,H;
onmessage=async({data:m})=>{try{
  if(m.poids){const n=await(await fetch(new URL('mots2.json',import.meta.url))).json();I=n.i;const b=new Int8Array(await(await fetch(new URL('mots2.bin',import.meta.url))).arrayBuffer());E=new Float32Array(b.length);for(let i=0;i<I.length;i++){let q=0;for(let k=0;k<D;k++)q+=b[i*D+k]**2;q=Math.sqrt(q);for(let k=0;k<D;k++)E[i*D+k]=b[i*D+k]/q}
    /* la tête apprise sur 25 000 photos (tools/sigma-ia/entrainement) : pour chaque plat une échelle, un biais, puis 768 nombres */
    try{const r=await fetch(new URL('tete2.bin',import.meta.url));if(r.ok){const a=await r.arrayBuffer(),K=a.byteLength/(D+8)|0,e=new Float32Array(a,0,K),z=new Float32Array(a,K*4,K),w=new Int8Array(a,K*8),W=new Float32Array(K*D);for(let c=0;c<K;c++)for(let k=0;k<D;k++)W[c*D+k]=w[c*D+k]*e[c];H={K,z,W}}}catch(_){}
    s=await ort.InferenceSession.create(new Uint8Array(m.poids),{executionProviders:['wasm'],graphOptimizationLevel:'all'});postMessage({pret:1});return}
  const V=new Float32Array(D);for(const px of m.vues){const x=new Float32Array(3*224*224);for(let i=0;i<224*224;i++)for(let c=0;c<3;c++)x[c*50176+i]=px[i*4+c]/127.5-1;
    const r=(await s.run({x:new ort.Tensor('float32',x,[1,3,224,224])})).e.data;let q=0;for(const v of r)q+=v*v;q=Math.sqrt(q);for(let k=0;k<D;k++)V[k]+=r[k]/q}
  let q=0;for(const v of V)q+=v*v;q=Math.sqrt(q);const o={};for(let i=0;i<I.length;i++){let a=0;for(let k=0;k<D;k++)a+=V[k]/q*E[i*D+k];if(!(o[I[i]]>a))o[I[i]]=a}
  for(let k=0;k<D;k++)V[k]/=q;
  /* ce que disent les mots, corrigé par ce que l'entraînement a montré */
  if(H)for(const i in o){const c=i>=0?+i:H.K-6-i;let a=H.z[c];for(let k=0;k<D;k++)a+=V[k]*H.W[c*D+k];o[i]+=a/100}
  postMessage({n:m.n,v:V,l:Object.entries(o).map(([k,v])=>[+k,v]).sort((a,b)=>b[1]-a[1])})}catch(e){postMessage({n:m.n,err:String(e&&e.message||e)})}};
