#!/usr/bin/env node
/* Fabrique les feuilles à imprimer (PDF) à partir des exercices de l'appli.
     node tools/feuilles/fabrique.js [id…]      sans id : toutes
   Pour chaque séance : <id>.pdf (énoncés), <id>-place.pdf (avec des lignes pour écrire), <id>-corrige.pdf
   et la liste revisions/{sigma,mirage}/d/feuilles.js. Il faut les polices Latin Modern (paquet fonts-lmodern), dossier LM=… */
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');
const ICI=__dirname,R=path.join(ICI,'../../revisions'),A=path.join(R,'sigma'),SORTIE=process.env.SORTIE||path.join(R,'feuilles');
const LM=process.env.LM||'/usr/share/texmf/fonts/opentype/public/lm';
const katex=require(path.join(R,'lib/katex/katex.min.js')),{chromium}=require('playwright');
const w={addEventListener(){},dispatchEvent(){},localStorage:{getItem:()=>null,setItem(){}},CustomEvent:class{},setTimeout(){},console};w.window=w;vm.createContext(w);
for(const m of fs.readFileSync(path.join(A,'index.html'),'utf8').matchAll(/<script src="(d\/[^"]+)"/g))if(!/sync|store|metro/.test(m[1]))try{vm.runInContext(fs.readFileSync(path.join(A,m[1]),'utf8'),w,{filename:m[1]})}catch(e){if(!/document|navigator/.test(e.message))console.log('KO',m[1],e.message)}
const T_=JSON.parse(fs.readFileSync(path.join(ICI,'titres.json'),'utf8'));
const MAT={methodes:'Méthodes numériques',bdd:'Bases de données',structures:'Calcul des structures',fourier:'Analyse de Fourier',optimisation:'Optimisation',marches:'Marchés financiers et quantique',python:'Python',eco:'Éco-conception'};
/* ------- texte ------- */
const esp=x=>x.replace(/ ([?:;!»])/g,'\u00a0$1').replace(/« /g,'«\u00a0');
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const err=[];let ou='';
const tex=(t,d)=>{t=t.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');try{return katex.renderToString(/begin\{array\}/.test(t)&&!/arraystretch/.test(t)?'\\def\\arraystretch{1.4}'+t:t,{displayMode:!!d,throwOnError:true,output:'html',strict:false})}catch(e){err.push(ou+' : '+e.message.slice(0,160));return E(t)}};
/* une formule et la ponctuation qui la suit ne se séparent pas */
const T=h=>String(h||'').replace(/<div class="pyb"[^>]*><\/div>/g,'').split(/(<pre[\s\S]+?<\/pre>|<svg[\s\S]+?<\/svg>|<code>.+?<\/code>|\$\$[\s\S]+?\$\$|\$[^$]+?\$)/).map((x,i,a)=>i%2?(x[0]==='<'?(x.startsWith('<pre')&&x.split('\n').length>24?x.replace('<pre','<pre class="long"'):x):x.startsWith('$$')?tex(x.slice(2,-2),1):tex(x.slice(1,-1))):esp(x)).join('').replace(/(<span class="katex">(?:(?!<span class="katex">)[\s\S])*?<\/span><\/span><\/span>)([.,;:)]+)/g,'$1$2');
const sansIndice=h=>h.replace(/<details>[\s\S]*?<\/details>/g,'');
const mn=m=>m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+String(m%60).padStart(2,'0'):'');
/* ------- page ------- */
const page=(x,o,corps)=>`<!DOCTYPE html><html lang="fr"><meta charset="utf-8"><title>${E(o.titre)}</title><link rel="stylesheet" href="file://${R}/lib/katex/katex.min.css"><style>${CSS}:root{--pied:"${MAT[x.sid]}, ${E(o.t).replace(/"/g,'\\"')}${o.suf}"}</style><body>${corps}</body></html>`;
const CSS=fs.readFileSync(path.join(ICI,'feuille.css'),'utf8').replace(/LMDIR/g,'file://'+LM);
const tete=(x,o,droite)=>`<div class="tete"><span>${MAT[x.sid]}</span><span>${droite}</span></div><h1>${T(o.t)}</h1>`;
const lignes=n=>`<div class="lig">${'<i></i>'.repeat(n)}</div>`;
/* la place dépend de la longueur du corrigé écrit à la main, pas de la version détaillée */
const place=e=>{const c=e.c||'',txt=c.replace(/<pre[\s\S]+?<\/pre>/g,'').replace(/<svg[\s\S]+?<\/svg>/g,'').replace(/<[^>]+>/g,''),code=(c.match(/<pre[\s\S]+?<\/pre>/g)||[]).join('').split('\n').length-1,eq=(c.match(/\$\$/g)||[]).length/2;return e.pl||Math.max(6,Math.min(58,Math.round(txt.length/72+eq*1.3+Math.max(0,code)*1.05+(/<svg/.test(c)?9:0)+2)))};
const S=w.JOURS_S,taches=Object.fromEntries(w.PLAN2.tasks.map(t=>[t.id,t]));
function feuille(id){const x=taches[id],s=S[id],t=T_[id],o={...t};ou=id;o.t=t.t;
  const ex=s.ex,min=t.min||ex.reduce((a,e)=>a+e.min,0),n=ex.length;let q=0;
  /* « Exercice 4 : … » garde son vrai numéro ; un bonus n'a pas de numéro */
  const RE=/^(Exercice|Question|Partie) (\d+|[IVX]+|[A-D])\b(?: \(([^)]*)\))?(?: ?: ?|$)/,h2=(e,i)=>{const m=e.n.match(RE),b=/^Bonus|^Questions? de cours/.test(e.n);let t=m?e.n.slice(m[0].length):e.n;if(m&&m[3])t+=(t?' ':'')+`(${m[3]})`;if(t&&t[0]!=='$')t=t[0].toUpperCase()+t.slice(1);
    const l=m?m[1]+' '+m[2]:n>1&&!b?'Exercice '+(i+1):'';return`<h2><span class="t">${l+(l&&t&&t[0]!=='('?'. ':l?' ':'')}${T(t)}</span><span class="d">${e.min} min</span></h2>`};
  const qcm=(e,cor)=>e.qcm.map(([a,c,r],i)=>`<div class="qc"><p><b>${i+1}.</b> ${T(a)}</p>${c.map(([z,v])=>`<div class="ch"><i${cor&&v?' class="v"':''}></i><span>${T(z)}</span></div>`).join('')}${cor?`<p style="margin:1.5mm 0 0 5mm">${T(r)}</p>`:''}</div>`).join('');
  const cons=`<p class="cons">${[`Durée conseillée : ${mn(min)}.`,t.c].filter(Boolean).join(' ')}</p>`;
  const src=s.src?`<p class="note">${T(s.src)}</p>`:'';
  const en=pl=>ex.map((e,i)=>`<section>${h2(e,i)}${e.qcm?qcm(e):T(sansIndice(e.e))+(pl?lignes(place(e)):'')}</section>`).join('');
  const court=s.no.replace(/<[^>]+>/g,'').length<650,rap=s.no&&!t.sans?court?`<div class="rac"><h3>Rappels de cours</h3>${T(s.no)}</div>`:`<div class="rap"><div class="tete"><span>${MAT[x.sid]}</span><span>${T(t.t)}</span></div><h1 style="margin-top:7mm">Rappels de cours</h1>${T(s.no)}</div>`:'';
  const co=ex.map((e,i)=>`<section>${h2(e,i)}${e.qcm?qcm(e,1):T(w.DETAIL?.[e.d||id+'.'+i]||e.c)}</section>`).join('');
  return{'':page(x,{...o,suf:'',titre:o.t},tete(x,o,'Feuille d’exercices')+cons+en()+src+rap),
   '-place':page(x,{...o,suf:'',titre:o.t},tete(x,o,'Nom : ..............................')+cons+en(1)+src+rap),
   '-corrige':page(x,{...o,suf:', corrigé',titre:o.t+', corrigé'},tete(x,o,'Corrigé')+`<p class="cons">À ouvrir après avoir cherché.</p>`+co+src)}}
