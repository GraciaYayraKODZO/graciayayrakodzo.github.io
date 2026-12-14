# Inventaire des contenus et décisions éditoriales

## Sources examinées

1. **Ancien portfolio** — dépôt GitHub `GraciaYayraKODZO/graciayayrakodzo.github.io` (cloné et lu page par page : `index.html`, `parcours.html`, `engagements.html`, `distinctions.html`, `cv.html`, `projet-agriflash.html`, `projet-handoo.html`, `projet-ecocomfort.html`, `projet-acadpro.html`, versions `en/`, `certifications/liste.csv`, `README.md`, `style.css`, `site.js`, `lightbox.js`, 20 photographies, 15 certifications, 2 CV PDF).
2. **Version Manus AI** — page `index.html`, `style.css` et `script.js` récupérés depuis l'URL fournie (assets accessibles), plus la capture jointe. Cette version est une page unique bilingue avec timeline, distinctions, galerie de certifications, presse, photos et visionneuse `<dialog>`.
3. **Pièce jointe PDF** — certificat **AfCFTA Digital Inclusion & Entrepreneurship Programme (ADIEP)**, powered by Google Hustle Academy, émis à Yayra Gracia KODZO. Aucune date visible sur le document : la galerie affiche « Date non mentionnée sur le document ».
4. **Images de référence** — (a) maquette brune/cuivrée avec portrait circulaire (personne représentée : Irene AMEDJI, **non utilisée** comme contenu) ; (b) capture de la version Manus. Servent uniquement de références visuelles.

## Ce qui a été conservé

- **Projets** : AgriFlash (étude de cas complète), HANDOO, EcoComfort, AcadPro (pages détaillées). Les 4 ont désormais une véritable page, avec les rubriques réellement documentées.
- **Parcours** : 30 étapes de 2022 à 2026 (formation, projets, certifications, programmes, distinctions, leadership), dont le BEPC (mention Très bien) issu du CV.
- **Distinctions** : Femmes et IA Awards 2026, 1er prix TCC Hack & Defend 2026, 1re place QYLC 2026, Top 20 URBIS Foundation 2026, 1er prix Qavah Youth Leadership Challenge 2023 + 4 programmes sélectifs.
- **Engagements** : MoNaJeL (vice-trésorière nationale, premier BNJL, panel du 11 octobre 2025 à Kara), English Action Club, CDEJ Béthel, SHIFT, club d'anglais, tutorat.
- **Certifications** : 15 pièces de l'ancien site + le certificat AfCFTA joint = 16 pièces, avec vignettes générées depuis les PDF et proportions d'origine conservées.
- **CV** : les deux PDF d'origine sont conservés tels quels dans `public/cv/`, consultables via une visionneuse PDF.js (pages + zoom) avant téléchargement.
- **Presse** : article Secrets de la Tech (11 décembre 2026) et post LinkedIn iPNet.
- **Photos** : 18 photographies, toutes consultables en visionneuse.

## Ce qui a été ajouté (sans invention)

- Page **À propos** complète (piliers, compétences, langues, centres d'intérêt, valeurs) à partir des informations du CV et des pages existantes.
- Page **Contact** et page **Presse** autonomes.
- Page **Galerie** avec filtres.
- Page **CV** avec visionneuse et résumé HTML.
- Études de cas restructurées (contexte, problème, solution, rôle, contributions, fonctionnalités, étapes, technologies, résultats, avancement, enseignements, citations, images, liens) — uniquement à partir des faits présents dans les sources.
- Architecture multipage bilingue avec URL par langue et conservation de la page au changement de langue.

## Décisions de présentation

- **AgriFlash** est le projet phare (carte large sur l'accueil, étude de cas la plus complète) : c'est le projet le plus documenté et le plus décorré. La mention « messagerie intégrée simulée, échanges réels via WhatsApp » est conservée telle quelle.
- **HANDOO** est présenté comme un projet d'équipe (3 étudiants, encadrement de M. Dodji EDOU) et le rôle décrit est « responsable technique » — pas « fondatrice ». Aucune responsabilité collective n'est attribuée à Yayra au-delà de ce rôle.
- **EcoComfort** : fondatrice et coordination d'une équipe de six personnes ; cinq prototypes ; Top 20 URBIS. Aucun chiffre de vente ou d'utilisateurs n'a été ajouté.
- **AcadPro** : rôle communication & prospection (60+ écoles, campagne du 18 septembre 2026) ; aucun résultat commercial n'est affirmé puisque la campagne est en cours.
- Les formulations divergentes entre sources ont été arbitrées en faveur de la plus précise : « Vice-trésorière nationale » (ancien site) plutôt que « trésorière nationale adjointe » ; « mention Bien » au baccalauréat.
- Aucune statistique, responsabilité ou contribution non documentée n'a été ajoutée. Les champs non renseignés dans les sources ne sont simplement pas affichés.

## Ajouter un contenu

Voir `README.md` §4. En résumé : tout est dans `src/data/`, chaque texte est `{ fr, en }`, et les rubriques facultatives ne s'affichent que si elles sont renseignées.
