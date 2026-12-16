# Rapport — sécurité, corrections et validation

Date : 14 décembre 2026. Version : React 19 + Vite 7 + TypeScript + Tailwind 4 (aucune reconstruction).

## 1. Sécurité et traqueurs supprimés

| Élément | Action |
|---|---|
| `<script data-arena-recording="true">` dans `index.html` | **Supprimé** (enregistrement rrweb, curseur, clics, défilement, `sessionStorage`) |
| `<script data-arena-views="true">` dans `index.html` | **Supprimé** (appel `fetch` vers `designarena.ai/api/agon/page-views`, `localStorage` visiteur) |
| `.vite-source-tags.js` | **Supprimé** (plugin ajoutant `data-source-loc="file:line:col"` à chaque nœud JSX) |
| Intégration dans `vite.config.ts` | **Supprimée** ; la config ne contient plus que React + Tailwind |
| `data-source-loc` dans `dist/` | **0 occurrence** après build |
| Autres traceurs | Recherche `arena`, `rrweb`, `designarena`, `recording` sur `src/`, `index.html`, `vite.config.ts`, `vercel.json` : **aucun résultat** |

Aucun cookie, aucun analytics, aucun appel réseau tiers au runtime (hors polices auto-hébergées et PDF du même domaine).

## 2. Hébergement et routage

- `vercel.json` : `framework: vite`, `buildCommand: npm run build`, `outputDirectory: dist`, `installCommand: npm install`, `rewrites` vers `/index.html`.
  - `npm install --ignore-scripts` a été retiré : aucune dépendance n'a besoin de script d'installation pour le navigateur ; ce flag reste possible en CI comme durcissement.
- **GitHub Pages** : `scripts/postbuild.mjs` copie `dist/index.html` en `dist/404.html`, ce qui permet l'accès direct et le rechargement de `/fr/projets/agriflash`, `/en/projects/handoo`, etc.
- `robots.txt` + `sitemap.xml` ajoutés (URL FR et EN, études de cas incluses).

## 3. Corrections de contenus

### AgriFlash — paternité du MVP

- `roleDetail` précise désormais : prototype puis MVP **construits sur son ordinateur, avant le NanaTech Summer Camp** ; le camp a assuré la **préincubation en équipe**.
- `contributions` distingue :
  - son travail technique (parcours utilisateurs, prototype, MVP React/Node/Express/PostgreSQL, authentification, PWA, pitch, modèle économique) ;
  - les apports du camp (préincubation, formations UX/UI) ;
  - les entretiens de terrain réalisés par Justine (équipe NanaTech).
- `steps` ajoute une étape « Avant juillet 2026 — MVP sur mon ordinateur » et reformule septembre 2026.
- `timeline.ts` (entrée `nana-camp`) : le MVP est décrit comme construit **avant** le camp, et non pendant.

### Structure et contenus (refonte)

- Accueil allégé : identité, 3 projets, 2 distinctions, activité en cours, contact. Les sections « À propos », certifications, galerie et presse ont été retirées de l'accueil pour éviter les doublons.
- « À propos » raconte désormais l'histoire et les valeurs, sans reprendre le portrait ni le texte d'accueil.
- Menu : Accueil (première entrée), À propos, Projets, Parcours, Reconnaissance, Engagements, Galerie, CV + Contact.
- « Reconnaissance » réunit distinctions, certifications et presse.
- AgriFlash : naissance en **juin 2026** (toute mention de 2023 supprimée), MVP en ligne et recherche d'utilisateurs, 1er prix TCC 2026.
- HANDOO : projet démarré **après la première année** à iPNet (période 2026) ; le CV indique encore 2025—2026, à harmoniser.
- Vert profond réservé à AgriFlash (accent `forest`).
- Animation d'entrée du hero : portrait qui grandit, prénom et nom qui s'écartent, désactivée avec `prefers-reduced-motion`.

### Nom et espacement

