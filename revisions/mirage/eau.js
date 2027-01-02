/* Révisions Mirage : l'onglet Santé. L'eau que je bois et le zéro sucre, dans un seul paysage : la montagne se gravit sans sucre, le lac à ses pieds monte quand je bois.
   Tout est rangé dans la progression (ea:date, ea:cfg), donc synchronisé et sauvegardé. */
(function(){
'use strict';
const UI=window.UI,{V,P,$,$$,E,H,regle,calme,large,plus,dt,maj,s,fr,ic,ligne,groupe,choix,val,st,dire,feuille,A,rafraichit,perime,haut,vibre,auj,teinte,barreHaut}=RV,{an,pilule,DOUX,VIF}=MV,SU=RV.sucreT;
/* ---------- l'eau : en centilitres ---------- */
const but=()=>val('ea:cfg')?.m||200,jourE=d=>val('ea:'+d)||{},cl=d=>jourE(d).v||0,butD=d=>d===auj()?but():jourE(d).m||but(),L_=v=>fr(Math.round(v)/100)+'\u00a0L',plein=d=>cl(d)>=butD(d);
const hhmm=()=>{const h=new Date();return h.getHours()*60+h.getMinutes()};
function pose(d,l){l=l.filter(x=>x[1]>0);P.set('ea:'+d,{l,v:l.reduce((q,x)=>q+x[1],0),m:butD(d)});perime()}
function boit(n,d=auj()){const l=[...(jourE(d).l||[])],av=cl(d),t=d===auj()?hhmm():720;if(n>0)l.push([t,n]);else{let r=-n;while(r>0&&l.length){const x=l.at(-1);if(x[1]>r){l[l.length-1]=[x[0],x[1]-r];r=0}else{r-=x[1];l.pop()}}}pose(d,l);return{av,ap:cl(d),h:d===auj()?l.filter(x=>x[0]<=t&&t-x[0]<60).reduce((q,x)=>q+x[1],0):0}}
/* un verre de plus, d'où que l'on vienne : on peut toujours annuler */
function verre(n){const d=auj(),o=jourE(d).l||[],r=boit(n,d),b=but();vibre(r.av<b&&r.ap>=b?[10,40,16]:9);
  dire(r.ap>=400?'Tu as largement assez bu pour aujourd’hui':r.h>100?'Doucement : pas plus d’un litre par heure':r.av<b&&r.ap>=b?'Objectif atteint, le lac est plein':`${n>=100?L_(n):n+' cl'} de plus`,'Annuler',()=>{pose(d,o);rafraichit()})}
RV.eauJ=()=>`${L_(cl(auj()))} sur ${L_(but())}`;
RV.sanL=()=>`<div class="li rs sanl"><a class="la" href="#sante">${RV.tuile('sante')}<span class="lt"><b>Eau et sucre</b><small>${L_(cl(auj()))} d’eau, ${SU.g(SU.tot(auj()))} de sucre</small></span></a><button class="vr_" data-a="eauv" data-v="25" aria-label="J’ai bu un verre d’eau">${ic('plus')}<span>Un verre</span></button></div>`;
/* l'eau se boit tout au long de la journée : où en être à cette heure-ci, de 8 h à 22 h */
function rythme(){const v=cl(auj()),b=but(),h=new Date().getHours(),m=hhmm()/60,x=Math.round(b*Math.max(0,Math.min(1,(m-8)/14))/25)*25;
  if(v>=b)return'Objectif atteint. Continue seulement si tu as soif.';if(h>=5&&h<11&&!v)return'Commence par un grand verre, ça réveille.';if(h>=22||h<5)return'Il est tard, inutile de rattraper ce soir.';if(v>=x-10)return'Tu es dans le bon rythme.';
  const n=Math.ceil((x-v)/25);return n<3?`Encore ${n===1?'un verre':'deux verres'} et tu es dans le rythme.`:'Un verre maintenant, puis un autre dans une heure.'}
/* ---------- l'évolution ---------- */
const PE=[['7','7 jours'],['30','30 jours'],['84','12 semaines']],per=()=>PE.some(x=>x[0]===UI.san)?UI.san:'7';
const noteS=d=>{const j=SU.jour(d);return!!(j.z||(j.l||[]).length)},vE=d=>cl(d)||null,vS=d=>noteS(d)?SU.tot(d):null;
const moy=l=>{l=l.filter(x=>x!=null);return l.length?l.reduce((q,x)=>q+x,0)/l.length:null};
const court=d=>dt(d,{day:'numeric',month:'short'});
/* une colonne par jour, ou par semaine : {k clé, v valeur, b réussi, n nom} */
function colonnes(g){const p=+per(),t=auj(),f=g==='e'?vE:vS,ok=g==='e'?plein:SU.bon;
  if(p<84)return Array.from({length:p},(_,i)=>{const d=plus(t,i-p+1);return{k:d,v:f(d),b:ok(d),n:d===t?'Aujourd’hui':d===plus(t,-1)?'Hier':maj(dt(d,{weekday:'long',day:'numeric',month:'short'}))}});
  return Array.from({length:12},(_,i)=>{const a=plus(t,(i-11)*7-6),l=Array.from({length:7},(_,j)=>plus(a,j)),v=moy(l.map(f));return{k:a,v,b:v!=null&&(g==='e'?v>=but():v<=SU.maxi()),n:`Du ${court(a)} au ${court(plus(a,6))}`}})}
/* la moyenne ne compte que les jours notés, et pas la journée en cours quand il y en a d'autres */
function bilan(g){const p=+per(),t=auj(),f=g==='e'?vE:vS,l=Array.from({length:p},(_,i)=>plus(t,i-p+1)).filter(d=>f(d)!=null),q=l.length>1?l.filter(d=>d!==t):l,m=moy(q.map(f)),a=Array.from({length:p},(_,i)=>plus(t,i-2*p+1)).map(f).filter(x=>x!=null),ma=a.length>1&&q.length>1?moy(a):null;
  const u=x=>g==='e'?L_(Math.round(x/5)*5):SU.g(x),e=ma==null?0:m-ma,av=p===7?'la semaine d’avant':p===30?'les 30 jours d’avant':'les 12 semaines d’avant';
  return{m,t:m==null?'':u(m),s:m==null?(g==='e'?'Ta courbe commence au premier verre':'Ta courbe commence quand tu notes un repas ou que tu valides ta journée'):`par jour en moyenne, ${q.length} jour${s(q.length)} noté${s(q.length)}`,d:ma==null||Math.abs(e)<(g==='e'?5:.5)?'':`${u(Math.abs(e))} de ${e>0?'plus':'moins'} que ${av}`,bien:g==='e'?e>0:e<0}}
let sel=null;
function tete(g){const C=colonnes(g),c=sel!=null&&C.find(x=>x.k===sel),b=bilan(g);
  if(c)return`<p class="gfv">${c.v==null?'Rien de noté':g==='e'?L_(c.v):SU.g(c.v)}</p><p class="gfs">${c.n}${c.v==null?'':g==='e'?`, sur ${L_(+per()<84?butD(c.k):but())}`:c.b?', sous ta dose':', au-dessus de ta dose'}</p>${g==='e'&&+per()<84?`<button class="bl_ gfc" data-a="eaud" data-d="${c.k}">Corriger</button>`:''}`;
  return`<p class="gfv">${b.t||'Rien encore'}</p><p class="gfs">${b.s}</p>${b.d?`<p class="gfd${b.bien?' b':''}">${b.d}</p>`:''}`}
function barres(g){const C=colonnes(g),li=g==='e'?but():SU.maxi(),mx=Math.max(li*1.3,...C.map(c=>c.v||0)),n=C.length,p=per(),b=bilan(g);
  const ax=p==='7'?C.map(c=>`<span>${dt(c.k,{weekday:'narrow'})}</span>`).join(''):`<span>${court(C[0].k)}</span><span>${p==='30'?court(C[15].k):court(C[6].k)}</span><span>${p==='30'?'aujourd’hui':'cette semaine'}</span>`;
  return`<div class="gfx p${p}" data-g="${g}" role="slider" tabindex="0" aria-label="${g==='e'?'Eau':'Sucre ajouté'}, ${PE.find(x=>x[0]===p)[1]}" aria-valuemin="1" aria-valuemax="${n}" aria-valuenow="${n}" aria-valuetext="${E(b.t?b.t+' '+b.s:'Rien de noté')}"><u style="bottom:${(li/mx*100).toFixed(1)}%"><em>${g==='e'?L_(li):SU.g(li)}</em></u>${C.map(c=>`<i data-k="${c.k}" class="${c.v==null?'v':c.b?'b':c.v===0?'b':''}${g==='s'&&c.v!=null&&!c.b&&c.v>li?' h':''}${c.k===sel?' s':''}"><b style="height:${c.v==null?0:Math.max(3,c.v/mx*100).toFixed(1)}%"></b></i>`).join('')}</div><div class="gfa${p==='7'?' j':''}" aria-hidden="true">${ax}</div>`}
/* la plus longue suite, et celle en cours : aujourd'hui ne la casse jamais tant que la journée n'est pas finie */
function suite(ok){const t=auj();let d=ok(t)?t:plus(t,-1),n=0;while(ok(d)&&n<2000){n++;d=plus(d,-1)}const K=Object.keys(st()).filter(k=>/^(su|ea):\d/.test(k)).map(k=>k.slice(3)).sort();let r=0,q=0;if(K[0])for(let x=K[0];x<=t;x=plus(x,1)){q=ok(x)?q+1:0;r=Math.max(r,q)}return{n,r}}
function series(){const e=suite(plein),q=suite(SU.bon),k=suite(d=>plein(d)&&SU.bon(d)),c=(t,x)=>`<div><span>${t}</span><b>${x.n}</b><small>jour${s(x.n)} de suite</small><small>${x.r>x.n?`Record : ${x.r}`:x.n>1?'Ton record':x.n?'C’est parti':'À lancer'}</small></div>`;return`<section class="gr"><div class="gh"><h2>Tes séries</h2></div><div class="tri">${c('Eau',e)}${c('Zéro sucre',q)}${c('Les deux',k)}</div></section>`}
const evol=()=>`<div class="zg sanz"><div><section class="gfc_ e"><h2>${ic('sante')}Eau</h2><div class="gfh" data-g="e">${tete('e')}</div>${barres('e')}</section></div><div><section class="gfc_ s"><h2>${ic('sucre')}Sucre ajouté</h2><div class="gfh" data-g="s">${tete('s')}</div>${barres('s')}<a class="bt s" href="#o/sucre">Noter ce que je mange</a></section></div></div>`;
const reste=()=>`<div class="zg"><div>${series()}</div><div><section class="gr"><div class="gh"><h2>Mon objectif d’eau</h2></div>${choix('eam',but(),[[150,'1,5 L'],[200,'2 L'],[250,'2,5 L'],[300,'3 L']],'aria-label="Objectif d’eau par jour"')}<p class="pi_">Eau plate ou gazeuse, thé et tisane sans sucre. 1,5 à 2 L de boissons suffisent à la plupart des adultes, un peu plus quand il fait chaud ou les jours de sport. Bois par petites quantités. Maladie du cœur ou des reins : demande à ton médecin.</p></section></div></div>`;
const lieu=a=>a.fin?'gravi':a.k?`camp ${a.k} sur ${a.m.n}`:`${a.m.n} jours de montée`;
const nb=()=>{return`<p class="lcn"><b>${fr(cl(auj())/100)}</b><i>L</i></p><p class="lco">sur ${L_(but())} d’eau aujourd’hui</p>`};
/* la couleur du haut de chaque ciel, le temps que la photo arrive */
const CI={anglais:'#7497b9',bdd:'#5e86b4',eco:'#54779d',fourier:'#678eb5',marches:'#8bb1d6',methodes:'#739bc2',optimisation:'#90aec8',python:'#96b8d7',sport:'#6d96c0',structures:'#82a9cd'};
V.sante=()=>{const a=SU.asc(),id=a.m.id;return{t:'Santé',photo:'sante',petit:1,c:'san',g:barreHaut(),st:teinte('sante'),
  apres(el){lac.pose($('#lac',el));RV.compteur?.()},
  /* boire ne refait pas la page : le lac monte, les nombres changent */
  maj(el){const z=$('#lac',el);if(!z||z.dataset.m!==id)return false;$('.lct',z).innerHTML=nb();$('.lcs small',z).textContent=lieu(a);$('#sry',el).textContent=rythme();$('#sev',el).innerHTML=evol();$('#srs',el).innerHTML=reste();lac.vise();RV.compteur?.()},
  entre(el,q=0){const W=x=>$$(x,el);MV.monte([...W('.lct>*'),...W('.lcs')],q+40,20,40);MV.monte([...W('.bvs>*'),...W('#sry')],q+120,22,34);MV.monte(W('.sanp,.sanz>div,#srs>.zg>div'),q+200,26,34);pousse(el,q+260)},
  h:`<h1 class="vh">Santé</h1><div class="ph_ lac_" id="lac" data-m="${id}" style="--ci:${CI[id]}"><img src="mo/s/${id}7.webp" alt="" decoding="async" draggable="false"><div class="lct" aria-live="polite">${nb()}</div><a class="lcs" href="#o/sucre/montee"><b>${E(a.m.nom)}</b><small>${lieu(a)}</small></a></div>
  <div class="bvs"><button class="bt" data-a="eauv" data-v="25">${ic('plus')}<span>Un verre<small>25 cl</small></span></button><button class="bt s" data-a="eauv" data-v="50">${ic('plus')}<span>Une gourde<small>50 cl</small></span></button><button class="bt s ro_" data-a="eaud" data-d="" aria-label="Une autre quantité, ou corriger">${ic('points')}</button></div><p class="sry" id="sry">${rythme()}</p>
  <div class="sanp"><h2>Évolution</h2>${choix('sanp',per(),PE,'aria-label="Période"')}</div><div id="sev">${evol()}</div><div id="srs">${reste()}</div>`}};
/* les barres poussent depuis le bas */
function pousse(z,q=0){if(calme())return;$$('.gfx',z).forEach(g=>{const l=$$('i>b',g);l.forEach((b,i)=>an(b,[{transform:'scaleY(0)'},{transform:'none'}],VIF,{q:q+i*(240/l.length)}))})}
const relit=()=>{const e=haut().el;$$('.gfh',e).forEach(z=>{const h=tete(z.dataset.g);if(z._h!==h)z.innerHTML=z._h=h});$$('.gfx i',e).forEach(i=>i.classList.toggle('s',i.dataset.k===sel));$$('.gfx',e).forEach(g=>{const C=colonnes(g.dataset.g),i=C.findIndex(c=>c.k===sel);if(i>=0){g.setAttribute('aria-valuenow',i+1);g.setAttribute('aria-valuetext',C[i].n+', '+(C[i].v==null?'rien de noté':g.dataset.g==='e'?L_(C[i].v):SU.g(C[i].v)))}})};
/* le doigt glisse sur les barres : les deux courbes montrent le même jour */
let gl=null;const sous=(g,x)=>{const r=g.getBoundingClientRect(),l=$$(':scope>i',g);return l[Math.max(0,Math.min(l.length-1,Math.floor((x-r.left)/r.width*l.length)))]?.dataset.k};
document.addEventListener('pointerdown',e=>{const g=e.target.closest?.('.gfx');if(!g||e.button)return;gl={g,x:e.clientX,y:e.clientY,a:sel,b:0}});
document.addEventListener('pointermove',e=>{if(!gl)return;if(!gl.b&&Math.abs(e.clientX-gl.x)<6)return;gl.b=1;const k=sous(gl.g,e.clientX);if(k!==sel){sel=k;vibre(4);relit()}},{passive:true});
document.addEventListener('pointerup',e=>{if(!gl)return;const g=gl;gl=null;if(g.b||Math.abs(e.clientY-g.y)>12)return;const k=sous(g.g,e.clientX);sel=k===g.a?null:k;relit()});document.addEventListener('pointercancel',()=>gl=null);
document.addEventListener('keydown',e=>{const g=e.target.closest?.('.gfx');if(!g||!/^(Arrow(Left|Right)|Home|End|Escape)$/.test(e.key))return;e.preventDefault();e.stopPropagation();const l=$$(':scope>i',g).map(i=>i.dataset.k),i=sel?l.indexOf(sel):l.length;sel=e.key==='Escape'?null:l[e.key==='Home'?0:e.key==='End'?l.length-1:Math.max(0,Math.min(l.length-1,i+(e.key==='ArrowLeft'?-1:1)))];relit()},true);
/* ---------- corriger une journée ---------- */
const DO=[[10,'10 cl'],[33,'33 cl'],[75,'75 cl'],[100,'1 L']];
const corps=d=>{const n=d===auj()?'Aujourd’hui':d===plus(auj(),-1)?'Hier':maj(dt(d)),v=cl(d);return`<div class="eaj"><p>${n}</p><div><button class="bx" data-a="eaup" data-d="${d}" data-v="-25" aria-label="25 cl de moins"${v?'':' disabled'}>−</button><b>${L_(v)}</b><button class="bx" data-a="eaup" data-d="${d}" data-v="25" aria-label="25 cl de plus">+</button></div><div class="puces">${DO.map(([k,t])=>`<button data-a="eaup" data-d="${d}" data-v="${k}">+ ${t}</button>`).join('')}</div>${d===auj()?`<button class="lien" data-a="eaud" data-d="${plus(auj(),-1)}">Noter hier</button>`:`<button class="lien" data-a="eaud" data-d="">Revenir à aujourd’hui</button>`}</div>`};
Object.assign(A,{eauv(b){verre(+b.dataset.v);rafraichit();lac.goutte()},eaud(b){feuille('Ce que j’ai bu',corps(b.dataset.d||auj()))},eaup(b){const d=b.dataset.d,v=+b.dataset.v;if(v>0&&cl(d)+v>800)return dire('Huit litres, c’est trop pour une journée');const r=boit(v,d);vibre(6);if(r.h>100&&v>0)dire('Doucement : pas plus d’un litre par heure');$('#feuille .fc').innerHTML=corps(d);rafraichit();if(v>0&&d===auj())lac.goutte()},
  eam(b){P.set('ea:cfg',{m:+b.dataset.v});const d=auj();if(cl(d))pose(d,jourE(d).l||[]);perime();rafraichit()},
  sanp(b){if(b.dataset.v===per())return;regle({san:b.dataset.v});sel=null;const e=haut().el;$$('.sanp .sg>button',e).forEach(x=>x.setAttribute('aria-pressed',x===b));$('#sev',e).innerHTML=evol();pousse($('#sev',e))}});
/* ---------- le lac : la photo de la montagne, et son reflet calculé dans une eau qui bouge ---------- */
const VS='#version 300 es\nin vec2 p;out vec2 q;void main(){q=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS=`#version 300 es
precision highp float;in vec2 q;out vec4 o;uniform sampler2D T;uniform vec4 M;uniform float h,t,a,N;uniform vec3 G;uniform vec4 O[5];
float al(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
/* bruit lisse et sa pente */
vec3 br(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.),d=30.*f*f*(f*(f-2.)+1.);float A=al(i),B=al(i+vec2(1,0)),C=al(i+vec2(0,1)),D=al(i+vec2(1,1)),k=A-B-C+D;return vec3(A+(B-A)*u.x+(C-A)*u.y+k*u.x*u.y,d*(vec2(B-A,C-A)+k*u.yx));}
vec3 ph(vec2 p,float l){float v=(p.y-M.w)/M.z;vec3 c=textureLod(T,vec2(p.x*M.x+M.y,clamp(v,.002,.998)),max(l,v<0.?5.:0.)).rgb;return c*(1.+min(0.,v)*.55);}
void main(){float x=q.x,y=q.y,X=(x-.5)*a;float b=h-br(vec2(X*5.,3.)).x*.008-br(vec2(X*34.,9.)).x*.0025;vec3 c;
 if(y<b){c=textureLod(T,vec2(x*M.x+M.y,clamp((y-M.w)/M.z,.002,.998)),0.).rgb;float v=(y-M.w)/M.z;if(v<.004)c=ph(q,0.);}
 else{float d=y-b,e=.06,D=e/(d+e),K=22.;vec2 w=vec2(X*D*K,D*K);float am=mix(1.,.16,smoothstep(.1,.95,D));
  vec2 n=vec2(0);mat2 r=mat2(.8,.6,-.6,.8);vec2 z=w*vec2(.75,1.25);float f=1.;for(int i=0;i<4;i++){n+=f*(br(z+vec2(t*.22,t*.34)).yz+br(z*1.13-vec2(t*.27,-t*.16)+7.).yz);z=r*z*2.05;f*=.56;}
  n*=.30;for(int i=0;i<5;i++){vec4 g=O[i];if(g.w<=0.||g.z>6.)continue;vec2 u=(w-g.xy)*vec2(1.,1.);float l=length(u)+.001,fr=g.z*1.9;n+=u/l*sin(l*7.-g.z*13.)*exp(-l*.38-g.z*.75)*smoothstep(fr+.35,fr-.2,l)*g.w*1.6;}
  n*=am;float R=b-d*1.04;vec3 s=vec3(0);float lo=mix(1.9,.4,D);for(int i=0;i<4;i++){float k=(float(i)+al(gl_FragCoord.xy+float(i)*7.)-2.)*.5;s+=ph(vec2(x+n.x*.030,R+n.y*.060+k*.022*am),lo);}s*=.25;
  float F=clamp(mix(.34,.95,smoothstep(.1,.85,D))+n.y*.16,.14,.98);vec3 W=mix(vec3(.030,.150,.205),vec3(.055,.235,.290),clamp(.5+n.y*.5,0.,1.));c=mix(W,s*vec3(.90,.955,.98),F);
  c+=vec3(1.,.97,.9)*pow(clamp(n.x*.45+n.y*.62,0.,1.),5.)*.55*am;c*=mix(.84,1.,smoothstep(0.,.005,d));c+=vec3(.55,.66,.74)*exp(-d*95.)*.22*(1.-N*.6);}
 c+=vec3(.80,.87,.93)*exp(-abs(y-b)*26.)*.10*(1.-N*.7);
 c*=G;float L=dot(c,vec3(.3,.59,.11));c=mix(c,mix(vec3(L),c,.55)*vec3(.34,.46,.74),N);o=vec4(c,1.);}`;
const lac=(()=>{let cv,g,U,tx,tid='',hote=null,ro,vis=false,raf=0,nv=null,vit=0,cible=0,t0=0,ech=1,len=0,mort=0;const on=Array.from({length:5},()=>[0,0,99,0]);
  /* la ligne d'eau, de 0,93 (vide) à 0,68 (objectif) ; elle monte encore un peu au-delà */
  const niv=()=>{const k=cl(auj())/but();return .935-.235*Math.min(1,k)-.03*Math.min(1,Math.max(0,k-1)*2)};
  function init(){cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');g=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:false});if(!g)return false;
    cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(raf);raf=0;tid='';cv.classList.remove('on')});cv.addEventListener('webglcontextrestored',()=>{if(prog())charge()});return prog()}
  function prog(){const sh=(k,c)=>{const z=g.createShader(k);g.shaderSource(z,c);g.compileShader(z);return z},p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,VS));g.attachShader(p,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS)){if(!g.isContextLost())console.warn('lac',g.getProgramInfoLog(p),g.getShaderInfoLog(g.getAttachedShaders(p)[1]));return false}
    g.useProgram(p);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.bindAttribLocation(p,0,'p');const l=g.getAttribLocation(p,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);U={};for(const k of ['M','h','t','a','N','G','O'])U[k]=g.getUniformLocation(p,k);return true}
  async function charge(){const id=hote?.dataset.m;if(!id||tid===id)return dem();const im=new Image();im.src=`mo/s/${id}7.webp`;try{await im.decode()}catch(e){return}if(hote?.dataset.m!==id||g.isContextLost())return;
    if(tx)g.deleteTexture(tx);tx=g.createTexture();g.bindTexture(g.TEXTURE_2D,tx);g.texImage2D(g.TEXTURE_2D,0,g.RGB8,g.RGB,g.UNSIGNED_BYTE,im);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);tid=id;dem()}
  /* la photo est cadrée comme l'image posée dessous : 86 % de la hauteur, collée en bas, le ciel se prolonge au-dessus */
  const CAD=.86;let W=0,Hh=0;function taille(){if(!hote)return;const r=hote.getBoundingClientRect(),d=Math.min(3,devicePixelRatio||1)*ech,w=Math.round(r.width*d),h=Math.round(r.height*d);if(!w||!h||w===W&&h===Hh&&cv.width===w)return;W=cv.width=w;Hh=cv.height=h;g.viewport(0,0,w,h);if(tid&&!raf)dessine(performance.now())}
  function dessine(n){const A=W/Hh,I=2400/1776;let sx,sy=CAD,ox,oy=1-CAD;const la=A/(CAD*I);if(la<=1){sx=la;ox=(1-sx)/2}else{/* écran large : toute la largeur de la photo, calée pour que le pied de la montagne touche l'eau */sx=1;ox=0;sy=A/I;oy=.7-.54*sy;}
    g.uniform4f(U.M,sx,ox,sy,oy);g.uniform1f(U.h,nv);g.uniform1f(U.t,(n-t0)/1000);g.uniform1f(U.a,A);const nu=H.dataset.th==='n'?1:0,so=H.dataset.m==='soir';g.uniform1f(U.N,nu);g.uniform3f(U.G,so?1.03:1,so?.95:1,so?.9:1);g.uniform4fv(U.O,on.flatMap(x=>[x[0],x[1],x[3]?(n-x[2])/1000:99,x[3]]));g.drawArrays(g.TRIANGLES,0,3)}
  function img(n){raf=0;if(!vis||document.hidden||!tid||mort)return;const dtt=Math.min(40,n-(len||n));if(len&&ech>.8){lent=dtt>24?lent+1:Math.max(0,lent-2);if(lent>60){lent=0;ech-=.12;taille()}}len=n;
    let r=dtt/1000;while(r>0){const k=Math.min(r,.008);vit+=((cible-nv)*26-vit*7.4)*k;nv+=vit*k;r-=k}if(!cv.classList.contains('on'))cv.classList.add('on');dessine(n);raf=requestAnimationFrame(img)}let lent=0;
  function dem(){if(!tid||!hote)return;taille();if(nv==null)nv=calme()?niv():.935;cible=niv();if(calme()){nv=cible;cv.classList.add('on');dessine(performance.now());return}if(!raf&&vis){len=0;raf=requestAnimationFrame(img)}}
  const io=new IntersectionObserver(l=>{const x=l.at(-1);if(x.target!==hote)return;vis=x.isIntersecting;if(vis)dem()}),monde=(x,y)=>{const e=.06,D=e/(Math.max(.002,y-nv)+e);return[(x-.5)*(W/Hh)*D*22,D*22]};
  const onde=(x,y,f)=>{on.pop();on.unshift([...monde(x,y),performance.now(),f]);if(calme())on[0][3]=0};
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)dem()});
  return{pose(z){if(!z||mort)return;if(hote)io.unobserve(hote);ro?.disconnect();hote=z;if(!cv)try{if(!init()){mort=1;z.classList.add('ko');return}}catch(e){mort=1;z.classList.add('ko');return}z.insertBefore(cv,z.children[1]);io.observe(z);(ro=new ResizeObserver(()=>{if(tid)taille()})).observe(z);/* la photo est déjà là : l'eau arrive après la transition */setTimeout(charge,tid===z.dataset.m?0:calme()?0:280);
      z.addEventListener('pointerdown',e=>{const r=z.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;if(nv!=null&&y>nv&&!e.target.closest('a'))onde(x,y,.8)},{passive:true})},
    vise(){cible=niv();dem()},goutte(){if(!hote?.isConnected||nv==null||mort)return;onde(.5,Math.min(.93,nv+.1),1.5);cible=niv();dem()},etat:()=>({nv,cible,ech,W,H:Hh,tid,vis,mort}),cv:()=>cv}})();RV.lac=lac;
})();
