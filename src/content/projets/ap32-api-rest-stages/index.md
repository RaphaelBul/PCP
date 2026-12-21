---
titre: AP32 — API REST de gestion des stages
resume: Évolution de la base de données des stages de la section et création d'une API REST en Symfony (organisations, stages, contacts), déployée sur un serveur Linux.
annee: 2
cadre: formation
type: En binôme — avec Noa Perez
categorie: API REST
date: Déc. 2026 – févr. 2027
periode: du 03/12/26 au 12/02/27
ordre: 2
aCompleter: true
logos:
  - Symfony
  - PHP
  - MariaDB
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
    titre: Schéma application cliente / API REST
    legende: Architecture cible du cahier des charges (application Android et API REST qui échangent du JSON).
    type: Schéma
  - src: ./images/diagramme-classes-v1.png
    titre: Diagramme de classes V1
    legende: Obtenu par rétro-conception de la base existante.
    type: Diagramme
  - src: ./images/diagramme-classes-v2.png
    titre: Diagramme de classes V2
    legende: Adapté à la fiche de validation de stage.
    type: Diagramme
  - src: ./images/fiche-registre-rgpd.png
    titre: Fiche de registre RGPD
    legende: Données personnelles, durées de conservation et mesures de sécurité mises à jour lors de l'audit.
    type: Document
  - src: ./images/get-organisation-id.png
    titre: Réponse GET /organisations/{id}
    legende: Une organisation et sa catégorie au format JSON.
    type: Résultat
  - src: ./images/tests-talend.png
    titre: Tests Talend API Tester
    legende: Requêtes avec variables d'environnement (9 assertions sur 9).
    type: Test
  - src: ./images/api-serveur-linux.png
    titre: API déployée sous Linux
    legende: L'API accessible sur le serveur de recette, sous /ap32.
    type: Capture
bilan: "[Bilan personnel — par exemple : première API REST complète, importance d'un modèle de données propre (l'erreur des relations ManyToMany), découverte du déploiement sur un vrai serveur Linux.]"
---

## Contexte

La section STS SIO conserve une base de données des **stages** : les organisations qui ont accueilli des stagiaires, leurs contacts et les stages réalisés. Elle sert aux étudiants pour trouver un stage, et aux professeurs pour trouver des professionnels pour les jurys d'examen. Elle est aujourd'hui utilisée par l'application web HistoStages.

Les professeurs ont exprimé deux besoins : **faire évoluer la base** pour que les étudiants saisissent eux-mêmes leur fiche de validation de stage, et **créer une API REST** pour permettre d'autres applications clientes, en commençant par une application Android développée dans l'AP suivant.

![Schéma application cliente / API REST](./images/schema-client-api.png "L'application Android interroge l'API REST, qui répond en JSON.")

Je réalise ce troisième atelier de professionnalisation (**AP32**) en binôme avec **Noa Perez**. Je m'occupe de la ressource **Organisations**, Noa de la ressource **Stages**.

## Objectifs

- Rétro-concevoir la base existante (version 1), puis concevoir la **version 2** en respectant l'intégrité des données.
- Mettre à jour la **fiche de registre RGPD** du traitement « Gestion des stages ».
- Développer une **API REST** en Symfony, qui renvoie du JSON, sur les organisations, les stages et les contacts.
- Tester l'API, puis la **déployer** sur un serveur de recette Linux.

## Réalisation

### 1. Comprendre la base existante

À partir des scripts SQL fournis, nous avons obtenu le schéma relationnel, puis j'ai dessiné le **diagramme de classes** de la version 1 sous draw.io.

![Diagramme de classes V1](./images/diagramme-classes-v1.png "La base d'origine, obtenue par rétro-conception.")

### 2. Concevoir la version 2

En nous appuyant sur la **fiche de validation de stage**, nous avons conçu la version 2. Certaines tables sont devenues inutiles : celle des départements, par exemple, puisque le département se déduit du code postal. D'autres ont été ajoutées pour les compétences et les blocs du référentiel.

![Diagramme de classes V2](./images/diagramme-classes-v2.png "La version 2, adaptée à la fiche de validation de stage.")

