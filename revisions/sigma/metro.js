/* Révisions Σ : les métros les plus proches, sur un plan en 3D. Les stations sont dans l'appareil (d/metro.js) : la liste marche sans internet.
   Le fond vient de l'IGN (Géoplateforme) ; chaque morceau vu est gardé. La position n'est envoyée que si on demande le chemin. */
(function(){
'use strict';
const {$,E,lit,ecrit,calme,A,dire,ic}=RV,{S,L}=window.METRO,MOTEUR='mo/plan/maplibre-5.24.2.js',H=document.documentElement;
const DE=S.map(()=>[]);L.forEach((l,k)=>l[3].forEach(t=>t.forEach(i=>DE[i].includes(k)||DE[i].push(k))));
const T={'Paris3b':['Porte des Lilas','Gambetta'],'Paris7b':['Louis Blanc','Pré Saint-Gervais']};
/* bouts de ligne : les stations qui n'ont qu'une voisine */
const bouts=k=>{const l=L[k];if(T[l[0]+l[1]])return T[l[0]+l[1]];const v={};for(const t of l[3])t.forEach((i,j)=>{v[i]??=new Set;j&&v[i].add(t[j-1]);j<t.length-1&&v[i].add(t[j+1])});return Object.keys(v).filter(i=>v[i].size===1).map(i=>S[i][0])};
const clair=c=>{const n=parseInt(c,16);return(n>>16)*.299+(n>>8&255)*.587+(n&255)*.114>145},num=k=>L[k][1].replace('b',L[k][0]==='Paris'?'':'b'),bis=k=>L[k][0]==='Paris'&&/b/.test(L[k][1]);
const rl=k=>`<i class="ml${clair(L[k][2])?'':' b'}" style="background:#${L[k][2]}">${num(k)}${bis(k)?'<small>b</small>':''}</i>`,rls=i=>`<span class="mls">${DE[i].map(rl).join('')}</span>`;
const RAD=Math.PI/180,ecartM=(a,b,c,d)=>{const x=(d-b)*Math.cos((a+c)/2*RAD),y=c-a;return Math.hypot(x,y)*111195},cap=(a,b,c,d)=>(Math.atan2((d-b)*Math.cos((a+c)/2*RAD),c-a)/RAD+360)%360;
const dist=m=>m<1000?Math.max(10,Math.round(m/10)*10)+' m':(m/1000).toLocaleString('fr-FR',{maximumFractionDigits:m<1e4?1:0})+' km',minutes=m=>Math.max(1,Math.round(m/78));

/* ---------- où on est ---------- */
let pos=null,etat='',veille=null,sel=null,choisi=0,chemin=null,boussole=null,suivi=1,pres=[],vieux=0,voulu=0;const OU='rev-s-ou';   /* dernière position : gardée ici, jamais envoyée ni sauvegardée ailleurs */
const calcule=()=>{pres=S.map((s,i)=>({i,m:ecartM(pos.la,pos.lo,s[1],s[2]),z:cap(pos.la,pos.lo,s[1],s[2])})).sort((a,b)=>a.m-b.m).slice(0,7);if(!choisi)sel=pres[0].i};
function trouve(p){const c=p.coords,d=pos?ecartM(pos.la,pos.lo,c.latitude,c.longitude):1e9;const neuf=etat!=='ok',av0=vieux;pos={la:c.latitude,lo:c.longitude,ac:c.accuracy,t:Date.now()};etat='ok';vieux=voulu=0;if(neuf||av0||d>25)ecrit(OU,pos);if(neuf||av0||d>6){const av=sel;calcule();if(chemin&&(sel!==chemin.i||ecartM(pos.la,pos.lo,chemin.la,chemin.lo)>120))oteChemin();panneau();filtres();if(neuf||sel!==av||av0&&d>60)cadre();else if(suivi)centre()}moi()}
function rate(e){if(pos){if(vieux){arrete();if(voulu)dire(e.code===1?'Position refusée, je garde la dernière':'Position introuvable, je garde la dernière');voulu=0;panneau()}return}etat=e.code===1?'refus':'echec';arrete();panneau()}
function cherche(){if(!navigator.geolocation){etat='echec';return panneau()}if(!pos){etat='att';panneau()}else if(vieux&&voulu)panneau();if(veille==null)veille=navigator.geolocation.watchPosition(trouve,rate,{enableHighAccuracy:true,maximumAge:15000,timeout:20000})}
/* l'iPhone repose la question à chaque nouvelle demande : on n'en fait qu'une, et on repart de la dernière position */
const souviens=()=>{const o=pos?null:lit(OU,null);if(o?.la){pos=o;etat='ok';vieux=1;calcule()}};
const reprend=async()=>{if(veille!=null)return;if(pos&&!vieux&&Date.now()-pos.t>12e4){vieux=1;panneau();moi()}
  try{if((await navigator.permissions.query({name:'geolocation'})).state==='granted'&&vue()&&(pos||lit('rev-s-metro',0)))cherche()}catch(e){}};
const quand=t=>{const d=new Date(t),n=new Date,h=`${d.getHours()} h ${String(d.getMinutes()).padStart(2,'0')}`;return d.toDateString()===n.toDateString()?h:new Date(n-864e5).toDateString()===d.toDateString()?'hier à '+h:d.toLocaleDateString('fr-FR',{day:'numeric',month:'long'})};
function arrete(){if(veille!=null)navigator.geolocation.clearWatch(veille);veille=null}
/* la boussole : l'iPhone demande une permission, seulement après un toucher */
let ecoute=0,permis=0;const tourne=e=>{const c=e.webkitCompassHeading??(e.absolute&&e.alpha!=null?360-e.alpha:null);if(c==null)return;const a=(c+(screen.orientation?.angle||0))%360;if(boussole!=null&&Math.abs((a-boussole+540)%360-180)<1.5)return;boussole=a;if(!trv)trv=requestAnimationFrame(()=>{trv=0;aiguilles();moi();if(suivi===2&&carte)carte.easeTo({bearing:boussole,duration:220,easing:x=>x})})};let trv=0;
async function ecouteCap(){if(ecoute||!window.DeviceOrientationEvent)return;try{if(DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=='granted')return;ecoute=permis=1;addEventListener('ondeviceorientationabsolute' in window?'deviceorientationabsolute':'deviceorientation',tourne)}catch(e){}}
const sourd=()=>{if(ecoute){ecoute=0;removeEventListener('deviceorientationabsolute',tourne);removeEventListener('deviceorientation',tourne);boussole=null}};

/* ---------- le panneau ---------- */
let page=null;const vue=()=>page?.isConnected?$('.mtl',page):null;
const fle='<svg class="mfl" viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0-9 6 7 0 4-6 7Z"/></svg>';
const lieu=(i)=>pos?(pres.find(p=>p.i===i)||{i,m:ecartM(pos.la,pos.lo,S[i][1],S[i][2]),z:cap(pos.la,pos.lo,S[i][1],S[i][2])}):{i,m:null};
const plans=i=>{const [,a,o]=S[i];return/iP(hone|ad|od)|Mac/.test(navigator.platform)?`https://maps.apple.com/?daddr=${a},${o}&dirflg=w`:`https://www.google.com/maps/dir/?api=1&destination=${a},${o}&travelmode=walking`};
const temps=m=>m==null?'':m>8000?`<p class="mtm"><b>${dist(m)}</b></p>`:`<p class="mtm"><b>${minutes(m*1.25)}<i>min</i></b><small>à ${dist(m)}</small></p>`;
const fiche=i=>{const p=lieu(i),c=chemin?.i===i?chemin:null;return`<section class="mtk"><div class="mth"><div><h2>${E(S[i][0])}</h2>${rls(i)}</div>${c?`<p class="mtm"><b>${minutes(c.m)}<i>min</i></b><small>${dist(c.m)} à pied</small></p>`:temps(p.m)}</div>
  <div class="mta">${pos&&p.m<8000&&!c?'<button class="bt s" data-a="mtv">Voir le chemin</button>':''}<a class="bt" href="${plans(i)}" target="_blank" rel="noopener">M’y emmener</a></div></section>`};
const rang=p=>`<button class="mtr_" data-a="mtc" data-i="${p.i}"><span style="--z:${p.z.toFixed(0)}deg">${fle}</span><span><b>${E(S[p.i][0])}</b>${rls(p.i)}</span><span class="mtd">${p.m>8000?`<b>${dist(p.m)}</b>`:`<b>${minutes(p.m*1.25)} min</b><small>${dist(p.m)}</small>`}</span></button>`;
const versQui=i=>`<section class="mtk mtq"><h3>Les directions</h3>${DE[i].map(k=>`<p>${rl(k)}<span>${bouts(k).filter(n=>n!==S[i][0]).map(E).join(', ')}</span></p>`).join('')}</section>`;
const PIED='<p class="mtf">Ta position reste sur ton appareil, la dernière y est gardée. Le plan vient de l’IGN, qui voit donc la zone affichée. « Voir le chemin » lui envoie ton point de départ. Stations : Île-de-France Mobilités et IGN, tracés simplifiés, sans les travaux du jour. Moteur du plan : MapLibre.</p>';
const DIT={'':['Où es-tu ?','Je te montre les métros autour de toi, du plus proche au plus loin.','Me localiser'],att:['Je te cherche…','Quelques secondes suffisent.',''],refus:['Je n’ai pas accès à ta position','Sur iPhone : Réglages, Confidentialité et sécurité, Service de localisation, puis Sites web Safari : choisis « Lorsque l’app est active ». Reviens ensuite ici.','Réessayer'],echec:['Position introuvable','Le signal passe mal, surtout sous terre. Rapproche-toi d’une fenêtre ou de la rue.','Réessayer']};
function contenu(){if(etat!=='ok'){const [t,x,b]=DIT[etat];return`${sel!=null?fiche(sel):''}<section class="mtk mto"><h2>${t}</h2><p>${x}</p>${b?`<button class="bt" data-a="mtl">${b}</button>`:'<i class="mtw"></i>'}</section>${sel!=null?versQui(sel):''}${PIED}`}
  const loin=pres[0].m>8000,l=pres.filter(p=>p.i!==sel).slice(0,6);return`${loin?'<section class="mtk mto"><h2>Pas de métro près de toi</h2><p>Voici les plus proches quand même. L’appli connaît Paris, Lyon, Marseille, Toulouse, Lille et Rennes.</p></section>':''}${vieux?`<section class="mtk mtv_"><p><b>${voulu?'Je te cherche…':'Tu as bougé ?'}</b><small>Position ${/^\d+ h/.test(quand(pos.t))?'de ':/^hier/.test(quand(pos.t))?'d’':'du '}${quand(pos.t)}</small></p>${voulu?'':'<button class="bt s" data-a="mtl">Mettre à jour</button>'}</section>`:pos.ac>250?`<section class="mtk mto"><p>Ta position est approximative, à ${dist(pos.ac)} près.</p></section>`:''}${fiche(sel)}<section class="mtk mtx">${l.map(rang).join('')}</section>${versQui(sel)}${PIED}`}
function panneau(){const z=vue();if(!z)return;z.innerHTML=contenu();aiguilles();RV.reveille?.(z)}
const aiguilles=()=>vue()?.style.setProperty('--cap',(boussole??carte?.getBearing()??0).toFixed(0)+'deg');

/* ---------- le plan ---------- */
let carte=null,charge=null,boite=null,pt=null,cadreVu='';
const nuit=()=>H.dataset.theme==='dark',grand=()=>innerWidth>=900||innerHeight<480;
/* les morceaux du plan passent par ici : déjà vus, ils s'affichent sans internet */
async function morceau(q,ab){const u=q.url.replace('ign://','https://'),c=await caches.open('revs-plan').catch(()=>null),r=await c?.match(u);if(r)return{data:await r.arrayBuffer()};const n=await fetch(u,{signal:ab.signal,credentials:'omit',referrerPolicy:'no-referrer'});if(n.status===404||n.status===204)return{data:new ArrayBuffer(0)};if(!n.ok)throw Error('plan '+n.status);if(c)c.put(u,n.clone()).then(()=>menage(c)).catch(()=>{});return{data:await n.arrayBuffer()}}
let mg=0;const menage=async c=>{if(++mg%60)return;const k=await c.keys();if(k.length>900)for(const x of k.slice(0,k.length-700))await c.delete(x)};
const lisse=t=>{/* une courbe douce qui passe par chaque station */const P=t.map(i=>[S[i][2],S[i][1]]),r=[];for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],d=P[i+2]||c;for(let k=0;k<10;k++){const u=k/10,v=u*u,w=v*u;r.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*u+(2*a[j]-5*b[j]+4*c[j]-d[j])*v+(3*b[j]-a[j]-3*c[j]+d[j])*w)))}}r.push(P.at(-1));return r};
const LIG={type:'FeatureCollection',features:L.flatMap(l=>l[3].map(t=>({type:'Feature',properties:{c:'#'+l[2]},geometry:{type:'LineString',coordinates:lisse(t)}})))};
const STA={type:'FeatureCollection',features:S.map((s,i)=>({type:'Feature',id:i,properties:{i,n:s[0],p:'p'+DE[i].join('-'),q:-DE[i].length,c:'#'+L[DE[i][0]][2]},geometry:{type:'Point',coordinates:[s[2],s[1]]}}))};
const che=()=>({type:'FeatureCollection',features:chemin?[{type:'Feature',properties:{},geometry:chemin.g}]:[]});
const fs=()=>{const p=['literal',pres.slice(0,5).map(x=>x.i)],s=sel??-1;return{sta:['all',['!',['in',['get','i'],p]],['!=',['get','i'],s]],stap:['all',['in',['get','i'],p],['!=',['get','i'],s]],stas:['==',['get','i'],s]}};
function style(n){const c=n?{f:'#0f1a2b',b:'#24375a',b2:'#1b2a45',r:'#2a3c5c',r2:'#36507a',v:'#17342f',e:'#0b2947',t:'#9fb0cb',l:'#6fb0e8',h:'#0f1a2b',m:'#dfe7f3'}:{f:'#e9ecf1',b:'#dfe3eb',b2:'#d9dee7',r:'#ffffff',r2:'#ffffff',v:'#cfe5c9',e:'#a9cfee',t:'#6a7384',l:'#3c7db5',h:'#ffffff',m:'#1b2230'};
  const k=['match',['slice',['get','symbo'],0,4],['AUTO','PRIN'],1.7,'REGI',1.4,'LOCA',1.1,.78],w=(x=0)=>['interpolate',['exponential',1.6],['zoom'],10,['*',k,.55+x],14,['*',k,2.5+x],17,['*',k,14+x],19,['*',k,44+x]],V={type:'vector',tiles:['ign://data.geopf.fr/tms/1.0.0/PLAN.IGN/{z}/{x}/{y}.pbf'],minzoom:0,maxzoom:17,attribution:''},F=['Medium','Instrument'],F4=['Instrument'];
  const f=fs(),st=(id,z,ov)=>({id,type:'symbol',source:'sta',filter:f[id],minzoom:ov?0:12.4,layout:{'icon-image':['get','p'],'icon-anchor':'bottom','icon-size':z,'icon-allow-overlap':ov,'icon-ignore-placement':false,'symbol-sort-key':['get','q'],'icon-padding':1,'text-field':['step',['zoom'],'',ov?13.6:14.6,['get','n']],'text-font':F,'text-size':id==='stas'?15:13.5,'text-anchor':'top','text-offset':[0,.3],'text-optional':true,'text-max-width':8},paint:{'text-color':c.m,'text-halo-color':c.h,'text-halo-width':1.8}});
  return{version:8,light:{anchor:'viewport',position:[1.3,215,38],intensity:n?.32:.24,color:'#fff'},sources:{ign:V,lig:{type:'geojson',data:LIG},sta:{type:'geojson',data:STA},che:{type:'geojson',data:che()}},layers:[{id:'f',type:'background',paint:{'background-color':c.f}},
  {id:'bz',type:'fill',source:'ign','source-layer':'bati_zone_surf',maxzoom:14,paint:{'fill-color':c.b2,'fill-opacity':.6}},
  {id:'ve',type:'fill',source:'ign','source-layer':'ocs_vegetation_surf',paint:{'fill-color':c.v,'fill-opacity':.75}},{id:'pa',type:'fill',source:'ign','source-layer':'bati_zai',filter:['==',['get','nature'],'Espace public Vert'],paint:{'fill-color':c.v}},
  {id:'ea',type:'fill',source:'ign','source-layer':'hydro_surf',filter:['in',['get','symbo'],['literal',['SURFACE_D_EAU','BASSIN','ZONE_MARINE']]],paint:{'fill-color':c.e}},
  {id:'ch',type:'line',source:'ign','source-layer':'routier_chemin',minzoom:15,paint:{'line-color':c.r,'line-width':['interpolate',['exponential',1.6],['zoom'],15,1,18,7],'line-opacity':.8}},
  {id:'fe',type:'line',source:'ign','source-layer':'ferre_reseau',minzoom:12,paint:{'line-color':c.t,'line-opacity':.35,'line-width':['interpolate',['linear'],['zoom'],12,.5,17,1.6]}},
  ...['routier_route','routier_route_sup'].map(s=>({id:s,type:'line',source:'ign','source-layer':s,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':['match',['slice',['get','symbo'],0,4],['AUTO','PRIN','REGI'],c.r2,c.r],'line-width':w()}})),
  {id:'bat',type:'fill-extrusion',source:'ign','source-layer':'bati_surf',minzoom:13.7,paint:{'fill-extrusion-color':c.b,'fill-extrusion-height':['interpolate',['linear'],['zoom'],13.7,0,14.3,['to-number',['get','hauteur'],7]],'fill-extrusion-base':0,'fill-extrusion-opacity':['interpolate',['linear'],['zoom'],13.7,0,14.1,n?.86:.9],'fill-extrusion-vertical-gradient':true}},
  {id:'rue',type:'symbol',source:'ign','source-layer':'toponyme_routier_odonyme_lin',minzoom:14.7,layout:{'symbol-placement':'line','text-field':['coalesce',['get','nom_desabrege'],['get','nom_gauche'],''],'text-font':F4,'text-size':['interpolate',['linear'],['zoom'],15,10.5,18,14],'text-letter-spacing':.02,'symbol-spacing':320,'text-padding':6,'text-max-angle':28},paint:{'text-color':c.t,'text-halo-color':c.h,'text-halo-width':1.5}},
  {id:'lig',type:'line',source:'lig',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':['get','c'],'line-width':['interpolate',['linear'],['zoom'],9,1.4,12,3,15,4.4,18,7],'line-opacity':['interpolate',['linear'],['zoom'],12,.95,14,.7,16.5,.5]}},
  {id:'eau',type:'symbol',source:'ign','source-layer':'toponyme_hydro_lin',minzoom:12,layout:{'symbol-placement':'line','text-field':['get','texte'],'text-font':F4,'text-size':13,'text-letter-spacing':.06},paint:{'text-color':c.l,'text-halo-color':c.h,'text-halo-width':1}},
  {id:'vil',type:'symbol',source:'ign','source-layer':'toponyme_localite_ponc',maxzoom:14.2,filter:['in','COMMUNE',['coalesce',['get','symbo'],'']],layout:{'text-field':['get','texte'],'text-font':F,'text-size':13,'text-padding':14},paint:{'text-color':c.t,'text-halo-color':c.h,'text-halo-width':1.6}},
  {id:'chb',type:'line',source:'che',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#fff','line-width':['interpolate',['linear'],['zoom'],13,7,17,12]}},{id:'che',type:'line',source:'che',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#ff7f3f','line-width':['interpolate',['linear'],['zoom'],13,4,17,7.5]}},
  {id:'pts',type:'circle',source:'sta',maxzoom:12.4,paint:{'circle-radius':['interpolate',['linear'],['zoom'],9,1,12.4,3.4],'circle-color':n?'#0f1a2b':'#fff','circle-stroke-color':['get','c'],'circle-stroke-width':['interpolate',['linear'],['zoom'],9,.6,12.4,2]}},
  st('sta',.84,false),st('stap',.92,true),st('stas',1.22,true)]}}
/* une épingle par combinaison de lignes, dessinée en trois fois plus fin */
function epingle(id){const l=id.slice(1).split('-').map(Number),d=3,R=11,g=4,p=5,W=l.length*2*R+(l.length-1)*g+2*p,h=2*R+2*p,q=7,m=6,c=document.createElement('canvas');c.width=(W+2*m)*d;c.height=(h+q+2*m)*d;const x=c.getContext('2d',{willReadFrequently:true});x.scale(d,d);x.translate(m,m);x.shadowColor='#0a183055';x.shadowBlur=5*d;x.shadowOffsetY=1.5*d;x.fillStyle=nuit()?'#1d2f4b':'#fff';x.beginPath();x.roundRect(0,0,W,h,h/2);x.moveTo(W/2-6,h-.8);x.quadraticCurveTo(W/2-1.4,h+1,W/2,h+q);x.quadraticCurveTo(W/2+1.4,h+1,W/2+6,h-.8);x.fill();x.shadowColor='transparent';
  l.forEach((k,j)=>{const X=p+R+j*(2*R+g),Y=p+R,t=num(k)+(bis(k)?'ᵇ':'');x.fillStyle='#'+L[k][2];x.beginPath();x.arc(X,Y,R,0,7);x.fill();x.fillStyle=clair(L[k][2])?'#14161c':'#fff';x.font=`600 ${t.length>1?12.5:14}px Instrument,sans-serif`;x.textAlign='center';x.textBaseline='alphabetic';x.fillText(t,X,Y+(t.length>1?4.4:4.9))});
  /* la pointe touche la station : on rogne la marge du bas */
  const H_=(h+q+m)*d;return[x.getImageData(0,0,c.width,H_),{pixelRatio:d}]}
const script=()=>window.maplibregl?Promise.resolve():charge||=new Promise((o,n)=>{const s=document.createElement('script');s.src=MOTEUR;s.onload=o;s.onerror=()=>{charge=null;s.remove();n(Error('moteur'))};document.head.append(s)});
async function plan(hote){if(!boite){boite=document.createElement('div');boite.className='mtc_'}hote.prepend(boite);
  if(carte){carte.resize();carte.jumpTo({padding:marge()});return}
  try{await Promise.all([script(),document.fonts.load('600 14px Instrument'),document.fonts.load('500 14px Instrument'),document.fonts.load('400 14px Instrument')]);if(carte||!boite.isConnected)return;
    try{maplibregl.addProtocol('ign',morceau)}catch(e){}
    const c=pos?[pos.lo,pos.la]:[2.3488,48.8566];
    carte=new maplibregl.Map({container:boite,style:style(nuit()),center:c,zoom:pos?15.4:11.3,pitch:pos?50:0,maxPitch:68,minZoom:4.5,maxZoom:18.6,pixelRatio:Math.min(3,devicePixelRatio||1),attributionControl:false,fadeDuration:calme()?0:180,canvasContextAttributes:{antialias:true},dragRotate:true,pitchWithRotate:true,renderWorldCopies:false,locale:{'Map.Title':'Plan des métros'}});
    carte.on('styleimagemissing',e=>{if(/^p\d/.test(e.id)&&!carte.hasImage(e.id))carte.addImage(e.id,...epingle(e.id))});
    carte.on('dragstart',()=>{suivi=0;bouton()});carte.on('rotate',()=>{if(boussole==null)aiguilles();bouton()});carte.on('error',e=>{RV.MERR=e.error?.message});
    carte.on('click',e=>{const a=18,f=carte.queryRenderedFeatures([[e.point.x-a,e.point.y-6],[e.point.x+a,e.point.y+34]],{layers:['stas','stap','sta','pts']});if(f.length){let b=null,m=1e9;for(const q of f){const p=carte.project([S[q.properties.i][2],S[q.properties.i][1]]),d=Math.hypot(p.x-e.point.x,p.y-20-e.point.y);if(d<m){m=d;b=q.properties.i}}prends(b)}});
    carte.on('mousemove',e=>{carte.getCanvas().style.cursor=carte.queryRenderedFeatures(e.point,{layers:['stas','stap','sta','pts']}).length?'pointer':''});
    carte.jumpTo({padding:marge()});cadre(1);moi();hote.classList.add('la');RV.METRO_=carte;
  }catch(e){hote.classList.add('ko');$('.mts',hote).textContent=navigator.onLine?'Le plan ne s’ouvre pas sur cet appareil':'Pas d’internet : le plan arrivera plus tard'}}
/* la place laissée libre par le panneau */
const marge=()=>{const r=boite?.getBoundingClientRect(),z=vue();if(!r||!z)return{};if(grand())return{top:90,bottom:40,left:40,right:Math.min(r.width*.55,z.getBoundingClientRect().width+60)};return{top:105,bottom:Math.max(60,r.height-haut_()+10),left:20,right:20}};
const haut_=()=>parseFloat(getComputedStyle(vue()).paddingTop)||400;
function cadre(vite){if(!carte||!vue())return;const o={padding:marge(),duration:vite||calme()?0:1300,essential:true};if(!pos){if(sel!=null)carte.easeTo({...o,center:[S[sel][2],S[sel][1]],zoom:15.4,pitch:50});else{const b=new maplibregl.LngLatBounds();L.filter(l=>l[0]==='Paris').forEach(l=>l[3].forEach(t=>t.forEach(i=>{if(ecartM(48.8566,2.3488,S[i][1],S[i][2])<5200)b.extend([S[i][2],S[i][1]])})));carte.easeTo({...o,...carte.cameraForBounds(b,{padding:{top:0,bottom:0,left:0,right:0}}),pitch:0})}return}
  const b=new maplibregl.LngLatBounds([pos.lo,pos.la],[pos.lo,pos.la]),l=lieu(sel);b.extend([S[sel][2],S[sel][1]]);if(!choisi&&l.m<8000)for(const p of pres.slice(1,3))if(p.m<Math.max(420,l.m*1.7))b.extend([S[p.i][2],S[p.i][1]]);chemin?.g.coordinates.forEach(c=>b.extend(c));
  const ptc=l.m<8000?50:0,m={top:46,bottom:26,left:34,right:34};const cam=carte.cameraForBounds(b,{padding:m,maxZoom:16.9,pitch:0,bearing:suivi===2?carte.getBearing():0});carte.easeTo({...o,center:cam.center,zoom:cam.zoom-(ptc?.12:0),bearing:suivi===2?carte.getBearing():0,pitch:ptc})}
const centre=()=>{if(carte&&!carte.isMoving()&&suivi===2)carte.easeTo({center:[pos.lo,pos.la],duration:600,padding:marge()})};
function moi(){if(!carte||!pos)return;if(!pt){const d=document.createElement('div');d.className='mtm_';d.innerHTML='<i></i><b></b>';pt=new maplibregl.Marker({element:d,rotationAlignment:'map',pitchAlignment:'map'}).setLngLat([pos.lo,pos.la]).addTo(carte)}pt.setLngLat([pos.lo,pos.la]);pt.getElement().classList.toggle('cap',boussole!=null);pt.getElement().classList.toggle('vx',!!vieux);if(boussole!=null)pt.setRotation(boussole)}
const bouton=()=>{const e=page,b=e&&$('.mtb',e);if(!b)return;b.dataset.s=pos?suivi:0;const n=$('.mtn',e),t=Math.abs(((carte?.getBearing()||0)+540)%360-180);n.hidden=t<4;$('svg',n).style.transform=`rotate(${-(carte?.getBearing()||0)}deg)`};
const filtres=()=>{if(!carte?.getLayer('stas'))return;const f=fs();for(const k in f)carte.setFilter(k,f[k])};
function prends(i){sel=i;choisi=1;suivi=suivi===2?0:suivi;if(chemin?.i!==i)oteChemin();panneau();filtres();cadre();const e=page;if(e.scrollTop>40)e.scrollTo({top:0,behavior:calme()?'auto':'smooth'});RV.vibre(6)}
function oteChemin(){if(!chemin)return;chemin=null;carte?.getSource('che')?.setData(che())}
Object.assign(A,{
  mtl(){ecrit('rev-s-metro',1);suivi=1;voulu=1;cherche();bouton()},
  /* un toucher : on revient sur soi ; un deuxième : le plan tourne avec toi */
  async mtp(){if(!pos||veille==null)return A.mtl();if(suivi===1&&!choisi){await ecouteCap();for(let i=0;i<12&&boussole==null&&ecoute;i++)await new Promise(r=>setTimeout(r,60));if(boussole!=null){suivi=2;carte?.easeTo({center:[pos.lo,pos.la],bearing:boussole,zoom:Math.max(16.6,carte.getZoom()),pitch:58,duration:900,padding:marge()});return bouton()}}suivi=1;choisi=0;calcule();if(chemin&&chemin.i!==sel)oteChemin();panneau();filtres();cadre();bouton()},
  mtn(){suivi=suivi===2?1:suivi;carte?.easeTo({bearing:0,duration:600});bouton()},
  mtc(b){prends(+b.dataset.i)},
  async mtv(b){if(!pos||sel==null)return;const i=sel,la=pos.la,lo=pos.lo;b.disabled=true;b.textContent='Je cherche…';try{const r=await fetch(`https://data.geopf.fr/navigation/itineraire?resource=bdtopo-osrm&profile=pedestrian&optimization=shortest&start=${lo.toFixed(5)},${la.toFixed(5)}&end=${S[i][2]},${S[i][1]}&geometryFormat=geojson&getSteps=false`,{signal:AbortSignal.timeout(12000),credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)throw 0;const j=await r.json();if(!j.geometry?.coordinates?.length)throw 0;if(sel!==i)return;chemin={i,la,lo,m:j.distance,g:{type:'LineString',coordinates:[[lo,la],...j.geometry.coordinates,[S[i][2],S[i][1]]]}};carte?.getSource('che')?.setData(che());panneau();choisi=1;cadre()}catch(e){if(b.isConnected){b.disabled=false;b.textContent='Voir le chemin'}dire(navigator.onLine?'Le chemin ne répond pas, réessaie':'Il faut internet pour tracer le chemin')}}});
/* clair ou sombre : le plan suit tout de suite */
new MutationObserver(()=>{if(carte&&carte._n!==nuit()){carte._n=nuit();carte.setStyle(style(nuit()),{diff:false})}}).observe(H,{attributes:true,attributeFilter:['data-theme']});
let tr=0;addEventListener('resize',()=>{clearTimeout(tr);tr=setTimeout(()=>{if(carte&&vue()){carte.resize();cadre(1)}},180)});
/* en quittant l'onglet, la recherche continue dix minutes : revenir ne redemande rien */
let fin=0;const oeil=new IntersectionObserver(l=>{for(const e of l)if(e.isIntersecting){clearTimeout(fin);reprend();if(permis)ecouteCap()}else{sourd();clearTimeout(fin);fin=setTimeout(arrete,6e5)}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)sourd();else if(vue()){reprend();if(permis)ecouteCap()}});
RV.metro=()=>({t:'Métro',c:'mtro',petit:1,maj:()=>true,apres(e){page=e;souviens();oeil.disconnect();oeil.observe(e);const z=$('.mtp',e);panneau();bouton();if(carte)carte._n===undefined&&(carte._n=nuit());plan(z).then(()=>{if(carte){carte._n??=nuit();moi();filtres()}})},
  h:`<div class="mtp"><p class="mts" role="status"></p></div><div class="mtg"><button class="mtn" data-a="mtn" aria-label="Remettre le nord en haut" hidden><svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0-9 4 0H-4Z" fill="var(--vif)"/><path d="M0 9 4 0H-4Z" fill="currentColor" opacity=".45"/></svg></button><button class="mtb" data-a="mtp" aria-label="Revenir sur moi">${ic('ici')}</button></div><div class="mtl"></div>`});
RV.metro_={trouve,cherche,get e(){return{pos,etat,sel,choisi,chemin,suivi,boussole,pres,z:carte?.getZoom()}}};
})();
