// Curio Lab content. Disciplines are the big nodes; concepts are the bridges between them.
// Each concept lists the disciplines it links ("links") and where I learned or used it ("uses").

export const lab = {
  kicker: { en: 'Curio Lab', fr: 'Curio Lab' },
  title: { en: 'Explore the connections between disciplines', fr: 'Explorez les liens entre les disciplines' },
  intro: {
    en: 'My path went from physics to actuarial science and data. Along the way I noticed that the same ideas keep coming back in very different fields. Click a discipline or a concept to see how they connect, and where I met them.',
    fr: "Mon parcours m'a mené de la physique à l'actuariat et aux données. En chemin, j'ai remarqué que les mêmes idées reviennent dans des domaines très différents. Cliquez sur une discipline ou un concept pour voir comment ils se relient, et où je les ai rencontrés.",
  },
  quote: {
    en: 'Knowledge grows when it is explored, understood and shared.',
    fr: 'La connaissance grandit quand on l’explore, la comprend et la partage.',
  },
  hint: { en: 'Click or tap a node', fr: 'Cliquez ou touchez un nœud' },
  surprise: { en: 'Surprise me', fr: 'Surprenez-moi' },
  reset: { en: 'Show everything', fr: 'Tout afficher' },
  back: { en: 'Back to CV', fr: 'Retour au CV' },
  open: { en: 'Curio Lab', fr: 'Curio Lab' },
  disciplinesLabel: { en: 'Disciplines', fr: 'Disciplines' },
  conceptsLabel: { en: 'Concepts in this discipline', fr: 'Concepts de cette discipline' },
  bridges: { en: 'Bridges', fr: 'Relie' },
  bridgesSuffix: { en: 'disciplines', fr: 'disciplines' },
  whereTitle: { en: 'Where I met it', fr: 'Où je l’ai rencontré' },
  teaserTitle: {
    en: 'Curious how physics leads to insurance, and what I built along the way?',
    fr: "Curieux de savoir comment la physique mène à l'assurance, et ce que j'ai construit en chemin ?",
  },
  teaserBody: {
    en: 'Open the Curio Lab: an interactive map of the ideas that connect my disciplines, and of the personal projects they led to.',
    fr: 'Ouvrez le Curio Lab : une carte interactive des idées qui relient mes disciplines, et des projets personnels qui en sont nés.',
  },
  teaserCta: { en: 'Enter the Lab', fr: 'Entrer dans le Lab' },
  projectsKicker: { en: 'What I built with it', fr: "Ce que j'en ai fait" },
  projectsTitle: { en: 'Projects', fr: 'Projets' },
  projectsLabel: { en: 'Related projects', fr: 'Projets liés' },
  projectDisciplines: { en: 'Draws on', fr: 'Fait appel à' },
};

