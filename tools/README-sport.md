# Personnage 3D du sport

- `revisions/sport/poses.js` : positions-clés de chaque exercice (bassin, buste, mains, pieds).
- `revisions/sport/src/sport3d.src.js` : moteur (Three.js + cinématique inverse), compilé en `revisions/sport/sport3d.js` avec esbuild.
- `revisions/sport/models/athlete.glb` : personnage Michelle (Mixamo), sans ses animations d'origine, compressé (gltf-transform quantize + webp).
- `tools/sport-grid.html` : planche de contrôle de toutes les poses (servir le dépôt en local puis ouvrir la page).
- `tools/sport-images.html` : génère les vignettes `revisions/sport/img/*.webp` (voir le script de génération utilisé avec Playwright).
