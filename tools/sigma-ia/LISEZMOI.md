# IA hors ligne de Sigma

- `conv.py` : fabrique le modèle (OpenCLIP ViT-B/16, LAION-400M, licence MIT) en morceaux `ia/clip-*.bin`.
- `emb.py` : empreintes des noms de plats (`base.txt`), dans l'ordre exact de `d/aliments.js`. On n'ajoute qu'à la fin.
- `vis.py`, `mes.py` : mesure sur des photos Food-101 (test seulement, jamais dans le dépôt).
- `app4.py <empreintes.npz> 14 .55` : ce que gagnent les plats corrigés, et ce que perdent les autres. Le réglage (`FORCE`, `SEUIL` dans `local.js`) a été choisi sur 505 photos puis vérifié sur 909 autres : 84 -> 90 % après trois photos par plat, 82 -> 81 % pour les autres.
- `produits.py` : les produits courants d'Open Food Facts (ODbL), 10 pages au plus.
