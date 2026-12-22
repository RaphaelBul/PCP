---
titre: AP — ApplFrais, demandes d'évolution DE01 et DE02
resume: Évolutions de l'application PHP de gestion des frais des visiteurs médicaux GSB — hachage des mots de passe avec Argon2 et enrichissement de la fiche de frais.
annee: 1
cadre: formation
type: En équipe — demandes DE01 et DE02 prises en charge
categorie: Application web
date: Mars – avril 2026
periode: "du 12/03/26 au 30/04/26"
ordre: 2
logos:
  - PHP
  - MariaDB
  - GitLab
technologies:
  - PHP
  - PDO
  - MariaDB
  - SQL
  - Argon2
  - Git
  - GitLab
  - Visual Studio Code
pointsCles:
  - Mots de passe stockés hachés avec Argon2 au lieu d'être en clair
  - Démarche documentée dans les tickets GitLab, livrée par merge request
  - Affichage de la fiche de frais enrichi (DE02)
competences:
  - code: B1.2
    detail: Prise en charge de deux demandes d'évolution suivies en tickets GitLab (DE01 sécurité des mots de passe, DE02 affichage de la fiche de frais).
  - code: B1.4
    detail: Travail sur une branche dédiée, démarche documentée dans les tickets et livraison par merge request relue et fusionnée.
  - code: B1.5
    detail: "[À valider] Rédaction d'un README_DE01 qui donne l'ordre d'installation de la base et l'exécution unique du script de hachage."
  - code: B2.1
    detail: Écriture du script hash.mdp.php et ajout de méthodes à la classe d'accès aux données PdoGsb.
  - code: B2.2
    detail: Évolution d'une application existante (connexion avec password_verify, vue de la fiche de frais) et correction des erreurs rencontrées.
  - code: B2.3
    detail: Modification de la structure de la table Visiteur (mdp en VARCHAR(255)) et mise à jour des données par requête préparée.
galerie:
  - src: ./images/argon2i-test-local.png
    titre: Premier test de password_hash en local
    legende: Le mot de passe d'exemple devient une empreinte Argon2.
    type: Test
  - src: ./images/lecture-table-visiteur.png
    titre: Lecture de la table Visiteur
    legende: Parcours des mots de passe en clair à hacher.
    type: Code
  - src: ./images/methode-query-pdogsb.png
    titre: Méthode query ajoutée à PdoGsb
    legende: L'objet PDO étant privé, la requête passe par une méthode de la classe.
    type: Code
  - src: ./images/script-hash-mdp.png
    titre: Script hash.mdp.php
    legende: Chaque mot de passe est remplacé par son empreinte grâce à une requête préparée.
    type: Code
  - src: ./images/hash-tronques-varchar20.png
    titre: Empreintes tronquées
    legende: La colonne mdp en VARCHAR(20) coupe les empreintes.
    type: Test
  - src: ./images/hash-complets-varchar255.png
    titre: Empreintes complètes
    legende: Après passage de la colonne en VARCHAR(255).
    type: Résultat
  - src: ./images/non-renseigne.png
    titre: Montant validé « Non renseigné »
    legende: Affiché quand le montant validé est nul.
    type: Interface
  - src: ./images/total-hors-forfait.png
    titre: Total des frais hors forfait
    legende: Somme des montants hors forfait du mois.
    type: Interface
  - src: ./images/prix-unitaire.png
    titre: Prix unitaires des frais forfaitisés
    legende: Nouvel encadré à côté des quantités.
    type: Interface
bilan: "[Bilan personnel — par exemple : comprendre et faire évoluer le code de quelqu'un d'autre, appliquer les recommandations de l'OWASP, documenter sa démarche dans les tickets.]"
---

## Contexte

**ApplFrais** est l'application web du laboratoire fictif **GSB** : les visiteurs médicaux y saisissent leurs frais, consultés ensuite sous forme de fiches mensuelles. Elle est écrite en **PHP**, avec une base **MariaDB** et une classe d'accès aux données, `PdoGsb`.

L'application existante devait recevoir quatre **demandes d'évolution**, ouvertes en tickets sur le GitLab du lycée. Je me suis chargé de la **DE01** (sécurité des mots de passe) et de la **DE02** (affichage de la fiche de frais). J'ai décrit ma démarche directement dans les tickets, au fil du travail.

## DE01 — Ne plus stocker les mots de passe en clair

La demande : en cas d'accès illicite à la base, les mots de passe des visiteurs ne doivent pas être lisibles. Il faut stocker une **empreinte** obtenue par une fonction de hachage, **bcrypt** ou **Argon2**.

