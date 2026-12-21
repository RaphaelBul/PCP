/**
 * Informations générales du portefeuille de compétences.
 *
 * Tout ce qui est entre crochets [ ... ] est un PLACEHOLDER à remplacer.
 * Les placeholders sont automatiquement mis en évidence sur le site
 * (encadré pointillé) pour qu'aucun ne soit oublié avant l'oral.
 */
export const profil = {
  prenom: 'Raphaël',
  nom: 'Bulourde',
  initiales: 'RB',
  option: 'SLAM',
  session: '2027',
  etablissement: 'Lycée Victor et Hélène Basch [à vérifier]',

  /** Années scolaires du BTS (affichées dans le parcours de professionnalisation). */
  annees: {
    1: '2025 – 2026',
    2: '2026 – 2027',
  },

  /**
   * Tableau de synthèse officiel (modèle .xlsx de la circulaire nationale).
   * Déposez le fichier rempli à cet emplacement : static/documents/tableau-de-synthese.xlsx
   * Le bouton de téléchargement s'active automatiquement dès que le fichier existe.
   */
  tableauSynthese: 'documents/tableau-de-synthese.xlsx',

  contact: {
    email: '', // ex. 'prenom.nom@exemple.fr' (laisser vide pour masquer)
    github: 'https://github.com/RaphaelBul',
    linkedin: '',
  },
};
