import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { COMPETENCE_CODES } from './data/competences';

/** L'identifiant (et l'URL) d'une entrée = le nom de son dossier. */
const dossier = ({ entry }: { entry: string }) => entry.replace(/\/index\.md$/, '');

/**
 * PROJETS
 * Un projet = un dossier dans src/content/projets/<identifiant>/
 *   - index.md          → texte + fiche du projet (frontmatter)
 *   - images/...        → captures d'écran, schémas…
 * Voir README.md pour le modèle complet.
 */
const projets = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/projets', generateId: dossier }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      resume: z.string(),
      /** 1 = première année, 2 = deuxième année */
      annee: z.union([z.literal(1), z.literal(2)]),
      /** "formation" (cours, AP, TP…) ou "stage" */
      cadre: z.enum(['formation', 'stage']),
      /** Identifiant du stage (dossier dans src/content/stages) si cadre = stage */
      stage: reference('stages').optional(),
      /** Individuel, En groupe, Professionnel… */
      type: z.string(),
      /** Nature du projet : Application, Script, Automatisation… */
      categorie: z.string(),
      /** Date ou période, texte libre : "Septembre 2025", "Mai – juin 2026" */
      date: z.string(),
      /** Ordre d'affichage (plus petit = en premier) */
      ordre: z.number().default(100),
      /** Logos affichés comme visuel du projet (noms de technologies, 3 max) */
      logos: z.array(z.string()).default([]),
      technologies: z.array(z.string()).default([]),
      competences: z
        .array(
          z.object({
            code: z.enum(COMPETENCE_CODES),
            detail: z.string().optional(),
          }),
        )
        .default([]),
      /**
       * Productions associées (images) : listées en fin de page, numérotées,
       * et reprises dans le tableau de synthèse (champ `titre`).
       */
      galerie: z
        .array(
          z.object({
            /** Image de la production. Absente = emplacement « image à ajouter » */
            src: image().optional(),
            /** Intitulé court, repris dans le tableau de synthèse */
            titre: z.string(),
            legende: z.string(),
            /** Capture, Schéma, Diagramme, Interface, Code… */
            type: z.string().optional(),
          }),
        )
        .default([]),
      /** Période au format du tableau de synthèse : « du JJ/MM/AA au JJ/MM/AA » */
      periode: z.string().optional(),
      liens: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
      /** Points clés affichés en haut de page (facultatif) */
      pointsCles: z.array(z.string()).default([]),
      bilan: z.string().optional(),
      /** Affiche un badge « À compléter » */
      aCompleter: z.boolean().default(false),
      /** true = projet masqué du site */
      brouillon: z.boolean().default(false),
    }),
});

/**
 * STAGES
 * Un stage = un dossier dans src/content/stages/<identifiant>/index.md
 * Les missions du stage sont des projets dont `stage:` vaut cet identifiant.
 */
const stages = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/stages', generateId: dossier }),
  schema: ({ image }) =>
    z.object({
      entreprise: z.string(),
      resume: z.string(),
      annee: z.union([z.literal(1), z.literal(2)]),
      secteur: z.string(),
      lieu: z.string(),
      dates: z.string(),
      duree: z.string(),
      tuteur: z.string().optional(),
      siteWeb: z.string().optional(),
      ordre: z.number().default(100),
      /** Logos affichés comme visuel du stage (noms de technologies, 3 max) */
      logos: z.array(z.string()).default([]),
      technologies: z.array(z.string()).default([]),
      missions: z.array(z.string()).default([]),
      problematiques: z.array(z.string()).default([]),
      galerie: z
        .array(z.object({ src: image(), titre: z.string().optional(), legende: z.string(), type: z.string().optional() }))
        .default([]),
      /** Déroulement du stage semaine par semaine (d'après les comptes rendus d'activité) */
      semaines: z
        .array(
          z.object({
            numero: z.number(),
            dates: z.string(),
            titre: z.string(),
            resume: z.string(),
            /** identifiant d'un projet (réalisation) lié à cette semaine */
            realisation: z.string().optional(),
          }),
        )
        .default([]),
      liens: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
      bilan: z.string().optional(),
      aCompleter: z.boolean().default(false),
      brouillon: z.boolean().default(false),
    }),
});

export const collections = { projets, stages };
