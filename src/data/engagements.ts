import { l } from '../lib/i18n'
import type { Engagement } from '../lib/types'

export const engagements: Engagement[] = [
  {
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
        '1re place au QYLC 2026, catégorie Leadership & Impact social : 1 000 000 FCFA pour le club.',
        '1st place at QYLC 2026, Leadership & Social Impact category: 1,000,000 FCFA for the club.',
      ),
      l(
        'Échanges en anglais avec de jeunes leaders néerlandais sur les Objectifs de développement durable.',
        'English exchanges with young Dutch leaders on the Sustainable Development Goals.',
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
      l(
        'MC bilingue français–anglais lors de la visite d’une délégation néerlandaise.',
        'Bilingual French–English MC during a visit from a Dutch delegation.',
      ),
    ],
    images: [],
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
      l(
        'Sélectionnée parmi 16 membres pour un échange interculturel avec des élèves néerlandais.',
        'Selected among 16 members for an intercultural exchange with Dutch students.',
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
