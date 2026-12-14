import { l } from '../lib/i18n'
import type { Localized } from '../lib/types'

export interface ProjectStep {
  date: Localized
  text: Localized
}

export interface ProjectTechGroup {
  label: Localized
  items: (string | Localized)[]
}

export interface ProjectLink {
  label: Localized
  href: string
}

export interface ProjectFact {
  label: Localized
  value: Localized
}

export interface ProjectGalleryImage {
  src: string
  caption: Localized
  alt: Localized
}

export interface Project {
  slug: string
  index: string
  name: string
  category: Localized
  role: Localized
  period: Localized
  status: Localized
  tagline: Localized
  summary: Localized
  /** Photo used on cards; when omitted a typographic cover is rendered. */
  cover?: string
  coverAlt?: Localized
  logo?: string
  accent: 'wine' | 'sage' | 'gold' | 'coral'
  featured?: boolean
  tags: string[]
  facts: ProjectFact[]
  problem?: Localized
  context?: Localized
  solution: Localized[]
  roleDetail: Localized
  contributions?: Localized[]
  features?: Localized[]
  steps?: ProjectStep[]
  tech?: ProjectTechGroup[]
  results?: Localized[]
  where?: { title: Localized; text: Localized }[]
  takeaway?: Localized
  quote?: Localized
  gallery: ProjectGalleryImage[]
  links?: ProjectLink[]
}