export const disciplines = [
  {
    id: 'physics',
    icon: 'physics',
    color: '#3ee0f5',
    name: { en: 'Physics', fr: 'Physique' },
    tagline: { en: 'Understanding nature', fr: 'Comprendre la nature' },
    description: {
      en: 'Where it all started: a bachelor and a master in Geneva, a thesis on gravitational waves and a semester of string theory in Toronto. Physics taught me to model reality with as few assumptions as possible.',
      fr: "Là où tout a commencé : un bachelor et un master à Genève, un mémoire sur les ondes gravitationnelles et un semestre de théorie des cordes à Toronto. La physique m'a appris à modéliser la réalité avec le moins d'hypothèses possible.",
    },
  },
  {
    id: 'math',
    icon: 'math',
    color: '#8b7bff',
    name: { en: 'Mathematics', fr: 'Mathématiques' },
    tagline: { en: 'Understanding structures', fr: 'Comprendre les structures' },
    description: {
      en: 'The common language of every other discipline here, sharpened in preparatory classes (MP) and used every day since.',
      fr: 'Le langage commun de toutes les autres disciplines ici, affûté en classes préparatoires (MP) et utilisé chaque jour depuis.',
    },
  },
  {
    id: 'stats',
    icon: 'stats',
    color: '#fbbf24',
    name: { en: 'Statistics', fr: 'Statistiques' },
    tagline: { en: 'Understanding uncertainty', fr: "Comprendre l'incertitude" },
    description: {
      en: 'How to reason when you do not know for sure: estimating, testing, forecasting and learning from data.',
      fr: "Comment raisonner quand on n'est pas sûr : estimer, tester, prévoir et apprendre à partir des données.",
    },
  },
  {
    id: 'actuarial',
    icon: 'actuarial',
    color: '#34d399',
    name: { en: 'Actuarial science', fr: 'Actuariat' },
    tagline: { en: 'Understanding risk', fr: 'Comprendre le risque' },
    description: {
      en: 'My profession since 2019: putting a price on long-term risk, projecting life and savings portfolios and helping management decide.',
      fr: 'Mon métier depuis 2019 : donner un prix au risque de long terme, projeter des portefeuilles vie et épargne et aider la direction à décider.',
    },
  },
  {
    id: 'code',
    icon: 'code',
    color: '#60a5fa',
    name: { en: 'Code & data', fr: 'Code & données' },
    tagline: { en: 'Making ideas run', fr: 'Faire tourner les idées' },
    description: {
      en: 'Python, Spark and Azure Databricks at work; React and React Native for my own projects. Code is how a model leaves the notebook and becomes useful.',
      fr: "Python, Spark et Azure Databricks au travail ; React et React Native pour mes projets. Le code, c'est ce qui fait sortir un modèle du carnet pour le rendre utile.",
    },
  },
  {
    id: 'electronics',
    icon: 'electronics',
    color: '#fb923c',
    name: { en: 'Electronics', fr: 'Électronique' },
    tagline: { en: 'Building real things', fr: 'Construire du concret' },
    description: {
      en: 'A hobby that brings physics back to the workbench: designing PCBs and building DIY sensors such as a humidity detector.',
      fr: "Un loisir qui ramène la physique sur l'établi : concevoir des circuits imprimés et fabriquer des capteurs maison, comme un détecteur d'humidité.",
    },
  },
  {
    id: 'sharing',
    icon: 'sharing',
    color: '#f472b6',
    name: { en: 'Sharing', fr: 'Transmettre' },
    tagline: { en: 'Making it accessible', fr: 'Rendre accessible' },
    description: {
      en: 'Learning is only half of it. Teaching assistant, tutor, author of my team’s Spark documentation and now creator of Curio Snack: explaining is how I check that I truly understand.',
      fr: "Apprendre n'est que la moitié du chemin. Assistant d'enseignement, répétiteur, auteur de la documentation Spark de mon équipe et aujourd'hui créateur de Curio Snack : expliquer, c'est ma façon de vérifier que j'ai vraiment compris.",
    },
  },
];

