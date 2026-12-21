---
titre: Automatisation n8n — Nextcloud vers Open Notebook
resume: Héberger n8n et Open Notebook avec Docker, puis créer un flux qui récupère automatiquement les documents de Nextcloud, les trie, les convertit et les injecte comme sources dans Open Notebook.
annee: 1
cadre: stage
stage: etayage
type: Professionnel — individuel, puis en binôme avec Noa Perez
categorie: Automatisation
date: Mai – juin 2026
periode: du 18/05/26 au 12/06/26
ordre: 1
couverture: ./images/workflow-n8n-partie-3.png
couvertureAlt: Partie du workflow n8n avec un aiguillage selon le type de fichier
technologies:
  - n8n
  - Open Notebook
  - Nextcloud
  - Docker
  - JavaScript
  - API REST
pointsCles:
  - Flux livré et validé par le tuteur
  - Apprentissage autonome de Docker, n8n et des clés API
  - Version multi-cloud réalisée en binôme avec un autre stagiaire
competences:
  - code: B1.2
    detail: Rédaction de fiches support destinées aux utilisateurs qui rencontrent des difficultés avec Nextcloud.
  - code: B1.4
    detail: Un objectif clair a été défini en amont avec mon tuteur. J'ai ensuite installé et configuré les outils nécessaires pour l'atteindre, conçu la solution, puis livré un résultat fonctionnel à mon tuteur en fin de cycle.
  - code: B1.5
    detail: Hébergement et connexion des applications n8n et Open Notebook dans des conteneurs Docker, puis mise à disposition d'un formulaire qui permet à l'utilisateur de lancer l'import lui-même.
  - code: B1.6
    detail: Cette production m'a amené à apprendre de façon autonome le fonctionnement de Docker, de n8n et des clés API, avec l'appui ponctuel de mon tuteur.
  - code: B2.1
    detail: J'ai conçu une solution pensée pour être maintenable, évolutive et directement exploitable en conditions réelles.
  - code: B2.2
    detail: Après présentation de la première version fonctionnelle du flux n8n à mon tuteur, j'ai intégré ses retours afin d'améliorer et d'optimiser la solution (doublons, tri par type, multi-cloud).
  - code: B2.3
    detail: Les données issues de Nextcloud ont été collectées, puis traitées et transformées pour être converties aux formats .txt et .md, compatibles avec Open Notebook. Une table de suivi évite les doublons.
galerie:
  - src: ./images/workflow-n8n-partie-1.png
    titre: Workflow n8n en 3 parties
    legende: "Partie 1 : formulaire et récupération des notebooks via l'API d'Open Notebook."
    type: Diagramme
  - src: ./images/workflow-n8n-partie-2.png
    titre: Workflow n8n en 3 parties
    legende: "Partie 2 : lecture du dossier Nextcloud et filtrage des fichiers déjà traités."
    type: Diagramme
  - src: ./images/workflow-n8n-partie-3.png
    titre: Workflow n8n en 3 parties
    legende: "Partie 3 : traitement selon le type de fichier, puis envoi vers Open Notebook."
    type: Diagramme
  - src: ./images/conteneur-docker.png
    titre: Conteneurs Docker d'Open Notebook et n8n
    legende: n8n, Open Notebook et sa base SurrealDB, chacun dans son conteneur.
    type: Capture
  - src: ./images/opennotebook.png
    titre: Page Open Notebook hébergée en local
    legende: Le carnet alimenté par le flux.
    type: Capture
documents:
  - Fiches support Nextcloud (dossier de stage)
  - Comptes rendus d'activité hebdomadaires (semaines 1, 2 et 4)
liens:
  - label: Dossier de stage Etayage (SharePoint du lycée)
    url: https://siovhblyceebasch-my.sharepoint.com/:f:/g/personal/raphael_bulourde_lycee-basch_fr/IgDL5MIV9NjRSJ4eXHVZogygAX6dHhldAmPMD8V2KkYggpQ?e=63SnjP
  - label: Images complémentaires (SharePoint du lycée)
    url: https://siovhblyceebasch-my.sharepoint.com/:f:/g/personal/raphael_bulourde_lycee-basch_fr/IgB2SDPQXE5oTIQNl-lM8SenAX3BQ2WQEgH23O3lyOR6iEU?e=JNeMWE
bilan: "[Bilan personnel — par exemple : découverte de l'automatisation « low-code » et de Docker, compréhension des API et des clés d'authentification, importance des retours du tuteur pour faire évoluer une solution.]"
---

## Contexte

Chez **Etayage**, les clients disposent de **fiches support** stockées dans **Nextcloud**, leur espace de stockage en ligne. L'entreprise voulait que ces documents alimentent automatiquement **Open Notebook**, un outil open source de prise de notes et de recherche assisté par IA. Les utilisateurs pourraient ainsi interroger leurs fiches au lieu de les chercher à la main.

