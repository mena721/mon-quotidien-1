/* « Pas motivé ? » : un seul petit pas à la fois, avec le droit d'arrêter. Le même dans la version actuelle et dans la bêta.
   REVELAN.open() l'affiche. Travailler 5 min (À savoir puis un vrai exercice du planning), bouger 2 min, ou souffler 1 min. */
(function(){
const ROOT=new URL('./',document.currentScript.src).href,BETA=!!window.REV_BETA;
const E=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const still=()=>!!window.REVUI?.reduced?.(),pad=n=>String(n).padStart(2,'0'),mmss=s=>Math.floor(s/60)+':'+pad(s%60);
const today=()=>{const x=new Date();return x.getFullYear()+'-'+pad(x.getMonth()+1)+'-'+pad(x.getDate())};
const js=u=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=ROOT+u;s.onload=ok;s.onerror=ko;document.head.append(s)});
let ready=null;
/* exercices et formules : chargés seulement quand on en a besoin */
function load(){return ready??=(async()=>{
  if(!document.querySelector('link[href*="katex.min.css"]')){const l=document.createElement('link');l.rel='stylesheet';l.href=ROOT+'lib/katex/katex.min.css';document.head.append(l)}
  if(!window.katex)await js('lib/katex/katex.min.js');
  if(!window.PARTIELS)await js('partiels/data.js');if(!window.PLAN2)await js('partiels/plan.js');
  if(!window.EXOS)await js('partiels/exos.js');if(!window.JOURS){await js('partiels/jours.js');await js('partiels/vacances.js')}
})().catch(e=>{ready=null;throw e})}
const tex=(s,d)=>{try{return katex.renderToString(s,{displayMode:d,throwOnError:false})}catch(e){return E(s)}};
const M=h=>h.split(/(<pre[\s\S]+?<\/pre>|<code>.+?<\/code>|\$\$[\s\S]+?\$\$|\$[^$]+?\$)/).map((x,i)=>i%2?(x[0]==='<'?x:x.startsWith('$$')?tex(x.slice(2,-2),true):tex(x.slice(1,-1),false)):x.replace(/ ([?:;!»])/g,'\u00a0$1').replace(/« /g,'«\u00a0')).join('');
/* de quoi commencer : l'exercice le plus court, d'abord dans ce qui est en retard ou prévu aujourd'hui, sinon dans la suite */
function picks(){const P=window.PLAN2,D=window.PARTIELS,t=today(),st=P.load().k,S={};P.mv(st);
  for(const j of Object.values(window.JOURS||{}))for(const s of j.s)S[s.id]=s;
  const l=[];for(const k of P.tasks){const s=S[k.id];if(!s||P.done(st,k.id,D)||P.examOf(D,k.sid)<=t)continue;const e=s.ex.filter(e=>!e.qcm&&!/^Bonus/.test(e.n)).sort((a,b)=>a.min-b.min)[0];if(e)l.push({k,s,e,now:k.date<=t})}
  return l.sort((a,b)=>b.now-a.now||(a.now?a.e.min-b.e.min:a.k.date.localeCompare(b.k.date)))}
