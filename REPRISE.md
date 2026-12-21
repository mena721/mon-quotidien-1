# Reprise du travail (session locale)

Appli « Mes révisions » : `revisions/` (actuelle), `revisions/beta/` (bêta). `main` est publié automatiquement sur GitHub Pages.
Cette branche `exos-seances` n'est PAS publiée.

## Demande en cours
Chaque exercice conseillé dans une journée doit avoir son énoncé et son corrigé dans la séance, sans ouvrir autre chose.
Pour l'instant : seulement l'exercice du 21/12 (`m2a`, Méthodes numériques).
- `revisions/partiels/exos.js` : exercices, clé = id de la tâche dans `plan.js`. `m2a` est un exercice rédigé dans le style de l'examen, pas le sujet officiel : le remplacer par le premier exercice de l'annale 2022 si elle est dans le dossier.
- `revisions/partiels/index.html` : `xt()` (texte + KaTeX), `exo()` (affichage), `xfit()` (formules trop larges).
- Reste à faire : regarder le rendu sur téléphone (390 px, clair et sombre), puis publier.
- Utiles ensuite : TD2 de Fourier (`f3a`, 22/12), examen blanc de BDD (`b2a`, 23/12).
- Ne jamais présenter un exercice inventé comme un vrai sujet. Signaler ce qui manque.

## Règles
- Répondre en français, simplement, avec les liens des versions.
- +0.1 de version par demande ; demander avant de passer au nombre entier suivant.
- Avant de publier : `REV_VERSION` dans `theme.js`, nom du cache dans `sw.js` (déjà 5.81 et rev-v38 ici).
- Publier depuis `main` : `python3 tools/ship.py --normal "note"` (sans `--normal` pour la bêta).
- Version courte : 2 h maximum avec au moins un exercice. Ne jamais supprimer de contenu de cours.
- Le dépôt est public : pas de notes, d'infos personnelles, de clé Gemini, ni de copie des PDF d'origine.
- Copie pour le panneau de discussion : `tools/panel.py`.
