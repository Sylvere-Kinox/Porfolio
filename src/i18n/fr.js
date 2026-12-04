// Contenu français. en.js a exactement la même forme.
// Un passage écrit [entre crochets] est à compléter : il s'affiche surligné
// et la petite barre « Brouillon » en bas de page compte ceux qui restent.

export default {
  meta: {
    title: 'Sylvère Kinox Kouffossi, IA et machine learning',
    away: 'Revenez, l’essaim vous attend',
  },

  ui: {
    nav: { about: 'À propos', projects: 'Projets', lab: 'Labo', journey: 'Parcours', certs: 'Certifications', contact: 'Contact' },
    menu: 'Menu', close: 'Fermer',
    theme: 'Couleurs', themeTitle: 'Choisir les couleurs', accent: 'Accent', mode: 'Fond',
    dark: 'Sombre', light: 'Clair',
    accents: { or: 'Or', corail: 'Corail', menthe: 'Menthe', lilas: 'Lilas', azur: 'Azur' },
    langSwitch: 'English', langSwitchLabel: 'Voir le site en anglais',
    available: 'Disponible pour un stage',
    seeProjects: 'Voir mes projets', contactMe: 'Me contacter',
    scrollHint: 'Défiler vers la suite',
    stackLabel: 'Les outils de mon parcours en IA',
    cursor: { see: 'voir', open: 'ouvrir', go: 'aller', click: 'cliquer', write: 'écrire', copy: 'copier', verify: 'vérifier', zoom: 'agrandir', draw: 'dessiner', read: 'lire', top: 'haut', home: 'accueil' },
    projectsTitle: 'Projets',
    projectsLede: 'Deux systèmes construits pour des problèmes d’ici. Chacun se teste directement sur la page.',
    problem: 'Le problème', how: 'Comment ça marche', status: 'Où en est le projet',
    expertiseTitle: ['Ce que', 'je fais'],
    journeyTitle: ['Mon', 'parcours'],
    journeyLede: 'De mes premières lignes de code à la recherche en IA, en quatre étapes.',
    communityTitle: 'Communauté', communityLede: 'Ce que j’apprends, je le remets en circulation.',
    quoteLabel: 'Recommandation',
    readJournal: 'Lire le journal sur GitHub', pages: 'pages',
    copy: 'Copier l’adresse', copied: 'Adresse copiée', copyFail: 'Copie refusée, sélectionnez l’adresse',
    localTime: 'Cotonou, Bénin, il est', colophon: 'Site écrit en React, animations codées à la main.', backTop: 'Revenir en haut',
    draft: (n) => `Brouillon : ${n} information${n > 1 ? 's' : ''} à compléter`,
    loader: 'Chargement',
    space: {
      explore: 'Explorer mon univers', projects: 'Voir mes projets',
      tour: 'Visite guidée', stopTour: 'Arrêter la visite',
      overview: 'Vue d’ensemble', zoomIn: 'Rapprocher', zoomOut: 'Éloigner',
      hint: 'Glissez pour naviguer. Cliquez sur une étoile.',
      hintTouch: 'Glissez pour naviguer. Touchez une étoile.',
      open: 'Ouvrir la section', linked: 'Reliée à', close: 'Fermer',
      constellations: 'Constellations', mapLabel: 'Carte de mon parcours : choisissez une étoile',
      next: 'Étoile suivante',
    },
  },

  profile: {
    name: ['Sylvère', 'Kinox', 'Kouffossi'],
    role: 'Ingénieur IA et machine learning en formation',
    school: 'IFRI, Université d’Abomey-Calavi, Bénin',
    thesis: 'J’apprends aux machines à lire des dossiers d’appel d’offres interminables, à flairer une arnaque Mobile Money et à trouver le bon chemin quand il en existe des milliers.',
    photoAlt: 'Portrait de Sylvère Kinox Kouffossi',
  },

  roles: ['Ingénieur IA', 'Traitement du langage', 'Cybersécurité', 'Optimisation'],

  verbs: ['Lire', 'Protéger', 'Optimiser', 'Apprendre'],
  verbsLabel: 'Ce qui me guide',
  verbsCaption: 'Lire des documents réels. Protéger des comptes Mobile Money. Optimiser quand les possibilités se comptent par milliers. Apprendre en écrivant.',

  about: {
    title: 'Moi, c’est Sylvère.',
    paragraphs: [
      'Je suis en troisième année d’intelligence artificielle à l’IFRI, et je mène une licence d’anglais en parallèle. Deux cursus, une seule obsession : comprendre comment une chose marche, puis la faire marcher mieux.',
      'Cette année, c’est l’optimisation qui m’a accroché. Optimisation stochastique, programmation dynamique, heuristiques et techniques de recherche : j’aime les problèmes où la solution parfaite est hors de portée et où il faut être malin. Le labo plus bas sur cette page, je l’ai codé à la main.',
      'Je construis pour des problèmes d’ici. Des dossiers d’appel d’offres que personne n’a le temps de lire. Des arnaques qui vident des comptes Mobile Money. Et j’écris tout ce que j’apprends : 87 pages rien que pour l’école d’été EEML 2026.',
    ],
    facts: [
      ['Basé à', 'Cotonou, Bénin'],
      ['Langues', 'Français, anglais B2+'],
      ['Langages', 'Python, C++, Java, SQL'],
      ['Diplôme', 'Prévu en 2027'],
      ['Statut', 'Ouvert aux stages et collaborations'],
    ],
  },

  expertise: [
    { title: 'Langage et documents', text: 'Faire parler des documents réels : scans de travers, PDF de cent pages, formulaires administratifs. Du pixel au champ structuré.', tags: ['OCR', 'NLP', 'LLM (Qwen)', 'Extraction d’information', 'Prompt engineering'] },
    { title: 'IA pour la cybersécurité', text: 'Repérer l’hameçonnage, les faux comptes et les arnaques Mobile Money, puis l’expliquer clairement à ceux qu’on protège.', tags: ['Classification', 'OSINT', 'Analyse de messages', 'Linux', 'Architecture sécurisée'] },
    { title: 'Optimisation et recherche', text: 'Trouver une très bonne solution quand l’espace des possibles est immense et que la solution parfaite est hors de portée.', tags: ['Optimisation stochastique', 'Programmation dynamique', 'Métaheuristiques', 'A* et heuristiques', 'Essaims particulaires'] },
  ],

  projects: [
    {
      id: 'dao',
      name: 'DAO Assistant',
      tagline: 'Un dossier d’appel d’offres lu, résumé et évalué avant que le café refroidisse.',
      facts: [['Domaine', 'NLP, LLM, intelligence documentaire'], ['Format', 'Projet solo de R&D, depuis 2026'], ['Mon rôle', 'Seul développeur du projet']],
      problem: [
        'Répondre à un marché public commence par la lecture d’un DAO : des dizaines de pages, souvent scannées, où les informations décisives sont dispersées. Date limite, garantie de soumission, pièces administratives, références exigées.',
        'Une petite entreprise y passe des heures, pour découvrir parfois à la dernière page qu’elle n’était pas éligible. Chaque dossier mal trié est du temps perdu ou une opportunité manquée.',
      ],
      steps: [
        ['Lecture', 'Le dossier est ingéré tel quel, PDF natif ou scan. L’OCR reconstitue le texte et la structure.'],
        ['Découpage', 'Le texte est segmenté par sections pour rester dans la fenêtre de contexte du modèle.'],
        ['Extraction', 'Qwen, guidé par des prompts structurés, repère les exigences, les montants et les échéances.'],
        ['Synthèse', 'Les informations sont rassemblées dans une fiche courte, toujours dans le même ordre.'],
        ['Décision', 'Le système confronte les exigences au profil de l’entreprise et propose un Go, un No-Go ou un Go sous réserve.'],
      ],
      outcomes: [['Objectif', 'Une décision Go ou No-Go en moins de 2 minutes'], ['Gain visé', 'Moins de lecture manuelle, des analyses plus régulières'], ['État', 'Prototype fonctionnel, développé seul']],
      stack: ['Python', 'Qwen', 'OCR', 'NLP', 'Prompt engineering', 'Aide à la décision'],
      learned: 'Le plus dur n’est pas de faire répondre un LLM, c’est de le faire répondre pareil deux fois. J’ai appris à contraindre les sorties et à vérifier chaque champ extrait contre le texte source.',
    },
    {
      id: 'sentinelle',
      name: 'Sentinelle',
      tagline: 'Une vigie numérique contre le hameçonnage et les arnaques au Mobile Money.',
      facts: [['Domaine', 'IA, cybersécurité, OSINT'], ['Format', 'Projet en équipe de cinq, depuis 2026'], ['Distinction', 'Cas représentatif sélectionné, octobre 2026']],
      problem: [
        'Au Bénin, le Mobile Money est le compte en banque de tout le monde. Les escrocs le savent. Faux messages de dépôt « par erreur », faux agents, faux gains, faux comptes sur les réseaux : les mêmes scénarios reviennent chaque jour.',
        'Les outils de sécurité existants sont pensés pour d’autres contextes, d’autres langues, d’autres usages. Sentinelle part des arnaques telles qu’elles circulent ici.',
      ],
      steps: [
        ['Hameçonnage', 'Analyse des messages et des liens pour repérer les signaux d’une tentative de phishing.'],
        ['Faux comptes', 'Repérage des profils frauduleux qui usurpent une marque, un agent ou un proche.'],
        ['Arnaques Mobile Money', 'Reconnaissance des scénarios types : dépôt par erreur, faux gain, demande de code.'],
        ['Signalement', 'Des rapports clairs qui expliquent la menace à l’utilisateur au lieu de seulement la bloquer.'],
        ['Veille OSINT', 'Collecte de sources ouvertes pour suivre l’apparition de nouvelles arnaques.'],
      ],
      outcomes: [['État', 'Conception et prototypage'], ['Reconnaissance', 'Certificat de reconnaissance, concours créatif sur les cas d’application de l’IA pour les jeunes africains'], ['Cap', 'Des outils accessibles aux particuliers comme aux organisations']],
      stack: ['Python', 'Machine learning', 'OSINT', 'Linux', 'Git', 'Architecture sécurisée'],
      award: 'Sous le titre « Sentinelle : plateforme africaine de détection et de signalement intelligent des cyberfraudes », le projet a été sélectionné comme cas représentatif du Concours créatif sur les cas d’application de l’intelligence artificielle à l’intention des jeunes des pays africains. Concours organisé par le secrétariat du Comité chinois de suivi du Forum sur la coopération sino-africaine, mis en œuvre par le China-BRICS Artificial Intelligence Development and Cooperation Center (octobre 2026).',
      learned: 'Une alerte que personne ne comprend ne protège personne. Sentinelle m’a appris à penser la détection et l’explication ensemble.',
    },
  ],

  timeline: [
    {
      title: 'Les fondations',
      when: '2024',
      gist: 'Entrée à l’IFRI, premiers programmes, double cursus.',
      items: [
        { t: 'Licence en intelligence artificielle, IFRI', d: 'À l’Institut de Formation et de Recherche en Informatique de l’Université d’Abomey-Calavi. Mathématiques, algorithmique et programmation d’abord, puis apprentissage automatique. Diplôme prévu en 2027.' },
        { t: 'Licence d’anglais en parallèle', d: 'Un second cursus choisi pour lire la recherche dans le texte, suivre des écoles d’été internationales et écrire en anglais sans intermédiaire.' },
        { t: 'Les bases de la programmation', d: 'Python, C et C++, Java, algorithmique et structures de données : la boîte à outils sur laquelle tout le reste s’appuie.' },
      ],
    },
    {
      title: 'La spécialisation en machine learning',
      when: '2025',
      gist: 'Du code qui marche au modèle qui généralise.',
      items: [
        { t: 'Parcours Machine Learning Engineer, iSHEERO × DataCamp', d: 'Formation en cours : préparer les données, entraîner et évaluer des modèles, puis les amener jusqu’à la mise en production.' },
        { t: 'Neuf cours DataCamp validés', d: 'Types de données et boîte à outils Python, Python intermédiaire pour développeurs, API et FastAPI, SQL, structures de données et algorithmes, validation de modèles. Chaque attestation est vérifiable dans la section Certifications.' },
      ],
    },
    {
      title: 'L’optimisation et le terrain',
      when: '2026, troisième année',
      gist: 'L’année où tout s’est accéléré : la théorie de l’optimisation et un premier stage.',
      items: [
        { t: 'Algorithmes d’optimisation', d: 'Le cours qui m’a le plus marqué. Optimisation stochastique pour décider dans l’incertain, programmation dynamique pour découper un problème en sous-problèmes, métaheuristiques quand l’espace est trop grand pour être parcouru.' },
        { t: 'Techniques de recherche', d: 'Exploration d’espaces d’états, recherche heuristique, A*, recherche locale. Le labo de cette page en est une démonstration directe.' },
        { t: 'Stage en IA chez Digital World Technologies', d: 'Quatre mois de stage à partir du 22 juin 2026, sur la lecture automatique de documents administratifs : numérisation et OCR, nettoyage du texte, puis extraction des informations utiles avec des techniques de NLP. Ma première expérience de l’IA appliquée à des documents réels, en conditions de production.' },
        { t: 'DAO Assistant', d: 'Développé seul jusqu’au prototype : OCR, découpage du dossier, extraction des exigences avec Qwen, puis décision Go ou No-Go.' },
        { t: 'Sentinelle, cas représentatif sélectionné en octobre 2026', d: 'Plateforme africaine de détection et de signalement intelligent des cyberfraudes, conçue à cinq. Sélectionnée comme cas représentatif du Concours créatif sur les cas d’application de l’IA à l’intention des jeunes des pays africains, organisé par le secrétariat du Comité chinois de suivi du Forum sur la coopération sino-africaine, avec un certificat de reconnaissance pour l’équipe.' },
      ],
    },
    {
      title: 'La recherche et l’ouverture',
      when: '2026 à aujourd’hui',
      gist: 'Compétitions, écoles d’été, programmes internationaux et engagement dans la communauté.',
      items: [
        { t: 'Data Tour 2026, Coupe d’Afrique des Nations en Science des Données', d: 'Phase nationale tenue du 13 juin au 4 juillet 2026, organisée par Data Afrique Hub, avec des participants de plus de 18 nationalités. J’y ai concouru avec l’équipe BEST (Bénin).' },
        { t: 'EEML 2026, Eastern European Machine Learning Summer School', d: 'Une semaine de cours et de travaux pratiques en machine learning, tenue du 27 juillet au 1er août 2026 à Cetinje, au Monténégro. J’en ai tiré un journal d’apprentissage de 87 pages.' },
        { t: 'Deep Learning Indaba 2026', d: 'Le grand rendez-vous annuel de la communauté africaine de l’IA, du 2 au 7 août 2026 à la Pan-Atlantic University de Lagos, sous le thème « Sovereign Intelligence. African Scale ». Je l’ai suivi en ligne, via la Virtual Indaba, qui retransmettait la majorité du programme.' },
        { t: 'GCI World, Matsuo-Iwasawa Lab, Université de Tokyo', d: 'Programme en ligne en data science et IA : de la finalité de la data science aux fondamentaux de Python et du machine learning, jusqu’à l’usage des données en entreprise. Session en cours, certificat à la clé.' },
        { t: 'Ambassadeur machine learning IndabaX Bénin, département de l’Atlantique', d: 'Retenu comme ambassadeur d’IndabaX Bénin, la déclinaison nationale du Deep Learning Indaba. Mon rôle : faire connaître le machine learning et les activités d’IndabaX dans l’Atlantique, relayer les appels à participation et orienter les étudiants et curieux qui veulent se lancer.' },
        { t: 'Bénévole à l’AfriLabs Annual Gathering 2026', d: 'Membre de l’équipe événementielle (event crew) de la 11e édition du grand rassemblement des hubs d’innovation africains, du 18 au 20 novembre 2026 à Cotonou, la première dans un pays francophone. Accueil et orientation des participants, appui au déroulement des sessions. AfriLabs m’a remis un certificat d’appréciation pour ma contribution.' },
      ],
    },
  ],

  journal: {
    pages: 87,
    title: 'Mon journal de l’EEML 2026',
    text: 'Pendant l’Eastern European Machine Learning Summer School, j’ai réécrit chaque cours avec mes mots : les démonstrations refaites à la main, les questions restées ouvertes, les liens avec mes projets. Si je ne peux pas l’expliquer par écrit, c’est que je ne l’ai pas compris.',
    link: 'https://github.com/Sylvere-Kinox/eeml-2026-learning-journal',
  },

  community: [
    { name: 'IndabaX Bénin', role: 'Ambassadeur machine learning, Atlantique', text: 'Déclinaison nationale du Deep Learning Indaba. Je fais connaître ses activités et j’aide à faire grandir la communauté du machine learning dans le département de l’Atlantique.' },
    { name: 'Deep Learning Indaba', role: 'Participant en ligne, 2026', text: 'La communauté panafricaine de l’IA et du machine learning. J’ai suivi en ligne son rassemblement annuel, tenu à Lagos en 2026.' },
    { name: 'AfriLabs', role: 'Bénévole event crew, Gathering 2026', text: 'Le réseau des hubs d’innovation africains. J’ai fait partie de l’équipe événementielle de sa 11e édition annuelle, accueillie à Cotonou.' },
    { name: 'Club IA IoT', role: 'Participant actif', text: 'Le club étudiant où l’on apprend en construisant : ateliers, projets d’intelligence artificielle et d’objets connectés.' },
    { name: 'BCAI', role: 'Membre', text: 'Benin Community IA, la communauté béninoise des praticiens de l’IA : partage de ressources, événements et entraide.' },
    { name: 'DevBénin', role: 'Membre', text: 'La communauté des développeurs du Bénin, toutes technologies confondues.' },
    { name: 'GDG Abomey-Calavi', role: 'Nouveau membre', text: 'Le Google Developer Group local : rencontres, ateliers et événements autour des technologies Google.' },
    { name: 'SGAC', role: 'Membre', text: 'Space Generation Advisory Council, le réseau mondial des étudiants et jeunes professionnels du secteur spatial.' },
  ],

  testimonial: {
    quote: 'Sylvère fait preuve d’une rigueur analytique et d’une curiosité intellectuelle remarquables pour un étudiant de son niveau. Sa capacité à comprendre des systèmes complexes et à en extraire des structures exploitables le distingue clairement.',
    author: 'Dr Pierre Jérôme Zohou',
    title: 'Docteur en informatique appliquée à l’hydrologie, chercheur et encadrant académique, CIPMA, Université d’Abomey-Calavi',
  },

  contact: {
    title: ['Un stage,', 'un projet,', 'une idée ?'],
    text: 'Je cherche des équipes qui s’attaquent à des problèmes concrets avec de l’IA. Écrivez-moi, je réponds sous 48 heures.',
  },

  dao: {
    note: 'Démonstration sur un avis fictif',
    doc: [
      { t: 'Avis d’appel d’offres n° 014/2026. ' },
      { t: 'Fourniture et installation d’équipements informatiques pour 12 centres de santé communaux', k: 'objet' },
      { t: '. Les offres doivent parvenir au plus tard le ' },
      { t: '18 décembre 2026 à 10 h 00', k: 'date' },
      { t: '. Chaque offre est accompagnée d’une ' },
      { t: 'garantie de soumission de 2 500 000 FCFA', k: 'caution' },
      { t: '. Le soumissionnaire fournit ' },
      { t: 'une attestation fiscale, une attestation CNSS et le registre de commerce', k: 'pieces' },
      { t: ' en cours de validité. Il justifie d’' },
      { t: 'au moins trois marchés similaires exécutés au cours des cinq dernières années', k: 'refs' },
      { t: '. Délai de livraison : ' },
      { t: '60 jours', k: 'delai' },
      { t: ' à compter de la notification.' },
    ],
    fields: [
      ['objet', 'Objet', 'Équipements informatiques, 12 centres de santé'],
      ['date', 'Date limite', '18 déc. 2026, 10 h 00'],
      ['caution', 'Garantie', '2 500 000 FCFA'],
      ['pieces', 'Pièces', '3 pièces administratives'],
      ['refs', 'Références', '3 marchés similaires en 5 ans'],
      ['delai', 'Livraison', '60 jours'],
    ],
    verdict: 'Go sous réserve', verdictText: 'Vérifier les trois références de marchés similaires.',
    waiting: 'Avis en attente d’analyse',
    run: 'Analyser ce dossier', running: 'Analyse en cours', replay: 'Rejouer l’analyse',
  },

  sen: {
    note: 'Démonstration simplifiée à base de règles',
    samplesLabel: 'Messages d’exemple', sample: 'Message',
    paste: 'Ou collez un message reçu',
    samples: [
      'MoMo : vous avez reçu 45 000 FCFA par erreur. Renvoyez immédiatement au 01 00 00 00 00 sinon votre compte sera bloqué.',
      'Félicitations ! Vous avez gagné un bonus de 100 000 FCFA. Confirmez avec votre code PIN ici : http://momo-bonus.xyz/claim',
      'Bonjour, la réunion du Club IA IoT est déplacée à samedi 10 h, salle B. À samedi !',
    ],
    rules: { urgence: 'Pression et urgence', secret: 'Demande de code ou de PIN', lien: 'Lien suspect', gain: 'Gain inattendu', transfert: 'Demande de renvoi d’argent' },
    levels: { high: 'Risque élevé', mid: 'À vérifier', low: 'Rien de suspect' },
    analysing: 'Analyse…', score: (n) => `score ${n} sur 100`,
  },

  lab: {
    title: 'Le labo',
    lede: 'Deux expériences d’optimisation, codées à la main. Choisissez-en une et jouez avec.',
    tabs: { path: 'Recherche de chemin', swarm: 'Essaim particulaire' },
    pathLede: 'Dessinez des murs sur la grille, changez d’algorithme et comparez le nombre de cases explorées.',
    algos: {
      astar: { label: 'A*', note: 'Trouve le plus court chemin en se laissant guider par la distance restante.' },
      dijkstra: { label: 'Dijkstra', note: 'Trouve aussi le plus court chemin, mais explore dans toutes les directions.' },
      greedy: { label: 'Glouton', note: 'Fonce vers la cible. Rapide, sans garantie que le chemin soit le plus court.' },
    },
    algoGroup: 'Algorithme de recherche',
    rerun: 'Relancer la recherche', maze: 'Nouveau labyrinthe', clear: 'Effacer les murs',
    explored: 'cases explorées', steps: 'pas jusqu’à la cible', noPath: 'aucun chemin possible',
    gridAria: 'Grille de recherche de chemin. Cliquez ou glissez pour dessiner des murs.',
    swarmLede: 'Quatre-vingts particules cherchent ensemble le minimum d’une fonction : la distance à votre pointeur. Chacune se souvient de sa meilleure position et suit la meilleure du groupe.',
    swarmHud: { name: 'Essaim particulaire', iter: 'itération', dist: 'meilleure distance', you: 'cible : votre pointeur', auto: 'déplacez le pointeur dans le cadre : l’essaim vous suit' },
    swarmFormula: 'v ← w·v + c₁·r₁·(meilleur perso − x) + c₂·r₂·(meilleur global − x)',
  },

  certs: {
    title: 'Certifications',
    lede: 'Chaque carte s’ouvre en plein écran ou mène à la page de vérification de l’organisme.',
    filterLabel: 'Filtrer les certifications',
    cats: { all: 'Toutes', prix: 'Prix et compétitions', benevolat: 'Bénévolat', ia: 'IA et machine learning', prog: 'Programmation', datacamp: 'DataCamp' },
    count: (n) => `${n} certification${n > 1 ? 's' : ''} affichée${n > 1 ? 's' : ''}`,
    verifyOn: (b) => `Vérifier sur le site de ${b}`,
    open: 'Ouvrir en plein écran',
    inProgress: 'En cours', inProgressNote: 'Certificat ajouté dès la fin de la formation',
    viewer: 'Certificat en plein écran', of: 'sur', verifyOnline: 'Vérifier en ligne', fullscreen: 'Plein écran', close: 'Fermer',
    prev: 'Certificat précédent', next: 'Certificat suivant', certificate: 'Certificat',
  },
};
