/* Révisions Σ : l'IA qui marche sans internet. Une photo de plat est reconnue sur l'appareil (ia/oeil.js), une question courante a sa réponse ici.
   Rien ne sort du téléphone. Le modèle (environ 100 Mo) se télécharge une seule fois, à la demande, et reste dans sa propre réserve. */
(function(){
'use strict';
const NOM='revs-ia',CLE='rev-s-ial',LOURD=['clip-0.bin','clip-1.bin','clip-2.bin','clip-3.bin'].map(f=>'ia/'+f),LEGER=['oeil.js','ort.wasm.min.mjs','ort-wasm-simd-threaded.mjs','ort-wasm-simd-threaded.wasm','mots.bin','mots.json'].map(f=>'ia/'+f),TOTAL=88857939+14848852+240000;
let av=0,pose=0,cours=null,w=null,pr=null,rep=null,n=0,fin=0,dit=()=>{};
const mis=()=>{try{return localStorage.getItem(CLE)==='1'}catch(e){return false}},note=v=>{try{v?localStorage.setItem(CLE,'1'):localStorage.removeItem(CLE)}catch(e){}};
const possible=()=>typeof caches!=='undefined'&&typeof Worker!=='undefined'&&typeof WebAssembly!=='undefined';
/* on reprend là où on s'était arrêté : chaque morceau déjà rangé n'est pas repris */
function installe(){return cours||=(async()=>{av=0;pose=0;dit();try{const c=await caches.open(NOM);let recu=0;for(const u of [...LOURD,...LEGER]){const d=await c.match(u);if(d){recu+=(await d.blob()).size;av=Math.min(.99,recu/TOTAL);dit();continue}
      const r=await fetch(u,{cache:'no-cache'});if(!r.ok)throw new Error('Le téléchargement s’est arrêté');const l=r.body.getReader(),m=[];for(;;){const {done,value}=await l.read();if(done)break;m.push(value);recu+=value.length;const a=Math.min(.99,recu/TOTAL);if(a-av>.01){av=a;dit()}}
      await c.put(u,new Response(new Blob(m),{headers:{'Content-Type':r.headers.get('Content-Type')||'application/octet-stream'}}))}
    try{await navigator.storage?.persist?.()}catch(e){}note(1);av=1;return true}finally{cours=null;dit()}})()}
async function retire(){dort();note(0);await caches.delete(NOM);dit()}
const dort=()=>{clearTimeout(fin);w?.terminate();w=null;pr=null;if(rep){rep.ko(new Error('Arrêté'));rep=null}};
/* le modèle prend de la mémoire : on le réveille à la première photo, on le rendort après deux minutes */
function reveille(){return pr||=(async()=>{const c=await caches.open(NOM),B=[];for(const u of LOURD){const r=await c.match(u);if(!r){note(0);dit();throw new Error('L’IA hors ligne n’est plus là. Installe-la à nouveau')}B.push(await r.blob())}
    const a=await new Blob(B).arrayBuffer();w=new Worker('ia/oeil.js',{type:'module'});await new Promise((ok,ko)=>{w.onerror=()=>ko(new Error('L’IA hors ligne ne démarre pas'));w.onmessage=({data:m})=>m.pret?ok():ko(new Error(m.err));w.postMessage({poids:a},[a])});
    w.onmessage=({data:m})=>{const r=rep;if(!r||m.n!==r.n)return;rep=null;m.err?r.ko(new Error(m.err)):r.ok(m.l)};w.onerror=()=>{const r=rep;dort();r?.ko(new Error('L’IA hors ligne s’est arrêtée'))}})().catch(e=>{dort();throw e})}
/* deux regards : le centre de la photo, puis la photo entière */
const vues=u=>new Promise((ok,ko)=>{const i=new Image();i.onerror=()=>ko(new Error('Cette image ne s’ouvre pas'));i.onload=()=>{const f=(x,y,l,h)=>{let c=document.createElement('canvas');const g=c.getContext('2d',{willReadFrequently:true});let p=Math.max(224,Math.min(448,l)),q=Math.max(224,Math.min(448,h));c.width=p;c.height=q;g.imageSmoothingQuality='high';g.drawImage(i,x,y,l,h,0,0,p,q);const d=document.createElement('canvas'),k=d.getContext('2d',{willReadFrequently:true});d.width=d.height=224;k.imageSmoothingQuality='high';k.drawImage(c,0,0,224,224);return k.getImageData(0,0,224,224).data};const W=i.naturalWidth,H=i.naturalHeight,m=Math.min(W,H);ok(Math.max(W,H)/m<1.08?[f(0,0,W,H)]:[f((W-m)/2,(H-m)/2,m,m),f(0,0,W,H)])};i.src=u});
/* -> [[ligne de la liste, vraisemblance de 0 à 1]…] ; négatif : ce n'est pas un plat */
async function voir(u){const v=await vues(u);await reveille();clearTimeout(fin);const l=await new Promise((ok,ko)=>{rep={n:++n,ok,ko};w.postMessage({n,vues:v});setTimeout(()=>{if(rep?.ok===ok){dort();ko(new Error('L’IA hors ligne met trop de temps'))}},60000)});fin=setTimeout(dort,120000);const m=l[0][1],e=l.map(([i,a])=>[i,Math.exp((a-m)*100)]),t=e.reduce((q,x)=>q+x[1],0);return e.map(([i,a])=>[i,a/t]).slice(0,7)}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!rep&&!cours)dort()});
/* ---------- les questions courantes, sans internet ---------- */
const Q=[
[/\b(malaise|vertige|diabet|evanoui|tremble|insuline|hypogly)/,'Si tu te sens mal, mange ou bois quelque chose de sucré et parle-en vite à un médecin. Ta santé passe avant le défi. En urgence : le 15.'],
[/\b(craque|rechute|ecart|j ai mange trop|abuse|nul|culpabilis)/,'Ça arrive à tout le monde, et tu ne perds rien : tu restes à ton camp. Bois un verre d’eau, ne saute pas le prochain repas, et repars normalement. Un écart ne change rien à ce que tu as déjà fait.'],
[/\b(envie|besoin|crave|manque|resister|tente)/,'Attends 10 minutes : bois un grand verre d’eau, lève-toi, change de pièce. Si elle est toujours là, mange un vrai truc : une pomme et des amandes, ou un yaourt nature avec des fruits. L’envie passe presque toujours.'],
[/\b(petit dej|petit dejeuner|matin|ptit dej)/,'Le plus simple : 2 œufs et du pain, avec un fruit. Sinon des flocons d’avoine, du lait et une banane. Ou un yaourt nature, des fruits et une poignée de noix.'],
[/\b(gouter|quatre heure|4h|16h|grignot|collation|snack)/,'Un fruit et une poignée d’amandes, du pain et du fromage, ou un yaourt nature avec une banane. Prends quelque chose qui se mâche : ça cale mieux.'],
[/\b(fast ?food|mcdo|burger king|kfc|quick|tacos)/,'Un burger, des frites et de l’eau. Évite surtout le soda, le ketchup, la sauce barbecue et le dessert : c’est là que se cache presque tout le sucre.'],
[/\b(resto|restaurant|soiree|anniversaire|invite|fete)/,'Mange le plat que tu veux, bois de l’eau pétillante avec du citron, et prends un café ou un fruit au dessert. Si on t’offre un gâteau, une petite part suffit : note-la, et c’est tout.'],
[/\b(boire|boisson|soif)/,'Eau, eau pétillante avec du citron, café ou thé sans sucre, infusion froide. Un jus de fruits, même pur jus, compte comme du sucre.'],
[/\b(miel|agave|erable|sucre de coco|sucre roux|cassonade)/,'Oui, ça compte : miel, sirops et sucre roux sont du sucre comme un autre. Une cuillère à café de miel, c’est environ 6 g.'],
[/\b(edulcorant|aspartame|stevia|zero|light)/,'Zéro sucre, donc ça ne compte pas dans ta dose. Mais ton goût reste habitué au très sucré : garde ça pour dépanner, pas tous les jours.'],
[/\b(fruit|banane|pomme).*(compte|droit|autoris|trop|peux)|\b(compte|droit|peux).*(fruit|banane|pomme)/,'Les fruits entiers ne comptent pas : mange-en deux ou trois par jour sans te poser de question. Seuls les jus et les smoothies comptent.'],
[/\b(mal de tete|mal a la tete|fatigue|creve|irrit)/,'C’est courant les premiers jours, et ça passe. Bois plus d’eau, dors, et mange assez : du pain, du riz ou des pâtes à chaque repas. Si ça dure ou que c’est fort, parles-en à un médecin.'],
[/\b(muscl|maigri|poids|ventre|gras|abdos|resultat|visible)/,'Réduire le sucre aide, mais c’est l’ensemble qui change un corps : de vrais repas, ton sport et du sommeil. Compte plutôt en mois qu’en jours, et ne saute pas de repas.'],
[/\b(sport|seance|entrainement|muscu)/,'Avant : une banane ou du pain. Pendant : de l’eau. Après : un vrai repas avec des protéines et des féculents. Pas besoin de boisson sucrée pour moins d’une heure et demie.'],
[/\b(revis|concentr|exam|partiel)/,'Pour tenir une séance : eau, amandes et un fruit. Le sucre rapide te réveille vingt minutes, puis te fatigue.'],
[/\b(dessert|sucre|doux)\b.*\b(place|remplac|alternative)|\b(remplac|alternative)/,'Un fruit bien mûr, un yaourt nature avec de la cannelle, une pomme chaude au four, ou un carré de chocolat à 85 %.'],
[/\b(combien|dose|maximum|limite)/,'L’OMS conseille moins de 25 g de sucre ajouté par jour, environ 5 morceaux. Ta dose à toi est dans l’onglet « Ma dose ».']];
const repond=(t,net)=>{const q=net(t);return Q.find(([r])=>r.test(q))?.[1]||''};
window.IAL={etat:()=>cours?'cours':mis()?'ok':'',avance:()=>av,possible,installe,retire,voir,repond,suivi:f=>{dit=f},dort,taille:'100 Mo'};
})();