- Le titre de l'accueil porte désormais un nom accessible `aria-label="Yayra Gracia KODZO"`, un libellé `sr-only` complet et de vrais espaces entre « Salut, je suis », « Yayra », « Gracia » et « KODZO. » ; le `textContent` lit « Yayra Gracia KODZO Salut, je suis Yayra Gracia KODZO. » (plus de « YayraGraciaKODZO »).
- La signature « dit Graa. » et la devise du pied de page ont aussi reçu des espaces réels entre leurs segments.
- Vérifié à 1440 px et 360 px, sans débordement horizontal.

### Palette (retour au rose) et signature

- Retour à la palette d'origine : corail `#EF6F87`, blush `#F5D5D9`, bordeaux et or — le rose était apprécié et revient comme accent principal.
- La signature « Graa » est soulignée **deux fois** de façon artistique : un trait corail et un second trait bordeaux en dessous, légèrement décalé, qui se dessinent l'un après l'autre à l'arrivée (affichés immédiatement si les animations sont réduites).
- Le bouton « Pétales » pilote toujours le champ de pétales en canvas et les pétales CSS.

### Palette et contrôle des pétales

- **Fin du rose** : les accents corail deviennent un bordeaux profond (`#8C284C`) et les surfaces blush un ivoire chaud (`#F1E6D8`) ; les remplissages et survols passent à l'or (`#D6A45D`), la signature et son trait sont crème et or. Le portfolio reste bordeaux, ivoire et or, sans rose « princesse ».
- **Contrôles** : le bouton « Pétales » pilote désormais aussi le champ de pétales en canvas (arrêt, effacement, reprise), en plus des pétales CSS ; l'état reste mémorisé et respecte « réduire les animations ».

### CV : pétanque visible et cache

- « Pétanque » est bien présent dans les deux PDF (contrôle du texte extrait) ; si un ancien fichier s'affichait encore, c'était un effet de cache : les liens CV portent désormais un paramètre de version (`?v=20261216`) pour forcer le chargement du nouveau PDF.
- Audit final : lint et build verts ; 22 routes FR/EN vérifiées à 320, 360, 390, 768, 1024 et 1440 px sans débordement ; visionneuse PDF, bascule de langue, menu mobile et liens de téléchargement contrôlés ; aucun traqueur dans le build.

### Centres d'intérêt, carte English Access et dates

- **Pétanque** ajouté aux centres d'intérêt, sur le site (À propos) et dans les deux CV.
- **Carte 02** : titre « English Access Scholarship Program » écrit en entier, identique en FR et EN, sans traduction ; la mention « cours du samedi » et tout jour/horaire ont été supprimés. Le titre peut passer sur deux ou trois lignes sans être coupé.
- **Carte 01** : « 2e année de développement web et mobile à iPNet Institute of Technology. » / « 2nd year in web & mobile development at iPNet Institute of Technology. »
- **Plus de « rentrée en octobre » / « start of October »** nulle part : sur la page Parcours et dans la section Formation du CV, les années suffisent (iPNet 2026 et 2025, Startup Loop et NanaTech 2026).

### Audit responsive et connexion lente

- **Chronologie** : la colonne de dates passe de 112 à 150 px et la date NanaTech est abrégée (« Sept. — nov. 2026 ») : plus de date coupée en quatre lignes comme sur la capture signalée.
- **En-tête** : le menu de bureau n'apparaît plus qu'à partir de 1280 px (au lieu de 1024 px), ce qui supprime le chevauchement entre « Graa » et « Accueil » sur les écrans intermédiaires ; le menu mobile prend le relais.
- **Petit téléphone** : débordement horizontal de 32 px à 320 px sur la page Distinctions corrigé (une phrase utilisée comme titre à 32 px débordait ; elle redevient un paragraphe, avec un vrai titre).
- **Contrôles** : 14 routes vérifiées à 320, 360, 390, 768, 1024 et 1440 px, aucun débordement ; en 3G lent (400 kbit/s, 400 ms), le contenu est affiché en 1,6 s, le portrait sert la variante 700 px et les images hors écran restent en chargement différé.

### Nom et trait de signature (retour)

