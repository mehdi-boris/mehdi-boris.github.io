// All site text, in both languages. Edit here to update the CV.
// A value { en, fr } is translated; a plain string is the same in both.

export const RESUME_URL = process.env.PUBLIC_URL + '/CV_Boris_Bouhali.pdf';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/mehdi-boris-bouhali-b71a58159/';

export const nav = [
  { id: 'about', label: { en: 'About', fr: 'Profil' } },
  { id: 'experience', label: { en: 'Experience', fr: 'Parcours' } },
  { id: 'projects', label: { en: 'Projects', fr: 'Projets' } },
  { id: 'education', label: { en: 'Education', fr: 'Formation' } },
  { id: 'skills', label: { en: 'Skills', fr: 'Compétences' } },
  { id: 'interests', label: { en: 'Interests', fr: 'Intérêts' } },
  { id: 'contact', label: { en: 'Contact', fr: 'Contact' } },
];

export const hero = {
  hello: { en: "Hi, I'm", fr: 'Bonjour, je suis' },
  name: 'Boris Bouhali',
  roles: {
    en: ['Life Actuary', 'Data & Quantitative Analyst', 'Python & Spark developer', 'Lifelong learner'],
    fr: ['Actuaire Vie', 'Analyste données & quantitatif', 'Développeur Python & Spark', 'Éternel apprenant'],
  },
  tagline: {
    en: 'I turn complex portfolio data into decisions for business and finance leaders, with production analytics in Python and Spark on Azure Databricks. Physicist by training, actuary by trade, and always learning something new.',
    fr: "Je transforme des données de portefeuille complexes en décisions pour les responsables métier et finance, avec des outils d'analyse en production en Python et Spark sur Azure Databricks. Physicien de formation, actuaire de métier, et toujours en train d'apprendre quelque chose de nouveau.",
  },
  cv: { en: 'Download my CV', fr: 'Télécharger mon CV' },
  contact: { en: 'Get in touch', fr: 'Me contacter' },
  location: { en: 'Lausanne (VD), Switzerland', fr: 'Lausanne (VD), Suisse' },
  stats: [
    { value: '7+', label: { en: 'years in actuarial analytics', fr: "ans d'analyse actuarielle" } },
    { value: '2', label: { en: 'M.Sc. degrees', fr: 'masters' } },
    { value: '3', label: { en: 'languages', fr: 'langues' } },
  ],
};

export const about = {
  title: { en: 'About', fr: 'Profil' },
  kicker: { en: 'Who I am', fr: 'Qui je suis' },
  paragraphs: {
    en: [
      'My path started in theoretical physics, from gravitational waves in Geneva to string theory in Toronto, and led me to actuarial science. Since 2019 I have been a life actuary at Vaudoise Assurances, where I build the models and analyses that product and finance teams use to price products and steer profitability.',
      'What drives me is learning. I moved our modelling codebase to Azure Databricks, completed the Stanford Machine Learning Specialization, and outside work I design electronic circuits and build Curio Snack, a micro-learning app about science.',
    ],
    fr: [
      "Mon parcours a commencé en physique théorique, des ondes gravitationnelles à Genève à la théorie des cordes à Toronto, puis m'a mené à l'actuariat. Depuis 2019, je suis actuaire vie à la Vaudoise Assurances : je construis les modèles et les analyses dont les équipes produit et finance se servent pour tarifer et piloter la rentabilité.",
      "Ce qui me motive, c'est apprendre. J'ai migré notre code de modélisation vers Azure Databricks, suivi la Machine Learning Specialization de Stanford et, en dehors du travail, je conçois des circuits électroniques et je développe Curio Snack, une application de micro-apprentissage scientifique.",
    ],
  },
};

