import * as icons from 'simple-icons';

/**
 * Associe un nom de technologie (tel qu'écrit dans les projets) à son logo.
 * - `icon` : nom de l'export dans le paquet `simple-icons` (https://simpleicons.org)
 * - sans icône, un monogramme coloré est affiché à la place.
 *
 * Pour ajouter une technologie : ajoutez simplement une ligne ici.
 */
type TechDef = { icon?: string; color?: string; categorie: Categorie };

export type Categorie = 'Langage' | 'Framework' | 'Données' | 'Outil' | 'Infrastructure';

const TECHS: Record<string, TechDef> = {
  Python: { icon: 'siPython', categorie: 'Langage' },
  JavaScript: { icon: 'siJavascript', color: 'C9A600', categorie: 'Langage' },
  TypeScript: { icon: 'siTypescript', categorie: 'Langage' },
  Dart: { icon: 'siDart', categorie: 'Langage' },
  PHP: { icon: 'siPhp', categorie: 'Langage' },
  'HTML / CSS': { icon: 'siHtml5', categorie: 'Langage' },
  HTML: { icon: 'siHtml5', categorie: 'Langage' },
  CSS: { icon: 'siCss', categorie: 'Langage' },
  SQL: { icon: 'siMysql', categorie: 'Données' },
  Bash: { icon: 'siGnubash', categorie: 'Langage' },
  'Batch / PowerShell': { color: '2671BE', categorie: 'Langage' },
  PowerShell: { color: '2671BE', categorie: 'Langage' },
  Flutter: { icon: 'siFlutter', categorie: 'Framework' },
  NestJS: { icon: 'siNestjs', categorie: 'Framework' },
  React: { icon: 'siReact', color: '149ECA', categorie: 'Framework' },
  Astro: { icon: 'siAstro', categorie: 'Framework' },
  MySQL: { icon: 'siMysql', categorie: 'Données' },
  JSON: { icon: 'siJson', color: '1F2937', categorie: 'Données' },
  CSV: { color: '217346', categorie: 'Données' },
  Docker: { icon: 'siDocker', color: '1D63ED', categorie: 'Infrastructure' },
  Nextcloud: { icon: 'siNextcloud', categorie: 'Infrastructure' },
  WordPress: { icon: 'siWordpress', categorie: 'Infrastructure' },
  'WP-CLI': { icon: 'siWordpress', categorie: 'Outil' },
  n8n: { icon: 'siN8n', color: 'EA4B71', categorie: 'Outil' },
  'Open Notebook': { color: '5B5BD6', categorie: 'Outil' },
  'API REST': { color: '0E7490', categorie: 'Outil' },
  Odoo: { icon: 'siOdoo', categorie: 'Outil' },
  Git: { icon: 'siGit', categorie: 'Outil' },
  GitHub: { icon: 'siGithub', color: '181717', categorie: 'Outil' },
  GitLab: { icon: 'siGitlab', categorie: 'Outil' },
  'Visual Studio Code': { color: '007ACC', categorie: 'Outil' },
  Bootstrap: { icon: 'siBootstrap', categorie: 'Framework' },
  Vite: { icon: 'siVite', categorie: 'Outil' },
  Symfony: { icon: 'siSymfony', color: '000000', categorie: 'Framework' },
  Doctrine: { icon: 'siDoctrine', categorie: 'Framework' },
  MariaDB: { icon: 'siMariadb', color: '003545', categorie: 'Données' },
  Apache: { icon: 'siApache', categorie: 'Infrastructure' },
  Linux: { icon: 'siLinux', color: '1F2937', categorie: 'Infrastructure' },
  'VMware vSphere': { icon: 'siVmware', color: '607078', categorie: 'Infrastructure' },
  'Talend API Tester': { icon: 'siTalend', categorie: 'Outil' },
  'draw.io': { icon: 'siDiagramsdotnet', categorie: 'Outil' },
};

export type Tech = {
  name: string;
  path?: string;
  color: string;
  monogram: string;
  categorie: Categorie | 'Autre';
};

function monogramOf(name: string) {
  const words = name.replace(/[^A-Za-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

export function getTech(name: string): Tech {
  const def = TECHS[name];
  const icon = def?.icon ? (icons as Record<string, any>)[def.icon] : undefined;
  return {
    name,
    path: icon?.path,
    color: '#' + (def?.color ?? icon?.hex ?? '475569'),
    monogram: monogramOf(name),
    categorie: def?.categorie ?? 'Autre',
  };
}
