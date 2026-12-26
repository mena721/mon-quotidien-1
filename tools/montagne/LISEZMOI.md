# Le Mont-Blanc vu du Brévent (essai pour Oméga 0.3)
Relief au laser LiDAR HD et photos aériennes de l'IGN (Licence Ouverte 2.0), côté italien complété par Copernicus GLO-30.
1. `prend.py pres|loin mns|mnt|ort` : télécharge (data.geopf.fr) 2. `scene1.py pres` puis `loin` : relief visible, neige, roche, forêt (il faut `../mb/brut2.npz`, voir tools/massif)
3. `rendu.py` et `sapins.py` (Blender, `pip install bpy`) : montagne et premier plan 4. `dev.py` : air, nuages, couleurs
Arguments utilisés : `h_soir soir 2400 28 78 182 -22 26` ; développement : soir 1.0, midi 2.4, aube 1.25 avec nuages `1150,1800,.78,1000,.02,24000`.
`maq.html#a`, `#b`, `#c` : les trois maquettes d'accueil.
