La montagne de la semaine sur l'accueil (Sigma et Mirage), à neuf lumières : aube, matin, midi, goûter, soir, veille, nuit, et les deux ambiances du focus.
1. `un8.sh <id> 3000` : maillage du relief (IGN, voir `tools/sigma-cartes/mont7.py`) puis quatre rendus séparés, trois soleils et la lumière du ciel (`passes8.py`).
2. `dev8.py <id>` : mélange ces quatre lumières selon l'heure, ajoute la brume, développe, et calcule le chemin jusqu'au sommet. Images dans `revisions/decor/sommets/<id>/`, chemin et sommet dans `revisions/sigma/sommets.js`.
Le mode d'emploi du code de l'appli est dans `semaine.js`.
