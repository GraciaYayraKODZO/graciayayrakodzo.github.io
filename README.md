# Portfolio — KODZO Yayra Gracia

Site personnel : projets, parcours, distinctions et engagements.
En ligne sur **https://graciayayrakodzo.github.io**

Version actuelle : site statique en HTML, CSS et un peu de JavaScript, sans outil de build.
Une migration vers Astro + TypeScript + Tailwind est prévue plus tard.

## Structure

```
index.html              Accueil : présentation, en ce moment, projets, parcours, galerie, contact
projet-agriflash.html   Étude de cas AgriFlash
projet-handoo.html      Page projet HANDOO
projet-ecocomfort.html  Page projet EcoComfort
projet-acadpro.html     Page projet AcadPro
parcours.html           Frise du parcours, année par année (avec filtres)
engagements.html        Engagements : MoNaJeL, English Action Club, CDEJ Béthel, SHIFT…
distinctions.html       Prix, programmes de sélection, certifications
cv.html                 CV en ligne (imprimable)
cv/                     CV en PDF (FR et EN)
en/                     Version anglaise : mêmes pages, mêmes noms de fichiers
style.css               Tout le style (couleurs, polices, mise en page, version téléphone, impression du CV)
photos/                 Photos (déjà réduites, ~100–300 Ko chacune)
logos/                  Logos (AgriFlash)
.nojekyll               Dit à GitHub Pages de servir les fichiers tels quels
```

Chaque page existe en deux langues : `projet-handoo.html` (FR) et `en/projet-handoo.html` (EN).
Quand tu modifies une page, pense à modifier aussi sa version dans l'autre langue.

### Mettre à jour le CV en PDF

1. Modifie `cv.html` (et `en/cv.html`).
2. Ouvre la page dans Chrome, clique sur **Imprimer** → destination **Enregistrer au format PDF** → décoche « En-têtes et pieds de page ».
3. Enregistre le fichier dans `cv/` sous le même nom (`CV_KODZO_Yayra_Gracia_FR.pdf` ou `_EN.pdf`).

## Identité visuelle (variables en haut de `style.css`)

| Rôle | Couleur |
|---|---|
| Oxblood (accent) | `#5B1513` |
| Pink Plaster | `#EABAB4` |
| Majorelle Blue | `#453EDB` |
| Ivoire (fond) | `#FFFCF7` |
| Surface secondaire | `#F5EDE7` |
| Texte | `#302423` |

Polices : Playfair Display (titres), Inter (texte), JetBrains Mono (dates), Caveat (manuscrit).

## Modifier le site

1. Ouvre le dossier dans VS Code.
2. Modifie `index.html` ou `style.css`.
3. Pour voir le résultat : double-clic sur `index.html`, ou l'extension **Live Server** de VS Code.

### Ajouter une photo dans la galerie

1. Réduis la photo (largeur 1600 px max, moins de 400 Ko) et mets-la dans `photos/`.
2. Dans `index.html`, section `id="images"`, copie un bloc `<figure>` et change :
   - `data-g` : la catégorie (`tcc`, `qylc`, `access`, `agriflash`) ;
   - `src` : le chemin de la photo ;
   - `alt` : une description de la photo (pour l'accessibilité) ;
   - `figcaption` : la légende.

### Ajouter les photos MoNaJeL

Dépose les trois fichiers suivants dans le dossier `photos/` à la racine du projet : `cnjl2024-delegues-bureau-national.jpg`, `cnjl2024-pitch-gracia.jpg` et `cnjl2024-portrait-gracia.jpg`. Les pages `engagements.html` et `en/engagements.html` les afficheront au rechargement dès que chaque fichier sera présent.

### Ajouter un projet

Copie une carte `<a class="projet">` dans la section `id="projets"`.
Pour une étude de cas, duplique `projet-agriflash.html` et adapte le contenu.

## Publier une modification

```bash
git add .
git commit -m "Description courte du changement"
git push
```

GitHub Pages met le site à jour en 1 à 2 minutes.

## À faire

- [x] Bouton « Télécharger mon CV » : CV en PDF (FR et EN).
- [x] Bouton FR / EN : version anglaise.
- [x] Pages HANDOO, EcoComfort et AcadPro.
- [ ] Réactiver GitHub Pages sur le dépôt `TCCHackDefend2026_AgriFlash` (lien « Voir la démo »).
- [ ] Ajouter des captures d'écran d'AgriFlash et de HANDOO.
- [x] Pages détaillées : parcours, engagements, distinctions.
- [ ] Migration vers Astro + TypeScript + Tailwind.

## Confidentialité

- Ne jamais publier : pièce d'identité, relevés de notes, numéro de téléphone, documents internes.
- Photos avec d'autres personnes (surtout des mineurs) : publier seulement avec leur accord.