const EN=x=>/^Question/.test(x.e.n)?x.s.src.split(/ : | \(/)[0]+', '+x.e.n.toLowerCase():x.e.n;
const SN=id=>window.PARTIELS?.S.find(s=>s.id===id)?.n||id;
const MV=[['squat','Squats','Descends comme pour t’asseoir. Va à ton rythme.'],['genoux','Montées de genoux','En marchant sur place, sans courir.'],['pompes','Pompes sur les genoux','Même deux ou trois, c’est très bien.']];
let host,Q,B,O,tick=null,run=0,from=null,job=null;
function build(){
  host=document.createElement('div');host.id='revelan';document.body.append(host);Q=host.attachShadow({mode:'open'});
  Q.innerHTML=`<link rel="stylesheet" href="${ROOT}lib/katex/katex.min.css"><style>
:host{all:initial;color-scheme:inherit}*{box-sizing:border-box;min-width:0}
.o{--p:${BETA?'var(--card,light-dark(#fff,#1a1c2b))':'light-dark(#fff,#1a1c2b)'};--i:${BETA?'var(--ink,light-dark(#121320,#f3f4fa))':'light-dark(#121320,#f3f4fa)'};--m:${BETA?'var(--mute,light-dark(#5b6283,#a8aed0))':'light-dark(#5b6283,#a8aed0)'};--s:${BETA?'var(--soft,light-dark(#eef0f8,#272a41))':'light-dark(#eef0f8,#272a41)'};--l:light-dark(rgb(16 24 40/.12),rgb(230 240 255/.14));--a:${BETA?'var(--g,light-dark(#3548b8,#a9b5ff))':'light-dark(#3548b8,#a9b5ff)'};--on:light-dark(#fff,#10131f);--c:var(--a);${BETA?'':'--ink:var(--i);--mute:var(--m);--line:var(--l);'}
 position:fixed;inset:0;z-index:9100;display:grid;place-items:center;background:rgb(0 0 0/.42);opacity:0;visibility:hidden;transition:opacity .22s,visibility .22s;font:500 17px/1.5 ${BETA?'Geist,':''}-apple-system,system-ui,sans-serif;color:var(--i)}
.o.on{opacity:1;visibility:visible}
.d{width:min(620px,calc(100vw - 3rem));height:min(680px,calc(100vh - 3rem));display:flex;flex-direction:column;background:var(--p);border-radius:28px;overflow:hidden;transform:translateY(22px);transition:transform .34s cubic-bezier(.22,.9,.24,1)}.on .d{transform:none}
button,a.b{font:inherit;color:inherit;border:0;background:none;cursor:pointer;text-decoration:none;-webkit-tap-highlight-color:transparent}button:focus-visible,a:focus-visible,summary:focus-visible{outline:3px solid var(--a);outline-offset:2px}
.h{display:flex;align-items:center;gap:12px;padding:12px 12px 8px 24px;min-height:64px}.h span{flex:1;font-weight:650;color:var(--m);font-size:15px}.h time{font-weight:700;font-size:20px;font-variant-numeric:tabular-nums}
.x{width:44px;height:44px;border-radius:50%;font-size:26px;line-height:1;padding:0}.x:hover{background:var(--s)}
.g{height:5px;margin:0 24px;border-radius:5px;background:var(--s);overflow:hidden}.g i{display:block;height:100%;background:var(--a);transform-origin:0 50%;transform:scaleX(var(--v,0));transition:transform 1s linear}.g[hidden],time[hidden]{display:none}
.c:focus{outline:0}.c{flex:1;overflow:hidden auto;padding:18px 24px 24px;display:flex;flex-direction:column}.c>.mid{margin:auto 0}
h2{font-size:31px;line-height:1.14;letter-spacing:-.03em;margin:0 0 10px;font-weight:700;text-wrap:balance}h3{font-size:20px;margin:0 0 8px;line-height:1.3}h4{margin:18px 0 6px;font-size:15px;color:var(--a)}
p{margin:0 0 12px;text-wrap:pretty}.m{color:var(--m);font-size:15.5px}
.k{display:grid;gap:12px;margin-top:22px}.k button{display:block;width:100%;text-align:left;padding:17px 20px;border-radius:20px;background:var(--s);transition:transform .18s}.k button:active{transform:scale(.98)}.k b{display:block;font-size:19px;font-weight:680}.k small{display:block;font-size:15px;color:var(--m)}.k button:first-child{background:var(--a);color:var(--on)}.k button:first-child small{color:inherit;opacity:.88}
.f{display:flex;flex-wrap:wrap;gap:10px;padding:12px 20px calc(env(safe-area-inset-bottom,0px) + 16px);border-top:1px solid var(--l)}.f:empty{display:none}.f p{flex:1 0 100%;margin:0 0 2px;font-weight:650}.b{flex:1;display:grid!important;place-items:center;text-align:center;min-height:50px;padding:6px 16px!important;border-radius:99px!important;font-weight:650!important;background:var(--s)!important}.b.go{background:var(--a)!important;color:var(--on)!important}
.t{line-height:1.6}.t ul,.t ol{padding-left:20px;margin:0 0 12px}.t li{margin:5px 0}.t pre{background:var(--s);border-radius:14px;padding:12px 14px;overflow:auto;font-size:14px;line-height:1.5}.t code{background:var(--s);border-radius:6px;padding:1px 5px;font-size:.9em}.t table{border-collapse:collapse;display:block;overflow:auto}.t td,.t th{border:1px solid var(--l);padding:5px 9px}.t svg{display:block;max-width:100%;margin:0 auto 10px;color:var(--i)}.t .katex-display{overflow:auto hidden;margin:.7em 0;padding:2px 0}
details{border-top:1px solid var(--l);margin-top:14px;padding-top:4px}summary{cursor:pointer;font-weight:680;color:var(--a);padding:10px 0}
.ce{text-align:center}.ce img{width:min(300px,76%);height:210px;object-fit:contain;display:block;margin:0 auto 10px}.n{font-size:66px;line-height:1;font-weight:700;letter-spacing:-.04em;font-variant-numeric:tabular-nums;margin:12px 0}
.r{width:200px;height:200px;border-radius:50%;margin:20px auto 26px;display:grid;place-items:center;background:var(--a);color:var(--on);font-weight:680;font-size:20px;transform:scale(.62);transition:transform 4s ease-in-out}
@media (max-width:700px){.o{place-items:stretch}.d{width:100%;height:100%;border-radius:0;padding-top:env(safe-area-inset-top,0px)}.h{padding-left:20px}.g{margin:0 20px}.c{padding:18px 20px 24px}}
@media (max-height:700px){.k{gap:8px;margin-top:14px}.k button{padding:10px 18px}h2{font-size:26px}}
@media (prefers-reduced-motion:reduce){.o,.d,.r{transition:none}}
</style><div class="o"><div class="d" role="dialog" aria-modal="true" aria-label="Pas motivé ?"><div class="h"><span></span><time hidden></time><button class="x" aria-label="Fermer">×</button></div><div class="g" hidden><i></i></div><div class="c" tabindex="-1"></div><div class="f"></div></div></div>`;
  O=Q.querySelector('.o');B=Q.querySelector('.c');
  O.addEventListener('click',e=>{if(e.target===O||e.target.closest('.x')){shut();return}const b=e.target.closest('[data-a]');if(b)ACT[b.dataset.a]?.()});
  Q.addEventListener('toggle',()=>fit(),true);
  addEventListener('keydown',e=>{if(e.key==='Escape'&&O.classList.contains('on')&&!Q.activeElement){e.stopPropagation();shut()}},true);
  Q.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){shut();return}
    if(e.key==='Tab'){const f=[...Q.querySelectorAll('button,a[href],summary')].filter(b=>b.getClientRects().length),k=f.indexOf(Q.activeElement);e.preventDefault();f[(k+(e.shiftKey?-1:1)+f.length)%f.length]?.focus()}});
}
const fit=()=>Q.querySelectorAll('.katex-display').forEach(e=>{e.style.fontSize='';const w=e.clientWidth,s=e.scrollWidth;if(w&&s>w+1)e.style.fontSize=Math.max(.68,w/s*.98)+'em'});
const btn=(a,t,go)=>`<button class="b${go?' go':''}" data-a="${a}">${t}</button>`;
/* une page à la fois : titre du haut, contenu, boutons */
function show(top,body,foot=''){Q.querySelector('.h span').textContent=top;B.innerHTML=body;Q.querySelector('.f').innerHTML=foot;B.scrollTop=0;requestAnimationFrame(fit);
  if(!still())[...B.children].forEach((e,n)=>e.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:280,delay:n*35,easing:'cubic-bezier(.22,.9,.24,1)',fill:'backwards'}));B.focus({preventScroll:true})}