(async()=>{fs.mkdirSync(SORTIE,{recursive:true});const tmp=fs.mkdtempSync(path.join(process.env.TMPDIR||'/tmp','feu-')),dem=process.argv.slice(2),ids=dem.length?dem:Object.keys(S).filter(i=>taches[i]);
  const L={},b=await chromium.launch(),F=[];for(const id of ids){if(!T_[id]){err.push(id+' : pas de titre');continue}for(const[k,h]of Object.entries(feuille(id)))F.push([id,k,h])}
  await Promise.all([0,1,2,3].map(async()=>{const p=await b.newPage();let f;while(f=F.shift()){const[id,k,h]=f,n=path.join(tmp,id+k+'.html');fs.writeFileSync(n,h);await p.goto('file://'+n);await p.evaluate(()=>document.fonts.ready);
    await p.setViewportSize({width:658,height:900});const d=await p.evaluate(()=>{const m=document.body.clientWidth+1,o=[];document.querySelectorAll('.katex-display>.katex,pre,table,svg,p,li,h2').forEach(e=>{if(e.closest('svg')&&e.tagName!=='svg')return;const w=e.classList.contains('katex')?Math.max(...[...e.querySelectorAll('.base')].map(b=>b.getBoundingClientRect().right)):Math.max(e.getBoundingClientRect().right,e.getBoundingClientRect().left+e.scrollWidth);if(w>m)o.push(Math.round(w-m)+'px '+e.tagName+' '+e.textContent.slice(0,50))});return o});
    for(const z of d)err.push(`${id}${k} DÉPASSE ${z}`);
    /* une dernière page presque vide : on serre un peu le texte pour l'éviter */
    const fait=async e=>{await p.evaluate(e=>document.documentElement.style.setProperty('--e',e),e);const b=await p.pdf({preferCSSPageSize:true,printBackground:true,tagged:true});return[b,(b.toString('latin1').match(/\/Type \/Page\b/g)||[]).length]};
    let[pdf,np]=await fait(1);if(np>1)for(const e of[.97,.94,.91,.88]){const[b,n]=await fait(e);if(n<np){pdf=b;np=n;break}}
    fs.writeFileSync(path.join(SORTIE,id+k+'.pdf'),pdf);(L[id]=L[id]||{})[k]=np}}));
  await b.close();for(const id of ids)if(L[id])console.log(id.padEnd(5),L[id][''],L[id]['-place'],L[id]['-corrige']);console.log(err.length?'PROBLÈMES\n'+[...new Set(err)].join('\n'):'aucun problème')})();
