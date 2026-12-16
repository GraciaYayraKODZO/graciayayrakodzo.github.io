# Inventaire des contenus et décisions éditoriales

## Sources examinées

1. **Ancien portfolio** — dépôt GitHub `GraciaYayraKODZO/graciayayrakodzo.github.io` (cloné et lu page par page : `index.html`, `parcours.html`, `engagements.html`, `distinctions.html`, `cv.html`, `projet-agriflash.html`, `projet-handoo.html`, `projet-ecocomfort.html`, `projet-acadpro.html`, versions `en/`, `certifications/liste.csv`, `README.md`, `style.css`, `site.js`, `lightbox.js`, 20 photographies, 15 certifications, 2 CV PDF).
2. **Version Manus AI** — page `index.html`, `style.css` et `script.js` récupérés depuis l'URL fournie (assets accessibles), plus la capture jointe. Cette version est une page unique bilingue avec timeline, distinctions, galerie de certifications, presse, photos et visionneuse `<dialog>`.
3. **Pièce jointe PDF** — certificat **AfCFTA Digital Inclusion & Entrepreneurship Programme (ADIEP)**, powered by Google Hustle Academy, émis à Yayra Gracia KODZO. Aucune date visible sur le document : la galerie n'affiche aucune date pour cette pièce.
4. **Images de référence** — (a) maquette brune/cuivrée avec portrait circulaire (personne représentée : Irene AMEDJI, **non utilisée** comme contenu) ; (b) capture de la version Manus. Servent uniquement de références visuelles.

## Ce qui a été conservé

- **Projets** : AgriFlash (étude de cas complète), HANDOO, EcoComfort, AcadPro (pages détaillées). Les 4 ont désormais une véritable page, avec les rubriques réellement documentées.
- **Parcours** : 21 étapes de 2022 à 2026 (formation, projets, certifications, programmes, distinctions, leadership), dans l'ordre exact demandé, avec les rentrées d'octobre 2025 et octobre 2026 et le Bac série D.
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

## Structure du site

- **Accueil** : vitrine légère — identité (portrait + nom + signature « Graa »), 3 projets phares, 2 distinctions, aperçu de l'activité en cours, bouton Contact. Plus de doublon avec « À propos ».
- **À propos** : histoire, valeurs, compétences, langues et centres d'intérêt — sans reprendre la photo ni le texte d'accueil.
- **Reconnaissance** : distinctions, certifications et presse sur une même page.
- Menu : Accueil, À propos, Projets, Parcours, Reconnaissance, Engagements, Galerie, CV + Contact.

## Décisions de présentation

- **AgriFlash** est le projet phare (carte large sur l'accueil, étude de cas la plus complète). Le projet est né en **juin 2026** (jamais 2023) ; le MVP est en ligne et Yayra recherche des utilisateurs ; 1er prix au TCC Hack & Defend 2026 (4 juillet 2026). La mention « messagerie intégrée simulée, échanges réels via WhatsApp » est conservée.
- **NanaTech** n'apparaît qu'une fois dans la chronologie (sélection et participation, septembre–novembre 2026), via son attestation dans les certifications et par une courte mention sur la page AgriFlash. Innov'Up (Startup Loop) est distinct : sélection en août 2026, accompagnement poursuivi à l'incubateur.
- **HANDOO** est présenté comme un projet professionnel étudiant (PPE) d'iPNet, démarré **après la première année**, avec un rôle de « responsable technique » (3 étudiants, encadrement de M. Dodji EDOU).
- **EcoComfort** : entreprise sociale de serviettes hygiéniques lavables et réutilisables ; fondatrice et coordinatrice ; en production, premières ventes (30 paquets du premier lot vendus en octobre 2026, nouveau lot en préparation) ; Top 20 URBIS 2026. Le procédé de fabrication est confidentiel et n'est pas décrit.
- **AcadPro** : rôle communication & prospection (60+ écoles, campagne du 18 septembre 2026) ; aucun résultat commercial n'est affirmé puisque la campagne est en cours.
- Les formulations divergentes entre sources ont été arbitrées en faveur de la plus précise : « Vice-trésorière nationale » (ancien site) plutôt que « trésorière nationale adjointe » ; « mention Bien » au baccalauréat.
- Aucune statistique, responsabilité ou contribution non documentée n'a été ajoutée. Les champs non renseignés dans les sources ne sont simplement pas affichés.

## Ajouter un contenu

Voir `README.md` §4. En résumé : tout est dans `src/data/`, chaque texte est `{ fr, en }`, et les rubriques facultatives ne s'affichent que si elles sont renseignées.