function bar(left,tot){const t=Q.querySelector('time'),g=Q.querySelector('.g');t.hidden=g.hidden=left==null;if(left==null)return;t.textContent=mmss(left);g.firstChild.style.setProperty('--v',1-left/tot)}
const stop=()=>{clearInterval(tick);tick=null;run++};

function home(){stop();save();job=null;bar();show('Pas motivé ?',`<div class="mid"><h2>C’est pas grave. On fait juste un petit pas.</h2><p class="m">L’envie vient souvent après avoir commencé. Et tu as le droit d’arrêter juste après.</p>
  <div class="k"><button data-a="work"><b>Travailler 5 minutes</b><small>Un seul exercice, déjà choisi pour toi</small></button>${BETA?`<button data-a="lire"><b>Juste lire</b><small>Un bout de cours utile pour tes partiels, sans exercice</small></button>`:''}<button data-a="move"><b>Bouger 2 minutes</b><small>3 mouvements faciles, sans matériel</small></button><button data-a="rest"><b>Je suis crevé</b><small>Souffler une minute, puis se reposer</small></button></div></div>`)}
async function work(){show('5 minutes','<p class="mid m">Je te cherche un exercice…</p>');const me=run;
  try{await load()}catch(e){if(me===run)show('5 minutes','<p class="mid">Impossible de charger les exercices. Vérifie ta connexion, puis réessaie.</p>',btn('home','Retour')+btn('work','Réessayer',1));return}
  if(me!==run)return;const l=picks();if(!l.length){show('5 minutes','<div class="mid"><h2>Rien à faire ici, tout est coché.</h2><p class="m">Profite, tu l’as mérité.</p></div>',btn('close','Fermer',1));return}
  job={l,i:0,s:0,end:0,tot:0};ask()}
