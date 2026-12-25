/* Révisions Ω : les encres de chaque matière et ses gravures (dossier g/, faites par tools/gravure). f fond, e encre, p papier, a accent */
(function(){
const N={methodes:'Méthodes numériques',fourier:'Analyse de Fourier',bdd:'Bases de données',python:'Python',structures:'Calcul des structures',optimisation:'Optimisation',marches:'Marchés et quantique',eco:'Éco-conception',anglais:'Anglais',sport:'Sport',repos:'Repos',calcul:'Calculatrice',minuteur:'Minuteur',budget:'Budget',fichiers:'Mes fichiers',erreurs:'À refaire',labo:'Labo',exos:'S’entraîner',bilan:'Où j’en suis',notes:'Notes',jourj:'Jour J',mois:'Mon mois',musique:'Musique',fini:'Fini',aide:'Marmotte',elan:'Pas motivé ?'};
const CLAIR=/^(methodes|marches|repos|mois|musique|exos|aide)$/,M=window.MATS={};
for(const k in N){const c=GRAV.c[k];M[k]={n:N[k],c:c.f,i:CLAIR.test(k)?'#fff':c.e,d:c.e,l:c.p}}
window.DESSIN=id=>`<img class="ds" src="g/${M[id]?id:'repos'}.svg" alt="" decoding="async" draggable="false">`;
window.TEINTE=id=>{const m=M[id]||M.repos;return`--c:${m.c};--i:${m.i};--d:${m.d};--l:${m.l}`};
})();