export const concepts = [
  {
    id: 'probability',
    name: { en: 'Probability', fr: 'Probabilités' },
    links: ['math', 'stats', 'physics', 'actuarial'],
    summary: {
      en: 'The mathematics of chance. The same tools describe the motion of particles in a gas and the number of policyholders still alive in 30 years.',
      fr: "Les mathématiques du hasard. Les mêmes outils décrivent le mouvement des particules d'un gaz et le nombre d'assurés encore en vie dans 30 ans.",
    },
    uses: {
      en: ['Statistical and quantum physics in Geneva', 'Survival and lapse assumptions in life portfolio projections at Vaudoise', 'Foundations of the Machine Learning Specialization'],
      fr: ['Physique statistique et quantique à Genève', 'Hypothèses de survie et de rachat dans les projections de portefeuilles vie à la Vaudoise', 'Fondements de la Machine Learning Specialization'],
    },
  },
  {
    id: 'diffeq',
    name: { en: 'Differential equations', fr: 'Équations différentielles' },
    links: ['math', 'physics', 'actuarial', 'electronics'],
    summary: {
      en: 'Describing how something changes from one instant to the next. Waves obey them, so do capacitors charging, and so does the reserve of a life insurance contract (Thiele’s equation).',
      fr: "Décrire comment une chose évolue d'un instant à l'autre. Les ondes y obéissent, la charge d'un condensateur aussi, et la provision d'un contrat d'assurance vie également (équation de Thiele).",
    },
    uses: {
      en: ['Master thesis on gravitational waves', 'Life insurance reserves', 'Circuits in my electronics projects'],
      fr: ['Mémoire de master sur les ondes gravitationnelles', "Provisions mathématiques en assurance vie", 'Circuits de mes projets électroniques'],
    },
  },
  {
    id: 'modelling',
    name: { en: 'Modelling', fr: 'Modélisation' },
    links: ['physics', 'actuarial', 'math', 'code'],
    summary: {
      en: 'Simplifying reality without betraying it: choosing what matters, writing it down, then checking the model against the facts.',
      fr: "Simplifier la réalité sans la trahir : choisir ce qui compte, l'écrire, puis confronter le modèle aux faits.",
    },
    uses: {
      en: ['Python tool based on a generalised life insurance model (HEC thesis)', 'Production models projecting life and savings portfolios', 'Every physics problem ever'],
      fr: ["Outil Python fondé sur un modèle généralisé d'assurance vie (mémoire HEC)", 'Modèles en production projetant les portefeuilles vie et épargne', 'Chaque problème de physique'],
    },
  },
  {
    id: 'scenarios',
    name: { en: 'Simulation & scenarios', fr: 'Simulation & scénarios' },
    links: ['stats', 'actuarial', 'code', 'physics'],
    summary: {
      en: 'When an equation has no neat answer, you let the computer play out many possible futures and look at the spread of outcomes.',
      fr: "Quand une équation n'a pas de solution simple, on laisse l'ordinateur jouer de nombreux futurs possibles et on regarde la dispersion des résultats.",
    },
    uses: {
      en: ['Impact analyses across market scenarios and product parameters at Vaudoise', 'Calculation and simulation tools in Python for the actuarial team'],
      fr: ["Analyses d'impact selon les scénarios de marché et les paramètres produit à la Vaudoise", "Outils de calcul et de simulation en Python pour l'équipe actuarielle"],
    },
  },
  {
    id: 'discounting',
    name: { en: 'Time value of money', fr: "Valeur temps de l'argent" },
    links: ['actuarial', 'math', 'code'],
    summary: {
      en: 'One franc today is worth more than one franc in ten years. Discounting turns future cash flows into a single present value, the core of pricing and profitability.',
      fr: "Un franc aujourd'hui vaut plus qu'un franc dans dix ans. L'actualisation ramène les flux futurs à une valeur présente, le cœur de la tarification et de la rentabilité.",
    },
    uses: {
      en: ['Pricing and profitability decisions for life products', 'Pension-fund benefit calculations at CPEG'],
      fr: ['Décisions de tarification et de rentabilité des produits vie', 'Calcul des prestations de la caisse de pension à la CPEG'],
    },
  },
  {
    id: 'ml',
    name: { en: 'Machine learning', fr: 'Machine learning' },
    links: ['stats', 'code', 'math'],
    summary: {
      en: 'Letting a model learn patterns from data instead of writing every rule by hand: statistics plus optimisation plus a lot of computing.',
      fr: "Laisser un modèle apprendre des régularités à partir des données plutôt que d'écrire chaque règle à la main : des statistiques, de l'optimisation et beaucoup de calcul.",
    },
    uses: {
      en: ['Machine Learning Specialization, Stanford / DeepLearning.AI (2024)', 'Forecasting work on portfolio data'],
      fr: ['Machine Learning Specialization, Stanford / DeepLearning.AI (2024)', 'Travaux de prévision sur les données de portefeuille'],
    },
  },
  {
    id: 'optimisation',
    name: { en: 'Optimisation', fr: 'Optimisation' },
    links: ['math', 'physics', 'code', 'stats'],
    summary: {
      en: 'Finding the best option under constraints. Nature does it (light takes the fastest path), and so does every machine learning algorithm through gradient descent.',
      fr: 'Trouver la meilleure option sous contraintes. La nature le fait (la lumière prend le chemin le plus rapide), et chaque algorithme de machine learning aussi, par descente de gradient.',
    },
    uses: {
      en: ['Principle of least action in theoretical physics', 'Gradient descent in the Machine Learning Specialization'],
      fr: ['Principe de moindre action en physique théorique', 'Descente de gradient dans la Machine Learning Specialization'],
    },
  },
  {
    id: 'bigdata',
    name: { en: 'Data at scale', fr: 'Données à grande échelle' },
    links: ['code', 'actuarial', 'stats'],
    summary: {
      en: 'When a portfolio no longer fits in a spreadsheet, you need distributed computing to keep models fast and reproducible.',
      fr: 'Quand un portefeuille ne tient plus dans un tableur, il faut du calcul distribué pour garder des modèles rapides et reproductibles.',
    },
    uses: {
      en: ['Migration of the modelling codebase to Azure Databricks', 'Analysis of about EUR 50 million of general expenses (2021–2024)'],
      fr: ['Migration du code de modélisation vers Azure Databricks', "Analyse d'environ 50 millions d'euros de frais généraux (2021–2024)"],
    },
  },
  {
    id: 'signals',
    name: { en: 'Waves & signals', fr: 'Ondes & signaux' },
    links: ['physics', 'electronics', 'math'],
    summary: {
      en: 'A gravitational wave and the voltage from a sensor are both signals: you describe them with frequencies (Fourier) and separate them from noise.',
      fr: "Une onde gravitationnelle et la tension d'un capteur sont toutes deux des signaux : on les décrit par leurs fréquences (Fourier) et on les sépare du bruit.",
    },
    uses: {
      en: ['Master thesis on gravitational waves', 'Reading sensors in my DIY electronics'],
      fr: ['Mémoire de master sur les ondes gravitationnelles', 'Lecture des capteurs de mes montages électroniques'],
    },
  },
  {
    id: 'measurement',
    name: { en: 'Measurement', fr: 'Mesure' },
    links: ['physics', 'electronics', 'stats', 'sharing'],
    summary: {
      en: 'Every number comes with an uncertainty. Knowing how much to trust a measurement is a skill shared by lab physicists, sensor builders and statisticians.',
      fr: "Chaque nombre a son incertitude. Savoir à quel point se fier à une mesure, c'est une compétence commune aux physiciens de laboratoire, aux bricoleurs de capteurs et aux statisticiens.",
    },
    uses: {
      en: ['Physics laboratories I supervised for biology students', 'Calibrating a DIY humidity detector'],
      fr: ["Travaux pratiques de physique que j'encadrais pour les étudiants en biologie", "Calibration d'un détecteur d'humidité maison"],
    },
  },
  {
    id: 'explaining',
    name: { en: 'Explaining simply', fr: 'Expliquer simplement' },
    links: ['sharing', 'physics', 'code', 'actuarial'],
    summary: {
      en: 'If I cannot explain it simply, I have not understood it yet. Turning a complex idea into two minutes of clear content is a discipline of its own.',
      fr: "Si je ne sais pas l'expliquer simplement, c'est que je ne l'ai pas encore compris. Transformer une idée complexe en deux minutes de contenu clair est une discipline à part entière.",
    },
    uses: {
      en: ['Curio Snack: daily two-minute science lessons and YouTube Shorts', 'Tutoring and teaching assistant roles', 'Spark and Databricks documentation for my team', 'Making cost allocation transparent for management'],
      fr: ['Curio Snack : leçons de science de deux minutes et YouTube Shorts', 'Répétiteur et assistant d’enseignement', "Documentation Spark et Databricks pour mon équipe", 'Rendre la répartition des coûts transparente pour la direction'],
    },
    link: { label: 'Curio Snack · YouTube', url: 'https://www.youtube.com/@CurioSnackOfficial' },
  },
];

