---
titre: Interface d'installation WordPress sur cloud
resume: Formulaire Flutter multi-étapes permettant à un administrateur de configurer un site WordPress (thème, pages, plugins) puis de déclencher son installation automatique sur le cloud d'un client.
annee: 1
cadre: stage
stage: etayage
type: Professionnel — en équipe
categorie: Application
date: "[Période — ex. juin 2026]"
ordre: 2
couverture: ./images/page-bp-com-partie-1.png
couvertureAlt: Formulaire Flutter de création d'une offre WordPress
technologies:
  - Flutter
  - Dart
  - NestJS
  - TypeScript
  - MySQL
  - Docker
  - Bash
  - WP-CLI
  - JSON
  - GitHub
pointsCles:
  - Chaîne complète Flutter → MySQL → NestJS → scripts Bash (WP-CLI)
  - Travail en équipe sur une branche Git dédiée
  - Intégration dans le projet existant Étayage Manager
competences:
  - code: B1.4
    detail: Travail réalisé en équipe sur une branche Git dédiée, en s'appuyant sur une architecture de code existante et en respectant les conventions du projet Étayage Manager.
  - code: B1.5
    detail: Le formulaire Flutter multi-étapes permet à un utilisateur non technique de configurer et déclencher l'installation d'un site complet (template, plugins, pages) pour un client. La chaîne Flutter → MySQL → NestJS → scripts bash (WP-CLI) transforme ces choix en service fonctionnel livré sans intervention manuelle supplémentaire.
  - code: B1.6
    detail: Montée en compétences autonome sur Flutter/Dart, apprentissage de la logique de widgets, gestion du state et manipulation de JSON, en s'appuyant sur la documentation et l'expérimentation.
  - code: B2.1
    detail: Conception d'un formulaire multi-sections (template, plugins, pages) en Flutter, avec maquettage préalable et réflexion sur l'expérience utilisateur avant l'implémentation.
  - code: B2.2
    detail: Évolution du script makeplugins.sh statique vers une version dynamique lisant le JSON généré par le formulaire, et correction du format JSON envoyé en BDD (jsonEncode côté Flutter).
  - code: B2.3
    detail: Structuration des données de configuration en JSON (template, plugins, pages), stockage en BDD via l'API Étayage, et lecture/parsing côté installer NestJS pour alimenter les scripts d'installation.
galerie:
  - src: ./images/page-bp-com-partie-1.png
    legende: "Page « BP COM » en Flutter — informations générales et choix du template"
    type: Interface
  - src: ./images/page-bp-com-partie-2.png
    legende: "Page « BP COM » en Flutter — pages du site et sélection des plugins"
    type: Interface
  - src: ./images/schema-installer-bdd-manager.png
    legende: "Architecture : le Manager enregistre la configuration en base, l'Installer la récupère et lance l'installation"
    type: Schéma
  - src: ./images/schema-base-de-donnees.png
    legende: Schéma de la base de données du projet Étayage Manager
    type: Diagramme
  - src: ./images/image-conteneur-docker-1.png
    legende: Conteneurs Docker du projet (serveur applicatif, nginx, base MySQL, frontend)
    type: Capture
  - src: ./images/image-github.png
    legende: Activité GitHub — branche refactor-card-RaphaelB et pull requests fusionnées
    type: Capture
liens:
  - label: Images complémentaires (SharePoint du lycée)
    url: https://siovhblyceebasch-my.sharepoint.com/:f:/g/personal/raphael_bulourde_lycee-basch_fr/IgBqYcJaALWVSbmDTyxUkoRYAZPKsxhHdolTzE2_lELlj2A?e=6HLEiW
bilan: "[Bilan personnel — ex. première expérience de travail en équipe sur un vrai projet avec Git et les pull requests, découverte de Flutter, compréhension d'une architecture complète front / API / base de données / scripts.]"
---

## Contexte

**Etayage** déploie des sites et des applications sur les clouds de ses clients. L'installation d'un site WordPress (thème, extensions, pages) se faisait jusque-là en grande partie manuellement.

L'application interne **Étayage Manager** permet déjà de gérer les clients et leurs clouds. Ma mission était d'y ajouter une **interface graphique** pour configurer et lancer automatiquement l'installation d'un site WordPress.

## Objectifs

- Concevoir en **Flutter** un formulaire guidant l'administrateur : choix du **template**, des **pages** à créer et des **plugins** à installer.
- **Enregistrer la configuration** en base de données au format JSON via l'API Étayage.
- Faire en sorte que l'**installer** (NestJS) récupère cette configuration et lance les **scripts Bash / WP-CLI** d'installation.
- Livrer un service utilisable par une personne **non technique**.

## Déroulement et réalisation

1. **Analyse de l'existant** : prise en main de l'architecture d'Étayage Manager (Manager, Installer, base de données) et de ses conventions.
2. **Maquettage** du formulaire et réflexion sur l'expérience utilisateur avant l'implémentation.
3. **Développement Flutter** d'un formulaire multi-sections : informations générales, choix du template parmi plusieurs thèmes (Astra, Twenty Twenty-Five, Hello Elementor, Kadence…), pages du site, pages personnalisées et plugins.
4. **Structuration des données** en JSON (`template`, `plugins`, `pages`) et envoi en base via l'API.
5. **Évolution du script `makeplugins.sh`** : d'une liste de plugins statique à une version dynamique qui lit le JSON généré par le formulaire.
6. **Travail en équipe avec Git** : développement sur une branche dédiée, puis fusion par pull request dans la branche `develop`.

## Difficultés rencontrées

- **Apprendre Flutter et Dart** : logique de widgets, gestion de l'état (state) et manipulation du JSON, apprises en autonomie grâce à la documentation et à l'expérimentation.
- **Format JSON incorrect en base** : la configuration n'était pas correctement sérialisée. La correction a consisté à utiliser `jsonEncode` côté Flutter.
- **S'intégrer dans un code existant** : respecter l'architecture et les conventions d'un projet déjà avancé, développé par plusieurs personnes.
- [Autre difficulté éventuelle à compléter]

## Résultat final

Un formulaire Flutter fonctionnel intégré à Étayage Manager. L'administrateur choisit un template, des pages et des plugins ; la configuration est enregistrée en base, puis l'installer NestJS et les scripts Bash / WP-CLI installent automatiquement le site WordPress sur le cloud du client, sans intervention manuelle supplémentaire.
