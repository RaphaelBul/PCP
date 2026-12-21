/**
 * Informations personnelles affichées sur la page d'accueil.
 *
 * Tout ce qui est entre crochets [ ... ] est un PLACEHOLDER à remplacer.
 * Les placeholders sont automatiquement mis en évidence sur le site
 * (encadré pointillé) pour qu'aucun ne soit oublié avant l'oral.
 */
export const profil = {
  prenom: 'Raphaël',
  nom: 'Bulourde',
  initiales: 'RB',
  titre: 'Étudiant en BTS SIO — option SLAM',
  accroche:
    "Passionné d'informatique et plus particulièrement de développement, je conçois des applications et des automatisations utiles, pensées pour les personnes qui les utilisent.",

  /** Photo : déposez le fichier dans static/images/ puis indiquez ici '/images/photo.jpg' */
  photo: null as null | string,

  presentation: [
    "Après le brevet, j'ai suivi une filière générale au lycée avec les spécialités Mathématiques et NSI (Numérique et Sciences Informatiques), puis j'ai obtenu mon baccalauréat.",
    "J'ai toujours été passionné par l'informatique et plus particulièrement par le développement : c'est ce qui m'a conduit vers le BTS SIO, option SLAM.",
    '[Présentation personnelle — quelques lignes sur votre personnalité, vos centres d’intérêt, ce qui vous motive]',
  ],

  etablissement: 'Lycée Victor et Hélène Basch [à vérifier]',
  ville: 'Rennes [à vérifier]',
  promotion: '2025 – 2027 [à vérifier]',
  anneeEnCours: '2e année de BTS SIO (SIO2)',

  contact: {
    email: '[adresse e-mail]',
    linkedin: '', // ex. 'https://www.linkedin.com/in/...'
    github: 'https://github.com/RaphaelBul',
    gitlab: '', // ex. 'https://gitlab.com/...'
  },

  objectifs: {
    court: '[Projet professionnel à court terme — ex. poursuite d’études en licence professionnelle / BUT / alternance]',
    long: '[Projet professionnel à long terme — ex. devenir développeur full-stack / back-end]',
  },
};

/** Parcours scolaire, du plus récent au plus ancien. */
export const parcours = [
  {
    periode: '2025 – 2027',
    titre: 'BTS SIO — option SLAM',
    lieu: 'Lycée Victor et Hélène Basch [à vérifier]',
    detail: 'Services Informatiques aux Organisations, Solutions Logicielles et Applications Métiers.',
    enCours: true,
  },
  {
    periode: '[Année]',
    titre: 'Baccalauréat général',
    lieu: '[Établissement]',
    detail: 'Spécialités Mathématiques et NSI (Numérique et Sciences Informatiques). [Mention éventuelle]',
  },
  {
    periode: '[Année]',
    titre: 'Diplôme national du brevet',
    lieu: '[Établissement]',
    detail: '',
  },
];

/** Compétences techniques, regroupées par domaine (affichées sur l'accueil). */
export const competencesTechniques = [
  {
    domaine: 'Développement',
    items: ['Python', 'Dart', 'Flutter', 'TypeScript', 'NestJS', 'JavaScript', 'HTML / CSS'],
  },
  {
    domaine: 'Données',
    items: ['MySQL', 'SQL', 'JSON', 'CSV'],
  },
  {
    domaine: 'Automatisation & scripts',
    items: ['n8n', 'Bash', 'Batch / PowerShell', 'WP-CLI'],
  },
  {
    domaine: 'Environnement & outils',
    items: ['Docker', 'Git', 'GitHub', 'GitLab', 'Visual Studio Code', 'Nextcloud', 'Odoo'],
  },
];

/** Qualités / savoir-être (à adapter). */
export const softSkills = ['Autonomie', 'Curiosité', 'Travail en équipe', 'Rigueur', '[Autre qualité]'];