export const experience = {
  title: { en: 'Experience', fr: 'Parcours' },
  kicker: { en: 'Where I have worked', fr: "Là où j'ai travaillé" },
  showDetails: { en: 'See details', fr: 'Voir les détails' },
  hideDetails: { en: 'Hide details', fr: 'Masquer les détails' },
  items: [
    {
      role: { en: 'Life Actuary – Analytics & Modelling', fr: 'Actuaire Vie – Analyse & Modélisation' },
      org: 'Vaudoise Assurances',
      place: { en: 'Lausanne, Switzerland', fr: 'Lausanne, Suisse' },
      date: { en: 'Feb 2019 – present', fr: "févr. 2019 – aujourd'hui" },
      current: true,
      bullets: {
        en: [
          'Build and maintain production Python models projecting life and savings portfolios, used by product and finance teams for pricing and profitability decisions.',
          'Analysed about EUR 50 million of general expenses (2021–2024): rebuilt the cost decomposition by cost centre and made the allocation logic transparent for management.',
          'Develop calculation and simulation tools in Python (portfolio control, user interfaces) for the actuarial team.',
          'Run impact analyses across market scenarios and product parameters to support pricing decisions.',
          "Migrated the modelling codebase to Azure Databricks; author the team's documentation on Spark and Databricks.",
          'Project-managed internal tools (Java, Python): scoping, specifications, test plans and delivery with product, IT and business teams.',
        ],
        fr: [
          "Développe et maintiens des modèles Python en production qui projettent les portefeuilles vie et épargne, utilisés par les équipes produit et finance pour les décisions de tarification et de rentabilité.",
          "Analysé environ 50 millions d'euros de frais généraux (2021–2024) : refonte de la décomposition des coûts par centre de coûts et clé de répartition rendue transparente pour la direction.",
          "Développe des outils de calcul et de simulation en Python (contrôle de portefeuille, interfaces utilisateur) pour l'équipe actuarielle.",
          "Réalise des analyses d'impact selon les scénarios de marché et les paramètres produit pour appuyer la tarification.",
          "Migré le code de modélisation vers Azure Databricks ; rédige la documentation de l'équipe sur Spark et Databricks.",
          'Gestion de projet d’outils internes (Java, Python) : cadrage, spécifications, plans de test et livraison avec les équipes produit, IT et métier.',
        ],
      },
      tags: ['Python', 'Spark', 'Azure Databricks', 'Java', 'SQL'],
    },
    {
      role: { en: 'Actuary – Pension Fund', fr: 'Actuaire – Caisse de pension' },
      org: 'CPEG',
      place: { en: 'Geneva, Switzerland', fr: 'Genève, Suisse' },
      date: { en: 'Jul 2018 – Sep 2018', fr: 'juil. 2018 – sept. 2018' },
      bullets: {
        en: ['Developed and tested an application computing pension-fund benefits (transfer, disability, projection).'],
        fr: ["Développement et test d'une application calculant les prestations de la caisse de pension (libre passage, invalidité, projection)."],
      },
    },
    {
      role: { en: 'Tutor', fr: 'Répétiteur' },
      org: 'TutorsPlus',
      place: { en: 'Geneva, Switzerland', fr: 'Genève, Suisse' },
      date: { en: 'Feb 2017 – Jul 2019', fr: 'févr. 2017 – juil. 2019' },
      bullets: {
        en: ['Tutor for international school students aged 4 to 18 (International Baccalaureate).'],
        fr: ['Cours de soutien pour des élèves d’écoles internationales de 4 à 18 ans (Baccalauréat International).'],
      },
    },
    {
      role: { en: 'Teaching Assistant', fr: 'Assistant d’enseignement' },
      org: { en: 'University of Geneva', fr: 'Université de Genève' },
      place: { en: 'Geneva, Switzerland', fr: 'Genève, Suisse' },
      date: { en: 'Sep 2014 – Jun 2016', fr: 'sept. 2014 – juin 2016' },
      bullets: {
        en: ['In charge of physics laboratories for biology undergraduates.'],
        fr: ['Responsable des travaux pratiques de physique pour les étudiants de biologie.'],
      },
    },
  ],
};

export const projects = {
  title: { en: 'Projects', fr: 'Projets' },
  kicker: { en: 'What I build in my spare time', fr: 'Ce que je construis à côté' },
  items: [
    {
      name: 'Curio Snack',
      type: { en: 'Mobile app & YouTube channel', fr: 'Application mobile & chaîne YouTube' },
      description: {
        en: 'A gamified micro-learning app: each day, a two-minute "snack" of science with three short cards, a quiz and a fun fact. 100 snacks across 8 themes, streaks, badges and spaced repetition. It comes with a YouTube Shorts channel that takes each topic further.',
        fr: "Une application de micro-apprentissage gamifiée : chaque jour, un « snack » de science de deux minutes avec trois cartes courtes, un quiz et un fun fact. 100 snacks dans 8 univers, séries, badges et révision espacée. Elle est accompagnée d'une chaîne YouTube Shorts qui approfondit chaque sujet.",
      },
      tags: ['React Native', 'Expo', 'Firebase', { en: 'Video production', fr: 'Production vidéo' }],
      links: [{ label: 'YouTube', url: 'https://www.youtube.com/@CurioSnackOfficial' }],
      accent: 'amber',
    },
    {
      name: { en: 'Electronics & making', fr: 'Électronique & making' },
      type: { en: 'Hardware', fr: 'Matériel' },
      description: {
        en: 'I design printed circuit boards and build DIY sensors, such as a humidity detector, going from schematic to soldered prototype.',
        fr: "Je conçois des circuits imprimés et je fabrique des capteurs maison, comme un détecteur d'humidité, du schéma jusqu'au prototype soudé.",
      },
      tags: [{ en: 'PCB design', fr: 'Conception de PCB' }, { en: 'Sensors', fr: 'Capteurs' }, 'DIY'],
      accent: 'green',
    },
    {
      name: { en: 'Life insurance modelling tool', fr: "Outil de modélisation d'assurance vie" },
      type: { en: 'Master thesis, HEC Lausanne', fr: 'Mémoire de master, HEC Lausanne' },
      description: {
        en: 'A Python tool built on a generalised life insurance model, the starting point for the production models I develop today.',
        fr: "Un outil Python fondé sur un modèle généralisé d'assurance vie, point de départ des modèles que je développe aujourd'hui en production.",
      },
      tags: ['Python', { en: 'Actuarial science', fr: 'Actuariat' }],
      accent: 'violet',
    },
    {
      name: { en: 'This website', fr: 'Ce site' },
      type: { en: 'Web', fr: 'Web' },
      description: {
        en: 'My online CV, built with React: bilingual, responsive, with a contact form.',
        fr: 'Mon CV en ligne, construit avec React : bilingue, responsive, avec un formulaire de contact.',
      },
      tags: ['React', 'CSS', 'EmailJS'],
      accent: 'cyan',
    },
  ],
};

