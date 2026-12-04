// L'univers de l'accueil : chaque étoile est un projet, un outil, une étape ou une communauté.
// Coordonnées en unités du monde (x vers la droite, y vers le bas), centrées sur le portrait.
// z = profondeur (0,75 loin … 1,25 près) : elle règle la parallaxe quand on bouge la souris.
// link = section de la page ouverte par « Ouvrir la section ».

export const CLUSTERS = [
  { id: 'langage', color: '#F2C14E', x: -768, y: -564, label: { fr: 'Langage et documents', en: 'Language and documents' } },
  { id: 'securite', color: '#FF7A59', x: 768, y: -564, label: { fr: 'Cybersécurité', en: 'Cybersecurity' } },
  { id: 'optim', color: '#5AA9FF', x: 768, y: 600, label: { fr: 'Optimisation', en: 'Optimisation' } },
  { id: 'communaute', color: '#4FD1A5', x: -768, y: 600, label: { fr: 'Communauté et recherche', en: 'Community and research' } },
];

const K = {
  project: { fr: 'Projet', en: 'Project' },
  skill: { fr: 'Compétence', en: 'Skill' },
  tool: { fr: 'Outil', en: 'Tool' },
  step: { fr: 'Étape du parcours', en: 'Journey milestone' },
  community: { fr: 'Communauté', en: 'Community' },
  award: { fr: 'Distinction', en: 'Recognition' },
  lab: { fr: 'Expérience interactive', en: 'Interactive experiment' },
  event: { fr: 'Événement', en: 'Event' },
};

