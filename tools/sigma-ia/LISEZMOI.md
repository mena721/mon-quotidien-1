# IA hors ligne de Sigma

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
