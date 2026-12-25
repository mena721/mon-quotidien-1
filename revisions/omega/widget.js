/* REVWIDGET-OK : le widget iPhone de « Mes révisions », affiché par l'appli Scriptable.
   Le petit code collé dans Scriptable (voir atouts.js) télécharge ce fichier : le widget se met donc à jour tout seul.
   Données : le planning public (widget.json), ou l'état envoyé par l'appli avec « Envoyer mes séances au widget », gardé sur l'iPhone.
   Paramètre du widget : rien = aujourd'hui, « examen » = compte à rebours, « mois » = les cases du mois. */
const fm=FileManager.local(),dir=fm.documentsDirectory(),file=n=>fm.joinPath(dir,n),lire=n=>{try{return JSON.parse(fm.readString(file(n)))}catch(e){return null}};
const pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),now=new Date(),T=iso(now),ecart=d=>Math.round((new Date(d+'T12:00')-new Date(T+'T12:00'))/864e5);
const hm=m=>m<60?m+' min':Math.floor(m/60)+'h'+(m%60?pad(m%60):''),S=n=>n>1?'s':'';
const Q=args.queryParameters||{};let recu=false;
if(Q.d){try{const j=JSON.parse(Q.d);if(j&&j.days&&j.t){fm.writeString(file('revisions-o-etat.json'),JSON.stringify(j));recu=true}}catch(e){}}
let P=null;try{const r=new Request(BASE+'widget.json');r.timeoutInterval=8;const j=await r.loadJSON();if(j&&j.days){P=j;fm.writeString(file('revisions-o-plan.json'),JSON.stringify(j))}}catch(e){}
P=P||lire('revisions-o-plan.json')||{days:{},ex:[]};
const E=lire('revisions-o-etat.json'),frais=E&&Date.now()-E.t<21*864e5,jour=d=>frais&&E.days[d]||P.days[d]||null;
const J=jour(T),L=J?J.l:[],reste=L.filter(x=>!x[3]),ex=P.ex.filter(e=>e[0]>=T)[0]||null,n=ex?ecart(ex[0]):null;
/* prochain jour avec du travail, si aujourd'hui est vide ou fini */
let suite=null;if(!reste.length)for(const d of Object.keys(P.days).sort())if(d>T){const l=(jour(d)||{l:[]}).l.filter(x=>!x[3]);if(l.length){suite={d,l};break}}
const C=frais&&E.s==='metal'?{a:'#2b211b',b:'#120e0c',m:'#f3b98c',i:'#fff8f2',d:'#cbb9ac'}:{a:'#1a4436',b:'#0a1f18',m:'#8fe3c3',i:'#f3fbf7',d:'#a9c6ba'},O='#ff9a6b',c=(h,o=1)=>new Color(h,o);
const F=config.widgetFamily||(args.widgetParameter?'small':'medium'),M=String(args.widgetParameter||'').trim().toLowerCase();
const texte=(p,s,t,g,k,l=1)=>{const x=p.addText(String(s));x.font=g==='b'?Font.boldSystemFont(t):g==='s'?Font.semiboldSystemFont(t):Font.systemFont(t);if(k)x.textColor=c(k);x.lineLimit=l;x.minimumScaleFactor=.7;return x};
const base=()=>{const w=new ListWidget(),g=new LinearGradient();g.colors=[c(C.a),c(C.b)];g.locations=[0,1];w.backgroundGradient=g;w.setPadding(15,15,14,15);w.url=BASE;return w};
const tete=(w,s)=>{const h=w.addStack();h.centerAlignContent();texte(h,s,12,'s',C.m);h.addSpacer();if(n!==null)texte(h,n?'J-'+n:'Jour J',12,'b',O);return h};
const quand=d=>ecart(d)===1?'Demain':new Date(d+'T12:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric'}).replace(/^./,x=>x.toUpperCase());
/* une case à cocher et une séance */
const ligne=(w,x,grand)=>{const r=w.addStack();r.centerAlignContent();r.spacing=9;const i=r.addImage(SFSymbol.named(x[3]?'checkmark.circle.fill':'circle').image);i.imageSize=new Size(17,17);i.tintColor=c(x[3]?C.m:C.d);const v=r.addStack();v.layoutVertically();const a=texte(v,x[0]+', '+hm(x[2]),13.5,'s',C.i);if(x[3])a.textOpacity=.55;if(grand)texte(v,x[1],11.5,'',C.d);r.addSpacer()};
const vide=()=>J&&J.r?'Repos aujourd’hui':L.length?'Tout est fait, bravo':'Rien de prévu';
function mois(W,H){const N=new Date(now.getFullYear(),now.getMonth()+1,0).getDate(),v=frais&&E.m&&E.m.ym===T.slice(0,7)?E.m.v:[],g=new DrawContext();g.size=new Size(W,H);g.opaque=false;g.respectScreenScale=true;
  const deb=(new Date(now.getFullYear(),now.getMonth(),1).getDay()+6)%7,R=Math.ceil((deb+N)/7),s=Math.min(W/7,H/R),q=s*.8,x0=(W-s*7)/2;
  for(let i=0;i<N;i++){const k=deb+i,p=new Path();p.addRoundedRect(new Rect(x0+(k%7)*s+(s-q)/2,Math.floor(k/7)*s+(s-q)/2,q,q),q*.27,q*.27);g.addPath(p);if(v[i]){g.setFillColor(c(C.m,.4+.6*Math.min(1,v[i])));g.fillPath()}else{g.setStrokeColor(c(C.d,i+1===now.getDate()?1:i+1<now.getDate()?.45:.22));g.setLineWidth(i+1===now.getDate()?2:1);g.strokePath()}}
  return g.getImage()}