/* « Juste lire » (bêta) : trois petites pages tirées d'un cours condensé, puis un exercice proposé, jamais imposé */
let lec=null;
async function lire(){stop();job=null;bar();show('Juste lire','<p class="mid m">Je te cherche quelque chose à lire…</p>');const me=run;
  try{await load();if(!window.COURST)await js('beta/cours/map.js');if(!window.COURS)await js('beta/cours/data.js')}catch(e){if(me===run)show('Juste lire','<p class="mid">Impossible de charger les cours. Vérifie ta connexion, puis réessaie.</p>',btn('home','Retour')+btn('lire','Réessayer',1));return}
  if(me!==run)return;const l=picks(),P=window.PLAN2,D=window.PARTIELS,t=today(),st=P.load().k,vu=new Set(),c=[];
  /* d'abord les chapitres des séances à faire, dans l'ordre du planning ; un seul par séance */
  const ks=[...l.map(x=>x.k),...P.tasks.filter(k=>!P.done(st,k.id,D)&&P.examOf(D,k.sid)>t)];
  for(const k of ks){const h=COURS.of(k.id).find(h=>!vu.has(h.id));if(h){vu.add(h.id);c.push(h)}}
  if(!c.length)c.push(...COURS.C);lec={c,i:0,l};lis1()}
