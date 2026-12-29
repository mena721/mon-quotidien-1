/* Révisions Mirage : le paysage de l'accueil suit le temps qu'il fait chez toi. Rien ne part tant que ce n'est pas activé.
   Seul le lieu, arrondi à une dizaine de kilomètres, est envoyé à Open-Meteo (gratuit, sans compte). Il reste dans rev-m-met, sur cet appareil, jamais dans la sauvegarde. */
(function(){
'use strict';
const {$,E,H,calme,lit,ecrit,A,ic,dire,groupe,ligne}=RV,CLE='rev-m-met';
let M=lit(CLE,null)||{},enc=0;const garde=o=>{M=o===null?{non:1}:{...M,...o};ecrit(CLE,M)};
/* codes de l'OMM : ce qu'on montre, et comment on le dit */
const genre=c=>c==null?'':c<=1?'clair':c===2?'peu':c===3?'gris':c<=48?'brume':c>=95?'orage':(c>=71&&c<=77)||c===85||c===86?'neige':'pluie';
const DIT=(c,j)=>({0:j?'Grand soleil':'Ciel dégagé',1:j?'Beau temps':'Ciel dégagé',2:'Quelques nuages',3:'Couvert',45:'Brouillard',48:'Brouillard givrant',51:'Bruine',53:'Bruine',55:'Bruine',56:'Bruine verglaçante',57:'Bruine verglaçante',61:'Petite pluie',63:'Il pleut',65:'Forte pluie',66:'Pluie verglaçante',67:'Pluie verglaçante',71:'Il neigeote',73:'Il neige',75:'Il neige fort',77:'Il neige',80:'Averses',81:'Averses',82:'Grosses averses',85:'Averses de neige',86:'Averses de neige'})[c]||(c>=95?'Orage':'');
const frais=()=>M.on&&M.t&&Date.now()-M.t<5*36e5,deg=()=>`${Math.round(M.tp)||0}`.replace('-','−')+'°';
RV.temps=()=>frais()?genre(M.c):'';
RV.tempsT=()=>frais()?`${DIT(M.c,M.j)}, ${deg()}`:'';
/* l'heure de la lumière : les moments se calent sur le vrai lever et le vrai coucher */
RV.soleil7=()=>{if(!M.on||!M.lev)return null;const h=x=>+x.slice(11,13)+ +x.slice(14,16)/60,L=h(M.lev),S=h(M.cou);if(!(S>L+4))return null;const D=S-L;return{aube:L-1.6,matin:L+.5,midi:L+D*.36,gouter:L+D*.72,soir:S-.8,veille:S+.8,nuit:Math.min(S+3.6,23.9)}};
async function va_(force){if(!M.on||enc||!navigator.onLine||!force&&M.t&&Date.now()-M.t<25*6e4)return;enc=1;const av=[genre(M.c),RV.tempsT(),RV.lumiere()].join();
  try{const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${M.la}&longitude=${M.lo}&current=temperature_2m,weather_code,is_day&daily=sunrise,sunset&timezone=auto&forecast_days=1`,{referrerPolicy:'no-referrer',credentials:'omit',cache:'no-store'});if(!r.ok)throw 0;const j=await r.json(),c=j.current;if(typeof c?.weather_code!=='number'||typeof c.temperature_2m!=='number')throw 0;
    garde({c:c.weather_code,tp:c.temperature_2m,j:c.is_day?1:0,lev:String(j.daily?.sunrise?.[0]||''),cou:String(j.daily?.sunset?.[0]||''),t:Date.now()});
    if([genre(M.c),RV.tempsT(),RV.lumiere()].join()!==av){RV.fond?.();RV.perime();const e=RV.haut();if(e?.h==='jour'&&RV.modal.hidden&&!$('#feuille').open&&!/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName||''))RV.rafraichit()}}
  catch(e){if(force)dire('La météo ne répond pas. Je réessaie plus tard')}enc=0;red()}
setTimeout(va_,1500);setInterval(()=>{if(!document.hidden)va_()},3e5);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(va_,400)});addEventListener('online',()=>va_());
/* ---------- ce qui se pose sur le paysage ---------- */
const D='../decor/temps/',jr={aube:'aube',matin:'jour',midi:'jour',gouter:'jour',soir:'soir',veille:'nuit',nuit:'nuit'};
/* la lumière sous les nuages : moins de couleur, moins de contraste. sa saturation, co contraste, lu clarté ; le même calcul est refait au point près par finesse.js */
const REG={gris:[[.55,.90,.93],[.72,.96,.90]],pluie:[[.42,.80,.86],[.62,.92,.82]],orage:[[.38,.86,.70],[.55,.95,.68]],neige:[[.38,.68,1.02],[.62,.92,.94]],brume:[[.50,.80,1.04],[.60,.82,1.02]]};
const css=r=>r?`saturate(${r[0]}) contrast(${r[1]}) brightness(${r[2]})`:'';
RV.voile=k=>{const g=RV.temps();if(!g||/^f/.test(k)||g==='clair'||g==='peu')return{g,m:null,s:null,ciel:null,h1:'',h2:'',nu:g!=='clair',nei:!g};
  const [m,s_]=REG[g],n=k==='nuit'||k==='veille',f=n?r=>[r[0],r[1],Math.min(1,r[2])]:r=>r,t=jr[k],im=(q,o,st='')=>`<img class="tvo ${q}" src="${D}${q}-${t}.webp" alt="" draggable="false" style="--o:${o};${st}">`;
  const ne=g==='neige',pl=g==='pluie'||g==='orage',c=M.c,fort=[65,75,82,86].includes(c)||c>=95?1.35:[51,61,71,77].includes(c)?.7:1;
  return{g,m:f(m),s:f(s_),mc:css(f(m)),sc:css(f(s_)),ciel:`${D}ciel-${ne||g==='brume'?'clair':'sombre'}-${k}.webp`,nu:false,nei:false,
    h1:g==='brume'?im('mer',1):im('voile',ne?.7:pl?.7:.5)+(ne||pl?im('haut',ne?.8:.6):''),h2:(g==='brume'?im('mer',.5,'top:26%'):'')+((ne||pl)&&!calme()?`<div class="chu_ ${ne?"cne":"cpl"}" style="opacity:${Math.min(1,.9*fort)}">${(ne?[1,2,3]:[1,2]).map(i=>`<i class="t${i}"></i>`).join('')}</div>`:'')}};
/* ---------- réglage ---------- */
const lieu=()=>M.nom||'Autour de toi',corps=()=>M.on?`${groupe('',[ligne({ic:RV.tuileI('meteo'),t:E(lieu()),s:RV.tempsT()||'Je regarde le ciel'})])}<div class="bb"><button class="bt s" data-a="met0">Arrêter</button><button class="bt" data-a="metl">Changer de lieu</button></div>`:choisir();
const choisir=()=>`<p class="intro">S’il neige chez toi, il neige sur l’accueil. La lumière suit le vrai lever et le vrai coucher du soleil.</p><div class="bb"><button class="bt" data-a="metp">Utiliser ma position</button></div><form data-form="met" class="metf"><label class="ch_">Ou écris ta ville<input id="metv" autocomplete="address-level2" maxlength="60" enterkeyhint="search" placeholder="Lyon"></label><button class="bt s">Choisir</button></form><div id="metr"></div><p class="mu">Ton lieu est arrondi à une dizaine de kilomètres, gardé sur cet appareil et envoyé seulement au service météo, <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>.</p>`;
const ouvre=(h=corps())=>RV.feuille('La vraie météo',`<div id="metz">${h}</div>`,{c:'pt'}),red=()=>{const z=$('#metz');if(z&&$('#feuille').open&&M.on&&!$('#metv',z))z.innerHTML=corps();const l=$('#metl');if(l)l.outerHTML=RV.metR()};
RV.metR=()=>`<button class="li" id="metl" data-a="met">${RV.tuileI('meteo')}<span class="lt"><b>Vraie météo</b><small>${M.on?E(`${lieu()}${RV.tempsT()?' : '+RV.tempsT().replace(/^./,x=>x.toLowerCase()):''}`):'Le paysage suit le temps chez toi'}</small></span><em>${M.on?'Oui':'Non'}</em>${ic('d','chv')}</button>`;
/* proposé une fois sur l'accueil, tant qu'on n'a ni accepté ni refusé */
RV.metL=()=>M.on||M.non?'':ligne({a:'met',ic:RV.tuileI('meteo'),t:'La vraie météo ici',s:'S’il neige chez toi, il neige sur l’accueil'});
const pose=(la,lo,nom)=>{garde({on:1,non:0,la:Math.round(la*10)/10,lo:Math.round(lo*10)/10,nom:nom||'',c:null,t:0,lev:'',cou:''});$('#metz')&&($('#metz').innerHTML=corps());va_(1);RV.perime()};
Object.assign(A,{met(){ouvre()},metl(){$('#metz').innerHTML=choisir()},met0(){garde(null);RV.fferme();RV.fond?.();RV.perime();RV.rafraichit();dire('Météo arrêtée. Ton lieu est effacé')},
metp(b){if(!navigator.geolocation)return dire('Cet appareil ne donne pas sa position. Écris ta ville');b.disabled=true;b.textContent='Je cherche';/* une position large suffit, demandée une seule fois */navigator.geolocation.getCurrentPosition(p=>pose(p.coords.latitude,p.coords.longitude,''),()=>{if(b.isConnected){b.disabled=false;b.textContent='Utiliser ma position'}dire('Position refusée. Écris ta ville')},{enableHighAccuracy:false,maximumAge:36e5,timeout:12000})},
async f_met(f){const v=$('#metv').value.trim(),z=$('#metr');if(v.length<2)return;$('#metv').blur();if(!navigator.onLine)return dire('Il faut internet pour trouver ta ville');z.innerHTML='<p class="mu" role="status">Je cherche</p>';
  try{const r=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(v)}&count=5&language=fr&format=json`,{referrerPolicy:'no-referrer',credentials:'omit'});if(!r.ok)throw 0;const l=(await r.json()).results||[];if(!z.isConnected)return;
    z.innerHTML=l.length?groupe('',l.map(x=>`<button class="li" data-a="metc" data-la="${+x.latitude}" data-lo="${+x.longitude}" data-n="${E(String(x.name||''))}"><span class="lt"><b>${E(String(x.name||''))}</b><small>${E([x.admin2||x.admin1,x.country].filter(Boolean).join(', '))}</small></span></button>`)):'<p class="mu">Je ne trouve pas cette ville. Vérifie l’orthographe.</p>'}catch(e){if(z.isConnected)z.innerHTML='<p class="mu">La météo ne répond pas. Réessaie dans un moment.</p>'}},
metc(b){pose(+b.dataset.la,+b.dataset.lo,b.dataset.n)}});
RV.metTest=o=>{garde(o);RV.perime();RV.rafraichit()};
})();
