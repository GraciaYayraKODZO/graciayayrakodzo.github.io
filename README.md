# Graa — Portfolio de Yayra Gracia KODZO

Site portfolio bilingue (français / anglais), multipage, **Vite + React 19 + TypeScript + Tailwind CSS 4**.
Direction artistique : éditorial premium, bordeaux / ivoire / blush / or, angles nets, textures discrètes, pétales animés désactivables.

> « Développer. Entreprendre. Inspirer. » / “Develop. Build. Inspire.”

---

## 1. Démarrage

```bash
npm install
npm run dev       # http://localhost:5173
npm run lint      # ESLint (0 erreur attendue)
npm run build     # tsc -b && vite build && node scripts/postbuild.mjs
npm run preview   # sert dist/ en local
```

Node.js 20+ recommandé (build vérifié avec Node 22). `npm install --ignore-scripts` n'est **pas nécessaire** : aucune dépendance ne requiert de script d'installation pour le navigateur. Il peut être utilisé en CI comme durcissement, sans impact sur le build.

## 2. Structure

```
.
├── index.html                  # <head>, SEO, Open Graph, JSON-LD, noscript
├── vite.config.ts              # Vite + React + Tailwind uniquement
├── vercel.json                 # build Vite + rewrite SPA
├── public/
│   ├── photos/                 # photographies
│   ├── certifications/         # PDF + images (+ previews/)
│   ├── cv/                     # CV_KODZO_Yayra_Gracia_FR.pdf / _EN.pdf
│   ├── logos/
│   ├── favicon.svg
│   ├── og-image.jpg            # 1200×630, aperçus LinkedIn/WhatsApp
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/postbuild.mjs       # duplique index.html en 404.html (GitHub Pages)
├── src/
│   ├── App.tsx                 # routes FR/EN + garde de langue
│   ├── index.css               # design system, animations, accessibilité
│   ├── i18n/ui.ts              # toutes les chaînes d'interface (fr + en)
│   ├── lib/                    # types, i18n, routes, accents, utilitaires
│   ├── context/                # LanguageContext, LightboxContext
│   ├── data/                   # CONTENU ÉDITABLE
│   │   ├── profile.ts          # identité, compétences, langues, intérêts
│   │   ├── projects.ts         # AgriFlash, HANDOO, EcoComfort, AcadPro
│   │   ├── timeline.ts         # parcours 2022 → 2026
│   │   ├── awards.ts           # distinctions + programmes sélectifs
│   │   ├── certifications.ts   # galerie (16 pièces)
│   │   ├── engagements.ts      # MoNaJeL, English Action Club, SHIFT…
│   │   ├── press.ts            # presse & mentions
│   │   └── photos.ts           # galerie photo
│   ├── components/             # layout, header, footer, cartes, visionneuse
│   │   ├── Lightbox.tsx        # visionneuse intégrée (images + PDF)
│   │   └── PdfDocument.tsx     # rendu PDF.js (pages + zoom)
│   ├── hooks/usePageMeta.ts    # <title> + meta par page
│   └── pages/                  # 13 pages
├── docs/
│   ├── CONTENU.md              # inventaire des contenus et arbitrages
│   ├── TESTS.md                # tests et limites
│   └── RAPPORT.md              # sécurité, corrections, fichiers modifiés
└── README.md
```

## 3. Routes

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

Le changement de langue conserve la page consultée (`src/lib/routes.ts → alternatePath`), y compris les études de cas.

## 4. Hébergement et routage

Le projet peut être servi par **Vercel** ou **GitHub Pages** ; les deux configurations sont livrées :

- **Vercel** : `vercel.json` lance `npm run build`, sert `dist/` et réécrit toutes les routes vers `index.html` (`rewrites`). L'accès direct et le rechargement de `/fr/projets/agriflash` fonctionnent.
- **GitHub Pages** : `scripts/postbuild.mjs` copie `dist/index.html` en `dist/404.html`. GitHub Pages sert alors l'application sur les URL inconnues, et le routeur React affiche la bonne page. Publier le contenu de `dist/` à la racine du dépôt `graciayayrakodzo.github.io` (ou via une action GitHub Pages avec `dist/` comme dossier de publication).
- Aucun rewrite n'est nécessaire pour les fichiers de `public/` (images, PDF, favicon) : ils sont servis tels quels.

