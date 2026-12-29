/* Révisions Mirage : l'accueil du jour J. La veille au soir et le jour d'un examen, il ne reste que l'heure, les formules à relire, le sac et l'heure du départ.
   « Accueil normal » le ferme, et une ligne de l'accueil normal le rouvre. */
(function(){
'use strict';
const {P,D,$,$$,E,lit,ecrit,regle,calme,auj,dt,ecart,hm,s,maj,esp,tex,ajuste,nomM,tuile,tuileI,ligne,groupe,choix,rond,ic,st,val,fait,seances,EXAMS,avenir,prochain,V,A,perime,rafraichit,vibre}=RV;
const {monte,fondu}=MV,fl='<svg class="flc" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>';
const JJ='rev-m-jj',AV=20,min=h=>{const [a,b]=h.split('h');return+a*60+(+b||0)},heure=m=>{m=(m+1440)%1440;return Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'')},mnt=()=>new Date().getHours()*60+new Date().getMinutes(),dure=m=>m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+String(m%60).padStart(2,'0'):'');
/* l'examen concerné : aujourd'hui, ou demain. Le soir commence à 17 h, ou dès que le dernier examen du jour est fini */
const quel=()=>{const t=auj(),e=prochain();if(!e)return null;const j=ecart(t,e.d);if(j>1)return null;return{e,j,tot:j===1&&mnt()<17*60&&!EXAMS.some(x=>x.d===t)}};
const actif=()=>{const q=quel();if(!q||RV.foc())return null;const c=lit(JJ,null);return(c?.d===q.e.d?c.v:UI.jj!=='0'&&!q.tot)?q:null};
RV.jjLigne=()=>{const q=quel();return q?ligne({a:'jjo',ic:tuile('exos'),t:'Accueil du jour J',s:'L’heure, les formules, le sac, le départ'}):''};
RV.jjR=()=>`<div class="li ré">${tuileI('exam')}<span class="lt"><b class="no">Accueil du jour J</b></span>${choix('reg',UI.jj||'',[['','Oui'],['0','Non']],'data-n="jj" aria-label="Accueil du jour J"')}</div>`;
let sid=null;
const duJour=q=>EXAMS.filter(x=>x.d===q.e.d&&avenir(x));
const depart=q=>UI.tj?min(q.e.h)-AV-UI.tj:null;
function mots(q){const l=duJour(q),d=depart(q),m=mnt(),h=min(q.e.h),liste=l.map((x,i)=>`${E(nomM(x.sid))} à ${E(x.h)}`).join(', ');
  if(q.j)return{t:'Prépare ton sac',x:`${maj(dt(q.e.d,{weekday:'long'}))} : ${liste}. Relis, range tout, et dors.`};
  if(m>=h)return{t:'Bon courage',x:'Lis tout le sujet d’abord. Commence par ce que tu sais faire.'};
  if(d!=null&&m<d&&l.length===EXAMS.filter(x=>x.d===q.e.d).length)return{t:'Pars à '+heure(d),x:`${liste}. Relis une dernière fois, rien de nouveau.`};
  return{t:'Dans '+dure(h-m),x:`${liste}. Relis seulement tes formules, puis range ton téléphone.`}}
const titre=q=>{const m=mots(q);return`<h1>${m.t}</h1><div class="ssl"><p>${m.x}</p></div><div class="ac"><button class="pn t" data-a="jjf"><span>Mes formules</span><i>${fl}</i></button><button class="pb t" data-a="jjn">Accueil normal</button></div>`};
const gros=q=>`<b>${E(q.e.h)}</b><span><strong>${q.j?'Demain':'Aujourd’hui'}</strong><br>${E(nomM(q.e.sid))}</span>`;
const carte=e=>`<div class="k t"><img src="mo/s/${e.sid}7.webp" alt="" draggable="false" decoding="async"><a class="kl" href="#ex/${e.sid}"><span>${E(nomM(e.sid))}<small>${E(e.h)}</small></span></a><span class="ck">${ic('exam')}</span></div>`;
const cartes=q=>{const l=duJour(q);return`<div class="ks_" style="--n:${Math.min(4,l.length)}" data-n="${l.length}">${l.map(carte).join('')}</div>`};
/* la calculatrice dépend de l'épreuve : la règle est lue dans les dates d'examen, jamais devinée */
function sac(q){const l=EXAMS.filter(x=>x.d===q.e.d),r=x=>`${D.S.find(m=>m.id===x.sid)?.exam||''} ${x.t}`,np=l.filter(x=>/non programmable/i.test(r(x))),ca=l.filter(x=>/calculatrice/i.test(r(x))&&!/sans calculatrice|non programmable/i.test(r(x))),n=a=>a.map(x=>E(nomM(x.sid))).join(' et ');
  return[['carte','Carte étudiante et pièce d’identité'],['stylos','Stylos, crayon, gomme, règle'],np.length&&['calnp','Calculatrice non programmable','Pour '+n(np)],ca.length&&['cal','Calculatrice chargée','Pour '+n(ca)],['montre','Montre','Le téléphone reste dans le sac'],['eau','Eau et de quoi manger',l.length>1?`${l.length} épreuves dans la journée`:''],['salle','Salle vérifiée']].filter(Boolean)}