export const education = {
  title: { en: 'Education', fr: 'Formation' },
  kicker: { en: 'From physics to actuarial science', fr: "De la physique à l'actuariat" },
  items: [
    {
      degree: { en: 'M.Sc. Actuarial Science', fr: 'Master en sciences actuarielles' },
      school: { en: 'HEC, University of Lausanne', fr: 'HEC, Université de Lausanne' },
      date: '2017 – 2019',
      note: {
        en: 'Thesis: Python tool based on a generalised life insurance model.',
        fr: "Mémoire : outil Python fondé sur un modèle généralisé d'assurance vie.",
      },
    },
    {
      degree: { en: 'M.Sc. Theoretical Physics', fr: 'Master en physique théorique' },
      school: { en: 'University of Geneva', fr: 'Université de Genève' },
      date: '2014 – 2016',
      note: {
        en: 'Thesis on the rotation of gravitational waves by intervening mass distributions. Exchange semester at the University of Toronto (string & quantum field theory).',
        fr: "Mémoire sur la rotation des ondes gravitationnelles par une distribution de masse. Semestre d'échange à l'Université de Toronto (théorie des cordes et théorie quantique des champs).",
      },
    },
    {
      degree: { en: 'B.Sc. Physics', fr: 'Bachelor en physique' },
      school: { en: 'University of Geneva', fr: 'Université de Genève' },
      date: '2012 – 2014',
    },
    {
      degree: { en: 'Preparatory classes for engineering schools (MP)', fr: 'Classes préparatoires aux grandes écoles (MP)' },
      school: { en: 'Lycée Vaugelas, Chambéry, France', fr: 'Lycée Vaugelas, Chambéry, France' },
      date: '2010 – 2012',
    },
  ],
};

export const skills = {
  title: { en: 'Skills', fr: 'Compétences' },
  kicker: { en: 'What I work with', fr: 'Mes outils' },
  groups: [
    {
      name: { en: 'Data & engineering', fr: 'Données & ingénierie' },
      items: ['Python', 'pandas', 'Spark', 'Azure Databricks', 'SQL', 'Git', 'pytest', 'Java'],
    },
    {
      name: { en: 'Analytics & modelling', fr: 'Analyse & modélisation' },
      items: [
        { en: 'Actuarial modelling', fr: 'Modélisation actuarielle' },
        'Machine learning',
        { en: 'Forecasting', fr: 'Prévision' },
        { en: 'Scenario analysis', fr: 'Analyse de scénarios' },
        { en: 'KPI design', fr: 'Conception de KPI' },
      ],
    },
    {
      name: { en: 'Business', fr: 'Métier' },
      items: [
        { en: 'Stakeholder reporting', fr: 'Reporting aux décideurs' },
        { en: 'Project management', fr: 'Gestion de projet' },
        { en: 'Technical specifications', fr: 'Spécifications techniques' },
      ],
    },
    {
      name: { en: 'Also', fr: 'Aussi' },
      items: ['Excel', 'VBA', 'LaTeX', 'React', 'React Native', 'C++'],
    },
  ],
  awardsTitle: { en: 'Certifications & awards', fr: 'Certifications & distinctions' },
  awards: [
    {
      icon: 'cert',
      title: 'Machine Learning Specialization',
      org: 'Stanford / DeepLearning.AI',
      date: '2024',
    },
    {
      icon: 'trophy',
      title: { en: 'First place, Business Game', fr: '1re place, Business Game' },
      org: 'SICPA',
      date: '2018',
    },
    {
      icon: 'radiation',
      title: { en: 'Radiation protection certificate', fr: 'Certificat de radioprotection' },
      org: { en: 'CHUV, Lausanne University Hospital', fr: 'CHUV, Centre hospitalier universitaire vaudois' },
    },
  ],
};