`robots.txt` et `sitemap.xml` pointent vers `https://graciayayrakodzo.github.io` ; à adapter si le domaine change.

## 5. Formulaire de contact

Le formulaire de la page Contact envoie les messages à `kodzoyayragracia@gmail.com` via **FormSubmit** (gratuit, sans compte) :

- au premier envoi, FormSubmit envoie un e-mail d'activation à cette adresse : cliquer une fois sur le lien pour activer le service ;
- l'endpoint par défaut est `https://formsubmit.co/kodzoyayragracia@gmail.com` ;
- pour utiliser **Formspree** à la place : créer un formulaire sur formspree.io, puis définir `VITE_FORM_ENDPOINT=https://formspree.io/f/VOTRE_ID` dans un fichier `.env` (ou dans les variables d'environnement Vercel) et relancer le build.

Si l'envoi échoue, le formulaire affiche un message d'erreur avec l'adresse e-mail directe.

## 6. Sécurité et vie privée

- **Aucun traqueur** : ni rrweb, ni script d'enregistrement, ni appel à `designarena.ai`, ni `data-source-loc` en production.
- Aucun cookie, aucun stockage autre que deux préférences locales (`graa-language`, `graa-petals`).
- Liens externes : `target="_blank"` + `rel="noopener noreferrer"`.
- Aucune donnée personnelle collectée ; le formulaire de contact est un simple lien `mailto:` (pas de backend).
- PDF et images servis depuis le même domaine.

## 7. Contenu

Tout le contenu est dans `src/data/`, chaque texte est un objet `{ fr, en }` (helper `l('FR', 'EN')`). Voir `docs/CONTENU.md` pour l'inventaire, les arbitrages et les points à confirmer.

- **Projet** : `src/data/projects.ts` (les rubriques facultatives ne s'affichent que si elles sont renseignées).
- **Certification** : `src/data/certifications.ts` + fichier dans `public/certifications/` (+ vignette dans `previews/`), avec `ratio = largeur / hauteur`.
- **CV** : remplacer `public/cv/CV_KODZO_Yayra_Gracia_FR.pdf` et `_EN.pdf` en conservant ces noms.

## 8. Design system

- **Couleurs** : wine `#4F102A`, wine-700 `#6D1838`, oxblood `#5B1513`, coral `#EF6F87`, blush `#F5D5D9`, cream `#F6EFE8`, paper `#FBF7F3`, sage `#C4D4BC`, gold `#D6A45D`, ink `#241019`.
- **Typographies** (auto-hébergées via Fontsource) : **Syne Variable** (titres), **DM Sans Variable** (texte), **Instrument Serif** (citations et signature « Graa »).
- **Mouvement** : révélations, marquee, zooms, pétales ; `prefers-reduced-motion` désactive tout.

## 9. Performance

- PDF.js chargé **à la demande** (`import()`), worker séparé ; le bundle principal ne contient pas PDF.js.
- Images : `loading="lazy"` hors hero, `decoding="async"`, dimensions déclarées, portrait du hero préchargé (`fetchpriority="high"`).
- Polices variables en `woff2`, seuls les sous-ensembles nécessaires sont téléchargés par le navigateur.
- `framer-motion` et les fichiers inutilisés (`App.css`, `assets/react.svg`, `public/vite.svg`, `.vite-source-tags.js`) ont été retirés.

## 10. Accessibilité

Lien d'évitement, focus visible, libellés ARIA, navigation clavier de la visionneuse (Échap, flèches, +/−), piège de focus et restitution, `aria-pressed`/`aria-expanded`/`aria-current`, respect de `prefers-reduced-motion`.

## 11. Tests

Voir `docs/TESTS.md` (tests réalisés) et `docs/RAPPORT.md` (sécurité, fichiers modifiés, points non testés).
