# Le paysage d'Oméga

Images calculées d'avance avec Blender (Cycles), à partir du vrai relief.

- Relief : IGN LiDAR HD (data.geopf.fr, Licence Ouverte 2.0), côté italien Copernicus GLO-30.
- Couleurs du sol : BD ORTHO de l'IGN.
- `prend.py`, `geo.py`, `scene1.py` : téléchargement, assemblage et scène.
- `fin1.py` : relief et photo aérienne à 1 m, seulement dans les zones visibles.
- `sect.sh`, `scene2.py`, `rendu2.py`, `file3.sh`, `colle.py` : maillage à 1 m par secteurs, matière de la roche et de la neige, rendu du panorama puis assemblage.
- **Depuis la 0.5** : `fin50.py` (relief et photo aérienne à 50 cm), `mail5.sh` et `scene3.py` (maillage à 50 cm sur les parois et les forêts, 1 m ailleurs), `pano5.sh` (panorama de 7 800 points en 16 tranches et sept lumières, reprend où il s'est arrêté), `colle3.py fin5 7800 <moment>` (assemblage), `suite5.sh` (sapins, puis gros plans des matières ; `deux.sh` fait en deux moitiés ceux qui dépassent la mémoire). Les scripts `fin1`, `sect`, `scene2`, `file3`, `colle` et `gros` sont ceux de la 0.4.
- `nu2.py` : nuages en volume. `piq.py` : netteté rendue à la taille finale, après réduction.
- **Sigma 0.17** : `pano6.sh` (6 500 points, 16 tranches, sept lumières) avec `rendu6.py`, sans débruiteur : c'est lui qui étalait la roche comme de la peinture. `ROC=1` : blocs et fissures à quatre échelles. `sapins6.py` : neige ridée par le vent. `couches6.py` : développement, ombres creusées. `nu7.py` et `nuages7.py <largeur> <moment>` : cumulus aux bords francs. `suite6.sh` enchaîne le tout, un seul gros calcul à la fois (4 Go chacun). `eclat6.py <dossier mo>` : neige de midi plus éclatante, à passer une seule fois à la fin.
- **Sigma 0.26** : `sapins8.py` (branches modelées aiguille par aiguille, neige posée dessus, huit arbres, bosquets sous les sommets), `suite8.sh` (les sept lumières, environ 20 min chacune, reprend où il s'est arrêté), `dev8.sh <moment>` avec `couches8.py` (développement en `sap4.webp`, 8 400 points), `vois8.py` (aperçus).
- **Sigma 0.31 et Mirage 0.3** : `couches9.py`, `dev9.py` et `suite9.sh` (roche et branches lisibles la nuit, grain nettoyé dans l'ombre), images `mont5` et `sap5`. Dans l'appli, `finesse.js` réduit lui-même les images aux pixels exacts de l'écran.
- **Sigma 0.34 et Mirage 0.6** : `neige10.py` (neige du premier plan : relief fin éclairé par le soleil du moment, grain de poudreuse, ombres sans grain de calcul), `couches10.py <moment>` (images `sap6`), `nu10.py` et `nuages10.py 6400 <moment>` (nuages aux volutes plus fines, images `nu4`).
- `soleil.py` : position du soleil aux sept moments. `cieux.py` : ciels seuls.
- `rendu.py`, `scene1.py` : première version, à 2,5 m (sert encore aux ombres lointaines).
- `arbre.py`, `sapins2.py` : sapins enneigés et premier plan.
- `couches.py <moment>` : développe les couches `ciel`, `nu` (nuages), `mont`, `sap` dans `mo/<moment>/`.
- `gros.sh` : gros plans des matières (`GP=1` : fissures plus fines).
- `photos.py <matière>` : développe les photos `mo/s/<matière>.webp`.
- `crete.py` : tracé de la crête pour le logo et les icônes. `icones.mjs` : jeu d'icônes (Phosphor, MIT).

Les scripts se lancent depuis un dossier de travail qui contient les données et `fin/` ; ils n'écrivent jamais dans `revisions/`.

## Les ambiances du mode focus

`focus.py` repeint `mo/nuit` en nuit étoilée (`mo/fa`) et `mo/soir` en dernière lumière (`mo/fb`), avec un ciel calculé pour chacune et la vignette des réglages.
