/* Révisions Mirage : l'assiette qui se remplit sous le doigt. Chaque plat a été modélisé et éclairé en 3D (tools/mirage-plats), six portions de la plus petite à la plus grosse.
   Les poids sont des ordres de grandeur, l'appli le dit. Images : ../decor/plats/<id>-<0 à 5>.webp */
(function(){
'use strict';
const {$,$$,E,A,calme,vibre,fr}=RV;
/* id, nom, mots reconnus, grammes par taille, taille normale, ce qu'on voit, « combien de … », sucre ajouté pour une part normale */
const L=[
 {id:'raclette',n:'Raclette',m:'raclette',q:'de raclette',g:[190,270,340,430,560,700],o:2,d:['2 pommes de terre, 1 tranche de fromage','3 pommes de terre, 2 tranches de fromage','4 pommes de terre, 2 tranches de fromage','5 pommes de terre, 3 tranches de fromage','7 pommes de terre, 4 tranches de fromage','9 pommes de terre, 5 tranches de fromage']},
 {id:'koshari',n:'Koshari',m:'koshari,koshary,kochari,kushari',q:'de koshari',g:[90,160,260,390,550,750],o:3,s:2,pays:'Égypte'},
 {id:'mouloukhia',n:'Mouloukhia et riz',m:'mouloukhia,mouloukhieh,mloukhia,molokhia,mulukhiyah,melokhia,mloukhieh',q:'de mouloukhia',g:[160,220,300,390,490,600],o:3,pays:'Égypte'},
 {id:'pizza',n:'Pizza',m:'pizza',q:'de pizza',g:[55,110,165,220,330,440],o:5,s:4,d:['1 part sur 8','2 parts sur 8','3 parts sur 8','La moitié','6 parts sur 8','La pizza entière'],pays:'Italie'},
 {id:'lasagnes',n:'Lasagnes',m:'lasagne,lasagnes',q:'de lasagnes',g:[100,160,230,310,430,580],o:3,s:2,pays:'Italie'},
 {id:'pates',n:'Pâtes',m:'pates,penne,rigatoni,pates nature',q:'de pâtes',g:[60,110,180,250,340,440],o:3,pays:'Italie'},
 {id:'paella',n:'Paella',m:'paella,paela',q:'de paella',g:[80,150,230,340,480,640],o:3,s:.5,pays:'Espagne'},
 {id:'tortilla',n:'Tortilla espagnole',m:'tortilla espagnole,tortilla de patatas,omelette espagnole',q:'de tortilla',g:[115,230,345,460,575,920],o:1,d:['1 part sur 8','2 parts sur 8','3 parts sur 8','La moitié','5 parts sur 8','La tortilla entière'],pays:'Espagne'}];
const cuil=g=>`Environ ${Math.max(2,Math.round(g/25))} cuillères à soupe`,TA=['Une petite portion','Une portion légère','Une bonne portion','Une grosse portion','Une très grosse portion','Énorme'];
const net=t=>RV.sucreT.net(t),CL=L.flatMap(p=>[p.n,...p.m.split(',')].map(m=>[m,p]));let mots=null;
const trouve=t=>{mots||=CL.map(([m,p])=>[net(m).trim(),p]).sort((a,b)=>b[0].length-a[0].length);const q=net(t);for(const [m,p] of mots)if(q.includes(' '+m+' '))return p;return null};
/* f va de 0 à 5 ; le poids suit, arrondi à 10 g */
const poids=(p,f)=>{const i=Math.min(4,Math.floor(f)),t=f-i;return Math.round((p.g[i]+(p.g[i+1]-p.g[i])*t)/10)*10},src=(p,i)=>`../decor/plats/${p.id}-${i}.webp`;
const mot=(p,f)=>{const i=Math.round(f);return p.d?[TA[i],p.d[i]]:[TA[i],cuil(poids(p,f))]};
/* « Gratin, raclette ou tartiflette » n'est pas un plat précis : c'est ce que tu as écrit qui compte */
RV.plat=(q,n)=>trouve(q||'')||(/ ou |gratin|salade/i.test(n||'')?null:trouve(n||''));
/* « deux parts de pizza » : l'assiette s'ouvre déjà sur la bonne taille */
const PARTS={pizza:[1,2,3,4,6,8],tortilla:[1,2,3,4,5,8]},NB={une:1,un:1,deux:2,trois:3,quatre:4,cinq:5,six:6,sept:7,huit:8};
RV.platQ=q=>{const p=trouve(q||''),P=p&&PARTS[p.id],m=P&&/ (\d|une?|deux|trois|quatre|cinq|six|sept|huit) (?:gros |grosse |petite )?(?:part|tranche|morceau)/.exec(net(q));if(!m)return null;const k=Math.min(8,NB[m[1]]||+m[1]);if(!k)return null;let i=0;while(i<4&&P[i+1]<k)i++;return{p,f:Math.max(0,Math.min(5,i+(k-P[i])/(P[i+1]-P[i])))}};RV.platG=(p,f)=>poids(p,f);RV.platK=(p,f)=>poids(p,f)/p.g[p.o];RV.PLATS=L;
RV.platH=(p,f)=>{const [a,b]=mot(p,f);return`<div class="ast" data-p="${p.id}"><div class="asi" aria-hidden="true">${p.g.map((_,i)=>`<img src="${src(p,i)}" alt="" draggable="false" decoding="async" style="opacity:${op(i,f)}">`).join('')}</div><p class="asq"><b>${poids(p,f)} g</b><span>${a}<br>${b}</span></p><input type="range" class="asr" min="0" max="500" step="1" value="${Math.round(f*100)}" style="--v:${f/5}" aria-label="Quantité ${p.q}" aria-valuetext="${poids(p,f)} grammes"></div>`};
/* la portion d'en dessous reste pleine, celle d'au-dessus arrive par-dessus : rien ne clignote */
const op=(i,f)=>{const b=Math.floor(f);return i===b?1:i===b+1?+(f-b).toFixed(3):0};
RV.platVa=(z,p,f)=>{$$('.asi img',z).forEach((e,i)=>{e.style.opacity=op(i,f)});const [a,b]=mot(p,f),g=poids(p,f);$('.asq b',z).textContent=g+' g';$('.asq span',z).innerHTML=`${a}<br>${b}`;const r=$('.asr',z);r.style.setProperty('--v',f/5);r.setAttribute('aria-valuetext',g+' grammes')};
/* toutes les portions sont décodées d'avance : le doigt ne les attend pas */
RV.platPret=z=>$$('.asi img',z).forEach(i=>i.decode?.().catch(()=>{}));
RV.platsH=()=>`<div class="pls">${L.map(p=>`<button data-a="zpt" data-i="${p.id}"><img src="${src(p,p.o)}" alt="" loading="lazy" decoding="async" draggable="false"><b>${E(p.n)}</b></button>`).join('')}</div><p class="mu">Écris aussi le nom de ton plat : s’il est ici, l’assiette arrive toute seule.</p>`;
setTimeout(async()=>{if(!navigator.serviceWorker?.controller||!navigator.onLine||navigator.connection?.saveData)return;for(const u of L.flatMap(p=>p.g.map((_,i)=>src(p,i)))){try{if(!await caches.match(u)){await(await fetch(u)).arrayBuffer();await new Promise(r=>setTimeout(r,250))}}catch(e){return}}},30000);
})();
