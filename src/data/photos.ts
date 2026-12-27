import { l } from '../lib/i18n'
import type { GalleryPhoto } from '../lib/types'

/**
 * Galerie photo. L'ordre d'affichage est volontairement éditorial :
 * la photo en tenue traditionnelle ouvre la galerie, la pirogue suit.
 */
export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 'echange-tenue',
    src: '/photos/echange-tenue-traditionnelle.webp',
    alt: l('Gracia en tenue traditionnelle, juillet 2025', 'Gracia in traditional dress, July 2025'),
    caption: l('Échange Togo–Pays-Bas · juillet 2025', 'Togo–Netherlands exchange · July 2025'),
    group: 'exchange',
    ratio: 0.75,
  },
  {
    id: 'echange-lac',
    src: '/photos/echange-lac-togo.webp',
    alt: l(
      'Gracia souriante dans une pirogue sur le lac Togo, avec des élèves togolais et néerlandais',
      'Gracia smiling in a pirogue on Lake Togo, with Togolese and Dutch students',
    ),
    caption: l('Traversée du lac Togo en pirogue', 'Crossing Lake Togo by pirogue'),
    group: 'exchange',
    ratio: 0.75,
  },
  {
    id: 'echange-auberge',
    src: '/photos/echange-auberge.webp',
    alt: l(
      'Activité commune sur la pelouse de l’Auberge du Lac, à Kpessi',
      'Shared activity on the lawn of the Auberge du Lac, in Kpessi',
    ),
    caption: l('Auberge du Lac · Kpessi', 'Auberge du Lac · Kpessi'),
    group: 'exchange',
    ratio: 1.3333,
  },
  {
    id: 'femmes-ia-ceremonie',
    src: '/photos/femmes-ia-award-ceremony.webp',
    alt: l(
      'Gracia en robe marron, avec son trophée et son tableau d’honneur Femmes et IA Awards 2026',
      'Gracia in a brown dress, holding her trophy and Femmes et IA Awards 2026 honour board',
    ),
    caption: l('Femmes et IA Awards · tableau d’honneur', 'Femmes et IA Awards · honour board'),
    group: 'awards',
    ratio: 0.7998,
  },
  {
    id: 'femmes-ia-award',
    src: '/photos/femmes-ia-award.webp',
    alt: l(
      'Gracia présente son trophée et son diplôme Femmes et IA Awards 2026',
      'Gracia holding her Femmes et IA Awards 2026 trophy and certificate',
    ),
    caption: l('Femmes et IA Awards · 2026', 'Femmes et IA Awards · 2026'),
    group: 'awards',
    ratio: 0.7998,
  },
  {
    id: 'tcc-cheque',
    src: '/photos/tcc-cheque-vainqueur.jpg',
    alt: l('Réception du prix du TCC Hack & Defend', 'Receiving the TCC Hack & Defend prize'),
    caption: l('TCC Hack & Defend · 2026', 'TCC Hack & Defend · 2026'),
    group: 'awards',
    ratio: 1.7778,
  },
  {
    id: 'qylc-2026',
    src: '/photos/qylc-english-action-club.jpg',
    alt: l(
      'Remise du chèque de 1\u00A0000\u00A0000\u00A0FCFA à l’English Action Club, lauréat du QYLC 2026',
      'Presentation of the 1,000,000\u00A0FCFA cheque to QYLC 2026 winner English Action Club',
    ),
    caption: l('QYLC 2026 · English Action Club', 'QYLC 2026 · English Action Club'),
    group: 'qylc',
    ratio: 1.5023,
  },
  {
    id: 'qylc-2023',
    src: '/photos/QYLC2023.jpg',
    alt: l(
      'Remise du chèque de 500\u00A0000\u00A0FCFA, premier prix du Qavah Youth Leadership Challenge 2023',
      'Presentation of the 500,000\u00A0FCFA cheque, first prize at the 2023 Qavah Youth Leadership Challenge',
    ),
    caption: l('1er prix 2023 · chèque de 500\u00A0000\u00A0FCFA', '1st prize 2023 · 500,000\u00A0FCFA cheque'),
    group: 'qylc',
    ratio: 1.3333,
  },
  {
    id: 'pitch-agriflash',
    src: '/photos/pitch-agriflash.jpg',
    alt: l('Gracia présente AgriFlash au micro, devant le drapeau du Togo', 'Gracia presents AgriFlash at the microphone, in front of the Togolese flag'),
    caption: l('Présentation d’AgriFlash', 'Presenting AgriFlash'),
    group: 'agriflash',
    ratio: 1.5,
  },
  {
    id: 'tcc-pitch',
    src: '/photos/tcc-pitch.jpg',
    alt: l('Pitch d’AgriFlash devant le jury du TCC Hack & Defend', 'Pitching AgriFlash to the TCC Hack & Defend jury'),
    caption: l('AgriFlash · TCC Hack & Defend', 'AgriFlash · TCC Hack & Defend'),
    group: 'agriflash',
    ratio: 1.7778,
  },
  {
    id: 'atelier-tableau',
    src: '/photos/atelier-tableau.jpg',
    alt: l('Gracia écrit le parcours utilisateur d’AgriFlash au tableau', 'Gracia maps the AgriFlash user journey on a whiteboard'),
    caption: l('Atelier parcours utilisateurs · AgriFlash', 'User-journey workshop · AgriFlash'),
    group: 'agriflash',
    ratio: 0.6667,
  },
  {
    id: 'agriflash-site',
    src: '/photos/agriflash-site.jpg',
    alt: l('Page d’accueil de la plateforme AgriFlash', 'AgriFlash platform home page'),
    caption: l('Plateforme AgriFlash · agriflash-tg.com', 'AgriFlash platform · agriflash-tg.com'),
    group: 'agriflash',
    ratio: 1.6,
  },
  {
    id: 'agriflash-explorer',
    src: '/photos/agriflash-explorer.jpg',
    alt: l('Vue explorateur des offres AgriFlash sur carte', 'Listings explorer view on AgriFlash'),
    caption: l('Explorateur d’offres · AgriFlash', 'Listings explorer · AgriFlash'),
    group: 'agriflash',
    ratio: 1.6,
  },
  {
    id: 'access-drapeau',
    src: '/photos/access-drapeau.jpg',
    alt: l('Participation au programme English Access', 'Taking part in the English Access program'),
    caption: l('English Access Scholarship Program', 'English Access Scholarship Program'),
    group: 'access',
    ratio: 0.75,
  },
  {
    id: 'english-access',
    src: '/photos/english-access.jpg',
    alt: l('Groupe de participantes English Access avec leurs certificats', 'Group of English Access participants with their certificates'),
    caption: l('English Access · session 2026', 'English Access · 2026 session'),
    group: 'access',
    ratio: 1.5,
  },
  {
    id: 'cnjl-delegues',
    src: '/photos/cnjl2024-delegues-bureau-national.jpg',
    alt: l('Délégations et membres du bureau national réunis au CNJL 2024', 'Delegations and national board members gathered at CNJL 2024'),
    caption: l('Délégations et bureau national · CNJL 2024', 'Delegations and national board · CNJL 2024'),
    group: 'leadership',
    ratio: 1.5004,
  },
  {
    id: 'cnjl-pitch',
    src: '/photos/cnjl2024-pitch-gracia.jpg',
    alt: l('Gracia présente son intervention au CNJL 2024', 'Gracia delivering her presentation at CNJL 2024'),
    caption: l('Intervention de Gracia · CNJL 2024', 'Gracia’s presentation · CNJL 2024'),
    group: 'leadership',
    ratio: 1.5004,
  },
  {
    id: 'cnjl-portrait',
    src: '/photos/cnjl2024-portrait-gracia.jpg',
    alt: l('Portrait de Gracia lors du CNJL 2024', 'Portrait of Gracia at CNJL 2024'),
    caption: l('Portrait · CNJL 2024', 'Portrait · CNJL 2024'),
    group: 'leadership',
    ratio: 1.5009,
  },
]

export const galleryFilters: { key: 'all' | GalleryPhoto['group']; label: { fr: string; en: string } }[] = [
  { key: 'all', label: l('Tout', 'All') },
  { key: 'exchange', label: l('Échange Togo–Pays-Bas', 'Togo–Netherlands exchange') },
  { key: 'awards', label: l('Femmes et IA · TCC', 'Femmes et IA · TCC') },
  { key: 'qylc', label: l('QYLC', 'QYLC') },
  { key: 'agriflash', label: l('AgriFlash', 'AgriFlash') },
  { key: 'access', label: l('English Access', 'English Access') },
  { key: 'leadership', label: l('CNJL 2024', 'CNJL 2024') },
]