const DJ=c=>{const D=window.PARTIELS,n=Math.round((new Date(window.PLAN2.examOf(D,c.sid)+'T12:00')-new Date(today()+'T12:00'))/864e5);return n>1?`Partiel dans ${n} jours`:n===1?'Partiel demain':''};
function lis1(){const c=lec.c[lec.i];show('Page 1 sur 3',`<p class="m">${E(SN(c.sid))}</p><h2>${E(c.n)}</h2><p class="m">Rien à retenir, rien à faire. Juste lire, une ou deux minutes.</p><div class="t"><ul>${c.key.map(x=>`<li>${M(x)}</li>`).join('')}</ul></div>`,(lec.c.length>1?btn('lisautre','Autre sujet'):'')+btn('lis2','Continuer',1))}
function lis2(){const c=lec.c[lec.i],s=c.s.find(s=>/exemple/i.test(s[0]))||[...c.s].sort((a,b)=>a[1].length-b[1].length)[0];show('Page 2 sur 3',`<h2>${E(s[0])}</h2><div class="t">${M(s[1])}</div>`,btn('lis1','Page d’avant')+btn('lis3','Continuer',1))}
function lis3(){const c=lec.c[lec.i],x=lec.l.find(x=>COURS.of(x.k.id).includes(c)),d=DJ(c);show('Page 3 sur 3',`<h2>À quoi ça sert pour l’examen</h2>${d?`<p class="m">${d}</p>`:''}<div class="t"><p>${M(c.ex)}</p><h4>Un piège à éviter</h4><p>${M(c.pi[0])}</p></div>${x?`<h4>Envie d’essayer ?</h4><p>${E(EN(x))}, ${x.e.min} min. Le corrigé est juste en dessous.</p>`:'<p>Tu as avancé, même sans exercice.</p>'}`,btn('close','J’arrête là')+(x?btn('lisexo','Essayer l’exercice',1):btn('lisautre','Lire autre chose',1)))}
function lisexo(){const c=lec.c[lec.i],i=lec.l.findIndex(x=>COURS.of(x.k.id).includes(c));job={l:lec.l,i,s:0,end:0,tot:0};ask()}
function ask(){const x=job.l[job.i];show('Étape 1 sur 3',`<div class="mid"><h2>Prends une feuille et un stylo.</h2><p>C’est la seule chose à faire maintenant.</p><p class="m">Ensuite, 5 minutes sur : <b>${E(SN(x.k.sid))}</b>, ${E(EN(x))}.</p></div>`,(job.l.length>1?btn('other','Autre exercice'):'')+btn('read','C’est fait',1))}
function read(){const x=job.l[job.i];clock(300);show('Étape 2 sur 3',`<h2>Lis juste ça.</h2><p class="m">Pas besoin de tout retenir : tu pourras revenir ici.</p><div class="t">${M(x.s.no||'')}</div>`,btn('try','Passer à l’exercice',1))}
function attempt(){const x=job.l[job.i];show('Étape 3 sur 3',`<h2>Essaie de commencer.</h2><p class="m">Si tu bloques, ouvre le corrigé et recopie-le en cherchant à comprendre. Ça compte aussi.</p><h3>${E(EN(x))}</h3><div class="t">${M(x.e.e)}</div><details><summary>Voir le corrigé</summary><div class="t">${M(x.e.c||'')}</div></details>`,btn('read2','Relire le cours')+btn('done','J’ai fini',1));if(job.up)over()}
function clock(n){if(!job||tick)return;job.end=Date.now()+n*1000;job.tot=n;job.up=false;
  const up=()=>{const left=Math.max(0,Math.ceil((job.end-Date.now())/1000));bar(left,job.tot);if(!left){clearInterval(tick);tick=null;job.s+=job.tot;job.tot=0;job.up=true;navigator.vibrate?.(60);over()}};tick=setInterval(up,500);up()}
/* les 5 minutes sont passées : on le dit sans couper la lecture */
function over(){Q.querySelector('.f').innerHTML=`<p>5 minutes de faites. Tu as le droit d’arrêter.</p>${btn('done','J’arrête là')}${btn('more','Encore 5 min',1)}`}
const spent=()=>job?job.s+(tick&&job.tot?Math.max(0,Math.min(job.tot,Math.round(job.tot-(job.end-Date.now())/1000))):0):0;
/* temps ajouté au bilan, comme le chrono de séance */
function save(){if(!job)return;const s=spent(),x=job.l[job.i];job.s=0;job.tot=0;if(s<60)return;const P=window.PLAN2,p=P.load().k['tm:'+x.k.id]?.v?.s||0;P.set('tm:'+x.k.id,{s:p+s,d:today()});dispatchEvent(new CustomEvent('revsync:updated',{detail:{keys:['part-v1']}}))}
function done(){const s=spent(),m=Math.max(1,Math.round(s/60));stop();save();job=null;bar();show('C’est fait',`<div class="mid"><h2>Tu t’y es mis. C’était ça, le plus dur.</h2><p>${s<60?'Même moins d’une minute, c’est un début.':`${m} minute${m>1?'s':''} de travail, ajoutée${m>1?'s':''} à ton bilan.`}</p><p class="m">Tu peux t’arrêter là sans culpabiliser, ou profiter de l’élan.</p></div>`,btn('close','J’arrête là')+btn('work','Un autre exercice',1))}