- L'ordre d'affichage du nom est rétabli comme auparavant, dans les deux langues : « Yayra » en contour, « Gracia » en corail, « KODZO. » en crème, chacun sur sa propre ligne, sans coupure de mot (`white-space: nowrap`).
- L'animation lettre par lettre est conservée, dans cet ordre.
- Le double trait sous « Graa » est affiné : épaisseur réduite à 2 px (au lieu de 4), extrémités arrondies, pour un rendu plus délicat.
- L'autocollant « Créer avec intention » est repositionné sur mobile pour ne pas être coupé.

### Animation d'accueil (refonte)

- **Champ de pétales en pseudo-3D** : canvas de 70 pétales dessinés en Bézier, chacun avec une profondeur qui module taille, opacité et parallaxe au pointeur ; suspendu quand l'onglet est masqué, figé si « réduire les animations » est actif.
- **Portrait en relief** : la carte portrait suit le pointeur (rotation X/Y) avec des couches en `translateZ` (photo, autocollant, note), ce qui donne une vraie profondeur.
- **Typographie cinétique** : les mots du nom entrent en rotation 3D avec flou, décalés dans le temps.
- **Filigrane « Graa »** : immense contour derrière le hero, avec une dérive lente.
- La signature manuscrite et son trait corail sont conservés ; l'ancien rideau d'intro a été retiré au profit de cette entrée continue, plus proche des portfolios primés.

### Signature manuscrite « Graa »

- La ligne « — DIT Graa. — » est remplacée par une signature manuscrite : police script Allura, sous-ensemble réduit aux seuls caractères « Graa. » (1,5 Ko, `public/fonts/allura-signature.woff2`), police de secours cursive.
- Signature en crème lumineux (`#FFFCF7`) sur fond bordeaux (`#4F102A`), contraste élevé ; taille accrue (`clamp(2,7rem, 5,4vw, 4,1rem)`), légère inclinaison naturelle (-3,5°).
- Trait de soulignement corail qui se dessine une seule fois à l'arrivée, avec un petit élan final ; avec `prefers-reduced-motion`, le trait apparaît immédiatement sans animation.
- « DIT » / « AKA » reste en petites capitales à gauche ; les deux filets fins sont conservés.
- Le nom reste du texte réel (« Graa ») et non une image ; vérifié en FR et EN à 1440 px et 360 px, sans débordement ni coupure.

### Design : accueil et visionneuse CV

- **Intro animée** : rideau bordeaux qui s'ouvre, signature « Graa. » en Instrument Serif or avec point corail et filet qui se dessine, puis entrée du hero (portrait qui grandit, prénom et nom qui s'écartent, balayage lumineux). L'intro ne s'affiche qu'à la première visite de la session et est désactivée avec `prefers-reduced-motion`.
- **Visionneuse CV** : le PDF est présenté comme une feuille posée sur un fond bordeaux, avec en-tête (CV · A4 · 1 page), pagination, zoom et téléchargement ; plus de grand cadre blanc.
- **CV** : l'adresse e-mail a été réintégrée dans la zone Contact des deux PDF, à la demande.

### CV : reprise exacte de la mise en page d'origine

- Les PDF ont été comparés page rasterisée au modèle fourni : même bandeau rose (5,2 pt), même colonne gauche beige (156 pt de large, pleine hauteur), photo ronde de 83 pt au même emplacement, mêmes titres et règles, mêmes tailles (6,8 pt pour les titres, 7 pt pour le corps, 25 pt pour le nom), dates alignées à droite en mono, Formation & programmes et Distinctions côte à côte, certifications en bas de page.
- Police de corps reprise du modèle (Inter), nom en serif, dates et surtitre en mono.
- Contenu du brief : Contact sans e-mail, Baccalauréat scientifique mention Bien, AgriFlash « Juin 2026 — aujourd'hui » sans prototype, HANDOO « 2026 », EcoComfort en production (30 paquets vendus, Top 20 URBIS), une seule mention NanaTech sous Formation & programmes, Innov'Up entrée distincte et antérieure, centres d'intérêt du modèle (« voyages et découverte »), aucune donnée privée ni date inconnue.
- Les deux PDF font une page ; contrôle du texte : zéro e-mail, zéro « recyclage », zéro « prototypes », zéro « série D », une seule mention « Nana Tech ».