export const projects: Project[] = [
  {
    slug: 'agriflash',
    index: '01',
    name: 'AgriFlash',
    category: l('AgriTech', 'AgriTech'),
    role: l('Fondatrice & développeuse principale', 'Founder & lead developer'),
    period: l('2023 — aujourd’hui', '2023 — present'),
    status: l(
      'Plateforme en ligne, en développement et en validation commerciale',
      'Live platform, in development and commercial validation',
    ),
    tagline: l(
      'Relier producteurs et acheteurs pour mieux valoriser les récoltes.',
      'Connecting farmers and buyers to improve the value of harvests.',
    ),
    summary: l(
      'Une plateforme AgriTech pour connecter les producteurs aux acheteurs et réduire les pertes post-récolte.',
      'An AgriTech platform connecting farmers with buyers to reduce post-harvest losses.',
    ),
    cover: '/photos/pitch-agriflash.jpg',
    coverAlt: l('Gracia présente AgriFlash au micro', 'Gracia presents AgriFlash at the microphone'),
    logo: '/logos/agriflash-logo.png',
    accent: 'wine',
    featured: true,
    tags: ['React', 'Node.js', 'PostgreSQL', 'PWA'],
    facts: [
      { label: l('Mon rôle', 'My role'), value: l('Fondatrice, développeuse principale', 'Founder, lead developer') },
      { label: l('Période', 'Period'), value: l('2023 — aujourd’hui', '2023 — present') },
      {
        label: l('Cadre', 'Context'),
        value: l('TCC Hack & Defend, Startup Loop, NanaTech', 'TCC Hack & Defend, Startup Loop, NanaTech'),
      },
      {
        label: l('Statut', 'Status'),
        value: l('Plateforme en ligne, en développement', 'Live platform, in development'),
      },
      {
        label: l('Technologies', 'Technologies'),
        value: l('React, Node.js, Express, PostgreSQL', 'React, Node.js, Express, PostgreSQL'),
      },
    ],
    problem: l(
      'Les petits producteurs maraîchers perdent une partie de leurs récoltes faute d’acheteurs trouvés à temps. Les produits périssables se détériorent, et avec eux une partie des revenus des familles.',
      'Smallholder vegetable farmers lose part of their harvest because they cannot find buyers in time. Perishable produce spoils, and with it part of the family income.',
    ),
    solution: [
      l(
        'Plateforme web progressive (PWA) avec authentification.',
        'Progressive web application (PWA) with authentication.',
      ),
      l(
        'Côté producteur : publication d’un surplus en moins d’une minute (produit, quantité, localisation, urgence).',
        'Farmer side: post a surplus in under a minute (product, quantity, location, urgency).',
      ),
      l(
        'Côté acheteur : consultation des offres et publication de besoins.',
        'Buyer side: browse listings and post needs.',
      ),
    ],
    roleDetail: l(
      'Fondatrice et développeuse principale. Recherche terrain, conception, développement, pitch, réseaux sociaux et modèle économique.',
      'Founder and lead developer. Field research, design, development, pitching, social media and business model.',
    ),
    contributions: [
      l('Recherche terrain et écoute des producteurs', 'Field research and listening to producers'),
      l('Conception des parcours utilisateurs', 'Designing user journeys'),
      l('Développement du prototype, puis du MVP', 'Developing the prototype, then the MVP'),
      l('Pitch et présentations publiques', 'Pitching and public presentations'),
      l('Réseaux sociaux et modèle économique', 'Social media and business model'),
      l(
        'Justine (équipe NanaTech) a réalisé plus de trois entretiens téléphoniques de terrain avec des producteurs.',
        'Justine (NanaTech team) conducted more than three field phone interviews with producers.',
      ),
    ],
    features: [
      l('Publication d’un surplus en moins d’une minute', 'Posting a surplus in under a minute'),
      l('Consultation des offres et publication de besoins', 'Browsing listings and posting needs'),
      l(
        'Messagerie intégrée simulée : les échanges réels se font par WhatsApp',
        'Simulated integrated messaging: real exchanges happen via WhatsApp',
      ),
      l('Pensé pour le téléphone et les connexions faibles', 'Designed for phones and low-bandwidth connections'),
    ],
    steps: [
      {
        date: l('2023', '2023'),
        text: l(
          'Au CDEJ Béthel, je vois des tomates, piments et salades se perdre faute d’acheteurs.',
          'At CDEJ Béthel, I watch tomatoes, peppers and lettuce go to waste for lack of buyers.',
        ),
      },
      {
        date: l('4 juillet 2026', 'July 4, 2026'),
        text: l('1er prix au TCC Hack & Defend avec un prototype web.', '1st prize at TCC Hack & Defend with a web prototype.'),
      },
      {
        date: l('Août — octobre 2026', 'August — October 2026'),
        text: l('Programme Startup Loop · Innov’Up.', 'Startup Loop · Innov’Up programme.'),
      },
      {
        date: l('Septembre 2026', 'September 2026'),
        text: l('Sélection NanaTech, construction du MVP.', 'Selected for NanaTech, building the MVP.'),
      },
      {
        date: l('3 octobre 2026', 'October 3, 2026'),
        text: l('Module UX/UI NanaTech : parcours utilisateurs et architecture.', 'NanaTech UX/UI module: user journeys and architecture.'),
      },
    ],
    tech: [
      {
        label: l('Prototype', 'Prototype'),
        items: ['HTML', 'CSS', 'JavaScript', 'Leaflet.js', 'Chart.js', 'GitHub Pages'],
      },
      { label: l('MVP', 'MVP'), items: ['React', 'Node.js', 'Express', 'PostgreSQL'] },
      { label: l('Contraintes', 'Constraints'), items: ['Mobile-first', l('Connexions faibles', 'Low bandwidth')] },
    ],
    results: [
      l('1er prix au TCC Hack & Defend 2026 : 100 000 FCFA et accès à RodiumAI.', '1st prize at TCC Hack & Defend 2026: 100,000 FCFA and RodiumAI access.'),
      l('Sélectionnée pour NanaTech 2026 (Djanta Tech Hub, soutien de la GIZ).', 'Selected for NanaTech 2026 (Djanta Tech Hub, supported by GIZ).'),
      l('Startup Loop · Innov’Up 2026 : accompagnement de six mois.', 'Startup Loop · Innov’Up 2026: six months of support.'),
      l('Plateforme accessible sur agriflash-tg.com.', 'Platform available at agriflash-tg.com.'),
    ],
    where: [
      {
        title: l('Plateforme en ligne', 'Platform live'),
        text: l(
          'AgriFlash est accessible sur agriflash-tg.com : authentification, parcours producteur et acheteur, publication de surplus et de besoins, PWA.',
          'AgriFlash is online at agriflash-tg.com: authentication, farmer and buyer journeys, surplus and need posting, PWA.',
        ),
      },
      {
        title: l('Validation commerciale', 'Commercial validation'),
        text: l(
          'Entretiens terrain avec des producteurs maraîchers. Identification des premiers utilisateurs et ajustement du parcours.',
          'Field interviews with vegetable farmers. Identifying early users and adjusting the journey.',
        ),
      },
      {
        title: l('Développement continu', 'Ongoing development'),
        text: l(
          'Accompagnement Startup Loop · Innov’Up en cours. Prochaine étape : intégration du paiement et onboarding simplifié.',
          'Startup Loop · Innov’Up support in progress. Next step: payment integration and simplified onboarding.',
        ),
      },
    ],
    quote: l(
      'AgriFlash, ce n’est pas qu’une plateforme : c’est un pont entre ceux qui produisent et ceux qui ont besoin de se nourrir.',
      'AgriFlash is more than a platform: it is a bridge between those who grow food and those who need it.',
    ),
    gallery: [
      {
        src: '/photos/agriflash-site.jpg',
        caption: l('Plateforme AgriFlash · agriflash-tg.com', 'AgriFlash platform · agriflash-tg.com'),
        alt: l('Page d’accueil de la plateforme AgriFlash', 'AgriFlash platform home page'),
      },
      {
        src: '/photos/agriflash-explorer.jpg',
        caption: l('Explorateur d’offres · AgriFlash, parcours acheteur', 'Listings explorer · AgriFlash, buyer journey'),
        alt: l('Vue explorateur des offres AgriFlash sur carte', 'Listings explorer view on AgriFlash'),
      },
      {
        src: '/photos/tcc-cheque-vainqueur.jpg',
        caption: l('Vainqueure du TCC Hack & Defend · 4 juillet 2026', 'Winner of TCC Hack & Defend · July 4, 2026'),
        alt: l('Gracia reçoit le chèque de vainqueur du TCC Hack & Defend', 'Gracia receives the winner’s cheque at TCC Hack & Defend'),
      },
      {
        src: '/photos/tcc-pitch.jpg',
        caption: l('Pitch devant le jury · TCC Hack & Defend 2026', 'Pitching to the jury · TCC Hack & Defend 2026'),
        alt: l('Gracia présente AgriFlash devant le jury', 'Gracia pitches AgriFlash to the jury'),
      },
      {
        src: '/photos/atelier-tableau.jpg',
        caption: l(
          'Module UX/UI : parcours utilisateurs et architecture · NanaTech, 3 octobre 2026',
          'UX/UI module: user journeys and architecture · NanaTech, October 3, 2026',
        ),
        alt: l('Gracia écrit le parcours utilisateur d’AgriFlash au tableau', 'Gracia maps the AgriFlash user journey on a whiteboard'),
      },
    ],
    links: [{ label: l('Voir la solution', 'See the solution'), href: 'https://agriflash-tg.com' }],
  },
  {
    slug: 'handoo',
    index: '02',
    name: 'HANDOO',
    category: l('Services', 'Services'),
    role: l('Responsable technique', 'Technical lead'),
    period: l('2025 — 2026', '2025 — 2026'),
    status: l('Conception terminée, développement en cours', 'Design complete, development in progress'),
    tagline: l(
      'Rapprocher clients et artisans locaux grâce au mobile.',
      'Bringing customers and local artisans together through mobile.',
    ),
    summary: l(
      'Une application mobile pour trouver rapidement un artisan qualifié près de chez soi : plombier, électricien, menuisier…',
      'A mobile app to quickly find a qualified artisan nearby: plumber, electrician, carpenter…',
    ),
    accent: 'sage',
    tags: ['Flutter', 'Dart', 'Firebase', 'NestJS'],
    facts: [
      { label: l('Mon rôle', 'My role'), value: l('Responsable technique', 'Technical lead') },
      { label: l('Période', 'Period'), value: l('2025 — 2026', '2025 — 2026') },
      {
        label: l('Cadre', 'Context'),
        value: l('Projet PPE, iPNet Institute of Technology', 'Team project, iPNet Institute of Technology'),
      },
      {
        label: l('Statut', 'Status'),
        value: l('Conception terminée, développement en cours', 'Design complete, development in progress'),
      },
      { label: l('Outils', 'Tools'), value: l('Flutter, Dart, Firebase, UML, Merise', 'Flutter, Dart, Firebase, UML, Merise') },
    ],
    problem: l(
      'À Lomé, trouver un artisan pour une panne ou une fuite passe encore par le bouche-à-oreille, des appels au hasard ou des groupes WhatsApp. On perd du temps, sans garantie de qualité, et les bons artisans restent peu visibles.',
      'In Lomé, finding an artisan for a breakdown or a leak still relies on word of mouth, random phone calls or WhatsApp groups. It wastes time, quality is not guaranteed, and good artisans remain hard to find.',
    ),
    solution: [
      l('Le client publie une demande géolocalisée, immédiate ou programmée.', 'Clients post a geolocated request, immediate or scheduled.'),
      l('Les artisans proches et disponibles la reçoivent et l’acceptent.', 'Nearby available artisans receive and accept it.'),
      l('Suivi de l’intervention, paiement par Mobile Money.', 'Job tracking and Mobile Money payment.'),
      l(
        'Notes et avis après le service, validation des artisans par l’administration.',
        'Ratings and reviews after the job; artisans are vetted by an admin.',
      ),
    ],
    roleDetail: l(
      'Responsable technique d’une équipe de trois étudiants, sous l’encadrement de M. Dodji EDOU : coordination technique, architecture de l’application et modélisation UML/Merise.',
      'Technical lead of a three-student team, supervised by Mr. Dodji EDOU: technical coordination, app architecture and UML/Merise modelling.',
    ),
    contributions: [
      l('Coordination technique de l’équipe', 'Technical coordination of the team'),
      l('Architecture de l’application', 'Application architecture'),
      l('Modélisation UML et Merise', 'UML and Merise modelling'),
      l('Cahier des charges et analyse fonctionnelle', 'Specifications and functional analysis'),
    ],
    tech: [
      { label: l('Application', 'Application'), items: ['Flutter', 'Dart'] },
      { label: l('Back-end', 'Back end'), items: ['Firebase', 'NestJS'] },
      { label: l('Conception', 'Design'), items: ['UML', 'Merise'] },
    ],
    gallery: [],
  },
  {
    slug: 'ecocomfort',
    index: '03',
    name: 'EcoComfort',
    category: l('Santé', 'Health'),
    role: l('Fondatrice & coordination', 'Founder & coordination'),
    period: l('2026 — aujourd’hui', '2026 — present'),
    status: l('Prototypes, recherche de financement', 'Prototypes, seeking funding'),
    tagline: l(
      'Des protections hygiéniques lavables pensées avec des matériaux réutilisés.',
      'Reusable sanitary pads designed with repurposed materials.',
    ),
    summary: l(
      'Des serviettes hygiéniques lavables, fabriquées localement à partir de matériaux recyclés, pour lutter contre la précarité menstruelle.',
      'Washable sanitary pads, made locally from recycled materials, to fight period poverty.',
    ),
    accent: 'gold',
    tags: ['Entrepreneuriat social', 'Prototypes', 'Matériaux recyclés'],
    facts: [
      { label: l('Mon rôle', 'My role'), value: l('Fondatrice, coordination', 'Founder, coordination') },
      { label: l('Période', 'Period'), value: l('2026 — aujourd’hui', '2026 — present') },
      {
        label: l('Cadre', 'Context'),
        value: l('Prix des Jeunes Entrepreneurs, URBIS Foundation', 'URBIS Foundation Young Entrepreneurs Award'),
      },
      {
        label: l('Statut', 'Status'),
        value: l('Prototypes, recherche de financement', 'Prototypes, seeking funding'),
      },
    ],
    problem: l(
      'Au Togo, beaucoup de jeunes filles et de femmes, surtout élèves et étudiantes à revenus limités, n’ont pas un accès régulier à des protections hygiéniques abordables, sûres et écologiques. Les serviettes jetables coûtent cher chaque mois et polluent.',
      'In Togo, many girls and women, especially low-income students, lack regular access to affordable, safe and eco-friendly sanitary products. Disposable pads are a heavy monthly cost and a source of plastic pollution.',
    ),
    solution: [
      l(
        'Une serviette lavable en trois couches : imperméable (sachets plastiques recyclés et désinfectés), absorbante (chutes de tissu de tailleurs locaux), douce (coton).',
        'A three-layer washable pad: waterproof (recycled, disinfected plastic bags), absorbent (fabric offcuts from local tailors), soft (cotton).',
      ),
      l('Un kit complet : plusieurs serviettes, une pochette, un guide d’utilisation.', 'A complete kit: several pads, a pouch and a user guide.'),
      l('Des conseils sur l’hygiène et la santé menstruelle.', 'Guidance on menstrual hygiene and health.'),
    ],
    roleDetail: l(
      'Fondatrice. J’ai coordonné une première équipe de six personnes : conception du produit, approvisionnement, communication et supervision de l’atelier. Une nouvelle équipe se constitue.',
      'Founder. I led a six-person team across product design, sourcing, communications and workshop supervision. A new team is now forming.',
    ),
    contributions: [
      l('Conception du produit', 'Product design'),
      l('Approvisionnement en matériaux', 'Sourcing materials'),
      l('Communication', 'Communications'),
      l('Supervision de l’atelier', 'Workshop supervision'),
    ],
    results: [
      l('Cinq prototypes fonctionnels réalisés avec des moyens limités.', 'Five working prototypes built with limited means.'),
      l('Top 20 du Prix des Jeunes Entrepreneurs de l’URBIS Foundation (2026).', 'Top 20, URBIS Foundation Young Entrepreneurs Award (2026).'),
      l(
        'Rencontre avec l’équipe d’URBIS Foundation, qui souhaite accompagner le projet.',
        'Meeting with the URBIS Foundation team, who want to support the project.',
      ),
      l('Prochain besoin : une machine à coudre performante.', 'Next need: a reliable sewing machine.'),
    ],
    quote: l(
      'Aucune fille ne devrait manquer l’école à cause de ses règles.',
      'No girl should miss school because of her period.',
    ),
    gallery: [],
  },
  {
    slug: 'acadpro',
    index: '04',
    name: 'AcadPro',
    category: l('Éducation', 'Education'),
    role: l('Communication & prospection', 'Communications & outreach'),
    period: l('Septembre 2026 — aujourd’hui', 'September 2026 — present'),
    status: l('Campagne de prospection en cours', 'Outreach campaign in progress'),
    tagline: l('Prospection auprès de plus de 60 établissements privés.', 'Outreach to more than 60 private schools.'),
    summary: l(
      'Une solution web de gestion scolaire pour les écoles privées. Mon rôle : la faire connaître et décrocher des rendez-vous.',
      'A web-based school management solution for private schools. My role: getting the word out and booking demos.',
    ),
    accent: 'coral',
    tags: ['Gestion scolaire', 'Prospection', 'Communication'],
    facts: [
      { label: l('Mon rôle', 'My role'), value: l('Communication & prospection', 'Communications & outreach') },
      { label: l('Période', 'Period'), value: l('Septembre 2026 — aujourd’hui', 'September 2026 — present') },
      {
        label: l('Cadre', 'Context'),
        value: l('Projet encadré par M. Dodji EDOU', 'Supervised by Mr. Dodji EDOU'),
      },
      {
        label: l('Statut', 'Status'),
        value: l('Campagne de prospection en cours', 'Outreach campaign in progress'),
      },
      { label: l('Outils', 'Tools'), value: l('Google Sheets, mailing, téléphone', 'Google Sheets, email, phone') },
    ],
    context: l(
      'AcadPro centralise la gestion d’une école : inscriptions et admissions, suivi des élèves et des enseignants, notes et bulletins, présences, emplois du temps, paiements et communication avec les parents. Le projet est encadré par M. Dodji EDOU.',
      'AcadPro brings school management into one place: enrollment and admissions, student and teacher records, grades and report cards, attendance, timetables, fees and communication with parents. The project is supervised by Mr. Dodji EDOU.',
    ),
    solution: [],
    roleDetail: l(
      'Chargée de communication et de prospection auprès des écoles privées de Lomé.',
      'In charge of communications and outreach to private schools in Lomé.',
    ),
    contributions: [
      l(
        'Une base de plus de 60 écoles privées de Lomé, partagée avec l’équipe.',
        'Built a database of more than 60 private schools in Lomé, shared with the team.',
      ),
      l(
        'Une stratégie en deux temps : un mail d’abord, puis un appel pour les écoles dont nous n’avons que le numéro.',
        'A two-step approach: email first, then a phone call for schools we only had a number for.',
      ),
      l('Les mails-types, validés par l’encadrant le 18 septembre 2026.', 'Email templates, approved by the supervisor on September 18, 2026.'),
      l('Le lancement de la campagne le 18 septembre 2026, à la rentrée scolaire.', 'Launched the campaign on September 18, 2026, at the start of the school year.'),
      l('La présentation de la solution aux écoles intéressées.', 'Presenting the solution to interested schools.'),
    ],
    tech: [{ label: l('Outils', 'Tools'), items: ['Google Sheets', l('Mailing', 'Email'), l('Téléphone', 'Phone')] }],
    takeaway: l(
      'Un bon produit ne suffit pas : il faut savoir le présenter simplement, au bon moment et à la bonne personne. Le premier mail n’a qu’un objectif : obtenir un rendez-vous de démonstration.',
      'A good product is not enough: you have to present it simply, at the right time, to the right person. The first email has a single goal: booking a demo.',
    ),
    gallery: [],
  },
]

export function getProject(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug)
}
