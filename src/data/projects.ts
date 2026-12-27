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
  accent: 'wine' | 'sage' | 'gold' | 'coral' | 'forest'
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
  lookingFor?: Localized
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
    role: l('Fondatrice et développeuse', 'Founder and developer'),
    period: l('Juin 2026 — aujourd’hui', 'June 2026 — present'),
    status: l(
      'MVP en ligne, à la recherche d’utilisateurs',
      'MVP live, looking for users',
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
    accent: 'forest',
    featured: true,
    tags: ['React', 'Node.js', 'PostgreSQL', 'PWA'],
    facts: [
      { label: l('Mon rôle', 'My role'), value: l('Fondatrice et développeuse', 'Founder and developer') },
      { label: l('Période', 'Period'), value: l('Juin 2026 — aujourd’hui', 'June 2026 — present') },
      {
        label: l('Cadre', 'Context'),
        value: l('TCC Hack & Defend, Startup Loop', 'TCC Hack & Defend, Startup Loop'),
      },
      {
        label: l('Statut', 'Status'),
        value: l('MVP en ligne, recherche d’utilisateurs', 'MVP live, looking for users'),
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
      'Fondatrice et développeuse. J’ai conçu et développé seule le prototype (HTML/CSS/JS), qui a remporté le TCC Hack & Defend 2026, puis construit le MVP (React, Node.js, Express, PostgreSQL) à partir d’octobre 2026, dans le cadre du NanaTech Summer Camp.',
      'Founder and developer. I designed and built the prototype (HTML/CSS/JS) on my own; it won TCC Hack & Defend 2026. I then built the MVP (React, Node.js, Express, PostgreSQL) from October 2026, as part of the NanaTech Summer Camp.',
    ),
    contributions: [
      l('Conception des parcours utilisateurs et du prototype (HTML/CSS/JS)', 'Designing user journeys and the prototype (HTML/CSS/JS)'),
      l('Prototype HTML/CSS/JS, lauréat du TCC Hack & Defend 2026', 'HTML/CSS/JS prototype, winner of TCC Hack & Defend 2026'),
      l(
        'Construction du MVP (React, Node.js, Express, PostgreSQL) à partir d’octobre 2026, dans le cadre du NanaTech Summer Camp',
        'Building the MVP (React, Node.js, Express, PostgreSQL) from October 2026, as part of the NanaTech Summer Camp',
      ),
      l('Authentification, publication de surplus et de besoins, PWA', 'Authentication, surplus and need posting, PWA'),
      l('Pitch, présentations publiques, réseaux sociaux et modèle économique', 'Pitching, public presentations, social media and business model'),
      l('Recherche terrain et écoute des producteurs', 'Field research and listening to producers'),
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
        date: l('Juin 2026', 'June 2026'),
        text: l(
          'Naissance d’AgriFlash : relier les petits producteurs et les acheteurs pour réduire les pertes après récolte. Je conçois le prototype en HTML, CSS et JavaScript.',
          'AgriFlash is born: connecting smallholder farmers and buyers to reduce post-harvest losses. I design the prototype in HTML, CSS and JavaScript.',
        ),
      },
      {
        date: l('4 juillet 2026', 'July 4, 2026'),
        text: l('1er prix au TCC Hack & Defend avec le prototype HTML/CSS/JS.', '1st prize at TCC Hack & Defend with the HTML/CSS/JS prototype.'),
      },
      {
        date: l('Août — octobre 2026', 'August — October 2026'),
        text: l('Programme Startup Loop · Innov’Up.', 'Startup Loop · Innov’Up programme.'),
      },
      {
        date: l('Octobre 2026', 'October 2026'),
        text: l(
          'NanaTech : construction du MVP (React, Node.js, Express, PostgreSQL) pendant la préincubation.',
          'NanaTech: building the MVP (React, Node.js, Express, PostgreSQL) during the pre-incubation.',
        ),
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
        caption: l('Atelier parcours utilisateurs · AgriFlash', 'User-journey workshop · AgriFlash'),
        alt: l('Gracia écrit le parcours utilisateur d’AgriFlash au tableau', 'Gracia maps the AgriFlash user journey on a whiteboard'),
      },
    ],
    lookingFor: l(
      'Nous cherchons nos premiers utilisateurs : producteurs et acheteurs au Togo.',
      'We are looking for our first users: farmers and buyers in Togo.',
    ),
    links: [{ label: l('Essayer AgriFlash', 'Try AgriFlash'), href: 'https://agriflash-tg.com' }],
  },
  {
    slug: 'handoo',
    index: '02',
    name: 'HANDOO',
    category: l('Services', 'Services'),
    role: l('Responsable technique', 'Technical lead'),
    period: l('2026', '2026'),
    status: l('Conception terminée, développement en cours', 'Design complete, development in progress'),
    tagline: l(
      'Rapprocher clients et artisans locaux grâce au mobile.',
      'Bringing customers and local artisans together through mobile.',
    ),
    summary: l(
      'Une application mobile pour trouver rapidement un artisan qualifié près de chez soi : plombier, électricien, menuisier…',
      'A mobile app to quickly find a qualified artisan nearby: plumber, electrician, carpenter…',
    ),
    accent: 'wine',
    tags: ['Flutter', 'Dart', 'Firebase', 'NestJS'],
    facts: [
      { label: l('Mon rôle', 'My role'), value: l('Responsable technique', 'Technical lead') },
      { label: l('Période', 'Period'), value: l('2026 — aujourd’hui', '2026 — present') },
      {
        label: l('Cadre', 'Context'),
        value: l('Projet professionnel étudiant (PPE), iPNet', 'Student professional project (PPE), iPNet'),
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
      'Responsable technique d’une équipe de trois étudiants, sous l’encadrement de M. Dodji EDOU. Coordination technique, architecture de l’application et modélisation UML/Merise.',
      'Technical lead of a three-student team, supervised by Mr. Dodji EDOU. Technical coordination, app architecture and UML/Merise modelling.',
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
    category: l('Entrepreneuriat social', 'Social entrepreneurship'),
    role: l('Fondatrice & coordinatrice', 'Founder & coordinator'),
    period: l('2026 — aujourd’hui', '2026 — present'),
    status: l('En production, premières ventes', 'In production, first sales'),
    tagline: l(
      'Des serviettes hygiéniques lavables et réutilisables, pour que plus de filles et de femmes aient accès à une protection abordable, sûre et durable.',
      'Washable, reusable sanitary pads so that more girls and women can access affordable, safe and sustainable protection.',
    ),
    summary: l(
      'Une entreprise sociale qui produit des serviettes hygiéniques lavables et réutilisables.',
      'A social enterprise producing washable, reusable sanitary pads.',
    ),
    accent: 'gold',
    tags: ['Entrepreneuriat social', 'Santé menstruelle', 'Ventes'],
    facts: [
      { label: l('Mon rôle', 'My role'), value: l('Fondatrice, coordinatrice', 'Founder, coordinator') },
      { label: l('Période', 'Period'), value: l('2026 — aujourd’hui', '2026 — present') },
      {
        label: l('Cadre', 'Context'),
        value: l('Prix des Jeunes Entrepreneurs, URBIS Foundation', 'URBIS Foundation Young Entrepreneurs Award'),
      },
      {
        label: l('Statut', 'Status'),
        value: l('En production, premières ventes', 'In production, first sales'),
      },
    ],
    problem: l(
      'Au Togo, beaucoup de jeunes filles et de femmes, surtout élèves et étudiantes, n’ont pas de revenus réguliers pour acheter des protections hygiéniques abordables et sûres. Les serviettes jetables coûtent cher chaque mois et polluent.',
      'In Togo, many girls and women, especially students, have no regular income to buy affordable, safe sanitary protection. Disposable pads are a heavy monthly cost and pollute.',
    ),
    solution: [
      l('Une serviette lavable et réutilisable, confortable.', 'A washable, reusable pad, comfortable to wear.'),
      l('Vendue en paquets, avec un emballage écologique.', 'Sold in packs, with eco-friendly packaging.'),
      l('Des conseils sur l’hygiène et la santé menstruelle.', 'Guidance on hygiene and menstrual health.'),
    ],
    roleDetail: l(
      'Fondatrice et coordinatrice. EcoComfort a son siège au centre Compassion, où je travaille avec les jeunes.',
      'Founder and coordinator. EcoComfort is based at the Compassion centre, where I work with young people.',
    ),
    results: [
      l('Les 30 paquets du premier lot ont tous été vendus (octobre 2026).', 'All 30 packs of the first batch were sold (October 2026).'),
      l('Un nouveau lot est en préparation.', 'A new batch is being prepared.'),
      l('Top 20 du Prix des Jeunes Entrepreneurs de l’URBIS Foundation (2026).', 'Top 20, URBIS Foundation Young Entrepreneurs Award (2026).'),
      l(
        'Rencontre avec l’équipe d’URBIS, qui a dit vouloir accompagner le projet.',
        'Meeting with the URBIS team, who said they want to support the project.',
      ),
      l('Prochain besoin : une machine à coudre performante.', 'Next need: a high-performance sewing machine.'),
    ],
    where: [
      {
        title: l('En production', 'In production'),
        text: l(
          'Les premières ventes ont démarré : les 30 paquets du premier lot ont été vendus en octobre 2026.',
          'First sales have started: all 30 packs of the first batch were sold in October 2026.',
        ),
      },
      {
        title: l('Nouveau lot', 'New batch'),
        text: l('Un nouveau lot est en préparation.', 'A new batch is being prepared.'),
      },
      {
        title: l('Accompagnement', 'Support'),
        text: l(
          'URBIS Foundation souhaite accompagner le projet.',
          'The URBIS Foundation wants to support the project.',
        ),
      },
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
