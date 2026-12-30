La montagne de la semaine sur l'accueil (Sigma et Mirage), à neuf lumières : aube, matin, midi, goûter, soir, veille, nuit, et les deux ambiances du focus.
1. `un8.sh <id> 3000` : maillage du relief (IGN, voir `tools/sigma-cartes/mont7.py`) puis quatre rendus séparés, trois soleils et la lumière du ciel (`passes8.py`).
2. `dev8.py <id>` : mélange ces quatre lumières selon l'heure, ajoute la brume, développe, et calcule le chemin jusqu'au sommet. Images dans `revisions/decor/sommets/<id>/`, chemin et sommet dans `revisions/sigma/sommets.js`.
Le mode d'emploi du code de l'appli est dans `semaine.js`.

**Sigma 0.34 et Mirage 0.6** : cadre élargi de moitié et 5 200 points (`mont8.py`, `un9.sh <id>`, dossier `dw/`), pour que l'image dépasse la définition de l'iPhone et du Mac et montre les vrais sommets voisins. `dev10.py <id>` développe. Fichiers `<moment>2.webp` : une image refaite change toujours de nom, les appareils gardent les anciennes.