// "Beyond the ordinary": five worlds, laid out as an asymmetric (bento) grid.
// Each card has its own animation (see components/art and sections/Interests.js).
export const interests = {
  kicker: { en: 'Beyond the ordinary', fr: "Au-delà de l'ordinaire" },
  title: {
    en: 'Train the body. Explore the world. Understand the universe.',
    fr: "Entraîner le corps. Explorer le monde. Comprendre l'univers.",
  },
  items: [
    {
      id: 'calisthenics',
      name: 'Calisthenics',
      motto: { en: 'Discipline. Strength. Consistency.', fr: 'Discipline. Force. Constance.' },
      quote: {
        en: 'Pushing my limits, building strength and progressing through discipline.',
        fr: 'Repousser mes limites, développer ma force et progresser grâce à la discipline.',
      },
    },
    {
      id: 'science',
      name: { en: 'Science', fr: 'Science' },
      motto: { en: 'Question. Experiment. Understand.', fr: 'Questionner. Expérimenter. Comprendre.' },
      quote: {
        en: 'Exploring the mechanisms that govern our universe and understanding the phenomena around us.',
        fr: "Explorer les mécanismes qui gouvernent notre univers et comprendre les phénomènes qui nous entourent.",
      },
    },
    {
      id: 'learning',
      name: { en: 'Learning', fr: 'Apprendre' },
      motto: { en: 'Stay curious. Keep growing.', fr: 'Rester curieux. Continuer à grandir.' },
      quote: {
        en: 'Learning continuously, going deeper and sharing what I discover.',
        fr: 'Apprendre continuellement, approfondir mes connaissances et partager ce que je découvre.',
      },
      links: [
        { label: { en: 'Explore the Curio Lab', fr: 'Explorer le Curio Lab' }, url: '#/lab' },
        { label: 'Curio Snack', url: 'https://www.youtube.com/@CurioSnackOfficial', external: true },
      ],
    },
    {
      id: 'travel',
      name: { en: 'Travel', fr: 'Voyages' },
      motto: { en: 'Discover. Experience. Connect.', fr: 'Découvrir. Vivre. Relier.' },
      quote: {
        en: 'Discovering new cultures, exploring unknown places and broadening my view of the world.',
        fr: 'Découvrir de nouvelles cultures, explorer des endroits inconnus et élargir ma vision du monde.',
      },
    },
    {
      id: 'history',
      name: { en: 'History', fr: 'Histoire' },
      motto: { en: 'Remember. Analyse. Learn.', fr: 'Se souvenir. Analyser. Apprendre.' },
      quote: {
        en: 'Understanding the past to better read the present.',
        fr: 'Comprendre le passé pour mieux interpréter le présent.',
      },
    },
  ],
  philosophy: {
    kicker: { en: 'My personal philosophy', fr: 'Ma philosophie' },
    title: {
      en: 'A curious mind. A disciplined body. An open world.',
      fr: 'Un esprit curieux. Un corps discipliné. Un monde ouvert.',
    },
    body: {
      en: 'I believe that growth comes from curiosity, discipline and the willingness to explore what lies beyond what we already know.',
      fr: "Je crois que l'on grandit grâce à la curiosité, à la discipline et à l'envie d'explorer ce qui se trouve au-delà de ce que l'on sait déjà.",
    },
  },
};

export const contact = {
  title: { en: 'Get in touch', fr: 'Me contacter' },
  kicker: { en: 'Contact', fr: 'Contact' },
  intro: {
    en: "Open to new ideas, projects and conversations about data, science or anything else. Send me a message and I'll get back to you.",
    fr: "Ouvert aux nouvelles idées, aux projets et aux échanges sur les données, la science ou tout autre sujet. Écrivez-moi, je vous répondrai.",
  },
  fields: {
    name: { en: 'Name', fr: 'Nom' },
    email: { en: 'Email', fr: 'E-mail' },
    subject: { en: 'Subject', fr: 'Objet' },
    message: { en: 'Message', fr: 'Message' },
  },
  required: { en: 'Required', fr: 'Obligatoire' },
  send: { en: 'Send message', fr: 'Envoyer' },
  sending: { en: 'Sending…', fr: 'Envoi…' },
  sent: { en: 'Thank you, your message has been sent!', fr: 'Merci, votre message a bien été envoyé !' },
  error: {
    en: 'Sorry, the message could not be sent. Please try again or reach me on LinkedIn.',
    fr: "Désolé, le message n'a pas pu être envoyé. Réessayez ou contactez-moi sur LinkedIn.",
  },
  linkedin: { en: 'LinkedIn profile', fr: 'Profil LinkedIn' },
  cv: { en: 'CV (PDF)', fr: 'CV (PDF)' },
};

export const footer = {
  rights: { en: 'All rights reserved.', fr: 'Tous droits réservés.' },
};
