/* Révisions Mirage : la couleur de chaque matière (sur fond clair, sur fond sombre) et sa montagne : une vraie, différente pour chacune, calculée d'après le relief et les photos aériennes de l'IGN (dossier mo/s/, fait par tools/sigma-cartes). */
(function(){
window.MATS={methodes:['#2456b8','#93b8ff'],fourier:['#b0361c','#ff9f88'],bdd:['#0d6b63','#67d4c6'],python:['#7a5500','#f3cf66'],structures:['#5f3fb5','#c0abf8'],optimisation:['#a52860','#f9a0c1'],marches:['#3b409c','#b0b4ff'],eco:['#3d6815','#afd776'],anglais:['#17658c','#86ccf0'],sport:['#944700','#ffb36b']};
const SO=window.SOMMET={methodes:'La Meije',fourier:'Aiguilles d’Arves',bdd:'Vignemale',python:'Mont Aiguille',structures:'Barre des Écrins',optimisation:'Mont Blanc',marches:'Cirque de Gavarnie',eco:'Dent de Crolles',anglais:'Pic du Midi d’Ossau',sport:'Grande Casse'};
window.DESSIN=id=>SO[id]?`<img class="ds" src="mo/s/${id}7.webp" alt="" decoding="async" draggable="false">`:'';
})();
