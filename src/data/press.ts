import { l } from '../lib/i18n'
import type { PressItem } from '../lib/types'

export const pressItems: PressItem[] = [
  {
    id: 'secrets-de-la-tech',
    source: l('Secrets de la Tech', 'Secrets de la Tech'),
    kind: l('Presse', 'Press'),
    date: l('11 décembre 2026', 'December 11, 2026'),
    title: l(
      'Femmes et IA Awards : Kodzo Yayra Gracia récompensée pour son parcours dans le numérique au Togo',
      'Femmes et IA Awards: Kodzo Yayra Gracia recognized for her work in technology in Togo',
    ),
    desc: l(
      'Article consacré à la distinction « Révélation jeune talent tech féminin », remise lors de la deuxième édition du Forum Femmes et Intelligence Artificielle à Lomé.',
      'Article about the “Emerging Female Tech Talent” award, presented at the second Femmes et Intelligence Artificielle Forum in Lomé.',
    ),
    href: 'https://media.secretsdelatech.com/kodzo-yayra-gracia-revelation-jeune-talent-tech-feminin',
    cta: l('Lire l’article', 'Read the article'),
  },
  {
    id: 'ipnet-linkedin',
    source: l('iPNet Institute of Technology', 'iPNet Institute of Technology'),
    kind: l('Mention institutionnelle', 'Institutional mention'),
    date: l('2026', '2026'),
    title: l(
      'Félicitations de Pawou P. Batana à Gracia pour le prix « Révélation jeune talent tech féminin » des Femmes & IA Awards',
      'Pawou P. Batana congratulates Gracia on the “Emerging Female Tech Talent” award at the Femmes & IA Awards',
    ),
    desc: l(
      'Une mention institutionnelle pour la Révélation jeune talent tech féminin.',
      'An institutional mention celebrating the Emerging Female Tech Talent award.',
    ),
    href: 'https://www.linkedin.com/posts/pawoubatana_ipnet-femmesetia-techaufaezminin-activity-7537236967390957569-Ps9t',
    cta: l('Voir le post LinkedIn', 'View the LinkedIn post'),
  },
]
