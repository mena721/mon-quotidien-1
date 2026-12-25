# Le massif de l'accueil (Oméga)
Le vrai Mont-Blanc vu du Grand Balcon Sud. Dans l'ordre, depuis un dossier de travail vide :
1. `prend2.py` : altitudes Copernicus GLO-30 et image Sentinel-2 du 4 mai 2023 (tuile 32TLR), prises dans les dépôts publics
2. `base_.py`, `maille.py` : tout ramener sur la même grille, puis une grille en éventail autour du point de vue
3. `cuit.py` : relief fin, image, ciel visible depuis chaque point
4. `grille.py` : `relief.bin` ; `lum.py aube matin midi gouter soir veille nuit` : une image éclairée par moment de la journée

Les fichiers vont dans `revisions/omega/mb/`. S'ils changent, changer aussi le nom `revo-massif-1` dans `sw.js`.
Le détail de la roche plus fin que 10 m est ajouté par calcul : aucune donnée publique ne descend aussi bas.
Crédits : contient des données Copernicus Sentinel modifiées 2023. Copernicus DEM GLO-30 © DLR e.V. 2010-2014 et © Airbus Defence and Space GmbH 2014-2018, fourni sous COPERNICUS par l'Union européenne et l'ESA ; tous droits réservés.