### 1. Choisir la fonction de hachage

J'ai commencé par la documentation. En suivant les recommandations de l'**OWASP** pour le stockage des mots de passe, j'ai retenu **Argon2**, que PHP propose avec `password_hash()`. Un premier test en local m'a confirmé que la fonction fonctionnait.

![Premier test de password_hash en local](./images/argon2i-test-local.png "Le mot de passe d'exemple devient une empreinte Argon2.")

### 2. Parcourir la table Visiteur

Les seuls mots de passe en clair sont dans la table `Visiteur`. Mon script `hash.mdp.php` devait donc la parcourir et remplacer chaque mot de passe par son empreinte.

![Lecture de la table Visiteur](./images/lecture-table-visiteur.png "Premier essai : lister les visiteurs avec query().")

> [!PROBLEME] Call to undefined method PdoGsb::query()
> Mon script s'arrêtait sur une erreur fatale. L'objet utilisé n'était pas un objet `PDO` mais une instance de la classe `PdoGsb`. Cette classe garde son objet `PDO` en attribut **privé** et ne propose pas de méthode `query()`.

> [!SOLUTION]
> J'ai ajouté à `PdoGsb` deux méthodes, `query()` puis `prepare()`. Elles transmettent simplement la requête à l'objet `PDO` interne. Le script peut alors lire la table et préparer la mise à jour.

![Méthode query ajoutée à PdoGsb](./images/methode-query-pdogsb.png "La méthode passe la requête à l'objet PDO privé de la classe.")

Le script lit chaque visiteur, calcule l'empreinte de son mot de passe, puis met la ligne à jour avec une **requête préparée** (`UPDATE … WHERE id = :id`).

![Script hash.mdp.php](./images/script-hash-mdp.png "Le script complet, à exécuter une seule fois après l'installation de la base.")

### 3. Des empreintes coupées

> [!PROBLEME] Les empreintes étaient tronquées
> Après exécution, toutes les empreintes s'arrêtaient au même endroit. La colonne `mdp` était définie en `VARCHAR(20)`, alors qu'une empreinte Argon2 fait bien plus de 20 caractères. Ces mots de passe étaient devenus inutilisables.

![Empreintes tronquées](./images/hash-tronques-varchar20.png "Toutes les empreintes sont coupées à 20 caractères.")

> [!SOLUTION]
> J'ai modifié le script de structure de la base pour passer la colonne en `VARCHAR(255)`, rechargé la base, puis relancé le hachage. Les empreintes sont maintenant complètes.

![Empreintes complètes](./images/hash-complets-varchar255.png "Les mots de passe sont stockés sous forme d'empreintes Argon2.")

### 4. Adapter la connexion

Une empreinte ne se compare pas avec `=` dans une requête SQL. J'ai donc modifié `getInfosVisiteur()` : la requête ne récupère plus le visiteur par login **et** mot de passe, mais par login seul. Le mot de passe saisi est ensuite vérifié en PHP avec `password_verify()`.

```php
$req = "select id, nom, prenom, mdp from Visiteur where login = ?";
$cmd = $this->monPdo->prepare($req);
$cmd->bindValue(1, $login);
$cmd->execute();
$ligne = $cmd->fetch();
if (password_verify($mdp, $ligne["mdp"])) {
    return $ligne;
}
```

J'ai livré la DE01 par une **merge request**, avec un `README_DE01` qui indique l'ordre d'installation des scripts SQL et l'exécution unique de `hash.mdp.php`.

## DE02 — Une fiche de frais plus lisible

La seconde demande portait sur la page de consultation d'une fiche de frais.

- Quand le montant validé est nul, la page affiche explicitement **« Non renseigné »**.

![Montant validé « Non renseigné »](./images/non-renseigne.png "Le texte apparaît seulement quand le montant validé vaut 0.")

- Le **total des frais hors forfait** du mois est calculé en parcourant les lignes hors forfait.

![Total des frais hors forfait](./images/total-hors-forfait.png "Le total s'affiche dans le titre du tableau des éléments hors forfait.")

- Un encadré affiche le **prix unitaire** de chaque frais forfaitisé, repris des valeurs de la base.

![Prix unitaires des frais forfaitisés](./images/prix-unitaire.png "Les prix unitaires à côté des quantités saisies.")

## Résultat

Les mots de passe des visiteurs ne sont plus lisibles dans la base, et la connexion fonctionne avec les empreintes. La fiche de frais affiche désormais les informations demandées par la DE02.

[Les montants totaux par ligne forfaitisée et le montant total du mois, également demandés dans la DE02, ne sont pas visibles dans le dépôt — à compléter ou à retirer.]
