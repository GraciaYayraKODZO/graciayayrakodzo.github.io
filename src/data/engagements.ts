import { l } from '../lib/i18n'
import type { Engagement } from '../lib/types'

export const engagements: Engagement[] = [

  {
    id: 'english-action-club',
    org: l('English Action Club', 'English Action Club'),
    role: l('Pilotage du club', 'Club lead'),
    period: l('2026 — aujourd’hui', '2026 — present'),
    intro: l(
      'Un projet qui relie l’apprentissage de l’anglais à une formation pratique en résine époxy, pour développer la langue, l’entrepreneuriat et le leadership.',
      'A project linking English learning with hands-on epoxy resin training, to build language, entrepreneurship and leadership skills.',
    ),
    bullets: [
      l(
        '1re place au QYLC 2026, catégorie Leadership & Impact social : 1\u00A0000\u00A0000\u00A0FCFA pour le club.',
        '1st place at QYLC 2026, Leadership & Social Impact category: 1,000,000 FCFA for the club.',
      ),
    ],
    images: [
      {
        src: '/photos/qylc-english-action-club.jpg',
        caption: l('Remise du prix · English Action Club · QYLC 2026', 'Award presentation · English Action Club · QYLC 2026'),
        alt: l(
          'Remise du prix du QYLC 2026 à l’English Action Club',
          'QYLC 2026 prize presentation to the English Action Club',
        ),
      },
    ],
  },
  {
    id: 'shift',
    org: l('Communauté SHIFT', 'SHIFT community'),
    role: l('Facilitatrice', 'Facilitator'),
    period: l('2026', '2026'),
    intro: l(
      'Webinaire du 7 juin 2026 : « Et si votre meilleur investissement, c’était vous ? »',
      'Webinar on June 7, 2026: “What if your best investment was you?”',
    ),
    bullets: [
      l(
        'Session inspirée d’« Au-delà du Succès » de John C. Maxwell et de ses valeurs clés.',
        'Session based on John C. Maxwell’s “Beyond Success” and its core values.',
      ),
    ],
    images: [],
  },  {
    id: 'echange-togo-pays-bas',
    org: l('Échange interculturel Togo–Pays-Bas', 'Togo–Netherlands Intercultural Exchange'),
    role: l('Ouverture internationale', 'International opening'),
    period: l(
      'Juillet 2025 · Lycée d’Agou × Stichting Friendshifts × Jordan Montessori Lyceum Utrecht',
      'July 2025 · Lycée d’Agou × Stichting Friendshifts × Jordan Montessori Lyceum Utrecht',
    ),
    intro: l(
      'Animatrice du club d’anglais du Lycée d’Agou, j’ai été sélectionnée pour rejoindre le comité de 16 élèves chargé de représenter l’établissement et d’accueillir une délégation du Jordan Montessori Lyceum Utrecht, lors d’un échange interculturel organisé avec Stichting Friendshifts.',
      'As a facilitator of the English club at Lycée d’Agou, I was selected to join the 16-student committee representing the school and welcoming a delegation from Jordan Montessori Lyceum Utrecht, as part of an intercultural exchange organized with Stichting Friendshifts.',
    ),
    bullets: [
      l(
        'Animation et représentation : participation à l’accueil de la délégation, animation de chants, sketchs et activités collectives.',
        'Hosting and facilitation: Contributed to welcoming the Dutch delegation and led songs, skits and group activities.',
      ),
      l(
        'Collaboration interculturelle : échanges avec les élèves néerlandais, découverte mutuelle des cultures et réalisation d’une fresque murale symbolisant l’amitié entre les deux établissements.',
        'Intercultural collaboration: Engaged in cultural exchanges and collaborated on a mural symbolizing the friendship between the two schools.',
      ),
      l(
        'Ouverture internationale : participation aux activités de découverte du patrimoine togolais et aux rencontres organisées durant le séjour.',
        'International exposure: Took part in cultural activities and visits highlighting Togolese heritage.',
      ),
      l(
        'Prolongement du projet : participation à Team Togo Project Days avec deux autres élèves togolais, à travers des capsules vidéo culturelles et des visioconférences avec des élèves néerlandais autour du quotidien et des Objectifs de développement durable.',
        'Project continuation: Joined Team Togo Project Days with two other Togolese students, contributing cultural video recordings and online discussions with Dutch students about everyday life and the Sustainable Development Goals.',
      ),
    ],
    closing: l(
      'Une expérience qui a renforcé ma pratique de l’anglais, ma capacité à communiquer dans un contexte interculturel et mon ouverture sur le monde.',
      'This experience strengthened my English communication skills, intercultural awareness and international outlook.',
    ),
    images: [
      {
        src: '/photos/echange-lac-togo.webp',
        caption: l('Traversée du lac Togo en pirogue, juillet 2025', 'Crossing Lake Togo by pirogue, July 2025'),
        alt: l(
          'Gracia souriante dans une pirogue sur le lac Togo, avec des élèves togolais et néerlandais',
          'Gracia smiling in a pirogue on Lake Togo, with Togolese and Dutch students',
        ),
      },
      {
        src: '/photos/echange-auberge.webp',
        caption: l(
          'Activité commune avec la délégation néerlandaise, Auberge du Lac, Kpessi',
          'Shared activity with the Dutch delegation, Auberge du Lac, Kpessi',
        ),
        alt: l(
          'Activité commune sur la pelouse de l’Auberge du Lac, à Kpessi',
          'Shared activity on the lawn of the Auberge du Lac, in Kpessi',
        ),
      },
      {
        src: '/photos/echange-tenue-traditionnelle.webp',
        caption: l('En tenue traditionnelle, juillet 2025', 'In traditional dress, July 2025'),
        alt: l('Gracia en tenue traditionnelle, juillet 2025', 'Gracia in traditional dress, July 2025'),
      },
    ],
    link: {
      label: l('Voir la vidéo du séjour', 'Watch the trip video'),
      href: 'https://www.youtube.com/watch?v=9j99jt7pDEw',
    },
    credit: l('Vidéo : Stichting Friendshifts', 'Video: Stichting Friendshifts'),
  },  {
    id: 'monajel',
    org: l('MoNaJeL — Mouvement National des Jeunes Leaders', 'MoNaJeL — National Movement of Young Leaders'),
    role: l('Vice-trésorière nationale · membre du premier BNJL', 'Deputy National Treasurer · member of the first BNJL'),
    period: l('2024 — aujourd’hui', '2024 — present'),
    intro: l(
      'Élue en 2024 après des responsabilités de présidente au centre local, dans le cluster de 13 centres, puis au niveau régional. Membre du premier Bureau National des Jeunes Leaders (BNJL), issu du CNJL organisé par MoNaJeL et Compassion Togo du 17 au 19 avril 2024 à Adakakpé, autour du thème « Porteurs de lumière : inspirer, servir, rayonner ».',
      'Elected in 2024 after serving as local-centre president, then cluster president for 13 centres, then at regional level. Member of the first National Board of Young Leaders (BNJL), following the CNJL organized by MoNaJeL and Compassion Togo in Adakakpé, April 17–19, 2024, under the theme “Light-bearers: inspire, serve, shine”.',
    ),
    bullets: [
      l(
        'Le bureau national compte neuf membres, dont quatre jeunes filles, répartis sur le territoire togolais.',
        'The national board has nine members, including four young women, serving across Togo.',
      ),
      l(
        'Modératrice et intervenante parmi cinq panélistes à la Journée internationale de la jeune fille, le 11 octobre 2025 à Kara.',
        'Moderator and panellist among five speakers at the International Day of the Girl Child event in Kara on October 11, 2025.',
      ),
    ],
    images: [
      {
        src: '/photos/cnjl2024-delegues-bureau-national.jpg',
        caption: l('Délégations et bureau national · CNJL 2024', 'Delegations and national board · CNJL 2024'),
        alt: l(
          'Délégations et membres du bureau national réunis au CNJL 2024',
          'Delegations and national board members gathered at CNJL 2024',
        ),
      },
      {
        src: '/photos/cnjl2024-pitch-gracia.jpg',
        caption: l('Intervention de Gracia · CNJL 2024', 'Gracia’s presentation · CNJL 2024'),
        alt: l('Gracia présente son intervention au CNJL 2024', 'Gracia delivering her presentation at CNJL 2024'),
      },
      {
        src: '/photos/cnjl2024-portrait-gracia.jpg',
        caption: l('Portrait · CNJL 2024', 'Portrait · CNJL 2024'),
        alt: l('Portrait de Gracia lors du CNJL 2024', 'Portrait of Gracia at CNJL 2024'),
      },
    ],
  },
  {
    id: 'english-club',
    org: l('Club d’anglais', 'English club'),
    role: l('Animatrice, membre du bureau', 'Facilitator, committee member'),
    period: l('2024 — 2025', '2024 — 2025'),
    intro: l(
      'Animation de séances hebdomadaires : jeux de rôle, sketchs, chansons, activités orales.',
      'Ran weekly sessions: role plays, skits, songs and speaking activities.',
    ),
    bullets: [
      l('Gestion des canaux de communication du club.', 'Managed the club’s communication channels.'),
    ],
    images: [],
  },
  {
    id: 'cdej-bethel',
    org: l('CDEJ Béthel — Compassion International', 'CDEJ Béthel — Compassion International'),
    role: l('Participante du programme', 'Program participant'),
    period: l('', ''),
    intro: l(
      'Participation aux activités du centre et soutien scolaire aux participants plus jeunes, notamment en anglais et en mathématiques.',
      'Taking part in the centre’s activities and tutoring younger participants, particularly in English and mathematics.',
    ),
    bullets: [
      l(
        'Cheffe d’un projet communautaire d’agroécologie et d’assainissement à Agou Nyogbo, lauréat du 1er prix du Qavah Youth Leadership Challenge 2023.',
        'Led a community agroecology and sanitation project in Agou Nyogbo, winner of the 1st prize at the 2023 Qavah Youth Leadership Challenge.',
      ),
    ],
    images: [],
  },
  {
    id: 'tutoring',
    org: l('Tutorat', 'Tutoring'),
    role: l('Anglais et mathématiques', 'English and mathematics'),
    period: l('2022 — aujourd’hui', '2022 — present'),
    intro: l(
      'Cours de soutien pendant les vacances pour des élèves du secondaire.',
      'Holiday tutoring for secondary school students.',
    ),
    bullets: [],
    images: [],
  },
]
