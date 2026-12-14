import { l } from '../lib/i18n'

export const profile = {
  firstName: 'Yayra',
  middleName: 'Gracia',
  lastName: 'KODZO',
  fullName: 'KODZO Yayra Gracia',
  displayName: 'Yayra Gracia KODZO',
  alias: 'Graa',
  motto: l('Développer. Entreprendre. Inspirer.', 'Develop. Build. Inspire.'),
  location: l('Lomé, Togo', 'Lomé, Togo'),
  email: 'kodzoyayragracia@gmail.com',
  linkedin: 'https://www.linkedin.com/in/yayra-gracia-kodzo-a776b9321',
  github: 'https://github.com/GraciaYayraKODZO',
  website: 'https://graciayayrakodzo.github.io',
  portrait: '/photos/portrait.jpg',
  portraitCutout: '/photos/portrait-cutout.webp',
  role: l('Étudiante en développement web & mobile', 'Web & mobile development student'),
  headline: l(
    'Fondatrice d’AgriFlash · Développeuse web & mobile',
    'Founder of AgriFlash · Web & mobile developer',
  ),
  availability: l(
    'Ouverte aux opportunités de stage, d’emploi, de bourses et de collaboration.',
    'Open to internships, jobs, scholarships and collaborations.',
  ),
  shortBio: l(
    'Étudiante en développement web et mobile, fondatrice d’AgriFlash et engagée dans plusieurs initiatives entrepreneuriales et communautaires.',
    'Web and mobile development student, founder of AgriFlash and involved in several entrepreneurial and community initiatives.',
  ),
  pillars: [
    {
      id: 'dev',
      title: l('Développement web & mobile', 'Web & mobile development'),
      text: l(
        'Des interfaces utiles, pensées pour de vrais usages, de vrais téléphones et de vraies contraintes de connexion.',
        'Useful interfaces designed for real usage, real phones and real connectivity constraints.',
      ),
    },
    {
      id: 'entre',
      title: l('Entrepreneuriat & innovation', 'Entrepreneurship & innovation'),
      text: l(
        'De l’idée au prototype, puis au terrain : AgriFlash et EcoComfort sont nés comme ça.',
        'From idea to prototype, then to the field: that is how AgriFlash and EcoComfort were born.',
      ),
    },
    {
      id: 'ia',
      title: l('Intelligence artificielle & technologies', 'AI & technologies'),
      text: l(
        'Comprendre les outils, les évaluer et les intégrer là où ils apportent vraiment quelque chose.',
        'Understanding tools, evaluating them and integrating them where they genuinely add value.',
      ),
    },
    {
      id: 'lead',
      title: l('Leadership & engagement', 'Leadership & commitment'),
      text: l(
        'MoNaJeL, English Action Club, SHIFT : prendre des responsabilités et faire grandir les autres.',
        'MoNaJeL, English Action Club, SHIFT: taking on responsibility and helping others grow.',
      ),
    },
    {
      id: 'edu',
      title: l('Éducation & transmission', 'Education & passing it on'),
      text: l(
        'Tutorat, animation de clubs, mentorat : transmettre fait partie du parcours, pas seulement du CV.',
        'Tutoring, running clubs, mentoring: passing knowledge on is part of the journey, not just the résumé.',
      ),
    },
  ],
  skills: {
    technical: [
      'HTML',
      'CSS',
      'JavaScript',
      'React / Vite',
      'Flutter / Dart',
      'Node.js',
      'Express',
      'PostgreSQL',
      'SQL',
      'Prisma ORM',
      'PHP',
      'Python',
      'Java',
    ],
    tools: [
      l('Git / GitHub', 'Git / GitHub'),
      l('Outils d’IA', 'AI tools'),
      l('Prompt engineering', 'Prompt engineering'),
      l('Analyse critique des résultats de l’IA', 'Critical analysis of AI output'),
    ],
    transversal: [
      l('Leadership et gestion de projets', 'Leadership and project management'),
      l('Entrepreneuriat et esprit d’initiative', 'Entrepreneurship and initiative'),
      l('Résolution de problèmes', 'Problem solving'),
      l('Communication et prise de parole en public', 'Communication and public speaking'),
      l('Travail en équipe et collaboration', 'Teamwork and collaboration'),
      l('Autonomie et adaptabilité', 'Autonomy and adaptability'),
      l('Mentorat et transmission des connaissances', 'Mentoring and knowledge sharing'),
    ],
  },
  languages: [
    { name: 'Français', level: l('langue maternelle', 'native language') },
    { name: 'Éwé', level: l('langue maternelle', 'native language') },
    { name: 'Anglais', level: 'B2' },
  ],
  interests: [
    l('Lecture', 'Reading'),
    l('Psychologie et comportements humains', 'Psychology and human behaviour'),
    l('Musique et chant', 'Music and singing'),
    l('Voyages et découverte', 'Travel and discovery'),
  ],
}