### CV : reprise de la mise en page d'origine

- Les deux PDF reprennent la disposition du CV d'origine : colonne gauche beige avec photo ronde, Contact, Compétences techniques, Compétences transversales, Langues, Centres d'intérêt ; colonne droite avec surtitre, nom « KODZO Yayra Gracia », sous-titre, Profil, Projets & expériences, Leadership & engagement, Formation & programmes et Distinctions côte à côte, Certifications ; dates alignées à droite.
- Contenu conforme au brief : adresse e-mail réintégrée dans le CV à la demande, « Baccalauréat scientifique, mention Bien » (plus de série D), AgriFlash « Juin 2026 — aujourd'hui » sans « prototype », HANDOO « 2026 », EcoComfort en production (30 paquets vendus, Top 20 URBIS), une seule mention NanaTech sous Formation & programmes, iPNet « 2025 — aujourd'hui » (2e année, rentrée d'octobre), aucune date inconnue.
- Contrôle du texte des PDF : 1 page chacun, zéro e-mail, zéro « recyclage », zéro « prototypes », zéro « série D », une seule mention « Nana Tech ».
- Le site a été aligné : plus de « série D » ni de « prototype » dans les données AgriFlash, et la visionneuse du CV affiche le document centré, ajusté à la largeur disponible, avec défilement vertical.

### CV régénérés

- Les deux PDF (`public/cv/CV_KODZO_Yayra_Gracia_FR.pdf` et `_EN.pdf`) ont été **régénérés** à partir d'un gabarit HTML (`scripts/build-cv.py`, sources dans `scripts/cv/`) : EcoComfort en version réécrite (entreprise sociale, lavable et réutilisable, en production, 30 paquets vendus), une seule ligne NanaTech, rentrées d'octobre, HANDOO en 2026, aucune date inconnue, aucune donnée privée.
- Contrôle du texte des PDF : 1 page chacun, aucune occurrence de « recyclage », « prototypes », « Date non mentionnée » ni « À préciser » ; une seule mention « Nana Tech ».
- Les boutons « Consulter mon CV » pointent vers ces fichiers, dont les noms sont inchangés.

### Visionneuse de documents (correctif)

- Les PDF s'ouvrent désormais **ajustés à l'espace disponible** (largeur et hauteur), centrés, sans réserve blanche inutile : rendu `contain` dans la visionneuse, `width` conservé pour le lecteur de CV.
- Les images (badges, photos) remplissent la zone disponible (`object-contain`) au lieu de rester à leur taille d'origine, avec zoom par boutons et double-clic.
- Sur mobile, les contrôles de zoom sont visibles ; le bouton de fermeture corail, Échap, les flèches et le compteur de documents (ex. 04/16) sont conservés.
- Aucun ouverture forcée d'un nouvel onglet : le lien « nouvel onglet » reste une action explicite.

### Chronologie et « Ce que je fais aujourd'hui »

- Rentrées d'octobre : entrée à iPNet en **octobre 2025** (1re année), rentrée en 2e année en **octobre 2026** — plus aucune mention de septembre.
- Bac : **série D, mention Bien**.
- HANDOO : date **2026**, après la première année, placé après la rentrée d'octobre 2025 et le Bac dans l'ordre chronologique.
- Startup Loop · Innov'Up : **une seule ligne** (formation du 5 au 7 août, puis 7–9 octobre).
- Juin 2026 : **une seule ligne** réunissant NetSupervisionApp, Microsoft AI Skills Fest (11–12 juin), HP LIFE (6 modules) et le webinaire SHIFT (7 juin).
- English Action Club : **février 2026**.
- Femmes et IA Awards : prix **Révélation jeune talent tech féminin**, avec le **Tableau d'Honneur**.
- Dates inconnues (ADIEP, badge HP LIFE) : **aucune date affichée** (plus de « Date non mentionnée » ni « À préciser »).
- Cartes de certifications : hauteur homogène par ligne, aperçu typographique de secours si l'image ne se charge pas.
- « Ce que je fais aujourd'hui » : école (2e année, octobre 2026), cours d'anglais du samedi, AgriFlash (MVP en ligne, recherche d'utilisateurs), Innov'Up (incubateur), EcoComfort (production et ventes).

### EcoComfort et NanaTech (corrections de contenu)

- **EcoComfort** réécrit : entreprise sociale de protections hygiéniques lavables et réutilisables ; problème (revenus irréguliers, coût et pollution des jetables) ; solution du point de vue de l'utilisatrice (serviette confortable, paquets, emballage écologique, conseils hygiène) ; résultats (30 paquets vendus en octobre 2026, nouveau lot en préparation, Top 20 URBIS 2026, rencontre avec l'équipe) ; rôle de fondatrice et coordinatrice, siège au centre Compassion ; prochain besoin : une machine à coudre performante. Toute mention de matériaux recyclés, de sachets plastiques, de prototypes, de fabrication ou de recherche de financement a été supprimée.
- **NanaTech** : une seule ligne dans la chronologie (sélection et participation, septembre–novembre 2026), l'attestation seule dans les certifications, une courte mention sur la page AgriFlash, aucune mention dans « ce que je fais aujourd'hui ». Les lignes pitch, Demo Day, module UX/UI et attestation ont été retirées de la chronologie ; le programme a aussi été retiré de la liste des programmes sélectifs.
- **Innov'Up / Startup Loop** : sélection en août 2026, avant NanaTech, accompagnement poursuivi à l'incubateur.

### Surnom « Graa » sur l'accueil

Sous « Yayra Gracia KODZO. », une ligne de signature : filet or, mention « dit » en capitales espacées, « Graa. » en Instrument Serif italique or avec point corail, second filet. Sobre, angles nets, vérifié à 360 px et 1440 px.

## 4. Vérification des contenus (src/data + CV FR/EN)

| Point | Source | Statut |
|---|---|---|
| Nom | CV : « KODZO Yayra Gracia » ; site : « Yayra Gracia KODZO » | Cohérent (ordre d'usage différent, à conserver) |
| Statut étudiante | iPNet, 2e année Développement Web & Mobile | Cohérent avec le CV et l'ancien site |
| AgriFlash | Fondatrice, 2023 — aujourd'hui | Cohérent ; le CV mentionne « prototype web et MVP » |
| HANDOO | Responsable technique, 2025 — 2026, équipe de 3 | Cohérent |
| EcoComfort | Fondatrice, 2026, 5 prototypes, Top 20 URBIS | Cohérent |
| AcadPro | Communication & prospection, 2026, 60+ écoles | Cohérent |
| MoNaJeL | Vice-trésorière nationale, 2024 — aujourd'hui | Cohérent (CV EN : Deputy National Treasurer) |
| Distinctions | Femmes et IA, TCC, QYLC, URBIS, QYLC 2023 | Les deux premières figurent sur le CV ; les autres viennent de l'ancien site |
| Certifications | Cisco (6), HP LIFE (6 + badge ambassadrice), Microsoft, AfCFTA | Le CV résume Cisco/HP LIFE/Microsoft ; le badge HP LIFE et le certificat AfCFTA viennent des fichiers, absents du CV |
| Langues | Français, Éwé (maternelles), anglais B2 | Cohérent |
| Dates | 2022 → 2026 | Cohérentes entre timeline et CV |

**Doutes signalés (aucune correction inventée) :**
1. Le CV ne mentionne ni le badge « Ambassadrice HP LIFE » ni le certificat AfCFTA ; ils sont conservés car les documents existent.
2. Le certificat AfCFTA ne porte **aucune date visible** : aucune date n'est affichée pour cette pièce.
3. Le CV ne détaille pas les 5 distinctions du site (QYLC 2023, URBIS) ; informations issues de l'ancien portfolio.
4. L'ordre des prénoms diffère entre le CV (KODZO Yayra Gracia) et l'usage courant du site (Yayra Gracia KODZO) : les deux sont conservés.
5. Aucune date de mise à jour n'apparaît sur les CV ; impossible de confirmer leur fraîcheur.

## 5. Fichiers modifiés ou supprimés

**Modifiés**
- `index.html` — scripts de traque supprimés, SEO complet (canonical, og:image absolu, JSON-LD Person, noscript).
- `vite.config.ts` — plugin `sourceTags` retiré.
- `vercel.json` — build Vite + rewrite SPA, `installCommand` clarifié.
- `package.json` — script `build` avec postbuild, dépendance `framer-motion` retirée.
- `src/data/projects.ts` — AgriFlash : rôle, contributions, étapes.
- `src/data/timeline.ts` — entrée Nana Tech Summer Camp.
- `src/i18n/ui.ts` — clé `hero.alias`.
- `src/pages/HomePage.tsx` — signature « Graa », note 01 repositionnée.
- `src/components/Lightbox.tsx`, `PdfDocument.tsx`, `ui.tsx`, `SiteHeader.tsx`, `ContactCta.tsx`, `cards.tsx`, `LanguageContext.tsx`, `LightboxContext.tsx`, `ProjectsPage.tsx` — corrections lint (état dans les effets, exports, variables inutilisées).
- `src/lib/accents.ts` — nouveau (palette des accents, sortie de `cards.tsx`).
- `README.md`, `docs/TESTS.md` — mise à jour.

**Ajoutés**
- `scripts/postbuild.mjs` — `dist/404.html` pour GitHub Pages.
- `public/robots.txt`, `public/sitemap.xml`.
- `docs/RAPPORT.md` (ce fichier).

**Supprimés**
- `.vite-source-tags.js`
- `src/App.css`, `src/assets/react.svg` (et dossier `src/assets`), `public/vite.svg`
- dépendance `framer-motion`
- scripts `data-arena-recording` et `data-arena-views` dans `index.html`

## 6. Tests effectués

- `npm run lint` : **0 erreur, 0 avertissement**.
- `npm run build` : réussi ; bundle principal 433 kB (130 kB gzip), chunk PDF.js 452 kB chargé à la demande, worker 1,27 Mo.
- `dist/` : 0 `data-source-loc`, 0 occurrence `arena`/`rrweb`/`designarena`.
- Chargement direct des routes `/fr/projets/agriflash`, `/en/projects/handoo`, `/fr/cv`, `/en/resume`, `/fr/certifications`, `/en/awards` : titre correct à chaque fois.
- Changement de langue sur une étude de cas : `/fr/projets/agriflash` → `/en/projects/agriflash`, contenu anglais.
- Visionneuse : PDF AfCFTA rendu dans un canvas, fermeture par Échap.
- CV : canvas rendu sur `/fr/cv`.
- Menu mobile à 360 px : ouverture, fermeture par Échap.
- Aucune erreur console, aucune image cassée après défilement complet.
- Captures à **360, 768 et 1440 px** ; aucun débordement horizontal sur 14 routes à 360 et 768 px (un dépassement de la grille Projets à 360 px a été corrigé par `min-w-0`).
- Portrait du hero : variantes 700/1100 px + `srcset`/`sizes`, avatar d'en-tête en 700 px, pour réduire le poids sur mobile.

## 7. Ce qui n'a pas pu être testé

- **Vercel** : la configuration (`vercel.json`) est correcte par construction, mais le déploiement réel n'a pas été vérifié depuis cette session (URL de prévisualisation non accessible aux outils).
- **GitHub Pages** : le mécanisme `404.html` est celui documenté par GitHub, mais aucune publication réelle n'a été effectuée.
- **Navigateurs** : tests sous Chromium uniquement ; Firefox et Safari n'ont pas été vérifiés (rendu PDF.js, `backdrop-filter`).
- **Aperçus LinkedIn/WhatsApp** : les balises Open Graph et `og:image` sont en place, mais aucun scraper externe n'a été appelé. Les aperçus par route dépendent du JS (SPA) : sans pré-rendu, ils affichent les balises génériques de `index.html`.
- **Lecteurs d'écran** : vérifications manuelles des attributs ARIA seulement, pas de test NVDA/VoiceOver.
- **Performance** : pas de mesure Lighthouse chiffrée ; optimisations appliquées (lazy loading, PDF à la demande, suppression de `framer-motion`) mais non mesurées en laboratoire.
