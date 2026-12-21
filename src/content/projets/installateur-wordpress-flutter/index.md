---
titre: Interface d'installation WordPress sur cloud
resume: Page BP-COM d'Etayage-Manager en Flutter, qui permet de configurer un site WordPress (template, pages, plugins, SMTP) puis de le faire installer automatiquement sur le cloud d'un client par des scripts Bash.
annee: 1
cadre: stage
stage: etayage
type: Professionnel — dans l'équipe Etayage
categorie: Application
date: Mai – juin 2026
periode: du 27/05/26 au 26/06/26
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
  - Chaîne complète Flutter → MySQL → installer → scripts Bash (WP-CLI)
  - Template, pages, plugins et SMTP pilotés depuis l'interface
  - Développement sur une branche Git dédiée, fusionnée par pull request
competences:
  - code: B1.2
    detail: Traitement de demandes d'évolution et correction d'anomalies sur une application existante (page BP-COM mal routée, tableaux JSON altérés par l'installer, champs SMTP conservés à tort).
  - code: B1.3
    detail: "[À valider] Outil qui permet de déployer et de configurer les sites WordPress des clients d'Etayage (template, pages, extensions, envoi d'e-mails) : il contribue directement à leur présence en ligne."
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
  - src: ./images/image-github.png
    titre: GitHub du projet
    legende: Branche refactor-card-RaphaelB et pull requests fusionnées dans develop.
    type: Capture
  - src: ./images/schema-installer-bdd-manager.png
    titre: Schéma des outils et de leurs liaisons
    legende: Le Manager enregistre la configuration en base, l'Installer la récupère et lance l'installation.
    type: Schéma
  - src: ./images/image-conteneur-docker-1.png
    titre: Conteneur Docker
    legende: Environnement Étayage Manager (serveur applicatif, nginx, MySQL, frontend).
    type: Capture
  - src: ./images/schema-base-de-donnees.png
    titre: Schéma de la base de données
    legende: Base MySQL partagée par le Manager et l'Installer.
    type: Diagramme
  - src: ./images/page-bp-com-partie-1.png
    titre: Page BP-COM Flutter en 2 parties
    legende: "Partie 1 : informations générales et choix du template."
    type: Interface
  - src: ./images/page-bp-com-partie-2.png
    titre: Page BP-COM Flutter en 2 parties
    legende: "Partie 2 : pages du site et sélection des plugins."
    type: Interface
documents:
  - Comptes rendus d'activité hebdomadaires (semaines 2, 3, 4 et 6)
liens:
  - label: Dossier de stage Etayage (SharePoint du lycée)
    url: https://siovhblyceebasch-my.sharepoint.com/:f:/g/personal/raphael_bulourde_lycee-basch_fr/IgDL5MIV9NjRSJ4eXHVZogygAX6dHhldAmPMD8V2KkYggpQ?e=63SnjP
  - label: Images complémentaires (SharePoint du lycée)
    url: https://siovhblyceebasch-my.sharepoint.com/:f:/g/personal/raphael_bulourde_lycee-basch_fr/IgBqYcJaALWVSbmDTyxUkoRYAZPKsxhHdolTzE2_lELlj2A?e=6HLEiW
bilan: "[Bilan personnel — par exemple : première contribution à une application d'entreprise existante, découverte de Flutter, compréhension d'une architecture complète (interface, base de données, scripts d'installation), importance de la cohérence entre ce que l'utilisateur voit et les données réellement envoyées.]"
---

## Contexte

**Etayage** installe des sites et des applications sur les clouds de ses clients. Pour éviter de taper des lignes de commande, l'entreprise développe **Etayage-Manager**, une application à interface graphique en **Flutter**. Elle fonctionne avec un second outil, **Etayage-Installer**, qui exécute réellement les installations. Les deux communiquent par une **base de données MySQL** partagée.

![Schéma des outils et de leurs liaisons](./images/schema-installer-bdd-manager.png "Manager → base de données ← Installer : le Manager enregistre une configuration, l'Installer la récupère et l'exécute.")

L'une des offres proposées, **BP-COM**, installe un site **WordPress**. Ma mission, sur quatre semaines du stage, était de rendre cette page complète : l'utilisateur doit pouvoir choisir le template, les pages, les plugins et la messagerie de son site, et l'installation doit suivre ces choix.

## Objectifs

- Ajouter à la page BP-COM le choix du **template**, des **pages** et des **plugins** WordPress.
- Enregistrer ces choix en base de données au format **JSON**.
- Adapter les **scripts Bash** d'Etayage-Installer pour qu'ils installent exactement ce qui a été choisi.
- Ajouter la configuration d'un plugin **SMTP** pour fiabiliser l'envoi d'e-mails des sites.

## Réalisation

### 1. Découvrir l'écosystème Etayage (semaine 2)

J'ai d'abord installé l'environnement de développement : les conteneurs Docker d'Etayage-Manager, l'Installer et la base MySQL, que j'ai explorée avec DBeaver pour comprendre les liens entre les deux applications.

![Conteneurs Docker d'Etayage-Manager](./images/image-conteneur-docker-1.png "L'environnement complet : serveur applicatif, nginx, base MySQL et frontend.")

![Schéma de la base de données](./images/schema-base-de-donnees.png "La base partagée : offres, produits, clients, configurations…")

### 2. Template et pages du site (semaine 3)

> [!PROBLEME] La page BP-COM ne s'affichait pas
> En choisissant « Ajouter une offre » puis BP-COM, l'application affichait la page par défaut au lieu de la page dédiée.

> [!SOLUTION]
> J'ai retrouvé l'erreur dans le **routage** du code Flutter et je l'ai corrigée. La page s'affiche désormais correctement.

J'ai ensuite ajouté un **menu glissant** pour choisir le template, puis un champ **Pages** où l'utilisateur sélectionne les pages voulues (Accueil, Blog, Contact…). À la validation, les pages forment un **tableau JSON** envoyé en base. Pour comprendre comment l'application enregistre les données, j'ai étudié le code de la page **BP-DOC**, réalisée par un ancien stagiaire, puis j'ai reproduit le même mécanisme, conforme au **pattern Factory** utilisé par Etayage.

![Page BP-COM, partie 1](./images/page-bp-com-partie-1.png "Informations générales, choix du template et pages du site.")

> [!PROBLEME] Les tableaux JSON arrivaient abîmés en base
> L'Installer transformait les tableaux JSON en simple chaîne de caractères (« stringify ») avant de les enregistrer. La liste des pages devenait inexploitable par les scripts.

> [!SOLUTION]
> J'ai supprimé cette conversion dans Etayage-Installer pour que les tableaux soient stockés dans leur **format JSON natif**. Côté Flutter, les données sont encodées avec `jsonEncode`. Cette correction n'était pas prévue au départ.

### 3. Plugins et template installés dynamiquement (semaine 4)

Jusque-là, les plugins et le template étaient écrits « en dur » dans le script d'installation : tous les sites recevaient les mêmes.

> [!PROBLEME] Un premier design refusé
> Mon premier prototype de sélection des plugins, sous forme de tableau, ne convenait pas au tuteur.

> [!SOLUTION]
> J'ai proposé une seconde version sous forme de cartes avec icône et description. Elle a été validée avant que je commence le développement.

![Page BP-COM, partie 2](./images/page-bp-com-partie-2.png "Les plugins proposés : seuls ceux qui sont cochés sont envoyés en base, puis installés.")

Côté Installer, j'ai fait évoluer le script `makeplugins.sh` : au lieu d'une liste fixe, il lit le tableau JSON des plugins en base et lance la commande d'installation **WP-CLI** pour chacun. J'ai appliqué la même logique au template.

> [!PROBLEME] Lire du JSON depuis un script Bash
> Bash ne sait pas lire nativement un tableau JSON.

> [!SOLUTION]
> J'ai utilisé l'outil **jq** pour extraire chaque plugin du tableau, puis une boucle pour lancer l'installation de chacun.

### 4. Messagerie SMTP (semaine 6)

Les sites WordPress envoient des e-mails automatiques (confirmation de compte, mot de passe oublié…). Par défaut, ces e-mails finissent souvent en indésirables. J'ai donc ajouté un plugin **SMTP** : un choix **Oui / Non**, et, si « Oui », des champs pour l'hébergeur, le port, l'identifiant et le mot de passe. Le script d'installation applique ensuite cette configuration.

> [!PROBLEME] Des valeurs cachées pouvaient partir en base
> Si l'utilisateur remplissait les champs SMTP puis repassait sur « Non », les valeurs restaient en mémoire sans être affichées. En validant, d'anciens identifiants auraient pu être envoyés en base malgré l'option désactivée.

> [!SOLUTION]
> Les champs SMTP sont désormais **remis à zéro** dès que l'utilisateur choisit « Non ». J'ai ajouté une seconde vérification : si le plugin SMTP est décoché, ses champs sont aussi réinitialisés. Ce qui est envoyé correspond toujours à ce qui est affiché.

### 5. Travail en équipe avec Git

J'ai développé sur ma propre branche (`refactor-card-RaphaelB`), puis mes modifications ont été intégrées par **pull request** dans la branche `develop` du projet.

![Activité GitHub du projet](./images/image-github.png "Ma branche et la fusion de la pull request #62 dans develop.")

## Résultat final

La page BP-COM est opérationnelle de bout en bout. L'utilisateur choisit le template, les pages, les plugins et la configuration SMTP de son site. Ces choix sont enregistrés en JSON natif dans la base, puis Etayage-Installer installe automatiquement le site WordPress correspondant sur le cloud du client, sans intervention manuelle supplémentaire.
