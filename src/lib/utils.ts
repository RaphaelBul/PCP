import { getCollection, type CollectionEntry } from 'astro:content';

/**
 * Construit un lien interne qui respecte le sous-chemin de GitHub Pages.
 * url('/stages/') → '/PCP/stages/' si le site est servi sous /PCP/.
 * Toujours utiliser cette fonction pour les liens internes.
 */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}

/** Vrai si le chemin courant correspond à une section du menu. */
export function isActive(current: string, target: string): boolean {
  const c = current.replace(/\/+$/, '/') ;
  const t = url(target);
  if (target === '/') return c === t;
  return c.startsWith(t);
}

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Échappe un texte et entoure chaque [placeholder] d'une balise <mark class="ph">,
 * pour qu'il soit bien visible sur le site tant qu'il n'est pas complété.
 */
export function ph(text: string | undefined | null): string {
  if (!text) return '';
  return escape(text).replace(/\[(?!!)([^\]]+)\]/g, '<mark class="ph" title="À compléter">[$1]</mark>');
}

export const hasPlaceholder = (text?: string | null) => !!text && /\[[^\]]+\]/.test(text);

export type Projet = CollectionEntry<'projets'>;
export type Stage = CollectionEntry<'stages'>;

const visible = <T extends { data: { brouillon: boolean } }>(e: T) => !e.data.brouillon;
const byOrder = <T extends { data: { ordre: number } }>(a: T, b: T) => a.data.ordre - b.data.ordre;

export async function getProjets(filter?: (p: Projet) => boolean): Promise<Projet[]> {
  const all = await getCollection('projets', visible);
  return all.filter(filter ?? (() => true)).sort(byOrder);
}

export async function getStages(): Promise<Stage[]> {
  return (await getCollection('stages', visible)).sort((a, b) => a.data.annee - b.data.annee || byOrder(a, b));
}

export const anneeLabel = (n: 1 | 2) => (n === 1 ? '1re année' : '2e année');
export const anneeUrl = (n: 1 | 2) => (n === 1 ? '/premiere-annee/' : '/deuxieme-annee/');
