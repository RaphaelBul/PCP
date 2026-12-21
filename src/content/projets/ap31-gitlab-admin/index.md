---
titre: AP31 — GitLab Admin
resume: Application web d'administration par lots de la plateforme GitLab du lycée (projets, utilisateurs, groupes) qui s'appuie sur l'API REST de GitLab.
annee: 2
cadre: formation
type: En binôme — avec Noa Perez
categorie: Application web
date: Sept. – déc. 2026
ordre: 1
couverture: ./images/page-projets.png
couvertureAlt: Page « Projets » de l'application GitLab Admin
technologies:
  - JavaScript
  - HTML / CSS
  - Bootstrap
  - Vite
  - API REST
  - GitLab
  - Git
  - Talend API Tester
  - VMware vSphere
pointsCles:
  - Chef de projet du binôme (création du projet, lots et tickets)
  - Développement complet de la gestion des projets, pagination comprise
  - Projet suivi en lots (milestones), tickets et merge requests
competences:
  - code: B1.1
    detail: "[À valider] L'application agit sur les niveaux d'habilitation des ressources GitLab (visibilité des projets privée / interne / publique, blocage des comptes, limites de projets). Restauration d'une sauvegarde GitLab (gitlab-backup) sur la machine virtuelle de test."
  - code: B1.4
    detail: Projet découpé en 3 lots (milestones) et en tickets estimés et affectés, avec un compte rendu dans chaque ticket. Développement sur des branches dédiées puis intégration par merge request. J'étais chef de projet du binôme.
  - code: B1.5
    detail: Mise en place d'une machine virtuelle GitLab de test sous vSphere à partir d'un modèle (configuration IP, mémoire, restauration du jeu d'essai). Documentation d'installation et de configuration de l'application dans le README.
  - code: B1.6
    detail: Apprentissage autonome de l'API REST de GitLab à partir de sa documentation officielle, et de l'outil de build Vite (application multi-pages).
  - code: B2.1
    detail: Conception d'une interface homogène (maquettes papier puis pages HTML Bootstrap) et développement en JavaScript selon une architecture Api / View / Controller par ressource.
  - code: B2.2
    detail: Migration du projet initial vers Vite. Évolutions au-delà du cahier des charges, motivées par l'usage réel (colonne « En délétion », restauration des projets, tri par date, pagination).
galerie:
  - src: ./images/schema-application.png
    legende: Reformulation du cahier des charges — les 5 pages de l'application et l'échange avec GitLab via l'API REST
    type: Schéma
  - src: ./images/maquette-papier.jpg
    legende: Maquette papier de la page Projets (boutons d'action, tableau, cases à cocher)
    type: Maquette
  - src: ./images/page-projets.png
    legende: Page Projets réalisée — chargement, changement de visibilité, suppression et restauration par lots
    type: Interface
  - src: ./images/gitlab-vm.png
    legende: Machine virtuelle GitLab de test opérationnelle après restauration du jeu d'essai
    type: Capture
bilan: "[Bilan personnel — par exemple : première application qui consomme une vraie API REST, intérêt d'une architecture découpée en Api / View / Controller, rôle de chef de projet et suivi par tickets et merge requests.]"
---

## Contexte

Les étudiants de la section STS SIO du lycée Victor et Hélène Basch utilisent une plateforme **GitLab** pour leurs projets. En fin d'année scolaire, les administrateurs doivent appliquer les mêmes opérations à un grand nombre de projets, d'utilisateurs ou de groupes. L'interface web de GitLab ne propose que des **opérations unitaires**, ce qui rend ce travail très fastidieux.

Ce besoin a donné lieu au deuxième atelier de professionnalisation de l'année (**AP31**) : développer une application web d'**administration par lots** qui s'appuie sur l'**API REST** de GitLab. Je l'ai réalisée en binôme avec **Noa Perez**. J'étais chef de projet, chargé de la page **Projets**, et Noa était chargé de la page **Utilisateurs**.

## Objectifs

D'après le cahier des charges :

- **Projets** : lister tous les projets, du plus récent au plus ancien (id, nom, date de création, visibilité, URL), puis **supprimer** ou **changer la visibilité** d'un ou plusieurs projets sélectionnés.
- **Utilisateurs** : lister les comptes, les **bloquer / débloquer** et modifier leur **limite de projets**.
- **Groupes** : lister les groupes, les **supprimer** et modifier le rôle requis pour y créer un projet.
- **Paramètres** : saisir l'URL de l'API et le **jeton d'accès** de l'administrateur.
- Contraintes : design homogène, pages HTML5 valides, messages clairs en cas d'erreur de l'API.

## Déroulement et réalisation

Le projet était découpé en **3 lots** (milestones) et suivi par tickets. Chaque ticket donnait lieu à un compte rendu et, pour le code, à une merge request.

1. **Expression des besoins** : création du projet dans GitLab (fork du projet modèle), invitation des membres et des professeurs, saisie des lots et des tickets. J'ai reformulé le cahier des charges avec un schéma de l'application, puis réalisé une maquette papier de la page Projets.
2. **Environnement de test** : création de ma **machine virtuelle GitLab** sous vSphere à partir d'un modèle (adresse IP, passerelle, DNS, 4 Go de RAM), puis restauration du jeu d'essai avec `gitlab-backup`.
3. **Étude de l'API** : recherche et test des points d'accès des projets avec **Talend API Tester** (`GET /projects`, `PUT /projects/:id` pour la visibilité, `DELETE /projects/:id`, `POST /projects/:id/restore`). L'authentification passe par l'en-tête `PRIVATE-TOKEN`.
4. **Passage à Vite** : sur une branche dédiée, mise en place de **Vite** en application multi-pages (un point d'entrée par page), intégration de **Bootstrap** et de ses icônes, puis mise en place de l'architecture demandée.
5. **Page Projets** : une fonction commune `sendHttpRequest` (lecture de l'hôte et du jeton dans les variables d'environnement), puis trois modules :
   - `projectsApi` : appels à l'API ;
   - `projectsView` : construction du tableau et lecture des cases cochées ;
   - `projectsController` : boutons Charger, Appliquer la visibilité, Supprimer et Restaurer.
6. **Améliorations (lot 3)** : tri du plus récent au plus ancien et **pagination**. Le nombre total de pages est lu dans l'en-tête `X-Total-Pages`, et les boutons ‹ › sont désactivés aux extrémités.

## Difficultés rencontrées

- **Restauration de la sauvegarde GitLab** : la commande `gitlab-backup restore` ne trouvait pas l'archive. Un « s » s'était glissé dans son nom lors de la copie. Une fois le nom corrigé, la restauration a fonctionné.
- **Suppression différée** : un projet supprimé passe d'abord à l'état « en attente de suppression » pendant 7 jours. J'en ai profité pour ajouter une colonne **En délétion** et un bouton **Restaurer**, absents du cahier des charges mais indispensables en cas d'erreur.
- **Rafraîchissement du tableau** : les requêtes sont asynchrones, si bien que le tableau rechargé immédiatement n'affichait pas encore les changements. J'ai ajouté un court délai, proportionnel au nombre de projets traités, avant de recharger.
- **Pagination** : l'API ne renvoie que 20 projets par page. J'ai fait évoluer `sendHttpRequest` pour qu'elle renvoie aussi le nombre total de pages lu dans les en-têtes de réponse.

## Résultat final

La page **Projets** est complète. Elle permet de charger les projets triés par date, de changer leur visibilité, de les supprimer ou de les restaurer, sur un ou plusieurs projets à la fois, avec pagination. La page **Utilisateurs**, réalisée par Noa, permet de bloquer ou débloquer des comptes et de modifier leur limite de projets. Toute l'application partage la même navigation et le même design Bootstrap.

[État des pages Groupes et Paramètres et de la merge request de pagination — à confirmer]
