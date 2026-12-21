---
titre: AP32 — API REST de gestion des stages
resume: Évolution de la base de données des stages de la section et création d'une API REST en Symfony (organisations, stages, contacts), déployée sur un serveur Linux.
annee: 2
cadre: formation
type: En binôme — avec Noa Perez
categorie: API REST
date: Déc. 2026 – févr. 2027
ordre: 2
aCompleter: true
couverture: ./images/diagramme-classes-v2.png
couvertureAlt: Diagramme de classes version 2 de la base de données des stages
technologies:
  - PHP
  - Symfony
  - Doctrine
  - MariaDB
  - SQL
  - JSON
  - API REST
  - Apache
  - Linux
  - Talend API Tester
  - draw.io
  - GitLab
pointsCles:
  - Rétro-conception de la base existante puis conception de la version 2
  - Ressource « organisations » de l'API (consultation et création)
  - Déploiement de l'API sur un serveur Ubuntu (Apache, PHP, MariaDB)
competences:
  - code: B1.4
    detail: Projet organisé en lots et en sprints (analyse, consultation des ressources, puis création et modification), avec tickets, branches par fonctionnalité et merge requests.
  - code: B1.5
    detail: Mise en production de l'API sur une machine virtuelle Ubuntu Server (Apache 2, PHP 8.3, Composer, MariaDB). Création de l'utilisateur de la base, configuration d'Apache pour exposer l'API sous /ap32, puis tests de recette avec curl et Talend.
  - code: B2.1
    detail: Conception du diagramme de classes version 2 à partir du cahier des charges et de la fiche de validation de stage. Développement du contrôleur des organisations (GET tous, GET par id, POST) avec validation des données.
  - code: B2.2
    detail: Correction d'un dépassement de délai (timeout) sur la consultation des organisations, causé par des relations ManyToMany inutiles. J'ai refondu toutes les entités pour repartir sur une base saine.
  - code: B2.3
    detail: Rétro-conception de la base de données existante (schéma relationnel puis diagramme de classes), création des entités Doctrine, génération du schéma et import du jeu de données SQL.
galerie:
  - src: ./images/schema-client-api.png
    legende: Architecture cible — application cliente Android et API REST qui échangent du JSON (cahier des charges)
    type: Schéma
  - src: ./images/diagramme-classes-v1.png
    legende: Diagramme de classes version 1, obtenu par rétro-conception de la base existante
    type: Diagramme
  - src: ./images/diagramme-classes-v2.png
    legende: Diagramme de classes version 2, adapté à la fiche de validation de stage
    type: Diagramme
  - src: ./images/get-organisation-id.png
    legende: "Réponse de GET /organisations/5 : une organisation et sa catégorie au format JSON"
    type: Résultat
  - src: ./images/tests-talend.png
    legende: Requêtes de test sous Talend API Tester avec variables d'environnement (9 assertions sur 9)
    type: Test
  - src: ./images/api-serveur-linux.png
    legende: API déployée sur le serveur de recette Linux et accessible sous /ap32
    type: Capture
bilan: "[Bilan personnel — par exemple : première API REST complète, importance d'un modèle de données propre (l'erreur des relations ManyToMany), découverte du déploiement sur un vrai serveur Linux.]"
---

## Contexte

La section STS SIO conserve une base de données des **stages** : les organisations qui ont accueilli des stagiaires, leurs contacts et les stages réalisés. Elle sert aux étudiants pour trouver un stage, et aux professeurs pour trouver des professionnels pour les jurys d'examen. Elle est aujourd'hui utilisée par l'application web HistoStages.

Les professeurs ont exprimé deux besoins :

- **faire évoluer la base de données** pour que les étudiants saisissent eux-mêmes les informations de leur **fiche de validation de stage** ;
- **créer une API REST** sur les stages, pour permettre d'autres applications clientes, en commençant par une application mobile Android développée dans l'AP suivant.

Je réalise ce troisième atelier de professionnalisation (**AP32**) en binôme avec **Noa Perez**. Je m'occupe de la ressource **Organisations**, Noa de la ressource **Stages**.

## Objectifs

- Rétro-concevoir la base de données existante (version 1), puis concevoir la **version 2** en respectant l'intégrité des données (entité, domaine, référentielle) et les bonnes pratiques fournies.
- Mettre à jour la **fiche de registre RGPD** du traitement « Gestion des stages » : recensement des données personnelles, durées de conservation, sort des données en fin de conservation, mesures de sécurité.
- Développer une **API REST** en Symfony qui renvoie du JSON, sur trois ressources : organisations, stages et contacts (opérations CRUD).
- Tester l'API avec **Talend API Tester**, puis la **déployer** sur un serveur de recette Linux.

## Déroulement et réalisation

1. **Analyse de l'existant** (lot 1) : schéma relationnel de la version 1, puis **diagramme de classes** dessiné sous draw.io.
2. **Conception de la version 2** : nouveau diagramme de classes construit à partir de la fiche de validation de stage. Certaines tables devenues inutiles ont été supprimées, par exemple celle des départements, qui se déduit du code postal.
3. **Audit RGPD** : mise à jour de la fiche de registre du traitement.
4. **Entités Symfony** : répartition des entités dans le binôme, création avec Doctrine, génération du schéma puis vérification de l'import du jeu de données SQL.
5. **Sprint 1, consultation** : contrôleur `OrganisationController` avec `GET /organisations` et `GET /organisations/{id}`. L'identifiant est contrôlé par une expression régulière et l'API renvoie une erreur 400 ou 404 selon le cas. Les requêtes de test Talend utilisent des variables d'environnement.
6. **Déploiement** : copie de la machine virtuelle modèle sous vSphere, vérification d'Apache, PHP, Composer et MariaDB, création de l'utilisateur de la base, clonage du dépôt, configuration de `.env.local`, création de la base, puis configuration d'Apache pour publier l'API sous `/ap32`.
7. **Sprint 2, création et modification** (en cours) : `POST /organisation`, qui contrôle chaque champ (code postal, téléphone, e-mail, URL…) et renvoie `201 Created` avec le lien vers la nouvelle ressource.

## Difficultés rencontrées

- **Import du jeu de données** : des types différents entre le script SQL et les entités (dates, identifiants, colonnes manquantes). Le diagramme V2 a été ajusté en conséquence.
- **Timeout sur la consultation des organisations** : les entités contenaient de nombreuses relations **ManyToMany** inutiles, qui faisaient boucler la sérialisation. J'ai refondu toutes les entités pour ne garder que les relations nécessaires.
- **API inaccessible après la configuration d'Apache** : une fois l'arborescence du projet masquée derrière `/ap32`, il fallait appeler `/ap32/index.php/organisations`.
- **Doublons à la création** : le `POST` accepte encore une organisation déjà présente. C'est le prochain point à traiter.

## Résultat final

La base de données version 2 est conçue et générée à partir des entités Symfony. Côté API, la consultation des organisations (toutes ou par identifiant) fonctionne en local comme sur le serveur Linux, et la création d'une organisation est opérationnelle avec contrôle des données. Les tests Talend passent (9 assertions sur 9).

[Projet en cours jusqu'en février 2027 : compléter avec la modification et la suppression des ressources, la ressource Contacts et le bilan final.]
