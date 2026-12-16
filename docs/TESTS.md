# Tests réalisés et limites

Date : 14 décembre 2026. Environnement : Linux, Chromium (Playwright 1.62), Node 22, Vite 7.

## 1. Lint et build

- `npm run lint` : **0 erreur, 0 avertissement**.
- `npm run build` : réussi. Bundle principal ≈ 433 kB (130 kB gzip) ; chunk PDF.js ≈ 452 kB chargé à la demande ; worker PDF 1,27 Mo ; CSS 56 kB.
- `dist/404.html` généré par `scripts/postbuild.mjs` pour GitHub Pages.

## 2. Sécurité

- `dist/index.html` : 0 script `arena`, `rrweb`, `designarena`.
- `dist/` : 0 attribut `data-source-loc`.
- Aucun cookie, aucun analytics, aucun appel tiers au runtime.

## 3. Routes et langues (Chromium, 1440×900)

- `/fr` : aucune erreur console ni erreur de page.
- Chargement direct : `/fr/projets/agriflash`, `/en/projects/handoo`, `/fr/cv`, `/en/resume`, `/fr/certifications`, `/en/awards` → titre et contenu corrects.
- Bascule FR → EN sur une étude de cas : l'URL devient `/en/projects/agriflash`, le contenu est en anglais.
- Liens externes : `target="_blank"` + `rel="noopener noreferrer"`.

## 4. Visionneuses

- Certifications : clic sur la carte AfCFTA → PDF rendu dans un `<canvas>` (PDF.js), zoom, téléchargement, nouvel onglet, fermeture par Échap.
- Photos : visionneuse images, flèches, zoom.
- CV : `/fr/cv` rend le PDF dans un canvas avec pagination et zoom.

## 5. Responsive et accessibilité

- Captures à **360×800**, **768×1024**, **1440×900** ; contrôle de débordement horizontal sur 14 routes à 360 px et 768 px : **aucun**.
- Menu mobile à 360 px : ouverture, fermeture par Échap, fermeture après navigation.
- Accueil allégé : 3 projets, 2 distinctions, activité en cours, contact ; « À propos » sans portrait répété.
- Menu : Accueil, À propos, Projets, Parcours, Reconnaissance, Engagements, Galerie + CV + Contact (aucun débordement à 1024 et 1280 px).
- AgriFlash : aucune mention de 2023 ; naissance en juin 2026, MVP en ligne, TCC 2026.
- Animation d'entrée du hero désactivée avec `prefers-reduced-motion`.
- Visionneuse : libellés français et anglais vérifiés (astuce « Échap pour fermer… » / « Escape to close… »).
- Portrait du hero servi en `srcset` (700/1100/1824 px) pour les connexions mobiles lentes.
- Lien d'évitement, focus visible, `aria-pressed`, `aria-expanded`, `aria-current`, `role="dialog"`, restitution du focus, `prefers-reduced-motion`.

## 6. Limites

- Tests sous **Chromium uniquement** ; Firefox et Safari non vérifiés.
- Déploiement Vercel et publication GitHub Pages non testés réellement dans cette session (configurations écrites et documentées).
- Aperçus LinkedIn/WhatsApp : balises Open Graph présentes, mais les aperçus par route dépendent du JavaScript (SPA) ; aucun scraper externe appelé.
- Lecteurs d'écran : attributs vérifiés manuellement, pas de test NVDA/VoiceOver.
- Pas de mesure Lighthouse chiffrée.