function move(){stop();const me=run;let i=0,left=8,go=false;const T=30;
  const pic=()=>show(`Mouvement ${i+1} sur 3`,`<div class="mid ce"><img src="${ROOT}sport/img/${MV[i][0]}.webp" alt=""><h2>${MV[i][1]}</h2><p class="m">${MV[i][2]}</p><div class="n"></div><p class="m st"></p></div>`,btn('stopmove','J’arrête là')+btn('skip','Suivant',1));
  const put=()=>{Q.querySelector('.n').textContent=left;Q.querySelector('.st').textContent=go?'C’est parti':'Prépare-toi'};
  const next=()=>{i++;if(i>2){ended(true);return false}left=8;go=false;pic();return true};
  job=null;ACT.skip=()=>{if(me!==run)return;if(!go){go=true;left=T;put()}else if(next())put()};ACT.stopmove=()=>ended(i>0||go);
  const ended=ok=>{stop();show('C’est fait',`<div class="mid"><h2>${ok?'Tu as bougé. Ça compte.':'Pas de souci.'}</h2><p class="m">${ok?'Demain, tu peux refaire exactement pareil.':'Tu peux réessayer plus tard, même une minute.'}</p></div>`,btn('close','J’arrête là')+btn('sport','La vraie séance',1))};
  pic();put();tick=setInterval(()=>{if(document.hidden)return;left--;if(left<=0){if(!go){go=true;left=T;navigator.vibrate?.(40)}else{navigator.vibrate?.(40);if(!next())return}}put()},1000)}
function rest(){stop();const me=run;let n=0,s=0;show('Souffler',`<div class="mid ce"><h2>Une minute, rien d’autre.</h2><div class="r"></div><p class="m">Suis le cercle.</p></div>`,btn('restend','Passer'));
  const c=Q.querySelector('.r'),step=()=>{if(me!==run)return;const inn=s===0;c.textContent=inn?'Inspire':'Expire';if(!still()){c.style.transitionDuration=inn?'4s':'6s';c.style.transform=inn?'scale(1)':'scale(.62)'}};
  void c.offsetWidth;step();let t=0;tick=setInterval(()=>{t++;if(s===0&&t===4){s=1;t=0;step()}else if(s===1&&t===6){s=0;t=0;n++;if(n>=6)restend();else step()}},1000)}
function restend(){stop();show('Repos',`<div class="mid"><h2>Repose-toi pour de vrai.</h2><p>Dormir ou couper un moment, c’est aussi avancer. Pose l’appli, elle sera là demain.</p><p class="m">Si tu n’as envie de rien depuis un moment, parles-en à quelqu’un de proche. Tu n’as pas à gérer ça seul.</p></div>`,btn('work','Finalement, 5 min')+btn('close','Je me repose',1))}

const ACT={home,lire,lis1,lis2,lis3,lisexo,lisautre:()=>{lec.i=(lec.i+1)%lec.c.length;lis1()},work:()=>{stop();save();bar();work()},move,rest,restend,other:()=>{job.i=(job.i+1)%job.l.length;ask()},read,read2:()=>{read();if(job.up)over()},try:attempt,done,more:()=>{clock(300);attempt()},close:()=>shut(),sport:()=>{shut();BETA&&window.REVDESK?.on?REVDESK.open('sport/index.html'):location.href=BETA?'sport/index.html':ROOT+'sport/'}};
function open(){if(!host)build();from=document.activeElement;home();document.documentElement.style.overflow='hidden';void host.offsetWidth;O.classList.add('on');for(const t of [50,350])setTimeout(()=>{if(O.classList.contains('on')&&!Q.activeElement)B.focus({preventScroll:true})},t)}
function shut(){stop();save();job=null;O.classList.remove('on');document.documentElement.style.overflow='';from?.focus?.({preventScroll:true})}
window.REVELAN={open,close:shut};
})();