const actifs=()=>frais&&E.m&&E.m.ym===T.slice(0,7)?E.m.v.filter(Boolean).length:0;
let w;
if(F==='accessoryCircular'){w=new ListWidget();w.addAccessoryWidgetBackground=true;w.url=BASE;const a=texte(w,n===null?'–':n?n:'Jour',20,'b');a.centerAlignText();const b=texte(w,n===null?'':n?'jour'+S(n):'J',10,'s');b.centerAlignText()}
else if(F==='accessoryInline'){w=new ListWidget();w.url=BASE;w.addText(reste.length?`${reste.length} séance${S(reste.length)}, ${hm(reste.reduce((a,x)=>a+x[2],0))}`:n!==null?`Partiel dans ${n} jour${S(n)}`:vide())}
else if(F==='accessoryRectangular'){w=new ListWidget();w.url=BASE;const x=reste[0];texte(w,x?x[0]+', '+hm(x[2]):vide(),14,'b');if(x)texte(w,x[1],12,'','',1);if(n!==null)texte(w,n?`1er partiel : J-${n}`:'Partiel aujourd’hui',12)}
else{w=base();
  if(M.startsWith('exam')){texte(w,'Prochain partiel',12,'s',C.m);w.addSpacer();if(ex){const a=texte(w,n?n:'Jour J',F==='small'?52:60,'b',C.i);a.minimumScaleFactor=.5;if(n)texte(w,'jour'+S(n),14,'s',O);w.addSpacer(5);texte(w,ex[2],13,'s',C.i);texte(w,new Date(ex[0]+'T12:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long'})+(ex[1]?', '+ex[1]:''),12,'',C.d)}else texte(w,'Terminé, bravo',18,'b',C.i,2)}
  else if(M.startsWith('mois')){const h=w.addStack();h.centerAlignContent();texte(h,now.toLocaleDateString('fr-FR',{month:'long'}).replace(/^./,x=>x.toUpperCase()),13,'s',C.i);h.addSpacer();texte(h,actifs()+' jour'+S(actifs()),13,'b',C.m);w.addSpacer(8);const s=F==='large'?[290,270]:F==='medium'?[290,100]:[126,96],i=w.addImage(mois(s[0],s[1]));i.imageSize=new Size(s[0],s[1]);i.centerAlignImage();w.addSpacer()}
  else if(F==='small'){tete(w,'Aujourd’hui');w.addSpacer();const x=reste[0];
    if(x){texte(w,x[0],20,'b',C.i);texte(w,x[1],12,'',C.d,2);w.addSpacer(6);texte(w,hm(x[2])+(reste.length>1?`, puis ${reste.length-1} autre${S(reste.length-1)}`:''),12.5,'s',C.m)}
    else{texte(w,vide(),18,'b',C.i,2);if(suite){w.addSpacer(5);texte(w,quand(suite.d)+' : '+suite.l[0][0],12,'',C.d,2)}}}
  else{const max=F==='large'?4:3,l=L.length&&reste.length?L:[];tete(w,l.length?`Aujourd’hui, ${reste.length} séance${S(reste.length)}, ${hm(reste.reduce((a,x)=>a+x[2],0))}`:'Aujourd’hui');w.addSpacer(9);
    if(l.length)[...reste,...l.filter(x=>x[3])].slice(0,max).forEach((x,i)=>{if(i)w.addSpacer(6);ligne(w,x,F==='large'||l.length<3)});
    else{texte(w,vide(),20,'b',C.i);if(suite){w.addSpacer(8);texte(w,quand(suite.d),12,'s',C.m);w.addSpacer(4);suite.l.slice(0,F==='large'?3:1).forEach(x=>ligne(w,x,F==='large'))}}
    w.addSpacer();if(F==='large'){const i=w.addImage(mois(290,150));i.imageSize=new Size(290,150);i.centerAlignImage()}}}
w.refreshAfterDate=new Date(Math.min(Date.now()+36e5,new Date(now.getFullYear(),now.getMonth(),now.getDate()+1,0,3).getTime()));
Script.setWidget(w);
if(!config.runsInWidget){if(recu){const a=new Alert();a.title='C’est envoyé';a.message='Ton widget est à jour. iOS peut mettre quelques minutes à le redessiner.';a.addAction('Voir');await a.presentAlert()}await(F==='large'?w.presentLarge():F==='small'?w.presentSmall():w.presentMedium())}
