/* Révisions Σ : le plein écran. Séance étape par étape, brouillon, cartes à retourner. */
(function(){
'use strict';
const {P,D,SP,$,$$,E,lit,ecrit,regle,calme,large,auj,hm,s,maj,mmss,mele,esp,tex,enDouceur,reveille,T,TX,TF,ajuste,nomM,teinte,ic,tuile,anneau,st,val,fait,tache,seances,retard,coche,dire,V,MO,A,FIN,TOUCHE,modal,ouvreModal,tete,segs,perime,remplace,vibre}=RV;
const {an,monte,pop,fondu,compte,rideau,DOUX,VIF,REB}=MV;

/* ================= LA CARTE =================
   La montagne de la matière, vue d'en haut, avec un chemin : une borne par étape, le sommet pour la fin. n étapes, k déjà faites */
const lisse=p=>{let d=`M${p[0]}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;d+=`C${[b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6].map(v=>v.toFixed(1))} ${c}`}return d};
/* le point du chemin à la part f de sa longueur */
const long=p=>{const l=[0];for(let i=1;i<p.length;i++)l.push(l[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return l};
const pointA=(p,l,f)=>{const v=f*l.at(-1);let i=1;while(i<l.length-1&&l[i]<v)i++;const k=(v-l[i-1])/(l[i]-l[i-1]||1);return[p[i-1][0]+(p[i][0]-p[i-1][0])*k,p[i-1][1]+(p[i][1]-p[i-1][1])*k]};
RV.carteH=(sid,n,k=0,noms=1)=>{const C=window.CARTES?.[sid];if(!C)return'';const l=long(C.r),B=Array.from({length:n+1},(_,i)=>pointA(C.r,l,i/n)),pc=([x,y])=>[x/C.w*100,y/C.h*100],bas=pc(B[0]),som=pc(B[n]);
  return`<div class="cz" style="--ra:${C.w/C.h}"><div class="cw"><div class="cf_"><img src="mo/c/${sid}.webp" alt="" draggable="false"></div><svg class="rt" viewBox="0 0 ${C.w} ${C.h}" aria-hidden="true"><path pathLength="100" stroke-dasharray="100 100" d="${lisse(C.r)}"/></svg><i class="scan"></i>${B.map((b,i)=>{const [x,y]=pc(b);return`<i class="bo${i===n?' so':''}${i<k||k>=n?' fa_':''}${i===k&&k<n?' ici':''}" style="left:${x}%;top:${y}%"></i>`}).join('')}${noms?`<i class="fl_" style="left:${som[0]}%;bottom:${100-som[1]}%;height:calc(${som[1]}% + 12px)"></i><div class="lb_ haut_" style="left:${som[0]}%"><b data-n="${C.a}">${C.a.toLocaleString('fr-FR')} m</b><small>${E(C.n)}</small></div><i class="fl_ b_" style="left:${bas[0]}%;top:${bas[1]}%;height:calc(${100-bas[1]}% + 12px)"></i><div class="lb_ bas_" style="left:${bas[0]}%"><b>Départ</b><small>${n} étape${s(n)}</small></div>`:''}</div></div>`};
/* la carte se découvre, le chemin monte, les bornes se posent */
RV.carteA=(el,q=0,v=1)=>{const W=e=>$$(e,el),c=$('.cf_',el);if(!c||calme())return;rideau(c,q,850*v);const sc=$('.scan',el),h=c.offsetHeight;an(sc,[{transform:'none',opacity:0},{opacity:1,offset:.04},{opacity:1,offset:.9},{transform:`translate3d(0,${h}px,0)`,opacity:0}],0,{d:850*v,q,e:'cubic-bezier(.4,.1,.3,1)'});
  const q1=q+620*v,D=950*v;an($('.rt path',el),[{strokeDashoffset:100},{strokeDashoffset:0}],MV.pose(D,1.7),{q:q1});const b=W('.bo');b.forEach((e,i)=>an(e,[{opacity:0,transform:'scale(0)'},{opacity:1,transform:'none'}],REB,{q:q1+D*(1-Math.pow(1-i/b.length,1/1.7))}));
  const f=W('.fl_'),l=W('.lb_');f.forEach((e,i)=>an(e,[{transform:'scaleY(0)'},{transform:'none'}],DOUX,{q:q1+D*.75-i*D*.7}));l.forEach((e,i)=>an(e,[{opacity:0,transform:'scale(.7)'},{opacity:1,transform:'none'}],REB,{q:q1+110+D*.75-i*D*.7}));const n=$('.lb_ b[data-n]',el);if(n){const x=+n.dataset.n,t0=performance.now()+q1+200+D*.7;const g=t=>{const k=Math.max(0,Math.min(1,(t-t0)/700));n.textContent=Math.round(x*(1-Math.pow(1-k,4))).toLocaleString('fr-FR')+' m';if(k<1&&n.isConnected)requestAnimationFrame(g)};requestAnimationFrame(g)}};

/* fin commune : un grand anneau, un mot, la suite */
RV.bilan=(id,p,gros,t,x,b,plusH='')=>`<div class="finr" style="${teinte(id)}"><div class="fa">${anneau(p,'var(--c)',54,8)}<b>${gros}</b></div><h1>${t}</h1>${x?`<p class="mu">${x}</p>`:''}<div class="bb c">${b}</div></div>${plusH}`;
const COCHE='<svg class="gok" viewBox="0 0 120 120" aria-hidden="true"><circle pathLength="1" cx="60" cy="60" r="52"/><path pathLength="1" d="m38 62 15 15 30-33"/></svg>';

/* ================= DÉPART =================
   Avant la première étape : la carte, la tâche en une phrase, un grand bouton. Le chronomètre attend */
const depart=()=>{const {x,R,cinq}=S,n=R.length-1,j=window.JOURS_S?.[x.id],X=window.EXOS?.[x.id],ne=j?j.ex.length:X?X.q.length:0,t=esp(x.t),nc=ne?0:COURS.of(x.id).filter(Boolean).length;
  return`<div class="dpt" id="dpt"><div class="sh_"><button class="r t" data-a="ferme" aria-label="Fermer">${ic('x')}</button><span>${E(nomM(x.sid))}, ${cinq?'5 min':hm(x.min)}</span><button class="r t" data-a="aide" aria-label="Demander à l’assistant">${ic('aide')}</button></div>${RV.carteH(x.sid,n)}
  <div class="dr_"><p class="phr${t.length>88?' lo':''}">${E(t).split(' ').map(w=>`<span>${w}</span>`).join(' ')}</p><div class="pt_"><span>${cinq?'5 min':hm(x.min)}</span>${ne?`<span>${ne} exercice${s(ne)}</span>${RV.feuille_(x.id)?`<button class="t" data-a="imp" data-id="${x.id}">${ic('imprime')}Imprimer</button>`:'<span>Corrigés inclus</span>'}`:nc?`<span>${nc} cours</span><span>Formules</span>`:''}</div>
  <button class="lx t" data-a="lance"><img src="mo/s/${x.sid}7.webp" alt=""><span>${E(R[0].n)}<small>La première étape</small></span><em>1/${n}</em></button>
  <div class="cd_"><button class="r t" data-a="dcinq" aria-label="Juste 5 minutes" aria-pressed="${!!cinq}">${ic('horloge')}</button><div class="gz"><i class="hal"></i><button class="gro t" data-a="lance" aria-label="Commencer">${ic('lecture_')}</button></div><button class="r t" data-a="brouD" aria-label="Commencer avec le brouillon">${ic('crayon')}</button></div></div></div>`};
const entreD=(el,q)=>{const W=e=>$$(e,el);pop(W('.sh_ .r'),q+60,80);fondu($('.sh_ span',el),q+90);RV.carteA(el,q+100);W('.phr span').forEach((w,i)=>an(w,[{opacity:0,transform:'translate3d(0,10px,0)'},{opacity:.4,transform:'none',offset:.4},{opacity:1,transform:'none'}],0,{d:480,q:q+260+i*Math.min(70,900/W('.phr span').length)}));pop(W('.pt_>*'),q+760,80,.7);an($('.dr_ .lx',el),[{opacity:0,transform:'translate3d(0,50px,0)'},{opacity:1,transform:'none'}],DOUX,{q:q+880});pop(W('.cd_>.r'),q+300,90);an($('.gz',el),[{opacity:0,transform:'scale(.4)'},{opacity:1,transform:'none'}],REB,{q:q+180})};
A.lance=()=>{const d=$('#dpt');if(!d||!S)return;clearTimeout(S.tmd);remplit(S.i);S.p=0;S.dep=0;vibre(8);chrono();const m=[$('#modal .mt'),$('#modal .sgs'),$('#modal .mco'),$('#modal .mb')];m.forEach(e=>e.style.visibility='');if(calme())return d.remove();d.style.pointerEvents='none';
  const f=e=>e&&an(e,[{opacity:1,transform:'none'},{opacity:0,transform:'translate3d(0,-40px,0)'}],MV.pose(240,2),{f:'both'});f($('.cz',d));f($('.dr_',d));fondu($('.sh_',d),0,160,1,0,'both');fondu(d,110,220,1,0,'both').onfinish=()=>d.remove();
  pop([...$$('.mt .bx,.mt .chr',modal)],170,50);fondu($('.mn',modal),200);const s=$$('#modal .sgs i');s.forEach((e,i)=>an(e,[{transform:'scaleX(0)'},{transform:'none'}],DOUX,{q:200+i*40}));monte([...($$('#pag>section')[S.i]?.firstElementChild?.children||[])].slice(0,9),190,45,46);an($('.mb',modal),[{opacity:0,transform:'translate3d(0,60px,0)'},{opacity:1,transform:'none'}],DOUX,{q:260})};
A.dcinq=b=>{S.cinq=S.cinq?0:300;b.setAttribute('aria-pressed',!!S.cinq);$('.sh_ span').textContent=`${nomM(S.x.sid)}, ${S.cinq?'5 min':hm(S.x.min)}`;$('.pt_ span').textContent=S.cinq?'5 min':hm(S.x.min);an($('.pt_ span'),[{transform:'scale(1.16)'},{transform:'none'}],REB);chrono()};
A.brouD=()=>{A.lance();setTimeout(()=>S&&A.brou(),420)};

/* ================= SÉANCE ================= */
let S=null,tic;
const cor=(h,n='Voir le corrigé')=>`<details class="cor"><summary>${n}</summary><div>${h}</div></details>`;
/* « questions 6 à 15 » : on garde les numéros du sujet */
const q0=e=>{const m=e.n.match(/questions? (\d+) à (\d+)/);return m&&m[2]-m[1]+1===e.qcm.length?+m[1]:1};
const qcm=(l,d=1)=>l.map(([q,o,w],i)=>`<div class="qc"><p><b>${i+d}.</b> ${T(q)}</p>${o.map(([t])=>`<label><input type="checkbox"><span>${T(t)}</span></label>`).join('')}${cor(`<p>À cocher :</p><ul>${o.filter(x=>x[1]).map(x=>`<li>${T(x[0])}</li>`).join('')}</ul><p>${T(w)}</p>`)}</div>`).join('');
function etapes(x){const j=window.JOURS_S?.[x.id],X=window.EXOS?.[x.id],R=[],c=COURS.of(x.id).filter(Boolean);
  const imp=RV.feuille_(x.id)?`<button class="li imp_ t" data-a="imp" data-id="${x.id}">${ic('imprime')}<span class="lt"><b>Feuille à imprimer</b><small>Les exercices, et le corrigé à part</small></span>${ic('d','chv')}</button>`:'';
  const sav={n:'À savoir',no:1,h:()=>`<h1>À savoir</h1><p class="mu">${E(esp(x.t))}</p>${j.sans?'':imp}${T(j.no)}<p class="src">${T(j.src)}</p>`};
  /* « sans aide » : le cours vient après les exercices */
  if(j){R.push(j.sans?{n:'La séance',h:()=>`<h1>${E(esp(x.t))}</h1><p class="intro">Feuille, stylo, cours fermé. Cherche d’abord : le corrigé est sous chaque exercice, il ne bougera pas.</p>${imp}<p class="src">${T(j.src)}</p>`}:sav);
    j.ex.forEach((e,i)=>R.push({n:'Exercice '+(i+1),er:e.n,raw:()=>e.qcm?JSON.stringify(e.qcm):'ÉNONCÉ\n'+e.e+'\nCORRIGÉ\n'+e.c,h:()=>`<p class="su">Exercice ${i+1} sur ${j.ex.length}, ${e.min} min${i&&x.cond?', en plus si tu as le temps':''}</p><h1>${T(e.n)}</h1>${e.qcm?qcm(e.qcm,q0(e)):T(e.e)+RV.corrige2(e.d||x.id+'.'+i,e.c,cor)}`}));if(j.sans)R.push(sav);
    /* les cours et les formules restent là, repliés dans une seule étape */
    if(j.plus)R.push({n:'Le cours',h:()=>`<h1>Le cours</h1><p class="mu">Si tu as besoin d’y revenir.</p>${c.map((k,i)=>`<details class="cor" data-ck="${i}"><summary>${E(k.n)}, ${k.min} min</summary><div></div></details>`).join('')}<details class="cor" data-ck="f"><summary>Formules</summary><div></div></details>`})}
  else if(X){R.push({n:'À savoir',no:1,h:()=>`<h1>À savoir</h1><p class="mu">${E(X.t)}</p>${T(X.no)}`});
    X.q.forEach(([q,i,r,g],n)=>R.push({n:'Question '+(n+1),er:X.t+', question '+(n+1),raw:()=>'ÉNONCÉ\n'+X.intro+'\n'+q+'\nCORRIGÉ\n'+r,h:()=>`<p class="su">Question ${n+1} sur ${X.q.length}</p>${n?'':TX(X.intro)}<h1>Question ${n+1}</h1>${TX(q)}${g||''}${cor(TX(i),'Un indice')}${cor(TX(r))}`}))}
  else{const seul=/Sans aide|À la main|chronométr/i.test(x.t),li=/[Ll]ire|Relire|Cours/.test(x.t);R.push({n:'La séance',h:()=>`<h1>${E(esp(x.t))}</h1><p class="intro">${seul?'Feuille, stylo, cours fermé. Cherche d’abord : le corrigé est à l’étape suivante, il ne bougera pas.':li?'Lis une étape, lève les yeux, redis-la avec tes mots. Si ça coince, relis.':'Prends ton sujet et son corrigé dans ton dossier. Le cours et les formules sont dans les étapes suivantes.'}</p>${c.length?`<ul>${c.map(k=>`<li>${E(k.n)}, ${k.min} min</li>`).join('')}</ul>`:''}`});
    c.forEach(k=>R.push({n:k.n,h:()=>`<h1>${E(k.n)}</h1>${RV.coursH(k)}`}));R.push({n:'Formules',h:()=>`<h1>Formules</h1>${RV.formules(x.sid)}`})}
  R.push({n:'Fin',fin:1,h:finH});return R}
/* un cours replié se construit quand on l'ouvre */
document.addEventListener('toggle',e=>{const d=e.target,k=d.dataset?.ck;if(!k||!d.open||!S)return;const z=d.lastElementChild;if(z.firstChild)return;z.innerHTML=enDouceur(()=>k==='f'?RV.formules(S.x.sid):RV.coursH(COURS.of(S.x.id).filter(Boolean)[+k]));ajuste(z);RV.cales(z);reveille(z)},true);
function finH(){const x=S.x,ok=fait(x),n=seances(auj()).find(y=>y.id!==x.id&&!fait(y)),m=Math.round(S.s/60);
  return ok?`<div class="finr fic" style="${teinte(x.sid)}">${RV.carteH(x.sid,S.R.length-1,99)||COCHE}<h1>C’est fait</h1>${RV.semFin?.()||`<p class="mu">Tu es à ${RV.altitude().toLocaleString('fr-FR')} m, en route pour le Mont Blanc.</p>`}<p class="mu">${m?m+' min de travail. ':''}${n?`Ensuite : ${E(nomM(n.sid))}, ${hm(n.min)}.`:'C’était la dernière du jour.'}</p><div class="bb c">${n?`<a class="bt" href="#s/${n.id}">Enchaîner</a>`:`<button class="bt" data-a="ferme">Terminer</button>`}${x.sid==='python'?'<a class="bt s" href="#df">Un défi Python</a>':GEN.types(x.sid).length?`<a class="bt s" href="#n/${x.sid}">5 petits exercices</a>`:''}${n?'<button class="bt s" data-a="ferme">Terminer</button>':''}</div>${coinH(x)}</div>`
  :`<div class="finr" style="${teinte(x.sid)}">${tuile(x.sid,'xl')}<h1>Tu as fini ?</h1><p class="mu">Coche la séance même s’il reste des trous. Tu pourras la rouvrir.</p><div class="bb c"><button class="bt" data-a="fini">J’ai fini</button></div></div>`}
MO.s=id=>{const x0=tache(id);if(!x0)return remplace('jour');const x=retard().find(y=>y.id===id)||x0,R=etapes(x),i=Math.min(lit('rev-s-et',{})[id]||0,R.length-1);
  S={x,R,i,s:0,av:val('tm:'+id)?.s||0,cinq:RV.cinq===id?300:0};RV.cinq=null;const dep=!i&&!fait(x)&&!!window.CARTES?.[x.sid];if(dep)S.p=S.dep=1;const cote=!!R[0].no;
  ouvreModal(tete(E(nomM(x.sid)),'',`${cote?`<button class="bx tx_ dsk" data-a="cote" aria-pressed="${!!UI.cote}">Cours à côté</button>`:''}<button class="bx" data-a="aide" aria-label="Demander à l’assistant">${ic('aide')}</button><button class="chr" id="chr" data-a="pause" aria-label="Chronomètre, toucher pour mettre en pause"></button>`)+
   `<div class="sgs cl">${R.map((e,k)=>`<button data-a="et" data-i="${k}" aria-label="${E(e.n)}"><i></i></button>`).join('')}</div><div class="mco">${cote&&UI.cote?aside():''}<div class="pag" id="pag" tabindex="-1">${R.map(e=>`<section aria-label="${E(e.n)}"></section>`).join('')}</div></div>
   <footer class="mb"><button class="bt s r" data-a="prec" aria-label="Étape précédente">${ic('g')}</button><button class="bt s" data-a="brou" aria-pressed="false">${ic('crayon')}<span>Brouillon</span></button><button class="bt" data-a="suiv">Suivant</button></footer>${dep?depart():''}`,{st:teinte(x.sid),c:dep?'sea_':'',entre:dep?entreD:null});
  if(dep)for(const q of ['.mt','.sgs','.mco','.mb'])$('#modal '+q).style.visibility='hidden';
  /* rien ne se construit pendant que la carte se dessine */
  if(dep)S.tmd=setTimeout(()=>S?.dep&&remplit(i),2500);else remplit(i);const pg=$('#pag');pg.scrollLeft=i*pg.clientWidth;etat();let q=0;pg.addEventListener('scroll',()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;if(!S)return;const k=Math.round(pg.scrollLeft/pg.clientWidth);if(k!==S.i&&k>=0&&k<R.length){S.i=k;etat();clearTimeout(S.tm);S.tm=setTimeout(()=>S&&remplit(S.i),90)}})},{passive:true});
  clearInterval(tic);tic=setInterval(top1,1000);chrono()};
const aside=()=>`<aside id="cote_" class="tx">${S.R[0].h()}</aside>`;
function remplit(i,v){const z=$$('#pag>section');if(!v){clearTimeout(S.av1);S.av1=setTimeout(()=>{if(!S)return;remplit(S.i,1);S.av1=setTimeout(()=>S&&remplit(S.i,-1),260)},500)}for(const k of v?[i+v]:[i]){const e=z[k];if(e&&!e.dataset.p){e.dataset.p=1;const r=S.R[k];e.innerHTML=r.fin?r.h():enDouceur(()=>`<div class="tx">${k?'':rappel(S.x)}${r.h()}${r.er?(r.raw?RV.copieH(S.x.id+'.'+k):'')+refaire(S.x.id,k,r.er):''}</div>`);ajuste(e);RV.cales(e);reveille(e)}}}
function etat(){const {R,i,x}=S;$('#mt2').textContent=R[i].n;$$('.sgs button').forEach((b,k)=>{b.className=k<i?'v':k===i?'c':''});$('[data-a=prec]').disabled=!i;const n=$('[data-a=suiv]');n.style.visibility=R[i].fin?'hidden':'';n.textContent=R[i+1]?.fin?'Terminer':'Suivant';const m=lit('rev-s-et',{});m[x.id]=R[i].fin?0:i;ecrit('rev-s-et',m)}
function aller(i){const z=$('#pag');i=Math.max(0,Math.min(S.R.length-1,i));remplit(i);z.scrollTo({left:i*z.clientWidth,behavior:calme()||Math.abs(i-S.i)>1?'auto':'smooth'})}
function chrono(){const c=$('#chr');if(c&&S)c.textContent=S.p&&!S.dep?'Pause':mmss(S.cinq?Math.max(0,S.cinq-S.s):S.s)}
function top1(){if(!S||S.p||document.hidden)return;S.s++;if(S.cinq&&S.s===S.cinq){S.cinq=0;dire('5 minutes, c’est fait. Tu peux t’arrêter là, ou continuer sur ta lancée')}if(S.s%30===0)temps();chrono()}
const temps=()=>{if(S&&S.s>=30)P.set('tm:'+S.x.id,{s:S.av+S.s,d:auj()})};
FIN.push(()=>{if(S){const f=S.R[S.i].fin||fait(S.x);if(S.i||f)ecrit('rev-s-cur',f?null:{id:S.x.id,i:S.i,n:S.R.length,d:auj()});temps();clearInterval(tic);clearTimeout(S.tm);clearTimeout(S.tmd);clearTimeout(S.av1);S=null;perime();RV.mini()}});
Object.assign(A,{prec(){aller(S.i-1)},suiv(){aller(S.i+1)},et(b){aller(+b.dataset.i)},pause(b){S.p=!S.p;b.classList.toggle('p',!!S.p);chrono()},
cote(b){regle({cote:!UI.cote});b.setAttribute('aria-pressed',!!UI.cote);const i=S.i,p=$('#pag');if(UI.cote)$('.mco').insertAdjacentHTML('afterbegin',aside());else $('#cote_')?.remove();p.scrollLeft=i*p.clientWidth;ajuste($('.mco'))},
fini(b){S.p=1;temps();if(!fait(S.x))RV.semAv?.();RV.fete(b,1);coche(S.x,true);vibre([10,40,16]);const z=$$('#pag>section').at(-1);z.innerHTML=finH();$('#chr').style.visibility='hidden';RV.carteA(z,40,.9);monte([...$('.finr',z).children].slice(1),520,70,26);RV.compteur?.()}});
TOUCHE.push((k,e)=>{if(!S||modal.hidden||e.target.closest?.('input,textarea,.pyb'))return false;if(S.dep){if(k==='Enter'||k==='ArrowRight'){if(e.target.closest?.('button'))return false;A.lance();return true}return false}if(k==='ArrowRight'){A.suiv();return true}if(k==='ArrowLeft'){A.prec();return true}return false});
RV.seance=()=>S;
/* une ligne après la séance : ce qui coince. Elle revient en tête de la séance suivante de la matière */
const coinH=x=>{const v=val('cx:'+x.id)?.t||'';return`<form class="coin" data-form="coin"><label for="ci">Qu’est-ce qui coince encore ?</label><div><input id="ci" maxlength="160" autocomplete="off" placeholder="Une ligne, ou rien" value="${E(v)}"><button class="bt s">Noter</button></div></form>`};
RV.coince=sid=>Object.entries(st()).filter(([k,v])=>k.startsWith('cx:')&&v?.v?.t).map(([k,v])=>({k,x:tache(k.slice(3)),t:v.v.t,d:v.v.d})).filter(c=>c.x&&(!sid||c.x.sid===sid)).sort((a,b)=>b.d.localeCompare(a.d));
A.f_coin=()=>{const t=$('#ci').value.trim();P.set('cx:'+S.x.id,t?{t,d:auj()}:{});$('#ci').blur();perime();dire(t?'Noté. Je te le rappelle à la prochaine séance':'Effacé')};
A.cxok=b=>{const k=b.dataset.k,v=val(k);P.set(k,{});perime();RV.rafraichit();dire('Débloqué','Annuler',()=>{P.set(k,v);perime();RV.rafraichit()})};
const rappel=x=>{const c=RV.coince(x.sid).find(c=>c.x.id!==x.id);return c?`<p class="rap"><b>La dernière fois, tu avais noté</b>${E(c.t)}</p>`:''};
/* carnet « à refaire » */
const refaire=(id,i,n)=>{const k='er:'+id+'.'+i,on=!!val(k)?.n;return`<button class="ref" data-a="rf" data-k="${k}" data-n="${E(n)}" role="checkbox" aria-checked="${on}">${RV.rond(on)}<span class="lt"><b>À refaire plus tard</b><small>L’exercice ira dans ton carnet</small></span></button>`};
A.rf=b=>{const on=!val(b.dataset.k)?.n;P.set(b.dataset.k,on?{n:b.dataset.n,d:auj()}:{});b.setAttribute('aria-checked',on);$('.ro',b).classList.toggle('on',on);dire(on?'Ajouté à ton carnet':'Retiré du carnet')};
RV.erreurs=()=>Object.entries(st()).filter(([k,v])=>k.startsWith('er:')&&v?.v?.n).map(([k,v])=>({k,id:k.slice(3).split('.')[0],i:+k.split('.').pop(),n:v.v.n,d:v.v.d})).filter(x=>tache(x.id));

/* ================= BROUILLON ================= */
const bvT=()=>S?.R[S.i]?.raw?`${ic('ok')}<span>Corriger mon brouillon</span>`:`${ic('aide')}<span>Vérifier avec l’assistant</span>`;
let B=null;const cle=()=>S?'s.'+S.x.id+'.'+S.i:RV.exo?.()?'n.'+RV.exo().sid:'libre';
const gardeB=()=>{if(!B)return;const o=lit('rev-s-br',{});delete o[B.k];if(B.t.length)o[B.k]=B.t;const k=Object.keys(o);while(k.length>6)delete o[k.shift()];ecrit('rev-s-br',o)};
A.brou=()=>{const z=$('.mco',modal);if(!z)return;const i=S?.i,p=$('#pag');if($('#brou')){gardeB();$('#brou').remove();B=null}else{z.insertAdjacentHTML('beforeend',`<aside id="brou" aria-label="Brouillon"><div class="brh"><b>Brouillon</b><button class="bx" data-a="bgo" aria-label="Gomme" aria-pressed="false">${ic('gomme')}</button><button class="bx" data-a="ban" aria-label="Annuler le dernier trait">${ic('retour')}</button><button class="bx" data-a="bef" aria-label="Tout effacer">${ic('poubelle')}</button><button class="bx" data-a="brou" aria-label="Fermer le brouillon">${ic('x')}</button></div><canvas id="bc"></canvas><button class="bt s" data-a="bve">${bvT()}</button></aside>`);ouvreB()}
  $$('.mb [data-a=brou]').forEach(b=>b.setAttribute('aria-pressed',!!B));if(p){p.scrollLeft=i*p.clientWidth;requestAnimationFrame(()=>{p.scrollLeft=i*p.clientWidth;ajuste(p)})}else ajuste(modal)};
function ouvreB(){const k=cle(),c=$('#bc');B={k,t:lit('rev-s-br',{})[k]||[],g:0,c,x:c.getContext('2d')};taille();let a=null;const pt=e=>{const r=B.r;return[Math.round((e.clientX-r.left)*10)/10,Math.round((e.clientY-r.top)*10)/10]};
  const gomme=p=>{const n=B.t.length;B.t=B.t.filter(t=>!t.some((q,i)=>i%2===0&&Math.hypot(q-p[0],t[i+1]-p[1])<12));if(B.t.length!==n)tout()};
  c.onpointerdown=e=>{if(e.button)return;e.preventDefault();B.r=c.getBoundingClientRect();c.setPointerCapture(e.pointerId);const p=pt(e);if(B.g)gomme(p);else{a=[...p];B.t.push(a);trait(a,0)}B.on=e.pointerId};
  c.onpointermove=e=>{if(B?.on!==e.pointerId)return;const l=e.getCoalescedEvents?.();for(const v of l?.length?l:[e]){const p=pt(v);if(B.g)gomme(p);else if(Math.hypot(p[0]-a.at(-2),p[1]-a.at(-1))>1.2){a.push(...p);trait(a,a.length-4)}}};
  c.onpointerup=c.onpointercancel=()=>{if(B?.on==null)return;B.on=null;gardeB()}}
const stylo=()=>{const x=B.x;x.lineWidth=2.4;x.lineCap=x.lineJoin='round';x.strokeStyle=B.enc};
function trait(t,i){const x=B.x;stylo();x.beginPath();x.moveTo(t[i],t[i+1]);if(t.length===2)x.lineTo(t[0]+.1,t[1]);else x.lineTo(t[i+2],t[i+3]);x.stroke()}
function tous(x,l){for(const t of l){x.beginPath();x.moveTo(t[0],t[1]);if(t.length===2)x.lineTo(t[0]+.1,t[1]);for(let i=2;i<t.length;i+=2)x.lineTo(t[i],t[i+1]);x.stroke()}}
function tout(){B.x.clearRect(0,0,B.c.width,B.c.height);stylo();tous(B.x,B.t)}
function taille(){if(!B)return;const c=B.c,r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);if(!r.width)return;c.width=r.width*d;c.height=r.height*d;B.x.setTransform(d,0,0,d,0,0);B.enc=getComputedStyle(c).color;tout()}
addEventListener('resize',()=>taille());
Object.assign(A,{bgo(b){B.g=B.g?0:1;b.setAttribute('aria-pressed',!!B.g)},ban(){B.t.pop();tout();gardeB()},bef(){if(!B.t.length)return;const t=B.t;B.t=[];tout();gardeB();dire('Brouillon effacé','Annuler',()=>{if(B){B.t=t;tout();gardeB()}})},
bve(){if(!B.t.length)return dire('Écris d’abord ta démarche');const c=document.createElement('canvas'),x=c.getContext('2d'),X=B.t.flatMap(t=>t.filter((_,i)=>i%2===0)),Y=B.t.flatMap(t=>t.filter((_,i)=>i%2)),a=Math.min(...X)-20,b=Math.min(...Y)-20,w=Math.max(...X)-a+20,h=Math.max(...Y)-b+20,k=Math.min(2,1400/Math.max(w,h));c.width=w*k;c.height=h*k;x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.setTransform(k,0,0,k,-a*k,-b*k);x.lineWidth=2.4;x.lineCap=x.lineJoin='round';x.strokeStyle='#111';tous(x,B.t);const u=c.toDataURL('image/jpeg',.88);if(S?.R[S.i]?.raw){A.brou();RV.copie_([u])}else RV.photo(u)}});
setInterval(()=>{if(!B)return;if(!$('#brou')){B=null;return}const k=cle();if(k!==B.k&&B.on==null){gardeB();B.k=k;B.t=lit('rev-s-br',{})[k]||[];tout();const v=$('#brou [data-a=bve]');if(v)v.innerHTML=bvT()}},400);
FIN.push(()=>{gardeB();B=null});addEventListener('pagehide',()=>{gardeB();temps()});

/* ================= CARTES ================= */
let C=null;
const faces=c=>c.ty==='f'?[`<p>${E(c.f.n)}</p><small>${E(c.f.sec)}</small>`,(c.f.py?`<pre>${E(c.f.tex)}</pre>`:tex(c.f.tex,1))+(c.f.note?`<small>${E(c.f.note)}</small>`:'')]:c.ty==='c'?[`<div>${TF(c.c.q)}</div>`,`<div>${TF(c.c.a)}</div>`]:RV.EN.faces(c.v);
MO.k=(id,k)=>{let l=RV.arevoir(id,k),lib=0;if(!l.length){lib=1;l=id==='anglais'?RV.EN.tout(k):P.forms(D,id).map(f=>({ty:'f',f}))}if(!l.length)return remplace('mat');C={id,k,l:mele(l).slice(0,15),i:0,ok:0,lib,v:0};
  ouvreModal(tete(E(id==='anglais'&&k?RV.EN.nom(k):nomM(id)),'',`<button class="bx" data-a="aide" aria-label="Demander à l’assistant">${ic('aide')}</button>`)+'<div id="kz" class="kz"></div>',{st:teinte(id)});carte()};
FIN.push(()=>{if(C){C=null;perime()}});
function carte(){const {l,i}=C,c=l[i],z=$('#kz');$('#mt2').textContent=c?`${i+1} sur ${l.length}`:'Terminé';
  if(!c){z.innerHTML=RV.bilan(C.id,C.ok/l.length,`${C.ok}<small>sur ${l.length}</small>`,C.ok===l.length?'Tout est su':'C’est noté',C.lib?'Révision libre.':'Les cartes ratées reviennent dès aujourd’hui, les autres plus tard.','<button class="bt" data-a="kenc">15 autres</button><button class="bt s" data-a="ferme">Terminer</button>');return}
  z.innerHTML=segs(l.length,i)+`<div class="kt">${l[i+1]?'<div class="kf"></div>':''}<div class="kc" id="kc" tabindex="0" role="button" aria-label="Retourner la carte">${faces(c).map((h,k)=>`<div class="${k?'ve':'re'}">${h}</div>`).join('')}<span class="kn">À revoir</span><span class="ko_">Je savais</span></div></div><footer class="mb" id="kb">${kb(0)}</footer>`;C.v=0;ajuste(z);
  if(!calme()&&i)$('#kc').animate([{transform:'translate3d(0,12px,0) scale(.95)'},{transform:'none'}],{duration:220,easing:'cubic-bezier(.2,.8,.2,1)'});attrape($('#kc'))}
const kb=v=>v?`<button class="bt s" data-a="knote" data-v="0">À revoir</button><button class="bt" data-a="knote" data-v="1">Je savais</button>`:'<button class="bt pl_" data-a="ktour">Voir la réponse</button>';
function tour(){const c=$('#kc');if(!c)return;c.classList.toggle('v');vibre(6);if(!C.v){C.v=1;$('#kb').innerHTML=kb(1);c.classList.add('vu')}}
/* on glisse la carte : à gauche à revoir, à droite su ; sans bouger, elle se retourne */
function attrape(e){let x0,dx=0,on=0,t0;e.onpointerdown=v=>{if(v.button||v.target.closest('button'))return;x0=v.clientX;t0=v.timeStamp;dx=0;on=1};
  e.onpointermove=v=>{if(!on)return;dx=v.clientX-x0;if(on===1){if(Math.abs(dx)<8)return;on=2;e.setPointerCapture(v.pointerId);e.classList.add('pr_')}const k=C.v?1:.25;e.style.transform=`translate3d(${dx*k}px,0,0) rotate(${dx*k/30}deg)`;if(C.v){$('.ko_',e).style.opacity=Math.max(0,Math.min(1,dx/90));$('.kn',e).style.opacity=Math.max(0,Math.min(1,-dx/90))}};
  const f=v=>{if(!on)return;const q=on;on=0;e.classList.remove('pr_');if(q===1){if(v.type==='pointerup')tour();return}const vi=Math.abs(dx)/(v.timeStamp-t0||1);if(C.v&&v.type==='pointerup'&&(Math.abs(dx)>90||vi>.6&&Math.abs(dx)>30))noter(dx>0?1:0,dx);else{e.style.transform='';$('.ko_',e).style.opacity=$('.kn',e).style.opacity=0}};e.onpointerup=f;e.onpointercancel=f;
  e.onkeydown=v=>{if(v.key==='Enter'||v.key===' '){v.preventDefault();v.stopPropagation();tour()}}}
function noter(ok,dx=0){const c=C.l[C.i];if(!c||!C.v||C.occ)return;C.occ=1;C.ok+=ok;if(!C.lib||!ok){if(c.ty==='f')P.fcGrade(st(),c.f,!!ok,auj());else if(c.ty==='c')MAT.grade(c.c.id,!!ok);else RV.EN.note(c.v,ok)}
  const e=$('#kc'),f=()=>{if(!C)return;C.occ=0;C.i++;carte()};if(calme())return f();e.animate([{transform:`translate3d(${dx}px,0,0) rotate(${dx/30}deg)`,opacity:1},{transform:`translate3d(${ok?120:-120}%,0,0) rotate(${ok?16:-16}deg)`,opacity:.4}],{duration:200,easing:'ease-in',fill:'forwards'}).onfinish=f}
Object.assign(A,{ktour:tour,knote(b){noter(+b.dataset.v)},kenc(){MO.k(C.id,C.k)}});
TOUCHE.push((k,e)=>{if(!C||modal.hidden)return false;if((k===' '||k==='Enter')&&!e.target.closest?.('button,a')){e.preventDefault();if(C.i>=C.l.length)A.kenc();else tour();return true}if(C.v&&k==='ArrowRight'){noter(1);return true}if(C.v&&k==='ArrowLeft'){noter(0);return true}return false});
RV.carte=()=>C&&C.l[C.i]&&{sid:C.id,n:'une carte',t:JSON.stringify(C.l[C.i]).replace(/<[^>]+>/g,' ')};
RV.COCHE=COCHE;RV.faces=faces;
})();
