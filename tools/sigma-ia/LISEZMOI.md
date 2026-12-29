# IA hors ligne de Sigma

Depuis la 0.30, l'œil est SigLIP 2 ViT-B/16 (Google, code Apache 2.0, poids CC BY 4.0), dossier `siglip/`. Le reste de cette page raconte l'ancien œil (OpenCLIP, 0.12 à 0.29) ; ses fichiers ne sont plus dans l'appli, mais ses scripts de choix et de téléchargement des photos servent toujours.

## Le nouvel œil (`siglip/`)

Ordre, avec `ATELIER` = dossier de travail hors du dépôt :

- `modele.py` : le modèle, relu depuis les poids officiels de big_vision. `textes.py` : empreintes de `base.txt` et `signes.txt`.
- `trait.py oi.json oi` : empreintes des photos, deux regards par photo. `jeux.py` : photos à apprendre, moitié A pour choisir, moitié Z pour noter.
- `fin2.py` : apprend la tête (`garde2.py`), choisit sur A, note sur Z, écrit `tete2.bin` et `mots2.*`.
- `simq3.py` puis `export.py` : le modèle en entiers sur 8 bits (96 Mo). Sans `equilibre()`, quelques canaux 1 000 fois plus forts que les autres le rendent aveugle (ressemblance 0,73 au lieu de 0,996).
- `passe.py` : tableau 512 -> 768 qui traduit les souvenirs de l'ancien œil (ressemblance 0,90). `souv3.py` : réglage des souvenirs (`REGL` dans `local.js`).
- `sur.py` : à partir de quand dire « pas sûr ». `entiers.py` : la note du modèle réduit. `pose.py` : range tout dans `ia/`.

Note sur des photos jamais apprises (Z) : mêmes photos pour les deux, modèle en entiers, plat trouvé du premier coup. Variées (Open Images, 1 133 photos) : 70 -> 76 % ; restaurant (Food-101, test seulement, 909 photos) : 82 -> 88 % ; hors plat : 85 -> 85 % ; bon niveau de sucre : 82 -> 85 % et 91 -> 95 %.

## L'ancien œil

- `conv.py` : fabrique le modèle (OpenCLIP ViT-B/16, LAION-400M, licence MIT) en morceaux `ia/clip-*.bin`.
- `emb.py` : empreintes des noms de plats (`base.txt`), dans l'ordre exact de `d/aliments.js`. On n'ajoute qu'à la fin.
- `vis.py`, `mes.py` : mesure sur des photos Food-101 (test seulement, jamais dans le dépôt).
- `app4.py <empreintes.npz> 14 .55` : ce que gagnent les plats corrigés, et ce que perdent les autres. Le réglage (`FORCE`, `SEUIL` dans `local.js`) a été choisi sur 505 photos puis vérifié sur 909 autres : 84 -> 90 % après trois photos par plat, 82 -> 81 % pour les autres.
- `produits.py` : les produits courants d'Open Food Facts (ODbL), 10 pages au plus.

## Entraînement (`entrainement/`)

L'œil (CLIP) reste gelé ; on apprend une couche par-dessus, en partant de ce que disent les mots. Résultat : `ia/tete1.bin` (78 ko).

- Photos : Open Images (Google, CC BY 2.0) et emballages d'Open Food Facts (CC BY-SA). Aucune photo n'est dans le dépôt.
- Ordre : `tri.py`, `choix.py`, `plus.py`, `prend.py`, `emb.py`, `trait.py` (0 à 3, sur 4), puis `fin.py`.
- L'oubli : sans précaution, la note au restaurant tombait de 82 à 67 %. Remède dans `garde.py` : écarter les photos dont l'étiquette est douteuse, accepter ce que l'IA savait déjà, freiner.
- Note, photos jamais apprises : variées 60 -> 70 %, hors plat 64 -> 79 %, restaurant (Food-101, test seulement) 82,6 -> 82,3 %.
