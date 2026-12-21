---
entreprise: Etayage
resume: Entreprise à mission qui fournit des solutions numériques hébergées (hébergement d'applications, gestion de clouds, déploiements sur mesure) et professionnalise des étudiants.
annee: 1
secteur: Services numériques — hébergement et cloud
lieu: Rennes
dates: 18 mai – 26 juin 2026
duree: 6 semaines
tuteur: Aurélien Lemaire
ordre: 1
couverture: ./images/architecture-etayage.png
couvertureAlt: Schéma de l'architecture Manager / Installer / Base de données d'Etayage
technologies:
  - n8n
  - Docker
  - Nextcloud
  - Flutter
  - Dart
  - NestJS
  - TypeScript
  - MySQL
  - Bash
  - WP-CLI
  - GitHub
missions:
  - Héberger n8n et Open Notebook avec Docker et automatiser l'import des documents de Nextcloud dans Open Notebook.
  - Rédiger des fiches support pour les utilisateurs de Nextcloud.
  - Compléter la page BP-COM d'Etayage-Manager (Flutter) et les scripts d'installation pour déployer des sites WordPress configurés (template, pages, plugins, SMTP).
  - Travailler en équipe sur le projet existant Étayage Manager (branches Git, pull requests).
problematiques:
  - Comment éviter le transfert manuel des documents entre deux services cloud ?
  - Comment permettre à une personne non technique de déployer un site WordPress complet chez un client ?
semaines:
  - numero: 1
    dates: 18 – 22 mai
    titre: Découverte des outils et premier flux n8n
    resume: Prise en main de Nextcloud, Docker, n8n et Open Notebook, rédaction de fiches support Nextcloud, puis premiers flux d'import des documents.
    realisation: workflow-n8n-nextcloud-open-notebook
  - numero: 2
    dates: 26 – 29 mai
    titre: Flux n8n fiabilisé et découverte de l'écosystème Etayage
    resume: Lecture récursive, anti-doublons et tri par type dans n8n, puis installation d'Etayage-Manager, d'Etayage-Installer et de leur base MySQL (lundi férié).
    realisation: workflow-n8n-nextcloud-open-notebook
  - numero: 3
    dates: 1er – 5 juin
    titre: "BP-COM : template et pages"
    resume: Correction de l'affichage de la page, choix du template et des pages enregistrés en JSON, correction de l'Installer qui altérait le JSON.
    realisation: installateur-wordpress-flutter
  - numero: 4
    dates: 8 – 12 juin
    titre: "BP-COM : plugins dynamiques et n8n multi-cloud"
    resume: Interface de sélection des plugins, installation dynamique des plugins et du template en Bash (jq), puis amélioration du flux n8n en binôme avec Noa Perez.
    realisation: installateur-wordpress-flutter
  - numero: 5
    dates: 15 – 19 juin
    titre: Documents de mi-parcours
    resume: Rédaction du contexte professionnel (CEJM), du portefeuille de compétences et du tableau de synthèse, et entretiens avec le tuteur.
  - numero: 6
    dates: 22 – 26 juin
    titre: "BP-COM : configuration SMTP"
    resume: Ajout d'un plugin SMTP configurable depuis l'interface et pris en compte à l'installation, avec correction d'un bug de champs conservés à tort.
    realisation: installateur-wordpress-flutter
galerie:
  - src: ./images/architecture-etayage.png
    legende: Architecture d'Étayage Manager — Manager, Installer et base de données
    type: Schéma
  - src: ./images/environnement-docker.png
    legende: Environnement de développement conteneurisé (Docker)
    type: Capture
bilan: "[Bilan du stage — ce que cette première expérience professionnelle vous a apporté : autonomie, découverte d'outils, travail avec un tuteur, etc.]"
---

## L'entreprise

**Etayage** est une entreprise spécialisée dans la fourniture de **solutions numériques hébergées** pour ses clients. Elle propose des services d'**hébergement d'applications**, de **gestion de clouds** et de **déploiement de solutions sur mesure**.

C'est une **entreprise à mission** qui poursuit deux finalités :

1. **Renforcer les entreprises** en accompagnant leur digitalisation ;
2. **Professionnaliser les étudiants** en les accueillant en stage ou en alternance.

Au moment de mon stage, l'entreprise comptait **un seul salarié : mon tuteur**.

## Contexte du stage

J'ai été accueilli par mon tuteur, **Aurélien Lemaire**, avec d'autres stagiaires, dont **Noa Perez** avec qui j'ai travaillé en binôme en semaine 4. Chaque semaine, mon tuteur fixait les objectifs, et je rendais compte de mon avancement dans un compte rendu d'activité hebdomadaire. Les échanges étaient surtout informels et quotidiens, avec une validation par le tuteur à chaque étape importante (design, première version d'un flux…).

L'entreprise s'appuie sur une application interne, **Étayage Manager**, composée d'un *Manager* (où l'utilisateur configure et crée des clouds), d'un *Installer* (qui exécute les commandes d'installation) et d'une base de données commune. Mes deux missions s'inscrivaient dans cet écosystème.
