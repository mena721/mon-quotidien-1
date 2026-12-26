/* Révisions Ω : la couleur de chaque matière (sur fond clair, sur fond sombre) et son sommet, un gros plan du même massif (dossier mo/s/, fait par tools/montagne). */
(function(){
window.MATS={methodes:['#2456b8','#93b8ff'],fourier:['#b0361c','#ff9f88'],bdd:['#0d6b63','#67d4c6'],python:['#7a5500','#f3cf66'],structures:['#5f3fb5','#c0abf8'],optimisation:['#a52860','#f9a0c1'],marches:['#3b409c','#b0b4ff'],eco:['#3d6815','#afd776'],anglais:['#17658c','#86ccf0'],sport:['#944700','#ffb36b']};
const SO=window.SOMMET={methodes:'Aiguille du Midi',fourier:'Charmoz et Grépon',bdd:'Glaciers du Mont Blanc',python:'Sous les Aiguilles',structures:'Aiguille Verte',optimisation:'Mont Blanc',marches:'Aiguille du Grépon',eco:'Forêt du Montenvers',anglais:'Mont Blanc du Tacul',sport:'Verte et Drus'};
window.DESSIN=id=>SO[id]?`<img class="ds" src="mo/s/${id}.webp" alt="" decoding="async" draggable="false">`:'';
})();