Au départ, aucun lien n'existait entre ces outils : les fiches dormaient dans Nextcloud. C'était ma **première mission** du stage (semaine 1), poursuivie en semaine 2 puis en semaine 4.

## Objectifs

- Héberger **n8n** (outil d'automatisation) et **Open Notebook** dans des conteneurs **Docker**.
- Connecter Nextcloud, n8n et Open Notebook grâce à leurs **API**.
- Créer un flux qui **lit les documents** de Nextcloud, les **met en forme** et les **injecte** comme sources de connaissance dans Open Notebook.
- Ne jamais envoyer **deux fois** le même document.

## Réalisation

### 1. Découvrir les outils et les héberger (semaine 1)

Je ne connaissais ni Docker, ni n8n, ni Open Notebook. J'ai commencé par les prendre en main, puis j'ai lancé chaque application dans son **conteneur Docker**. Open Notebook s'appuie sur une base **SurrealDB**, elle aussi conteneurisée.

![Conteneurs Docker du projet](./images/conteneur-docker.png "n8n, Open Notebook et SurrealDB tournent chacun dans leur conteneur.")

En parallèle, j'ai rédigé des **fiches support** pour aider les utilisateurs qui rencontrent des difficultés avec Nextcloud. Ce sont justement ces fiches que le flux doit ensuite transmettre à Open Notebook.

> [!PROBLEME] Faire communiquer trois applications
> Chaque outil a sa propre API et son propre mode d'authentification. Il fallait configurer les **clés API** entre Nextcloud, n8n et Open Notebook, ainsi que la clé de l'**API OpenAI** utilisée pour enrichir les traitements.

> [!SOLUTION]
> J'ai lu la documentation de chaque API, testé les connexions une par une dans n8n, puis ajusté la configuration avec l'aide de mon tuteur. Les connexions entre services passent par des clés API sécurisées.

### 2. Un premier flux complet

À la fin de la première semaine, deux flux fonctionnaient :

- **flux 1** : supprimer toutes les sources d'un carnet Open Notebook, pour repartir de zéro ;
- **flux 2** : lire les documents Nextcloud, les mettre en forme dans n8n, puis les injecter dans Open Notebook.

### 3. Industrialiser le flux (semaine 2)

Après une présentation à mon tuteur, j'ai fiabilisé le flux.

![Partie 2 du workflow](./images/workflow-n8n-partie-2.png "Lecture du dossier Nextcloud, puis filtre : seuls les fichiers absents de la table de suivi passent.")

> [!PROBLEME] Les mêmes documents étaient envoyés à chaque exécution
> Le flux relisait tout le dossier Nextcloud à chaque lancement. Les documents déjà importés étaient donc ajoutés une nouvelle fois dans Open Notebook.

> [!SOLUTION]
> J'ai créé une **table de suivi** en base de données. Avant chaque envoi, le flux vérifie si le fichier y figure déjà. S'il est nouveau, il l'insère dans la table puis l'envoie. J'ai aussi ajouté une **lecture récursive** pour traiter les sous-dossiers.

> [!PROBLEME] Tous les fichiers ne se traitent pas de la même façon
> Open Notebook attend du texte, alors que Nextcloud contient aussi des images et des enregistrements audio.

> [!SOLUTION]
> Un nœud **Switch** aiguille chaque fichier selon son type : extraction du texte (converti en .txt ou .md), analyse d'image ou transcription audio. Chaque branche se termine par une requête `POST` vers Open Notebook.

![Partie 3 du workflow](./images/workflow-n8n-partie-3.png "L'aiguillage (Switch) applique le bon traitement à chaque type de fichier.")

### 4. Un flux utilisable par tous (semaine 4, avec Noa Perez)

> [!PROBLEME] Un flux figé sur un seul carnet et un seul cloud
> Le carnet de destination était saisi à la main dans le flux, et celui-ci ne fonctionnait que pour le cloud d'un seul client. Ce n'était pas exploitable par quelqu'un d'autre que moi.

> [!SOLUTION]
> Avec **Noa Perez**, un autre stagiaire, nous avons ajouté un **formulaire dynamique**. Ses menus déroulants listent les carnets récupérés par l'API d'Open Notebook et les dossiers de Nextcloud. Le flux s'adapte désormais à **tous les clouds** hébergés par Etayage.

![Partie 1 du workflow](./images/workflow-n8n-partie-1.png "Le formulaire récupère la liste des carnets via l'API, puis propose le choix à l'utilisateur.")

## Résultat final

Un utilisateur remplit un formulaire, choisit son carnet et son dossier, et les nouveaux documents de Nextcloud sont automatiquement triés, convertis et ajoutés comme sources dans Open Notebook, sans doublon. La solution a été validée par mon tuteur.

![Open Notebook alimenté par le flux](./images/opennotebook.png "Le carnet « test » et ses sources, importées automatiquement depuis Nextcloud.")
