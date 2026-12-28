# Les montagnes et les cartes de Sigma

Données : IGN, relief LiDAR HD (MNS et MNT), RGE ALTI et photos BD ORTHO, Licence Ouverte 2.0 (service data.geopf.fr).

Les photos (une montagne à la fois, environ 8 Go de mémoire) :

1. `choix.json` : pour chaque matière, le point de vue `v`, le champ `ch`, le soleil `so`, le moment `mo`, la roche `ro`, le cadrage `ci`.
2. `python mont.py <matière> 2800` : télécharge le relief fin et construit le maillage dans `d/<matière>/`.
3. `bash rend.sh <matière> 2400 12` : lumière, lancer de rayons (Blender Cycles), développement : `d/<matière>/photo.png`.

Les cartes à courbes de niveau : `python cartes.py`, puis `node cuit.js`. Elles vont dans `mo/c/` et leur chemin dans `cartes.js`.

Les fonctions communes (`geo.py`, `scene3.py`, `rendu2.py`, `soleil.py`, `prend.py`) sont celles du paysage d'Oméga, voir `tools/montagne`.

Sigma 0.18 : `mont7.py` (retire les fausses aiguilles du relevé au bord des parois), `rend7.sh` (roche sans craquelure, `tools/montagne/rendu7.py`, sans nettoyage d'image) et `cartes7.sh` (les neuf à la suite). Le Mont Blanc : `tools/montagne/opt7.sh`. Images : `mo/s/<matière>7.webp` ; changer de nom à chaque nouveau calcul, l'appli les garde en mémoire par nom.
