---
titre: Générateur de données clients pour Odoo
resume: Deux scripts Python qui génèrent des clients fictifs (particuliers et sociétés) au format CSV pour alimenter le PGI Odoo utilisé en cours, dans le respect du RGPD.
annee: 1
cadre: formation
type: En binôme — avec Romain Chatellier
categorie: Script / outil
date: "[Mois et année de réalisation]"
ordre: 1
couverture: ./images/gentelfixe.png
couvertureAlt: Code Python de la méthode gen_tel_fixe
technologies:
  - Python
  - CSV
  - JSON
  - Batch / PowerShell
  - Visual Studio Code
  - Odoo
pointsCles:
  - Atelier de professionnalisation AP2-1
  - Aucune donnée réelle utilisée (RGPD)
  - Livré avec un script de déploiement et une documentation utilisateur
competences:
  - code: B1.4
    detail: Travail à partir d'un cahier des charges, découpage du besoin en tâches (complétion de classe, correction, orchestration, déploiement) puis livraison avec une documentation. [à compléter]
  - code: B2.1
    detail: Développement des méthodes de génération (raison sociale, SIRET, TVA intra-communautaire) et d'un script d'orchestration interactif.
  - code: B2.2
    detail: Correction d'une anomalie dans la génération des numéros de téléphone fixes et mobiles.
  - code: B2.3
    detail: Production de jeux de données fictifs structurés et export au format CSV importable dans Odoo.
galerie:
  - src: ./images/genereclientodootest.png
    legende: Menu interactif de génération des clients (choix du type, du nombre et du fichier de sortie)
    type: Interface
  - src: ./images/particulier-ap2.png
    legende: Fichier CSV de clients particuliers généré
    type: Résultat
  - src: ./images/scvsocieteexel.png
    legende: Fichier CSV de clients sociétés généré
    type: Résultat
  - src: ./images/donnesociete.png
    legende: Méthodes de génération des données sociétés (raison sociale, SIRET, numéro de TVA)
    type: Code
  - src: ./images/gentelfixe.png
    legende: Méthode gen_tel_fixe — numéro fixe commençant par 01 à 05
    type: Code
  - src: ./images/gentelmobile.png
    legende: Méthode gen_tel_mobile — numéro mobile commençant par 06 ou 07
    type: Code
liens:
  - label: "[Cahier des charges — lien ou fichier à ajouter]"
    url: "#"
  - label: "[Documentation personnelle — lien ou fichier à ajouter]"
    url: "#"
bilan: "[Bilan personnel — ce que ce projet vous a apporté : par exemple la manipulation de classes Python, la génération de données réalistes, l'importance de documenter et de faciliter le déploiement d'un outil pour ses utilisateurs.]"
---

## Contexte

Le lycée utilise le **PGI (progiciel de gestion intégré) Odoo** dans les cours des sections **STMG** et des **BTS tertiaires**. Pour que les élèves puissent s'exercer, les enseignants ont besoin de bases clients réalistes.

Utiliser de vraies données personnelles n'est pas envisageable : le **RGPD** l'interdit. Il fallait donc un outil capable de produire, à la demande, des clients **entièrement fictifs** mais crédibles, directement importables dans Odoo.

Ce projet a été réalisé dans le cadre de l'atelier de professionnalisation **AP2-1**, en binôme avec **Romain Chatellier** (option SISR), qui gérait la partie réseau. Je me suis chargé de la partie développement.

## Objectifs

- Générer des **clients particuliers** (civilité, nom, prénom, e-mail, téléphones, adresse…).
- Générer des **clients sociétés** (raison sociale, adresse, secteur d'activité, numéro **SIRET**, numéro de **TVA intra-communautaire**…).
- Exporter le résultat au format **CSV**, compatible avec l'import d'Odoo.
- Permettre à un enseignant non technicien de lancer l'outil simplement.

## Déroulement et réalisation

1. **Analyse du cahier des charges** — identification des champs attendus par Odoo pour chaque type de client.
2. **Complétion de la classe `GenerateurDonneesPerso`** — ajout des méthodes de génération des raisons sociales, des numéros SIRET et des numéros de TVA intra-communautaire (construits à partir du SIRET).
3. **Correction d'une anomalie** sur la génération des numéros de téléphone : les numéros fixes doivent commencer par un indicatif de 01 à 05, les mobiles par 06 ou 07.
4. **Script d'orchestration** — un menu demande à l'utilisateur s'il veut des particuliers ou des sociétés, combien de clients générer et où écrire le fichier.
5. **Script de déploiement (Batch / PowerShell)** — il vérifie la présence de l'interpréteur Python sur le poste et l'installe automatiquement si nécessaire.
6. **Documentation utilisateur** — un guide accompagne l'ensemble pour que l'outil soit utilisable en autonomie.

## Difficultés rencontrées

- **Numéros de téléphone incorrects** : la génération existante ne respectait pas le format français. J'ai repris les méthodes `gen_tel_fixe` et `gen_tel_mobile` pour imposer le bon préfixe et la bonne longueur.
- **Cohérence SIRET / TVA** : le numéro de TVA intra-communautaire devait être construit à partir des 9 premiers chiffres du SIRET, précédés de `FR` et d'une clé à deux chiffres.
- **Installation sur les postes** : tous les postes n'ont pas Python. Le script Batch/PowerShell automatise cette vérification pour l'utilisateur final.
- [Autre difficulté éventuelle à compléter]

## Résultat final

Un outil complet et prêt à l'emploi : l'utilisateur lance le script, répond à trois questions et obtient un fichier CSV de clients fictifs (particuliers ou sociétés) directement importable dans Odoo. Le script de déploiement et la documentation rendent l'outil utilisable sans connaissances techniques.
