# Stations et lignes de métro (Sigma, onglet Métro)

`python3 donnees.py ../../revisions/sigma/d/metro.js`, avec à côté du script :

- `gh/lm.json` : stations de Paris par ligne, données ouvertes d'Île-de-France Mobilités (emplacement des gares), reprises telles que publiées dans `bribrioche/le-metropolitain` (`public/data/metro-data.json`) ;
- `data/st.json` : IGN, BD TOPO, WFS `BDTOPO_V3:equipement_de_transport`, filtre `nature='Station de métro'`.

L'ordre des stations et les couleurs sont écrits à la main dans le script, qui signale les noms introuvables, les stations oubliées et les écarts anormaux.
Lignes 15 et 18 : à ajouter à leur ouverture (annoncée pour 2027).

Le plan : MapLibre GL JS 5.24.2 (`mo/plan/`, licence à côté) et les tuiles vectorielles Plan IGN de la Géoplateforme.
