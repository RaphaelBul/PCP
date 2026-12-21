---
titre: Workflow n8n Nextcloud → Open Notebook
resume: Automatisation n8n qui relie Nextcloud et Open Notebook via leurs API, avec formulaires dynamiques, filtrage des doublons et conversion des fichiers en .txt / .md.
annee: 1
cadre: stage
stage: etayage
type: Professionnel — individuel
categorie: Automatisation
date: "[Période — ex. mai 2026]"
ordre: 1
couverture: ./images/workflow-n8n-partie-3.png
couvertureAlt: Partie du workflow n8n avec un routage selon le type de fichier
technologies:
  - n8n
  - Open Notebook
  - Nextcloud
  - Docker
  - JavaScript
  - API REST
pointsCles:
  - Workflow livré et fonctionnel en fin de cycle
  - Apprentissage autonome de n8n et des clés API
  - Version améliorée après les retours du tuteur
competences:
  - code: B1.4
    detail: Un objectif clair a été défini en amont avec mon tuteur. J'ai ensuite installé et configuré les outils nécessaires pour l'atteindre, conçu la solution, puis livré un résultat fonctionnel à mon tuteur en fin de cycle.
  - code: B1.6
    detail: Cette production m'a amené à apprendre de façon autonome le fonctionnement de n8n ainsi que l'utilisation des clés API, avec l'appui ponctuel de mon tuteur.
  - code: B2.1
    detail: J'ai conçu une solution pensée pour être maintenable, évolutive et directement exploitable en conditions réelles.
  - code: B2.2
    detail: Après présentation de la première version fonctionnelle du flux n8n à mon tuteur, j'ai intégré ses retours afin d'améliorer et d'optimiser la solution.
  - code: B2.3
    detail: Les données issues de Nextcloud ont été collectées, puis traitées et transformées pour être converties aux formats .txt et .md, compatibles avec Open Notebook.
galerie:
  - src: ./images/workflow-n8n-partie-1.png
    legende: "Workflow — partie 1 : formulaire, récupération des notebooks via l'API et choix de l'utilisateur"
    type: Diagramme
  - src: ./images/workflow-n8n-partie-2.png
    legende: "Workflow — partie 2 : liste des fichiers d'un dossier Nextcloud et filtrage des fichiers déjà traités"
    type: Diagramme
  - src: ./images/workflow-n8n-partie-3.png
    legende: "Workflow — partie 3 : traitement selon le type de fichier (texte, image, audio) puis envoi vers Open Notebook"
    type: Diagramme
  - src: ./images/opennotebook.png
    legende: Interface d'Open Notebook — carnet alimenté par le workflow
    type: Capture
  - src: ./images/conteneur-docker.png
    legende: Conteneurs Docker du projet (n8n, Open Notebook, SurrealDB)
    type: Capture
liens:
  - label: Images complémentaires (SharePoint du lycée)
    url: https://siovhblyceebasch-my.sharepoint.com/:f:/g/personal/raphael_bulourde_lycee-basch_fr/IgB2SDPQXE5oTIQNl-lM8SenAX3BQ2WQEgH23O3lyOR6iEU?e=JNeMWE
bilan: "[Bilan personnel — ex. découverte de l'automatisation « low-code », compréhension du fonctionnement des API et des clés d'authentification, importance des retours utilisateur pour faire évoluer une solution.]"
---

## Contexte

Lors de mon stage chez **Etayage**, l'entreprise utilisait deux services hébergés dans le cloud : **Nextcloud**, pour le stockage des documents, et **Open Notebook**, un outil de prise de notes et de recherche assisté par IA.

Les documents stockés dans Nextcloud devaient être transférés à la main dans Open Notebook. L'objectif était d'**automatiser** ce transfert. [Préciser éventuellement le besoin exact exprimé par le tuteur]

## Objectifs

- Relier **Nextcloud** et **Open Notebook** grâce à leurs **API**.
- Permettre à l'utilisateur de choisir, via un **formulaire**, le carnet (notebook) de destination et le dossier Nextcloud source.
- Ne traiter que les **nouveaux fichiers** (pas de doublons).
- **Convertir et formater** les fichiers dans un format exploitable par Open Notebook (.txt et .md).

## Déroulement et réalisation

1. **Définition de l'objectif** avec mon tuteur.
2. **Mise en place de l'environnement** : déploiement de n8n, d'Open Notebook et de sa base SurrealDB dans des **conteneurs Docker**.
3. **Prise en main de n8n et des API** : apprentissage autonome du fonctionnement des nœuds, des requêtes HTTP et de l'authentification par **clé API**.
4. **Conception du workflow** en trois parties :
   - un **formulaire dynamique** dont les menus déroulants sont remplis à partir des notebooks récupérés par l'API d'Open Notebook ;
   - la **lecture du dossier Nextcloud** puis un **filtre** qui ne laisse passer que les fichiers absents de la table de suivi ;
   - un **aiguillage (Switch)** selon le type de fichier : extraction du texte, analyse d'image ou transcription audio, puis envoi vers Open Notebook en requête `POST`.
5. **Présentation d'une première version** à mon tuteur, puis **intégration de ses retours** pour améliorer et optimiser le flux.
6. **Livraison** d'un workflow fonctionnel en fin de cycle.

## Difficultés rencontrées

- **Découverte de n8n et des API** : je n'avais jamais utilisé ces outils. J'ai appris en autonomie grâce à la documentation et à l'expérimentation, avec l'appui ponctuel de mon tuteur.
- **Formats de fichiers hétérogènes** : Open Notebook attendait du texte. Il a fallu prévoir un traitement par type de fichier et une conversion en .txt / .md.
- **Éviter les doublons** : une table de suivi et un filtre garantissent qu'un fichier n'est envoyé qu'une seule fois.
- [Autre difficulté éventuelle à compléter]

## Résultat final

Un workflow n8n opérationnel : l'utilisateur remplit un formulaire, choisit son carnet et son dossier, et les nouveaux documents Nextcloud sont automatiquement convertis puis ajoutés à Open Notebook. La solution est maintenable et a été validée par mon tuteur.
