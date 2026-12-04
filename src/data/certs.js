// Règle d'interaction de la galerie, décidée par kindOf() :
//   status: 'en-cours'   -> carte inactive avec badge « En cours »
//   verifyUrl renseigné  -> la carte est un lien vers la page officielle
//   image renseignée     -> la carte ouvre la visionneuse plein écran
//   rien                 -> carte simple, sans action (image ou lien à ajouter plus tard)
//
// Un titre peut être une chaîne, ou { fr, en } quand il change selon la langue.
// Pour ajouter un scan : déposer le fichier dans public/certs/ et renseigner image.

const DC = 'https://www.datacamp.com/completed/statement-of-accomplishment/course/';

export const CERTS = [
  { id: 'prix-sentinelle', cat: 'prix', image: '/certs/prix-sentinelle-2026.jpg',
    title: { fr: 'Certificat de reconnaissance : Sentinelle, cas représentatif (octobre 2026)', en: 'Certificate of recognition: Sentinelle, representative case (October 2026)' },
    issuer: { fr: 'Comité chinois de suivi du Forum sur la coopération sino-africaine', en: 'Chinese Follow-up Committee of the Forum on China-Africa Cooperation' } },
  { id: 'data-tour', cat: 'prix', image: '/certs/data-tour-2026.jpg',
    title: { fr: 'Certificat de participation, Data Tour 2026 (phase nationale)', en: 'Certificate of participation, Data Tour 2026 (national phase)' },
    issuer: 'Data Afrique Hub' },
  { id: 'afrilabs', cat: 'benevolat', image: '/certs/afrilabs-aag-2026.jpg',
    title: { fr: 'Certificat d’appréciation, bénévole à l’AfriLabs Annual Gathering 2026', en: 'Certificate of appreciation, volunteer at AfriLabs Annual Gathering 2026' },
    issuer: 'AfriLabs' },
  { id: 'gci-tokyo', cat: 'ia', status: 'en-cours', short: 'GCI',
    title: 'GCI World (Global Consumer Intelligence)', issuer: { fr: 'Matsuo-Iwasawa Lab, Université de Tokyo', en: 'Matsuo-Iwasawa Lab, University of Tokyo' } },
  { id: 'mle', cat: 'ia', status: 'en-cours', title: 'Machine Learning Engineer', issuer: 'iSHEERO × DataCamp' },
  { id: 'udemy-100', cat: 'prog', status: 'en-cours', title: '100 Days of Python', issuer: 'Udemy' },
  { id: 'dc-1', cat: 'datacamp', issuer: 'DataCamp', verifyUrl: DC + 'f1095a189ae00cc1ebf8a85f1e1272268929e679', title: 'Data Types in Python' },
  { id: 'dc-2', cat: 'datacamp', issuer: 'DataCamp', verifyUrl: DC + '2e1607589a30c1f2951fd963064fc835eacb2bf8', title: { fr: 'Boîte à outils Python', en: 'Python Toolbox' } },
  { id: 'dc-3', cat: 'datacamp', issuer: 'DataCamp', verifyUrl: DC + 'd3582971fdc327d38bf8fe5c449f61cfd8f3e6ba', title: { fr: 'Introduction à FastAPI', en: 'Introduction to FastAPI' } },
  { id: 'dc-4', cat: 'datacamp', issuer: 'DataCamp', verifyUrl: DC + 'd24f5d18b4ae739bcee5163ace33440597d49953', title: { fr: 'Introduction aux API en Python', en: 'Introduction to APIs in Python' } },
  { id: 'dc-5', cat: 'datacamp', issuer: 'DataCamp', verifyUrl: DC + '317a3cf5dcf3729371ba31573edcd7f3033e1dab', title: { fr: 'Python intermédiaire pour développeurs', en: 'Intermediate Python for Developers' } },
  { id: 'dc-6', cat: 'datacamp', issuer: 'DataCamp', verifyUrl: DC + '2b81e09e76d2c1f96664aafc6cd4f2bd880f28a9', title: { fr: 'Introduction à Python pour les développeurs', en: 'Introduction to Python for Developers' } },
  { id: 'dc-7', cat: 'datacamp', issuer: 'DataCamp', verifyUrl: DC + '9c62652b6248c410e747bd6c578f081af789e98d', title: { fr: 'Structures de données et algorithmes en Python', en: 'Data Structures and Algorithms in Python' } },
  { id: 'dc-8', cat: 'datacamp', issuer: 'DataCamp', verifyUrl: DC + '24a1eafac2dcade708fe65bd7bf3afa4a020f4f8', title: { fr: 'Introduction au SQL', en: 'Introduction to SQL' } },
  { id: 'dc-9', cat: 'datacamp', issuer: 'DataCamp', verifyUrl: DC + '5e9c08f7a3502a34d92da41de09455cc23ce2436', title: { fr: 'Validation de modèles en Python', en: 'Model Validation in Python' } },
];

export const CAT_KEYS = ['all', 'prix', 'benevolat', 'ia', 'prog', 'datacamp'];

export const kindOf = (c) =>
  c.status === 'en-cours' ? 'progress' : c.verifyUrl ? 'link' : c.image ? 'image' : 'pending';

export const srcOf = (cert) => cert.image;
