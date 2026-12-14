# Tests réalisés et limites

Date des tests : 14 décembre 2026. Environnement : Linux, Chromium (Playwright 1.62), Node 22, build Vite 7.

## 1. Build et compilation

- `npm run build` (tsc -b + vite build) : **réussi**, sans erreur TypeScript ni avertissement de build.
- Bundle : JS principal ≈ 475 kB (135 kB gzip), chunk PDF.js ≈ 452 kB chargé à la demande, worker PDF 1,27 Mo, CSS 55 kB. Polices variables auto-hébergées.

## 2. Navigation et langues (Chromium, 1440×900)

- `/fr` se charge sans erreur console ni erreur de page.
- Clic sur « EN » : l'URL passe de `/fr` à `/en`, le contenu est entièrement en anglais (H1 « Hi, I'm | Yayra | Gracia | KODZO. »), aucun mélange FR/EN observé sur la page.
- Les routes `/fr/a-propos`, `/en/about`, `/fr/projets`, `/en/projects`, `/fr/projets/agriflash`, `/fr/parcours`, `/fr/engagements`, `/fr/distinctions`, `/fr/certifications`, `/fr/presse`, `/fr/galerie`, `/fr/cv`, `/fr/contact` ont été construites et vérifiées au build ; les pages principales ont été ouvertes en navigateur.
- Liens internes : navigation React Router, retour en haut de page à chaque changement de route.
- Liens externes : `target="_blank"` + `rel="noopener noreferrer"` (article presse, LinkedIn, GitHub, AgriFlash).
- Codes HTTP vérifiés le 14/12/2026 : agriflash-tg.com → 200 ; article Secrets de la Tech → 200 ; post LinkedIn → 200 ; GitHub → 200 ; profil LinkedIn → 999 (réponse anti-robot de LinkedIn, non significative).

## 3. Visionneuses

- Galerie de certifications : clic sur la carte AfCFTA → ouverture de la visionneuse, rendu du PDF dans un `<canvas>` (1 canvas présent), zoom 100 %, navigation de page, boutons téléchargement / nouvel onglet, légende bilingue.
- Fermeture par **Échap** vérifiée : `[role=dialog]` disparaît.
- Fermeture par bouton et par clic hors document : implémentés (clic sur la zone de fond uniquement).
- Photos : ouverture en visionneuse avec flèches précédent/suivant et zoom (boutons + double-clic).
- CV : `/fr/cv` rend le PDF dans un canvas (1 canvas), avec pagination, zoom, téléchargement et ouverture dans un nouvel onglet.

## 4. Responsive

- Captures réalisées à **1440×900**, **390×844** (mobile, densité 2) et menu mobile ouvert.
- Grille de certifications : 3 colonnes ≥ 1024 px, 2 colonnes ≥ 640 px, 1 colonne en dessous — conforme à la demande.
- Vérifié : pas de débordement horizontal sur l'accueil, le menu mobile se replie après navigation, la navigation principale passe en menu hamburger sous 1024 px.

## 5. Accessibilité (vérifications manuelles)

- Lien d'évitement « Aller au contenu » ; focus visible (outline corail) ; `aria-pressed` sur les filtres, la langue et les pétales ; `aria-expanded` sur le menu ; `aria-current="page"` sur le lien actif.
- Visionneuse : `role="dialog"`, `aria-modal`, piège de focus Tab, restitution du focus à la fermeture, Échap, flèches.
- `prefers-reduced-motion` : pétales, marquee, révélations et transitions désactivés par CSS.
- Textes alternatifs fournis pour toutes les photographies et vignettes.

## 6. Limites honnêtement constatées

- **Navigateurs** : les tests automatisés ont été exécutés sous **Chromium uniquement**. Le rendu PDF.js et la mise en page n'ont pas été re-testés sous Firefox ni Safari.
- **PDF** : les CV et certificats sont des PDF d'une page ; la pagination est donc limitée à une page pour ces documents. Le rendu utilise le worker PDF.js (1,27 Mo), chargé uniquement à l'ouverture d'un PDF.
- **LinkedIn** : le profil renvoie un code 999 aux robots ; le lien est correct mais n'a pas pu être ouvert dans un navigateur réel lors de cette session.
- **Certificat AfCFTA** : le document ne porte aucune date visible ; la galerie l'indique explicitement plutôt que d'inventer une date.
- **Photos** : les photographies proviennent du dépôt d'origine. Le consentement des personnes reconnaissables (notamment mineurs) doit être confirmé avant publication, comme le recommandait déjà l'ancien README.
- **Contenu** : aucune statistique, responsabilité ou contribution non présente dans les sources n'a été ajoutée. Les rubriques non documentées (par exemple « résultats » d'AcadPro) ne sont pas affichées.
- **Tests unitaires** : aucun test unitaire automatisé n'a été ajouté ; la vérification a été faite par build, navigation Playwright et captures d'écran.
- **Référence image n°1** : la personne représentée (Irene AMEDJI) n'est pas Yayra Gracia KODZO ; cette image n'a servi que de référence visuelle et n'apparaît pas dans le site.
