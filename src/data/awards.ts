import { l } from '../lib/i18n'
import type { Award, SelectiveProgram } from '../lib/types'

export const awards: Award[] = [
  {
    id: 'femmes-ia',
    year: '2026',
    date: l('5 décembre 2026', 'December 5, 2026'),
    title: l('Révélation jeune talent tech féminin', 'Emerging Female Tech Talent'),
    place: l('Femmes et IA Awards · Forum Femmes et Intelligence Artificielle', 'Femmes et IA Awards · Femmes et Intelligence Artificielle Forum'),
    desc: l(
      'Distinction reçue lors de la deuxième édition du Forum Femmes et Intelligence Artificielle, à Lomé.',
      'Recognition received at the second edition of the Femmes et Intelligence Artificielle Forum in Lomé.',
    ),
    image: '/photos/femmes-ia-award-ceremony.webp',
    imageAlt: l(
      'Gracia en robe marron, avec son trophée et son tableau d’honneur Femmes et IA Awards 2026',
      'Gracia in a brown dress, holding her trophy and Femmes et IA Awards 2026 honour board',
    ),
    link: {
      label: l("Lire l’article de Secrets de la Tech", 'Read the Secrets de la Tech article'),
      href: 'https://media.secretsdelatech.com/kodzo-yayra-gracia-revelation-jeune-talent-tech-feminin',
    },
  },
  {
    id: 'qylc-2026',
    year: '2026',
    date: l('27 août 2026', 'August 27, 2026'),
    title: l('1re place — QYLC 2026', '1st place — QYLC 2026'),
    place: l('Qavah Youth Leadership Challenge, Compassion International Togo', 'Qavah Youth Leadership Challenge, Compassion International Togo'),
    desc: l(
      'Catégorie Leadership & Impact social. 1\u00A0000\u00A0000\u00A0FCFA remis à l’English Action Club pour son projet d’anglais appliqué à la formation en résine époxy.',
      'Leadership & Social Impact category. 1,000,000 FCFA awarded to the English Action Club for its project combining English learning and epoxy resin training.',
    ),
    image: '/photos/qylc-english-action-club.jpg',
    imageAlt: l(
      'Remise du chèque de 1\u00A0000\u00A0000\u00A0FCFA à l’English Action Club, lauréat du QYLC 2026',
      'Presentation of the 1,000,000 FCFA cheque to QYLC 2026 winner English Action Club',
    ),
  },
  {
    id: 'tcc-2026',
    year: '2026',
    date: l('4 juillet 2026', 'July 4, 2026'),
    title: l('1er prix — TCC Hack & Defend 2026', '1st prize — TCC Hack & Defend 2026'),
    place: l('Tech Campus Clubs, iPNet Institute of Technology', 'Tech Campus Clubs, iPNet Institute of Technology'),
    desc: l(
      'Catégorie Hackathon, 1re édition, à l’UniPod de l’Université de Lomé. Récompense : 100 000 FCFA et un accès à la plateforme RodiumAI. Projet : AgriFlash.',
      'Hackathon category, first edition, at UniPod, University of Lomé. Prize: 100,000 FCFA and access to the RodiumAI platform. Project: AgriFlash.',
    ),
    image: '/photos/tcc-cheque-vainqueur.jpg',
    imageAlt: l(
      'Gracia reçoit le chèque de vainqueur du TCC Hack & Defend',
      'Gracia receives the winner’s cheque at TCC Hack & Defend',
    ),
  },
  {
    id: 'urbis',
    year: '2026',
    date: l('2026', '2026'),
    title: l('Top 20 — Prix des Jeunes Entrepreneurs', 'Top 20 — Young Entrepreneurs Award'),
    place: l('URBIS Foundation', 'URBIS Foundation'),
    desc: l(
      'Avec EcoComfort, entreprise sociale de protections hygiéniques lavables et réutilisables. L’équipe d’URBIS Foundation souhaite accompagner le projet.',
      'With EcoComfort, a social enterprise for washable, reusable sanitary protection. The URBIS Foundation team wants to support the project.',
    ),
  },
  {
    id: 'qylc-2023',
    year: '2023',
    date: l('2023', '2023'),
    title: l('1er prix — première édition du Qavah Youth Leadership Challenge', '1st prize — inaugural Qavah Youth Leadership Challenge'),
    place: l('Projet communautaire · CDEJ Béthel', 'Community project · CDEJ Béthel'),
    desc: l(
      'Projet d’agroécologie et d’assainissement mené à Agou Nyogbo. 1er prix, chèque de 500\u00A0000\u00A0FCFA.',
      'Agroecology and sanitation project carried out in Agou Nyogbo. 1st prize, 500,000\u00A0FCFA cheque.',
    ),
    image: '/photos/QYLC2023.jpg',
    imageAlt: l(
      'Remise du chèque au groupe lauréat du premier prix du Qavah Youth Leadership Challenge 2023',
      'First-prize cheque presentation to the winning group at the 2023 Qavah Youth Leadership Challenge',
    ),
  },
]

export const selectivePrograms: SelectiveProgram[] = [
  {
    title: l('English Access Scholarship Program 2026–2028', 'English Access Scholarship Program 2026–2028'),
    org: l('Ambassade des États-Unis à Lomé', 'U.S. Embassy in Lomé'),
    desc: l('Boursière.', 'Scholarship recipient.'),
  },
  {
    title: l('Startup Loop · Innov’Up 2026', 'Startup Loop · Innov’Up 2026'),
    org: l('FEFA-TOGO · Lomé', 'FEFA-TOGO · Lomé'),
    desc: l(
      'Programme d’accompagnement de six mois, sélectionnée avec AgriFlash.',
      'Six-month support programme, selected with AgriFlash.',
    ),
  },
]