function dessous(q){const d=depart(q),l=duJour(q),k=q.e.d,r=q.j?seances(auj()).filter(x=>!fait(x)):[];if(!l.some(x=>x.sid===sid))sid=q.e.sid;const kf=P.keyForms(D,sid,10),S=sac(q),nb=S.filter(([i])=>val(`vk:j:${k}:${i}`)).length;
  return`<div class="acc"><div>${groupe('Le départ',[...(d!=null?[ligne({ic:tuileI('horloge'),t:'Pars à '+heure(d),s:`Tu arrives à ${heure(min(q.e.h)-AV)}, ${AV} min en avance`}),ligne({ic:tuileI('son'),t:'Réveil à '+heure(d-60),s:'Une heure pour te préparer'})]:[]),`<div class="li jjt"><span class="lt"><b class="no">Ton trajet</b></span>${choix('jjt',UI.tj||'',[[15,'15'],[30,'30'],[45,'45'],[60,'1 h'],[90,'1 h 30']],'aria-label="Durée du trajet, en minutes"')}</div>`],d==null?'Choisis la durée de ton trajet, en minutes : je calcule l’heure du départ.':'')}
   ${groupe('Dans le sac',S.map(([i,t,x])=>{const v=!!val(`vk:j:${k}:${i}`);return`<button class="li" data-a="jjs" data-k="vk:j:${k}:${i}" role="checkbox" aria-checked="${v}">${rond(v)}<span class="lt"><b class="no">${t}</b>${x?`<small>${x}</small>`:''}</span></button>`}),'',`<em class="jjc" id="jjc">${nb} sur ${S.length}</em>`)}
   ${r.length?groupe('Prévu ce soir',r.map(x=>ligne({h:'#s/'+x.id,ic:tuile(x.sid),t:E(nomM(x.sid)),s:E(esp(x.t)),v:hm(x.min)}))):''}</div>
   <div id="jjf">${groupe('À relire',`${l.length>1?`<div class="fo jjm">${choix('jjm',sid,l.map(x=>[x.sid,E(nomM(x.sid))]),'aria-label="Matière"')}</div>`:''}${kf.map(f=>`<div class="fo"><b>${E(f.n)}</b>${f.py?`<pre>${E(f.tex)}</pre>`:tex(f.tex,1)}</div>`).join('')}`,'',`<a class="bl_" href="#ex/${sid}">Toute la fiche</a>`)}</div></div>`}
const ecran=q=>({t:'Jour J',nt:`<small>${q.j?'Veille d’examen':'Jour d’examen'}</small>${maj(dt(auj()))}`,petit:1,g:RV.barreHaut(),c:'accueil jj_',
  apres(el){el._jj=q.e.d;RV.pose_(el,q.e.d);RV.compteur()},
  maj(el){const p=$('#pay',el);if(!p||p.dataset.k!==RV.lumiere()||p.dataset.z!==RV.decorZ()||el._jj!==q.e.d)return false;RV.decorMaj(el);$('.nb',el).innerHTML=gros(q);$('#tij',el).innerHTML=titre(q);$('#su',el).innerHTML=cartes(q);const b=$('#bas_',el);b.innerHTML=dessous(q);ajuste(b);RV.compteur()},
  entre(el,q0=0){RV.leve(q0);monte([$('.nb',el),$('#tij',el),...$$('#su .k',el)],q0+80,40,50)},
  h:`<div class="hero">${RV.paysage()}<div class="nb jjh">${gros(q)}</div><div class="co"><div class="ti" id="tij">${titre(q)}</div><div class="bas"><div class="su" id="su">${cartes(q)}</div></div></div></div><div class="suite" id="bas_">${dessous(q)}</div>`});
const J0=V.jour;V.jour=(...a)=>{const q=actif();cle=signe(q);return q?ecran(q):J0(...a)};
/* l'heure passe pendant que l'accueil est ouvert : le titre suit, et l'accueil change tout seul au bon moment */
let cle='';const signe=q=>q?q.e.d+q.e.sid+q.j+mots(q).t:'';
const veille=()=>{const e=RV.haut();if(document.hidden||e?.h!=='jour'||!RV.modal.hidden)return;if(signe(actif())!==cle){const a=document.activeElement;if(/^(INPUT|TEXTAREA)$/.test(a?.tagName||'')&&!a.dataset.ok)return;rafraichit()}};
setInterval(veille,15e3);document.addEventListener('visibilitychange',()=>setTimeout(veille,60));
const change=v=>{const q=quel(),e=RV.haut();if(!q)return rafraichit();ecrit(JJ,{d:q.e.d,v});vibre(6);if(e.h!=='jour')return RV.va('jour');e.top=0;rafraichit();e.el.scrollTop=0;if(!calme())fondu($('.hero .co',e.el),0,300),fondu($('.nb',e.el),0,300),fondu($('.suite',e.el),0,300)};
Object.assign(A,{jjn(){change(0);dire_()},jjo(){change(1)},jjf(){$('#jjf',RV.haut().el)?.scrollIntoView({block:'start',behavior:calme()?'auto':'smooth'})},
jjt(b){regle({tj:+b.dataset.v});rafraichit()},jjm(b){sid=b.dataset.v;const z=$('#bas_',RV.haut().el),q=actif();if(!q)return;z.innerHTML=dessous(q);ajuste(z);if(!calme())fondu($$('#jjf .fo:not(.jjm)',z)[0]?.parentNode,0,200)},
jjs(b){const v=b.getAttribute('aria-checked')!=='true';P.set(b.dataset.k,v);vibre(6);b.setAttribute('aria-checked',v);$('.ro',b).classList.toggle('on',v);const l=$$('[data-a=jjs]',b.parentNode);$('#jjc').textContent=`${l.filter(x=>x.getAttribute('aria-checked')==='true').length} sur ${l.length}`}});
const dire_=()=>RV.dire('Accueil normal','Jour J',()=>change(1));
})();
