# Graa — Portfolio de Yayra Gracia KODZO

Site portfolio bilingue (français / anglais), multipage, construit avec **Vite + React 19 + TypeScript + Tailwind CSS v4**.
Direction artistique : éditorial premium, bordeaux / ivoire, angles nets, textures discrètes, pétales animés désactivables.

> Signature : « Développer. Entreprendre. Inspirer. » / “Develop. Build. Inspire.”

---

## 1. Démarrage

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # build de production dans dist/
npm run preview   # sert dist/ en local
```

Node.js 20+ recommandé (le projet a été buildé avec Node 22).

## 2. Structure

```
.
├── index.html                  # <head>, SEO, Open Graph
├── public/
│   ├── photos/                 # photographsies (portrait, prix, ateliers…)
│   ├── certifications/         # PDF + images des certificats
│   │   └── previews/           # vignettes JPG générées depuis les PDF
│   ├── cv/                     # CV_KODZO_Yayra_Gracia_FR.pdf / _EN.pdf
│   ├── logos/                  # logo AgriFlash
│   ├── og-image.jpg            # aperçu de partage (1200×630)
│   └── favicon.svg
├── src/
│   ├── App.tsx                 # routes FR/EN + garde de langue
│   ├── index.css               # design system, animations, accessibilité
│   ├── i18n/ui.ts              # TOUTES les chaînes d'interface (fr + en)
│   ├── lib/                    # types, i18n, routes, utilitaires
│   ├── context/                # LanguageContext, LightboxContext
│   ├── data/                   # CONTENU ÉDITABLE (voir §4)
│   │   ├── profile.ts          # identité, compétences, langues, centres d'intérêt
│   │   ├── projects.ts         # AgriFlash, HANDOO, EcoComfort, AcadPro
│   │   ├── timeline.ts         # parcours 2022 → 2026
│   │   ├── awards.ts           # distinctions + programmes sélectifs
│   │   ├── certifications.ts   # galerie de certificats (16 pièces)
│   │   ├── engagements.ts      # MoNaJeL, English Action Club, SHIFT…
│   │   ├── press.ts            # presse & mentions
│   │   └── photos.ts           # galerie photo
│   ├── components/             # layout, header, footer, cartes, visionneuse…
│   │   ├── Lightbox.tsx        # visionneuse intégrée (images + PDF)
│   │   └── PdfDocument.tsx     # rendu PDF.js (pages + zoom)
│   ├── hooks/usePageMeta.ts    # <title> + meta description par page
│   └── pages/                  # 13 pages (accueil, à propos, projets…)
├── docs/
│   ├── CONTENU.md              # inventaire des contenus et décisions éditoriales
│   └── TESTS.md                # tests réalisés et limites
└── README.md
```

## 3. Routes (bilingues, mêmes pages)

| Page | FR | EN |
|---|---|---|
| Accueil | `/fr` | `/en` |
| À propos | `/fr/a-propos` | `/en/about` |
| Projets | `/fr/projets` | `/en/projects` |
| Étude de cas | `/fr/projets/:slug` | `/en/projects/:slug` |
| Parcours | `/fr/parcours` | `/en/journey` |
| Engagements | `/fr/engagements` | `/en/commitments` |
| Distinctions | `/fr/distinctions` | `/en/awards` |
| Certifications | `/fr/certifications` | `/en/certifications` |
| Presse | `/fr/presse` | `/en/press` |
| Galerie | `/fr/galerie` | `/en/gallery` |
| CV | `/fr/cv` | `/en/resume` |
| Contact | `/fr/contact` | `/en/contact` |
| 404 | toute URL inconnue sous `/fr` ou `/en` | idem |

Le changement de langue **conserve la page consultée** (`src/lib/routes.ts → alternatePath`), y compris les études de cas.

## 4. Ajouter / modifier du contenu

Tout le contenu est dans `src/data/`, chaque texte est un objet `{ fr, en }` (helper `l('FR', 'EN')`).

**Un projet** — `src/data/projects.ts` : ajouter un objet `Project` (slug, rôle, période, problème, solution, contributions, étapes, technologies, résultats, citations, galerie, liens). Les rubriques facultatives ne s'affichent que si elles sont renseignées : ne rien inventer.

**Une certification** — `src/data/certifications.ts` :
1. déposer le fichier dans `public/certifications/` ;
2. pour un PDF, générer une vignette dans `public/certifications/previews/` ;
3. ajouter l'entrée avec `ratio = largeur / hauteur` (les proportions d'origine sont conservées).

**Un prix / une étape / une photo** — `awards.ts`, `timeline.ts`, `photos.ts` (même principe).

**Remplacer un CV** — écraser `public/cv/CV_KODZO_Yayra_Gracia_FR.pdf` et `_EN.pdf` en conservant exactement ces noms. La visionneuse et les liens de téléchargement continuent de fonctionner.

**Remplacer une photo** — même nom de fichier dans `public/photos/`, ou mettre à jour le chemin dans les données. Les images sont chargées en `loading="lazy"` hors hero.

## 5. Design system

- **Couleurs** (`src/index.css`) : wine `#4F102A`, wine-700 `#6D1838`, oxblood `#5B1513`, coral `#EF6F87`, blush `#F5D5D9`, cream `#F6EFE8`, paper `#FBF7F3`, sage `#C4D4BC`, gold `#D6A45D`, ink `#241019`.
- **Typographies** (auto-hébergées via Fontsource) : **Syne Variable** (titres), **DM Sans Variable** (texte), **Instrument Serif** (citations).
- **Formes** : angles droits ou 2 px, filets fins, ombres portées « print », grain de papier très léger.
- **Mouvement** : révélations au défilement, transition de page, zoom d'images, pétales (18, SVG, désactivables depuis l'en-tête). `prefers-reduced-motion` désactive tout.

## 6. Accessibilité et performance

- Lien « Aller au contenu », focus visible, libellés ARIA, navigation clavier de la visionneuse (Échap, flèches, +/−), piège de focus et restitution du focus.
- Contraste vérifié sur les combinaisons principales (vin/ivoire, corail/vin, texte/ivoire).
- PDF.js chargé **à la demande** (`import()`), worker séparé ; images lazy ; polices variables en `woff2`.
- Aucun cookie, aucun traceur, aucune police tierce au runtime.

## 7. Déploiement

Build statique (`dist/`). Sur Vercel, le rewrite SPA est déjà géré par le framework Vite ; sur GitHub Pages / Netlify, ajouter une réécriture vers `index.html` pour les routes directes (`/fr/projets/agriflash`).

## 8. Tests et limites

Voir `docs/TESTS.md` : tests réalisés (build, navigation, changement de langue, visionneuses, responsive, console) et limites honnêtement constatées (lien LinkedIn réservé aux navigateurs, PDF vérifié sous Chromium, certificat AfCFTA sans date visible, etc.).

## 9. Crédits

Contenus et photographies : Yayra Gracia KODZO. Icônes : Lucide. Polices : Syne, DM Sans, Instrument Serif (SIL Open Font License). PDF.js (Apache-2.0).
