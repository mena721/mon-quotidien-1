# Le paysage d'Oméga

Images calculées d'avance avec Blender (Cycles), à partir du vrai relief.

- Relief : IGN LiDAR HD (data.geopf.fr, Licence Ouverte 2.0), côté italien Copernicus GLO-30.
- Couleurs du sol : BD ORTHO de l'IGN.
- `prend.py`, `geo.py`, `scene1.py` : téléchargement, assemblage et scène.
- `soleil.py` : position du soleil aux sept moments. `cieux.py` : ciels seuls.
- `rendu.py` : la montagne (panorama 78 à 182 degrés, ou un cadrage serré pour une matière).
- `arbre.py`, `sapins2.py` : sapins enneigés et premier plan.
- `couches.py <moment>` : développe les couches `ciel`, `nu` (nuages), `mont`, `sap` dans `mo/<moment>/`.
- `photos.py <matière>` : développe les photos `mo/s/<matière>.webp`.
- `crete.py` : tracé de la crête pour le logo et les icônes. `icones.mjs` : jeu d'icônes (Phosphor, MIT).

Les scripts se lancent depuis un dossier de travail qui contient les données et `fin/` ; ils n'écrivent jamais dans `revisions/`.
