// English content. Same shape as fr.js.
// A passage written [in brackets] still needs filling in.

export default {
  meta: {
    title: 'Sylvère Kinox Kouffossi, AI and machine learning',
    away: 'Come back, the swarm is waiting',
  },

  ui: {
    nav: { about: 'About', projects: 'Projects', lab: 'Lab', journey: 'Journey', certs: 'Certifications', contact: 'Contact' },
    menu: 'Menu', close: 'Close',
    theme: 'Colours', themeTitle: 'Choose colours', accent: 'Accent', mode: 'Background',
    dark: 'Dark', light: 'Light',
    accents: { or: 'Gold', corail: 'Coral', menthe: 'Mint', lilas: 'Lilac', azur: 'Azure' },
    langSwitch: 'Français', langSwitchLabel: 'View the site in French',
    available: 'Open to internships',
    seeProjects: 'See my projects', contactMe: 'Get in touch',
    scrollHint: 'Scroll to continue',
    stackLabel: 'The tools of my AI journey',
    cursor: { see: 'see', open: 'open', go: 'go', click: 'click', write: 'write', copy: 'copy', verify: 'verify', zoom: 'enlarge', draw: 'draw', read: 'read', top: 'top', home: 'home' },
    projectsTitle: 'Projects',
    projectsLede: 'Two systems built for problems close to home. You can try each one right here on the page.',
    problem: 'The problem', how: 'How it works', status: 'Where it stands',
    expertiseTitle: ['What', 'I do'],
    journeyTitle: ['My', 'journey'],
    journeyLede: 'From my first lines of code to AI research, in four stages.',
    communityTitle: 'Community', communityLede: 'What I learn, I pass on.',
    quoteLabel: 'Recommendation',
    readJournal: 'Read the journal on GitHub', pages: 'pages',
    copy: 'Copy address', copied: 'Address copied', copyFail: 'Copy blocked, select the address',
    localTime: 'Cotonou, Benin, it is', colophon: 'Built with React, animations written by hand.', backTop: 'Back to top',
    draft: (n) => `Draft: ${n} detail${n > 1 ? 's' : ''} to fill in`,
    loader: 'Loading',
    space: {
      explore: 'Explore my universe', projects: 'See my projects',
      tour: 'Guided tour', stopTour: 'Stop the tour',
      overview: 'Overview', zoomIn: 'Zoom in', zoomOut: 'Zoom out',
      hint: 'Drag to move around. Click a star.',
      hintTouch: 'Drag to move around. Tap a star.',
      open: 'Open the section', linked: 'Linked to', close: 'Close',
      constellations: 'Constellations', mapLabel: 'Map of my journey: choose a star',
      next: 'Next star',
    },
  },

  profile: {
    name: ['Sylvère', 'Kinox', 'Kouffossi'],
    role: 'AI and machine learning engineer in training',
    school: 'IFRI, University of Abomey-Calavi, Benin',
    thesis: 'I teach machines to read endless tender documents, to sniff out a Mobile Money scam, and to find the right path when there are thousands to choose from.',
    photoAlt: 'Portrait of Sylvère Kinox Kouffossi',
  },

  roles: ['AI engineer', 'Language processing', 'Cybersecurity', 'Optimisation'],

  verbs: ['Read', 'Protect', 'Optimise', 'Learn'],
  verbsLabel: 'What drives me',
  verbsCaption: 'Read real-world documents. Protect Mobile Money accounts. Optimise when the options run into thousands. Learn by writing.',

  about: {
    title: 'I’m Sylvère.',
    paragraphs: [
      'I’m a third-year artificial intelligence student at IFRI, and I’m taking an English degree alongside it. Two degrees, one obsession: understand how something works, then make it work better.',
      'This year, optimisation hooked me. Stochastic optimisation, dynamic programming, heuristics and search techniques: I love problems where the perfect answer is out of reach and you have to be clever. The lab further down this page is written by hand.',
      'I build for problems close to home. Tender documents nobody has time to read. Scams that drain Mobile Money accounts. And I write down everything I learn: 87 pages for the EEML 2026 summer school alone.',
    ],
    facts: [
      ['Based in', 'Cotonou, Benin'],
      ['Languages', 'French, English B2+'],
      ['Programming', 'Python, C++, Java, SQL'],
      ['Graduating', '2027'],
      ['Status', 'Open to internships and collaborations'],
    ],
  },

  expertise: [
    { title: 'Language and documents', text: 'Making real documents talk: skewed scans, hundred-page PDFs, administrative forms. From pixel to structured field.', tags: ['OCR', 'NLP', 'LLM (Qwen)', 'Information extraction', 'Prompt engineering'] },
    { title: 'AI for cybersecurity', text: 'Spotting phishing, fake accounts and Mobile Money scams, then explaining them clearly to the people being protected.', tags: ['Classification', 'OSINT', 'Message analysis', 'Linux', 'Secure architecture'] },
    { title: 'Optimisation and search', text: 'Finding a very good answer when the space of possibilities is huge and the perfect one is out of reach.', tags: ['Stochastic optimisation', 'Dynamic programming', 'Metaheuristics', 'A* and heuristics', 'Particle swarms'] },
  ],

  projects: [
    {
      id: 'dao',
      name: 'DAO Assistant',
      tagline: 'A tender document read, summarised and assessed before your coffee gets cold.',
      facts: [['Field', 'NLP, LLMs, document intelligence'], ['Format', 'Solo R&D project, since 2026'], ['My role', 'Sole developer']],
      problem: [
        'Bidding for a public contract starts with reading the tender file (DAO): dozens of pages, often scanned, with the key information scattered throughout. Deadline, bid bond, administrative documents, required references.',
        'A small business can spend hours on it, only to find on the last page that it was never eligible. Every badly triaged file is time lost or an opportunity missed.',
      ],
      steps: [
        ['Reading', 'The file is ingested as is, native PDF or scan. OCR rebuilds the text and its structure.'],
        ['Chunking', 'The text is split by section to stay within the model’s context window.'],
        ['Extraction', 'Qwen, guided by structured prompts, picks out the requirements, amounts and deadlines.'],
        ['Summary', 'The information is gathered into a short sheet, always in the same order.'],
        ['Decision', 'The system checks the requirements against the company’s profile and recommends Go, No-Go or Go with conditions.'],
      ],
      outcomes: [['Goal', 'A Go or No-Go decision in under 2 minutes'], ['Expected gain', 'Less manual reading, more consistent assessments'], ['Status', 'Working prototype, built solo']],
      stack: ['Python', 'Qwen', 'OCR', 'NLP', 'Prompt engineering', 'Decision support'],
      learned: 'The hard part isn’t getting an LLM to answer, it’s getting it to answer the same way twice. I learned to constrain outputs and check every extracted field against the source text.',
    },
    {
      id: 'sentinelle',
      name: 'Sentinelle',
      tagline: 'A digital lookout against phishing and Mobile Money scams.',
      facts: [['Field', 'AI, cybersecurity, OSINT'], ['Format', 'Five-person team project, since 2026'], ['Recognition', 'Selected as a representative case, October 2026']],
      problem: [
        'In Benin, Mobile Money is everyone’s bank account. Scammers know it. Fake “sent by mistake” messages, fake agents, fake winnings, fake social media accounts: the same scripts come back every day.',
        'Existing security tools are built for other contexts, other languages, other habits. Sentinelle starts from the scams as they actually circulate here.',
      ],
      steps: [
        ['Phishing', 'Analysing messages and links to spot the signs of a phishing attempt.'],
        ['Fake accounts', 'Detecting fraudulent profiles impersonating a brand, an agent or a relative.'],
        ['Mobile Money scams', 'Recognising the usual scripts: money sent by mistake, fake winnings, requests for a code.'],
        ['Reporting', 'Clear reports that explain the threat to the user instead of simply blocking it.'],
        ['OSINT watch', 'Gathering open sources to track new scams as they appear.'],
      ],
      outcomes: [['Status', 'Design and prototyping'], ['Recognition', 'Certificate of recognition, AI Case Innovation Competition for African Youth'], ['Ambition', 'Tools accessible to individuals and organisations alike']],
      stack: ['Python', 'Machine learning', 'OSINT', 'Linux', 'Git', 'Secure architecture'],
      award: 'Under the title “Sentinelle: African platform for intelligent detection and reporting of cyberfraud”, the project was selected as a representative case in the AI Case Innovation Competition for African Youth, organised by the Secretariat of the Chinese Follow-up Committee of the Forum on China-Africa Cooperation and implemented by the China-BRICS Artificial Intelligence Development and Cooperation Center (October 2026).',
      learned: 'An alert nobody understands protects nobody. Sentinelle taught me to design detection and explanation together.',
    },
  ],

  timeline: [
    {
      title: 'The foundations',
      when: '2024',
      gist: 'Starting at IFRI, first programs, two degrees at once.',
      items: [
        { t: 'Bachelor’s in artificial intelligence, IFRI', d: 'At the Institute for Training and Research in Computer Science, University of Abomey-Calavi. Mathematics, algorithms and programming first, then machine learning. Graduating in 2027.' },
        { t: 'English degree alongside', d: 'A second degree chosen to read research in the original, join international summer schools and write in English directly.' },
        { t: 'Programming foundations', d: 'Python, C and C++, Java, algorithms and data structures: the toolbox everything else is built on.' },
      ],
    },
    {
      title: 'Specialising in machine learning',
      when: '2025',
      gist: 'From code that runs to models that generalise.',
      items: [
        { t: 'Machine Learning Engineer track, iSHEERO × DataCamp', d: 'In progress: preparing data, training and evaluating models, then taking them all the way to production.' },
        { t: 'Nine DataCamp courses completed', d: 'Python data types and toolbox, intermediate Python for developers, APIs and FastAPI, SQL, data structures and algorithms, model validation. Each certificate can be verified in the Certifications section.' },
      ],
    },
    {
      title: 'Optimisation and the real world',
      when: '2026, third year',
      gist: 'The year everything sped up: optimisation theory and a first internship.',
      items: [
        { t: 'Optimisation algorithms', d: 'The course that left the deepest mark. Stochastic optimisation to decide under uncertainty, dynamic programming to break a problem into sub-problems, metaheuristics when the space is too large to explore exhaustively.' },
        { t: 'Search techniques', d: 'State-space exploration, heuristic search, A*, local search. The lab on this page is a direct demonstration.' },
        { t: 'AI internship at Digital World Technologies', d: 'A four-month internship starting 22 June 2026, on automatic reading of administrative documents: scanning and OCR, text cleaning, then extracting the useful information with NLP techniques. My first experience of AI applied to real documents, in production conditions.' },
        { t: 'DAO Assistant', d: 'Built solo up to a prototype: OCR, document chunking, requirement extraction with Qwen, then a Go or No-Go decision.' },
        { t: 'Sentinelle, selected as a representative case in October 2026', d: 'An African platform for intelligent detection and reporting of cyberfraud, built by a team of five. Selected as a representative case in the AI Case Innovation Competition for African Youth, organised by the Secretariat of the Chinese Follow-up Committee of the Forum on China-Africa Cooperation, with a certificate of recognition for the team.' },
      ],
    },
    {
      title: 'Research and reaching out',
      when: '2026 to today',
      gist: 'Competitions, summer schools, international programmes and community work.',
      items: [
        { t: 'Data Tour 2026, African Nations Cup in Data Science', d: 'National phase held from 13 June to 4 July 2026, organised by Data Afrique Hub, with participants from more than 18 nationalities. I competed with team BEST (Benin).' },
        { t: 'EEML 2026, Eastern European Machine Learning Summer School', d: 'A week of machine learning lectures and labs, held from 27 July to 1 August 2026 in Cetinje, Montenegro. I turned it into an 87-page learning journal.' },
        { t: 'Deep Learning Indaba 2026', d: 'The annual gathering of Africa’s AI community, 2–7 August 2026 at Pan-Atlantic University in Lagos, themed “Sovereign Intelligence. African Scale”. I followed it online through the Virtual Indaba, which streamed most of the programme.' },
        { t: 'GCI World, Matsuo-Iwasawa Lab, University of Tokyo', d: 'An online data science and AI programme: from why data science matters to Python and machine learning fundamentals, through to using data in business. Session in progress, with a certificate on completion.' },
        { t: 'IndabaX Benin machine learning ambassador, Atlantique department', d: 'Selected as an ambassador for IndabaX Benin, the national chapter of the Deep Learning Indaba. My role: raise awareness of machine learning and IndabaX activities in the Atlantique department, share calls for participation, and point students and newcomers to the right first steps.' },
        { t: 'Volunteer at AfriLabs Annual Gathering 2026', d: 'Member of the event crew at the 11th annual gathering of Africa’s innovation hubs, 18–20 November 2026 in Cotonou, the first held in a French-speaking country. Welcoming and guiding participants, supporting the running of sessions. AfriLabs awarded me a certificate of appreciation for my contribution.' },
      ],
    },
  ],

  journal: {
    pages: 87,
    title: 'My EEML 2026 journal',
    text: 'During the Eastern European Machine Learning Summer School, I rewrote every lecture in my own words: proofs redone by hand, open questions, links to my own projects. If I can’t explain it in writing, I haven’t understood it.',
    link: 'https://github.com/Sylvere-Kinox/eeml-2026-learning-journal',
  },

  community: [
    { name: 'IndabaX Benin', role: 'Machine learning ambassador, Atlantique', text: 'The national chapter of the Deep Learning Indaba. I spread the word about its activities and help grow the machine learning community in the Atlantique department.' },
    { name: 'Deep Learning Indaba', role: 'Online participant, 2026', text: 'The pan-African AI and machine learning community. I followed its annual gathering, held in Lagos in 2026, online.' },
    { name: 'AfriLabs', role: 'Event crew volunteer, Gathering 2026', text: 'The network of African innovation hubs. I was part of the event crew at its 11th annual gathering, hosted in Cotonou.' },
    { name: 'Club IA IoT', role: 'Active participant', text: 'The student club where we learn by building: workshops, AI and connected-device projects.' },
    { name: 'BCAI', role: 'Member', text: 'Benin Community IA, the Beninese community of AI practitioners: shared resources, events and peer support.' },
    { name: 'DevBénin', role: 'Member', text: 'Benin’s developer community, across every technology.' },
    { name: 'GDG Abomey-Calavi', role: 'New member', text: 'The local Google Developer Group: meetups, workshops and events around Google technologies.' },
    { name: 'SGAC', role: 'Member', text: 'Space Generation Advisory Council, the global network of students and young professionals in the space sector.' },
  ],

  testimonial: {
    quote: 'Sylvère shows remarkable analytical rigour and intellectual curiosity for a student at his level. His ability to understand complex systems and draw usable structure from them clearly sets him apart.',
    author: 'Dr Pierre Jérôme Zohou',
    title: 'PhD in computer science applied to hydrology, researcher and academic supervisor, CIPMA, University of Abomey-Calavi',
  },

  contact: {
    title: ['An internship,', 'a project,', 'an idea?'],
    text: 'I’m looking for teams tackling real problems with AI. Write to me, I reply within 48 hours.',
  },

  dao: {
    note: 'Demo on a fictional tender notice',
    doc: [
      { t: 'Invitation to tender no. 014/2026. ' },
      { t: 'Supply and installation of IT equipment for 12 municipal health centres', k: 'objet' },
      { t: '. Bids must be received no later than ' },
      { t: '18 December 2026 at 10:00', k: 'date' },
      { t: '. Each bid must include a ' },
      { t: 'bid bond of 2,500,000 FCFA', k: 'caution' },
      { t: '. Bidders must provide ' },
      { t: 'a tax certificate, a social security certificate and a trade register extract', k: 'pieces' },
      { t: ', all currently valid. They must show ' },
      { t: 'at least three similar contracts completed in the last five years', k: 'refs' },
      { t: '. Delivery time: ' },
      { t: '60 days', k: 'delai' },
      { t: ' from notification.' },
    ],
    fields: [
      ['objet', 'Subject', 'IT equipment, 12 health centres'],
      ['date', 'Deadline', '18 Dec 2026, 10:00'],
      ['caution', 'Bid bond', '2,500,000 FCFA'],
      ['pieces', 'Documents', '3 administrative documents'],
      ['refs', 'References', '3 similar contracts in 5 years'],
      ['delai', 'Delivery', '60 days'],
    ],
    verdict: 'Go with conditions', verdictText: 'Check the three similar-contract references.',
    waiting: 'Notice waiting for analysis',
    run: 'Analyse this file', running: 'Analysing', replay: 'Run the analysis again',
  },

  sen: {
    note: 'Simplified rule-based demo',
    samplesLabel: 'Sample messages', sample: 'Message',
    paste: 'Or paste a message you received',
    samples: [
      'MoMo: you received 45,000 FCFA by mistake. Send it back immediately to 01 00 00 00 00 or your account will be blocked.',
      'Congratulations! You won a 100,000 FCFA bonus. Confirm with your PIN code here: http://momo-bonus.xyz/claim',
      'Hi, the Club IA IoT meeting has moved to Saturday 10 am, room B. See you Saturday!',
    ],
    rules: { urgence: 'Pressure and urgency', secret: 'Asks for a code or PIN', lien: 'Suspicious link', gain: 'Unexpected winnings', transfert: 'Asks you to send money back' },
    levels: { high: 'High risk', mid: 'Worth checking', low: 'Nothing suspicious' },
    analysing: 'Analysing…', score: (n) => `score ${n} out of 100`,
  },

  lab: {
    title: 'The lab',
    lede: 'Two optimisation experiments, written by hand. Pick one and play.',
    tabs: { path: 'Path finding', swarm: 'Particle swarm' },
    pathLede: 'Draw walls on the grid, switch algorithms and compare how many cells each one explores.',
    algos: {
      astar: { label: 'A*', note: 'Finds the shortest path, guided by the remaining distance.' },
      dijkstra: { label: 'Dijkstra', note: 'Also finds the shortest path, but explores in every direction.' },
      greedy: { label: 'Greedy', note: 'Rushes towards the target. Fast, with no guarantee the path is the shortest.' },
    },
    algoGroup: 'Search algorithm',
    rerun: 'Run the search again', maze: 'New maze', clear: 'Clear walls',
    explored: 'cells explored', steps: 'steps to the target', noPath: 'no path possible',
    gridAria: 'Path-finding grid. Click or drag to draw walls.',
    swarmLede: 'Eighty particles search together for the minimum of a function: the distance to your pointer. Each one remembers its best position and follows the best of the group.',
    swarmHud: { name: 'Particle swarm', iter: 'iteration', dist: 'best distance', you: 'target: your pointer', auto: 'move your pointer inside the frame: the swarm follows you' },
    swarmFormula: 'v ← w·v + c₁·r₁·(personal best − x) + c₂·r₂·(global best − x)',
  },

  certs: {
    title: 'Certifications',
    lede: 'Each card opens full screen or links to the issuer’s verification page.',
    filterLabel: 'Filter certifications',
    cats: { all: 'All', prix: 'Awards and competitions', benevolat: 'Volunteering', ia: 'AI and machine learning', prog: 'Programming', datacamp: 'DataCamp' },
    count: (n) => `${n} certification${n > 1 ? 's' : ''} shown`,
    verifyOn: (b) => `Verify on ${b}`,
    open: 'Open full screen',
    inProgress: 'In progress', inProgressNote: 'Certificate added once the course ends',
    viewer: 'Certificate full screen', of: 'of', verifyOnline: 'Verify online', fullscreen: 'Full screen', close: 'Close',
    prev: 'Previous certificate', next: 'Next certificate', certificate: 'Certificate',
  },
};