// Projects: what I built with these ideas. "disciplines" links each project to the big nodes of the map.
export const projects = [
  {
    id: 'curio-snack',
    name: 'Curio Snack',
    type: { en: 'Mobile app & YouTube channel', fr: 'Application mobile & chaîne YouTube' },
    description: {
      en: 'A gamified micro-learning app: each day, a two-minute "snack" of science with three short cards, a quiz and a fun fact. 100 snacks across 8 themes, streaks, badges and spaced repetition. It comes with a YouTube Shorts channel that takes each topic further.',
      fr: "Une application de micro-apprentissage gamifiée : chaque jour, un « snack » de science de deux minutes avec trois cartes courtes, un quiz et un fun fact. 100 snacks dans 8 univers, séries, badges et révision espacée. Elle est accompagnée d'une chaîne YouTube Shorts qui approfondit chaque sujet.",
    },
    tags: ['React Native', 'Expo', 'Firebase', { en: 'Video production', fr: 'Production vidéo' }],
    links: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.curiosnack.app' },
      { label: 'YouTube', url: 'https://www.youtube.com/@CurioSnackOfficial' },
    ],
    qr: {
      src: 'curio-snack-qr.png',
      label: { en: 'Scan to get the app on Google Play', fr: "Scannez pour installer l'app sur Google Play" },
    },
    disciplines: ['sharing', 'code', 'physics'],
    accent: 'amber',
  },
  {
    id: 'electronics',
    name: { en: 'Electronics & making', fr: 'Électronique & making' },
    type: { en: 'Hardware', fr: 'Matériel' },
    description: {
      en: 'I design printed circuit boards and build DIY sensors, such as a humidity detector, going from schematic to soldered prototype.',
      fr: "Je conçois des circuits imprimés et je fabrique des capteurs maison, comme un détecteur d'humidité, du schéma jusqu'au prototype soudé.",
    },
    tags: [{ en: 'PCB design', fr: 'Conception de PCB' }, { en: 'Sensors', fr: 'Capteurs' }, 'DIY'],
    disciplines: ['electronics', 'physics', 'code'],
    accent: 'green',
  },
  {
    id: 'life-model',
    name: { en: 'Life insurance modelling tool', fr: "Outil de modélisation d'assurance vie" },
    type: { en: 'Master thesis, HEC Lausanne', fr: 'Mémoire de master, HEC Lausanne' },
    description: {
      en: 'A Python tool built on a generalised life insurance model, the starting point for the production models I develop today.',
      fr: "Un outil Python fondé sur un modèle généralisé d'assurance vie, point de départ des modèles que je développe aujourd'hui en production.",
    },
    tags: ['Python', { en: 'Actuarial science', fr: 'Actuariat' }],
    disciplines: ['actuarial', 'code', 'math'],
    accent: 'violet',
  },
];