export const NODES = [
  // Langage et documents
  { id: 'dao', c: 'langage', hub: true, x: -924, y: -648, z: 1.15, kind: K.project, link: '#dao',
    label: 'DAO Assistant',
    text: { fr: 'Lit, résume et évalue un dossier d’appel d’offres : OCR, extraction avec Qwen, puis décision Go ou No-Go. Prototype développé seul.', en: 'Reads, summarises and assesses a tender file: OCR, extraction with Qwen, then a Go or No-Go decision. Prototype built solo.' } },
  { id: 'ocr', c: 'langage', x: -1092, y: -420, z: 0.9, kind: K.skill, link: '#dao', label: 'OCR',
    text: { fr: 'Reconnaissance de texte sur des scans et des PDF administratifs, même de travers.', en: 'Text recognition on scans and administrative PDFs, even skewed ones.' } },
  { id: 'qwen', c: 'langage', x: -648, y: -912, z: 1.05, kind: K.tool, link: '#dao', label: 'Qwen',
    text: { fr: 'Le LLM qui extrait les exigences, montants et échéances des dossiers dans DAO Assistant.', en: 'The LLM that pulls requirements, amounts and deadlines out of tender files in DAO Assistant.' } },
  { id: 'nlp', c: 'langage', x: -540, y: -480, z: 0.95, kind: K.skill, link: '#dao', label: 'NLP',
    text: { fr: 'Découper, analyser et structurer du texte réel.', en: 'Splitting, analysing and structuring real-world text.' } },
  { id: 'dwt', c: 'langage', x: -1200, y: -840, z: 0.85, kind: K.step, link: '#parcours', label: { fr: 'Stage DWT', en: 'DWT internship' },
    text: { fr: 'Quatre mois de stage chez Digital World Technologies à partir du 22 juin 2026 : OCR et NLP sur des documents administratifs.', en: 'A four-month internship at Digital World Technologies from 22 June 2026: OCR and NLP on administrative documents.' } },
  { id: 'extraction', c: 'langage', x: -828, y: -324, z: 1.0, kind: K.skill, link: '#dao', label: { fr: 'Extraction', en: 'Extraction' },
    text: { fr: 'Transformer un document en champs structurés, chacun vérifié contre le texte source.', en: 'Turning a document into structured fields, each checked against the source text.' } },
  { id: 'prompts', c: 'langage', x: -408, y: -720, z: 0.8, kind: K.skill, link: '#dao', label: 'Prompt engineering',
    text: { fr: 'Des prompts structurés pour qu’un LLM réponde de la même façon deux fois.', en: 'Structured prompts so an LLM answers the same way twice.' } },

  // Cybersécurité
  { id: 'sentinelle', c: 'securite', hub: true, x: 672, y: -672, z: 1.15, kind: K.project, link: '#sentinelle', label: 'Sentinelle',
    text: { fr: 'Plateforme africaine de détection et de signalement intelligent des cyberfraudes, conçue à cinq.', en: 'An African platform for intelligent detection and reporting of cyberfraud, built by a team of five.' } },
  { id: 'osint', c: 'securite', x: 480, y: -960, z: 0.9, kind: K.skill, link: '#sentinelle', label: 'OSINT',
    text: { fr: 'Veille en sources ouvertes pour repérer les nouvelles arnaques dès qu’elles circulent.', en: 'Open-source monitoring to catch new scams as soon as they spread.' } },
  { id: 'phishing', c: 'securite', x: 1056, y: -912, z: 1.0, kind: K.skill, link: '#sentinelle', label: { fr: 'Hameçonnage', en: 'Phishing' },
    text: { fr: 'Repérer les liens et messages d’hameçonnage, puis expliquer la menace.', en: 'Spotting phishing links and messages, then explaining the threat.' } },
  { id: 'momo', c: 'securite', x: 1020, y: -444, z: 1.05, kind: K.skill, link: '#sentinelle', label: 'Mobile Money',
    text: { fr: 'Reconnaître les scénarios d’arnaque : dépôt « par erreur », faux gain, demande de code.', en: 'Recognising scam scripts: money “sent by mistake”, fake winnings, requests for a code.' } },
  { id: 'linux', c: 'securite', x: 396, y: -456, z: 0.85, kind: K.tool, link: '#sentinelle', label: 'Linux',
    text: { fr: 'Mon environnement de travail et d’analyse au quotidien.', en: 'My everyday working and analysis environment.' } },
  { id: 'award', c: 'securite', x: 732, y: -300, z: 1.2, kind: K.award, link: '#certifications', label: { fr: 'Cas représentatif 2026', en: 'Representative case 2026' },
    text: { fr: 'Sentinelle sélectionnée comme cas représentatif au concours sur les applications de l’IA pour les jeunes africains (FOCAC, octobre 2026).', en: 'Sentinelle selected as a representative case in the AI Case Innovation Competition for African Youth (FOCAC, October 2026).' } },

  // Optimisation
  { id: 'labo', c: 'optim', hub: true, x: 720, y: 504, z: 1.15, kind: K.lab, link: '#labo', label: { fr: 'Le labo', en: 'The lab' },
    text: { fr: 'Deux expériences codées à la main, à essayer : recherche de chemin et essaim particulaire.', en: 'Two hand-written experiments to try: path finding and a particle swarm.' } },
  { id: 'astar', c: 'optim', x: 456, y: 768, z: 0.95, kind: K.skill, link: '#labo', label: 'A*',
    text: { fr: 'Recherche heuristique du plus court chemin, comparée à Dijkstra dans le labo.', en: 'Heuristic shortest-path search, compared with Dijkstra in the lab.' } },
  { id: 'pso', c: 'optim', x: 1080, y: 768, z: 1.05, kind: K.skill, link: '#labo', label: { fr: 'Essaim particulaire', en: 'Particle swarm' },
    text: { fr: 'Optimisation par essaim : des particules qui partagent leur meilleure position.', en: 'Swarm optimisation: particles sharing their best position.' } },
  { id: 'dp', c: 'optim', x: 300, y: 380, z: 0.85, kind: K.skill, link: '#parcours', label: { fr: 'Programmation dynamique', en: 'Dynamic programming' },
    text: { fr: 'Découper un problème en sous-problèmes et réutiliser leurs résultats.', en: 'Breaking a problem into sub-problems and reusing their results.' } },
  { id: 'stoch', c: 'optim', x: 560, y: 210, z: 0.9, kind: K.skill, link: '#parcours', label: { fr: 'Optimisation stochastique', en: 'Stochastic optimisation' },
    text: { fr: 'Décider et optimiser quand une partie du problème est incertaine.', en: 'Deciding and optimising when part of the problem is uncertain.' } },
  { id: 'meta', c: 'optim', x: 780, y: 960, z: 0.8, kind: K.skill, link: '#parcours', label: { fr: 'Métaheuristiques', en: 'Metaheuristics' },
    text: { fr: 'Trouver une très bonne solution quand l’espace est trop grand pour être parcouru.', en: 'Finding a very good answer when the space is too large to explore.' } },

  // Communauté et recherche
  { id: 'indabax', c: 'communaute', hub: true, x: -720, y: 504, z: 1.15, kind: K.community, link: '#communaute', label: { fr: 'Ambassadeur IndabaX', en: 'IndabaX ambassador' },
    text: { fr: 'Ambassadeur machine learning d’IndabaX Bénin pour le département de l’Atlantique.', en: 'Machine learning ambassador for IndabaX Benin in the Atlantique department.' } },
  { id: 'eeml', c: 'communaute', x: -1152, y: 360, z: 1.0, kind: K.event, link: '#recherche', label: 'EEML 2026',
    text: { fr: 'École d’été de machine learning (Cetinje, Monténégro), racontée dans un journal de 87 pages.', en: 'Machine learning summer school (Cetinje, Montenegro), written up in an 87-page journal.' } },
  { id: 'dli', c: 'communaute', x: -330, y: 640, z: 0.85, kind: K.event, link: '#parcours', label: 'Deep Learning Indaba',
    text: { fr: 'Suivie en ligne en août 2026, édition tenue à Lagos.', en: 'Followed online in August 2026, edition held in Lagos.' } },
  { id: 'afrilabs', c: 'communaute', x: -1104, y: 792, z: 1.05, kind: K.event, link: '#certifications', label: 'AfriLabs Gathering',
    text: { fr: 'Bénévole de l’event crew, Cotonou, 18 au 20 novembre 2026.', en: 'Event crew volunteer, Cotonou, 18–20 November 2026.' } },
  { id: 'datatour', c: 'communaute', x: -456, y: 816, z: 0.95, kind: K.event, link: '#certifications', label: 'Data Tour 2026',
    text: { fr: 'Phase nationale de la Coupe d’Afrique des Nations en Science des Données, avec l’équipe BEST.', en: 'National phase of the African Nations Cup in Data Science, with team BEST.' } },
  { id: 'gci', c: 'communaute', x: -792, y: 996, z: 0.8, kind: K.step, link: '#certifications', label: 'GCI World',
    text: { fr: 'Programme en ligne de data science du Matsuo-Iwasawa Lab, Université de Tokyo. En cours.', en: 'Online data science programme by the Matsuo-Iwasawa Lab, University of Tokyo. In progress.' } },
  { id: 'bcai', c: 'communaute', x: -1296, y: 576, z: 0.85, kind: K.community, link: '#communaute', label: 'BCAI',
    text: { fr: 'Membre de Benin Community IA, la communauté béninoise des praticiens de l’IA.', en: 'Member of Benin Community IA, Benin’s community of AI practitioners.' } },
];

