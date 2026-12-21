# Portfolio de compétences (PCP) — BTS SIO SLAM

Site statique de présentation de mes projets de BTS SIO (option SLAM), construit avec [Astro](https://astro.build) et déployé sur **GitHub Pages** : https://raphaelbul.github.io/PCP/

- **Présentation** : accès aux réalisations, parcours de professionnalisation (formation + stages) et tableau de synthèse des compétences, avec téléchargement du tableau officiel (.xlsx).
- **Première année / Deuxième année** : réalisations en cours de formation, chacune avec sa page détaillée, et le résumé des technologies et compétences de l'année.
- **Stages** : une page par stage (entreprise, contexte, missions, problématiques, réalisations, compétences).

## Démarrer

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # vérifie les types puis génère le site dans public/
npm run preview   # prévisualise le build
```

Node.js 22 ou plus est nécessaire.

## Où modifier quoi ?

| Je veux…                                   | Fichier                                         |
| ------------------------------------------ | ----------------------------------------------- |
| Changer nom, établissement, session, années | `src/data/profil.ts`                          |
| Publier le tableau de synthèse officiel    | `static/documents/tableau-de-synthese.xlsx`     |
| Ajouter / modifier un projet               | `src/content/projets/<projet>/index.md`         |
| Ajouter / modifier un stage                | `src/content/stages/<stage>/index.md`           |
| Ajouter le logo d'une technologie          | `src/data/technologies.ts`                      |
| Changer les couleurs / la typographie      | `src/styles/global.css` (variables en haut)     |

### Les placeholders

Tout texte écrit **entre crochets** — par exemple `[Ville]` ou `[à vérifier]` — est automatiquement surligné en orange sur le site. Il suffit de chercher `[` dans le projet pour retrouver tout ce qui reste à compléter.

## Ajouter un projet

1. Dupliquez le dossier `src/content/projets/projet-2e-annee-exemple/` (modèle masqué du site par `brouillon: true`) et renommez-le (le nom du dossier devient l'adresse de la page : `/projets/<nom-du-dossier>/`).
2. Déposez les images dans son sous-dossier `images/`.
3. Complétez `index.md` en passant `brouillon: false` :

```yaml
---
titre: Nom du projet
resume: Une ou deux phrases affichées sur la carte.
annee: 2                    # 1 ou 2
cadre: formation            # formation ou stage
# stage: etayage            # si cadre: stage → nom du dossier du stage
type: En groupe             # Individuel, En groupe, Professionnel…
categorie: Application web
date: Février 2027
ordre: 1                    # ordre d'affichage
logos: [PHP, MySQL]           # visuel du projet (3 logos max)
technologies: [PHP, MySQL, HTML / CSS, Git]
pointsCles:
  - Un point fort du projet
competences:
  - code: B2.1
    detail: Ce que j'ai fait qui relève de cette compétence.
periode: du 05/01/27 au 12/02/27   # format du tableau de synthèse
galerie:                    # productions associées (P1, P2… dans le tableau)
  - src: ./images/accueil.png
    titre: Page d'accueil   # intitulé repris dans le tableau de synthèse
    legende: Page d'accueil de l'application
    type: Capture          # Capture, Schéma, Diagramme, Interface, Code…
  - titre: Cahier des charges   # sans src : emplacement « image à ajouter »
    legende: Capture du cahier des charges
liens:
  - label: Dépôt GitLab
    url: https://gitlab.com/...
bilan: Ce que ce projet m'a apporté.
aCompleter: false
brouillon: false            # true = masqué du site
---

## Contexte
...
## Objectifs
...
## Déroulement et réalisation
...
## Difficultés rencontrées
...
## Résultat final
...
```

Tous les champs facultatifs (logos, galerie, compétences, liens, bilan…) peuvent être retirés : la section correspondante disparaît simplement de la page. Les sections du texte (`## …`) sont libres et alimentent automatiquement le sommaire.

Les codes de compétences possibles sont `B1.1` à `B1.6` et `B2.1` à `B2.3` (voir `src/data/competences.ts`). Le **tableau de synthèse** de la page d'accueil se met à jour tout seul.

## Tableau de synthèse officiel (.xlsx)

Le tableau de synthèse de l'épreuve E5 est un **fichier fixe** : `static/documents/tableau-de-synthese.xlsx`. Le bouton « Tableau de synthèse officiel (.xlsx) » du site le propose au téléchargement. Pour le mettre à jour, remplacez simplement ce fichier (en gardant le même nom).

Les productions y sont numérotées **P1, P2…** comme dans la section « Productions associées » de chaque page projet : pensez à garder les deux cohérents.

## Écrire le récit d'un projet

Le texte d'un projet se lit comme un exposé : les images s'insèrent au fil du texte et les problèmes rencontrés sont mis en évidence.

```markdown
![Texte alternatif](./images/capture.png "Légende affichée sous l'image")

> [!PROBLEME] Titre court du problème
> Ce qui s'est passé.

> [!SOLUTION]
> Comment je l'ai résolu.
```

Autres encadrés disponibles : `[!RESULTAT]`, `[!INFO]` et `[!IMAGE]` (emplacement d'une image importante encore à ajouter). Le nombre de problèmes résolus s'affiche automatiquement en haut de la page.

## Ajouter un stage

Créez `src/content/stages/<nom>/index.md` (modèle : `etayage-2e-annee`). Pour détailler une mission, créez un projet avec `cadre: stage` et `stage: <nom>` : il apparaîtra automatiquement sur la page du stage et sur la page de l'année.

## Déploiement GitHub Pages

Le workflow `.github/workflows/deploy.yml` compile le site et le publie à chaque push sur `main`.

**Réglage à faire une seule fois** : dans le dépôt GitHub, *Settings → Pages → Build and deployment → Source* : choisir **GitHub Actions**.

- Le site est servi sous `https://raphaelbul.github.io/PCP/`. Le workflow transmet ce sous-chemin à Astro via `BASE_PATH` ; tous les liens internes passent par la fonction `url()` (`src/lib/utils.ts`), ils restent donc valides. Attention : le sous-chemin respecte la casse du nom du dépôt (`/PCP/`).
- L'avancement de chaque déploiement est visible dans l'onglet **Actions** du dépôt.

Tester localement le rendu « comme sur GitHub Pages » :

```bash
BASE_PATH=/PCP/ npm run build && npm run preview
```

## Organisation du code

```
src/
├── content/           # CONTENU : projets et stages (Markdown + images)
├── content.config.ts  # Schéma des projets / stages (champs autorisés)
├── data/              # Profil, compétences du référentiel, logos des technologies
├── components/        # Cartes, galerie, visionneuse, tableau de synthèse…
├── layouts/           # Gabarit commun (en-tête, pied de page, SEO)
├── pages/             # Routes du site
└── styles/global.css  # Identité visuelle
static/                # Fichiers copiés tels quels (favicon, photo…)
plugins/               # Surlignage automatique des [placeholders]
```

## Crédits des images

Les captures d'écran proviennent de l'ancien portfolio WordPress. Les versions présentes ici sont des copies d'écran des originaux : pour une qualité maximale, vous pouvez remplacer chaque fichier par l'original **en gardant le même nom**.
