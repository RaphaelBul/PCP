/**
 * Référentiel des compétences du BTS SIO (blocs 1 et 2, option SLAM).
 * Les projets référencent ces compétences par leur code (ex. "B2.1").
 */
export const COMPETENCES = {
  'B1.1': {
    bloc: 1,
    label: 'Gérer le patrimoine informatique',
  },
  'B1.2': {
    bloc: 1,
    label: "Répondre aux incidents et aux demandes d'assistance et d'évolution",
  },
  'B1.3': {
    bloc: 1,
    label: "Développer la présence en ligne de l'organisation",
  },
  'B1.4': {
    bloc: 1,
    label: 'Travailler en mode projet',
  },
  'B1.5': {
    bloc: 1,
    label: 'Mettre à disposition des utilisateurs un service informatique',
  },
  'B1.6': {
    bloc: 1,
    label: 'Organiser son développement professionnel',
  },
  'B2.1': {
    bloc: 2,
    label: 'Concevoir et développer une solution applicative',
  },
  'B2.2': {
    bloc: 2,
    label: "Assurer la maintenance corrective ou évolutive d'une solution applicative",
  },
  'B2.3': {
    bloc: 2,
    label: 'Gérer les données',
  },
} as const;

export type CompetenceCode = keyof typeof COMPETENCES;

export const COMPETENCE_CODES = Object.keys(COMPETENCES) as [CompetenceCode, ...CompetenceCode[]];

export const BLOCS = {
  1: 'Bloc 1 — Support et mise à disposition de services informatiques',
  2: 'Bloc 2 — Conception et développement d’applications (SLAM)',
} as const;
