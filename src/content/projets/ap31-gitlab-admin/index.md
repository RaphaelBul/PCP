---
titre: AP31 — GitLab Admin
resume: Application web d'administration par lots de la plateforme GitLab du lycée (projets, utilisateurs, groupes) qui s'appuie sur l'API REST de GitLab.
annee: 2
cadre: formation
type: En binôme — avec Noa Perez
categorie: Application web
date: Sept. – déc. 2026
periode: du 29/09/26 au 03/12/26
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
    titre: Schéma de l'application
    legende: Reformulation du cahier des charges, avec les 5 pages et l'échange avec GitLab via l'API REST.
    type: Schéma
  - src: ./images/maquette-papier.jpg
    titre: Maquette de la page Projets
    legende: Maquette papier (boutons d'action, tableau, cases à cocher).
    type: Maquette
  - src: ./images/gitlab-vm.png
    titre: Machine virtuelle GitLab de test
    legende: Serveur GitLab opérationnel après restauration du jeu d'essai.
    type: Capture
  - src: ./images/page-projets.png
    titre: Page Projets
    legende: Chargement, changement de visibilité, suppression et restauration par lots.
    type: Interface
documents:
  - Cahier des charges
  - Comptes rendus des tickets GitLab
  - Fichier de tests de l'API (api-gitlab-projet.json)
  - Sources (dépôt GitLab ap31-gitlab-admin-gr3)
bilan: "[Bilan personnel — par exemple : première application qui consomme une vraie API REST, intérêt d'une architecture découpée en Api / View / Controller, rôle de chef de projet et suivi par tickets et merge requests.]"
---

## Contexte

Les étudiants de la section STS SIO du lycée Victor et Hélène Basch utilisent une plateforme **GitLab** pour leurs projets. En fin d'année scolaire, les administrateurs doivent appliquer les mêmes opérations à un grand nombre de projets, d'utilisateurs ou de groupes. L'interface web de GitLab ne propose que des **opérations unitaires**, ce qui rend ce travail très fastidieux.

Cet atelier de professionnalisation (**AP31**) consistait donc à développer une application web d'**administration par lots** qui s'appuie sur l'**API REST** de GitLab. Je l'ai réalisée en binôme avec **Noa Perez**. J'étais chef de projet, chargé de la page **Projets**, et Noa était chargé de la page **Utilisateurs**.

## Objectifs

D'après le cahier des charges :

- **Projets** : lister tous les projets, du plus récent au plus ancien, puis **supprimer** ou **changer la visibilité** d'un ou plusieurs projets sélectionnés.
- **Utilisateurs** : lister les comptes, les **bloquer / débloquer** et modifier leur **limite de projets**.
- **Groupes** : lister les groupes, les **supprimer** et modifier le rôle requis pour y créer un projet.
- **Paramètres** : saisir l'URL de l'API et le **jeton d'accès** de l'administrateur.
- Contraintes : design homogène, pages HTML5 valides, messages clairs en cas d'erreur de l'API.

## Réalisation

### 1. Comprendre le besoin et organiser le projet

En tant que chef de projet, j'ai créé le projet dans GitLab (fork du projet modèle), invité les membres et les professeurs, puis saisi les **3 lots** (milestones) et leurs **tickets**. Chaque ticket donnait lieu à un compte rendu et, pour le code, à une merge request.

J'ai ensuite reformulé le cahier des charges sous forme de schéma :

![Schéma de l'application](./images/schema-application.png "Les 5 pages de l'application et leurs actions, reliées à GitLab par l'API REST.")

Puis j'ai dessiné une maquette de la page Projets avant d'écrire la moindre ligne de code :

![Maquette papier de la page Projets](./images/maquette-papier.jpg "Bouton de chargement, liste déroulante de visibilité, suppression et cases à cocher.")

### 2. Un GitLab de test pour chaque développeur

Pour ne pas toucher à la vraie plateforme du lycée, chaque membre devait disposer de son propre serveur GitLab. J'ai créé ma **machine virtuelle sous vSphere** à partir d'un modèle (adresse IP, passerelle, DNS, 4 Go de RAM), puis restauré un jeu d'essai de projets et d'utilisateurs.

> [!PROBLEME] La sauvegarde GitLab était introuvable
> La commande `gitlab-backup restore` échouait : GitLab ne trouvait pas l'archive à restaurer.

> [!SOLUTION]
> En listant le dossier `/var/opt/gitlab/backups`, j'ai vu qu'un « s » s'était glissé à la fin du nom de l'archive pendant la copie. Une fois le fichier renommé, la restauration a fonctionné.

![GitLab de test opérationnel](./images/gitlab-vm.png "Mon serveur GitLab de test, avec les projets et utilisateurs du jeu d'essai.")

### 3. Étudier l'API de GitLab

J'ai recherché dans la documentation officielle les points d'accès utiles aux projets, puis je les ai testés un par un avec **Talend API Tester**, avant de les coder :

| Action | Requête |
|---|---|
| Lister les projets | `GET /projects` |
| Changer la visibilité | `PUT /projects/:id` avec `visibility` |
| Supprimer | `DELETE /projects/:id` |
| Restaurer | `POST /projects/:id/restore` |

Chaque requête est authentifiée par l'en-tête `PRIVATE-TOKEN`.

### 4. Passer le projet sous Vite

Sur une branche dédiée, j'ai migré le projet vers **Vite** en application multi-pages (un point d'entrée par page dans `vite.config.js`). J'ai intégré **Bootstrap** et ses icônes en dépendances, ce qui a permis de retirer les liens vers les CDN de chaque page. Une fois tout testé, j'ai fusionné la branche dans `main`.

### 5. Développer la page Projets

Le code suit l'architecture demandée, en trois fichiers par page :

- `projectsApi` : les appels à l'API, via une fonction commune `sendHttpRequest` qui ajoute le jeton ;
- `projectsView` : la construction du tableau et la lecture des cases cochées ;
- `projectsController` : les boutons Charger, Appliquer la visibilité, Supprimer et Restaurer.

> [!PROBLEME] Un projet « supprimé » ne disparaît pas tout de suite
> En testant la suppression, j'ai découvert que GitLab ne supprime pas un projet immédiatement : il passe 7 jours dans un état « en attente de suppression ». Une suppression par erreur pouvait donc passer inaperçue, sans moyen simple d'annuler.

> [!SOLUTION]
> J'ai ajouté une colonne **En délétion** et un bouton **Restaurer**, qui n'étaient pas demandés dans le cahier des charges mais rendent l'outil sûr à utiliser.

> [!PROBLEME] Le tableau ne montrait pas les changements
> Après une action, le tableau était rechargé trop tôt. Les requêtes étant asynchrones, il affichait encore l'ancien état des projets.

> [!SOLUTION]
> J'ai ajouté un court délai avant le rechargement, proportionnel au nombre de projets traités, pour laisser aux requêtes le temps d'aboutir.

### 6. Aller plus loin : tri et pagination

> [!PROBLEME] Seulement 20 projets affichés
> L'API de GitLab renvoie les résultats par pages de 20 : au-delà, les projets n'apparaissaient pas.

> [!SOLUTION]
> J'ai fait évoluer `sendHttpRequest` pour qu'elle renvoie aussi le nombre total de pages, lu dans l'en-tête de réponse `X-Total-Pages`. J'ai ensuite ajouté des boutons ‹ › qui se désactivent aux extrémités, et un tri du plus récent au plus ancien.

## Résultat final

La page **Projets** est complète. Elle permet de charger les projets triés par date, de changer leur visibilité, de les supprimer ou de les restaurer, sur un ou plusieurs projets à la fois, avec pagination. La page **Utilisateurs**, réalisée par Noa, permet de bloquer ou débloquer des comptes et de modifier leur limite de projets.

![Page Projets réalisée](./images/page-projets.png "La page Projets : chargement, visibilité, suppression et restauration par lots.")

[État des pages Groupes et Paramètres et de la merge request de pagination — à confirmer]