J'ai aussi réalisé l'**audit RGPD** : mise à jour de la fiche de registre du traitement, avec le recensement des données personnelles, leur durée de conservation et les mesures de sécurité. J'ai notamment remplacé une durée de conservation « illimitée », non conforme, par une durée de 3 ans.

![Fiche de registre RGPD](./images/fiche-registre-rgpd.png "Extrait de la fiche de registre mise à jour : données concernées, durées de conservation, destinataires et mesures de sécurité.")

### 3. Créer les entités Symfony

Chacun a créé ses entités avec Doctrine, puis nous avons vérifié que le schéma se générait et que le jeu de données SQL fourni s'importait correctement.

> [!PROBLEME] Le jeu de données ne s'importait pas
> Le script SQL fourni et nos entités ne concordaient pas : des types différents (une date vue comme un entier), des identifiants nommés autrement, des colonnes manquantes.

> [!SOLUTION]
> Nous avons comparé le script et les entités table par table, corrigé les types et les noms, puis ajusté le diagramme V2 en conséquence.

### 4. Consulter les organisations (sprint 1)

J'ai développé le contrôleur `OrganisationController` avec deux routes : `GET /organisations` pour toutes les organisations et `GET /organisations/{id}` pour une seule.

> [!PROBLEME] La consultation tombait en timeout
> Ma première requête `GET /organisations` ne répondait jamais. En cherchant, j'ai vu que nos entités contenaient de nombreuses relations **ManyToMany** inutiles : en transformant les objets en JSON, Symfony suivait ces relations en boucle.

> [!SOLUTION]
> J'ai refondu **toutes les entités** pour ne garder que les relations nécessaires, puis j'ai fusionné cette correction pour que Noa travaille aussi sur une base saine.

Pour `GET /organisations/{id}`, l'identifiant est d'abord vérifié par une **expression régulière** (chiffres uniquement), puis l'API vérifie que l'organisation existe. Elle renvoie une erreur **400** ou **404** selon le cas.

![Réponse de GET /organisations/5](./images/get-organisation-id.png "L'organisation demandée et sa catégorie, au format JSON.")

Toutes les requêtes ont ensuite été enregistrées dans **Talend API Tester**, avec des variables d'environnement pour passer facilement du poste de développement au serveur :

![Tests sous Talend API Tester](./images/tests-talend.png "Les requêtes de test des organisations : 9 assertions sur 9 validées.")

### 5. Déployer l'API sur un serveur Linux

J'ai copié la machine virtuelle modèle sous vSphere, vérifié Apache, PHP 8.3, Composer et MariaDB, créé l'utilisateur de la base, cloné le dépôt, configuré `.env.local`, puis créé la base. J'ai enfin configuré Apache pour publier l'API sous `/ap32`, sans exposer l'arborescence du projet.

> [!PROBLEME] Plus aucune requête ne fonctionnait après la configuration d'Apache
> Une fois l'API publiée sous `/ap32`, toutes les requêtes échouaient.

> [!SOLUTION]
> Le contrôleur frontal de Symfony doit apparaître dans l'URL : il fallait appeler `/ap32/index.php/organisations`. Avec cette adresse, tout fonctionne, et l'arborescence du projet n'est plus accessible depuis le navigateur.

![API déployée sur le serveur Linux](./images/api-serveur-linux.png "L'API répond depuis le serveur de recette.")

### 6. Créer une organisation (sprint 2, en cours)

La route `POST /organisation` contrôle chaque champ reçu (code postal à 5 chiffres, téléphone, e-mail, URL…) et renvoie `201 Created` avec le lien vers la nouvelle ressource.

> [!INFO] Prochaine étape
> Le `POST` accepte encore une organisation déjà présente : il reste à détecter les doublons, puis à développer la modification et la suppression.

## Résultat final

La base de données version 2 est conçue et générée à partir des entités Symfony. Côté API, la consultation des organisations (toutes ou par identifiant) fonctionne en local comme sur le serveur Linux, et la création d'une organisation est opérationnelle avec contrôle des données.

[Projet en cours jusqu'en février 2027 : compléter avec la modification et la suppression des ressources, la ressource Contacts et le bilan final.]