// Liens entre étoiles : chaque étoile est reliée au centre de sa constellation,
// plus quelques ponts qui ont un sens dans mon parcours.
export const EDGES = [
  ...NODES.filter((n) => !n.hub).map((n) => [NODES.find((h) => h.hub && h.c === n.c).id, n.id]),
  ['dwt', 'ocr'], ['ocr', 'extraction'], ['qwen', 'prompts'],
  ['sentinelle', 'award'], ['phishing', 'osint'],
  ['astar', 'pso'], ['eeml', 'dli'], ['indabax', 'dli'],
];

export const NEIGHBORS = (() => {
  const m = {};
  for (const [a, b] of EDGES) { (m[a] ||= new Set()).add(b); (m[b] ||= new Set()).add(a); }
  return m;
})();

// L'étoile centrale : le portrait.
export const HOME = {
  id: 'home', kind: { fr: 'Point de départ', en: 'Starting point' }, link: '#a-propos',
  label: 'Sylvère Kinox Kouffossi',
  text: { fr: 'Étudiant en troisième année d’IA à l’IFRI (Bénin), entre langage, cybersécurité et optimisation. Chaque constellation autour de moi est une partie de mon travail.', en: 'Third-year AI student at IFRI (Benin), working across language, cybersecurity and optimisation. Each constellation around me is part of my work.' },
};

// Ordre de la visite guidée
export const TOUR = ['home', 'dao', 'sentinelle', 'labo', 'indabax'];
