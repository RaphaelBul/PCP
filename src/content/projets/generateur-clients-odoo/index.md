---
titre: AP2-1 — Générateur de données clients pour Odoo
resume: Scripts Python qui génèrent des clients fictifs (particuliers et sociétés) au format CSV pour alimenter le PGI Odoo utilisé en cours, dans le respect du RGPD.
annee: 1
cadre: formation
type: En binôme — avec Romain Chatellier
categorie: Script / outil
date: 2nd semestre de 1re année
periode: "[du JJ/MM/26 au JJ/MM/26]"
ordre: 1
logos:
  - Odoo
  - Python
technologies:
  - Python
  - CSV
  - JSON
  - Batch / PowerShell
  - Visual Studio Code
  - Odoo
pointsCles:
  - Aucune donnée réelle utilisée (RGPD)
  - Partie développement du binôme (Romain Chatellier sur la partie réseau)
  - Livré avec un script de déploiement et une documentation utilisateur
competences:
  - code: B1.4
    detail: Travail à partir d'un cahier des charges et découpage du besoin en tâches (complétion de classe, correction, orchestration, déploiement), puis livraison avec une documentation.
  - code: B1.5
    detail: "[À valider] Mise à disposition de l'outil : un script de déploiement installe Python si besoin, et une documentation accompagne les enseignants qui l'utilisent."
  - code: B2.1
    detail: Développement des méthodes de génération (raison sociale, SIRET, TVA intracommunautaire) et d'un script d'orchestration interactif.
  - code: B2.2
    detail: Correction d'une anomalie dans la génération des numéros de téléphone fixes et mobiles.
  - code: B2.3
    detail: Production de jeux de données fictifs structurés et export au format CSV importable dans Odoo.
galerie:
  - src: ./images/genereclientodootest.png
    titre: Menu de génération des clients
    legende: Le script demande le type de clients, leur nombre et le fichier de sortie.
    type: Interface
  - src: ./images/particulier-ap2.png
    titre: CSV des clients particuliers
    legende: Fichier généré, prêt à être importé dans Odoo.
    type: Résultat
  - src: ./images/scvsocieteexel.png
    titre: CSV des clients sociétés
    legende: Raison sociale, adresse, secteur, numéro de TVA et SIRET.
    type: Résultat
  - src: ./images/donnesociete.png
    titre: Méthodes de génération des sociétés
    legende: Raison sociale, SIRET et TVA intracommunautaire construite à partir du SIRET.
    type: Code
  - src: ./images/gentelfixe.png
    titre: Méthode gen_tel_fixe
    legende: Numéro fixe commençant par 01 à 05.
    type: Code
  - src: ./images/gentelmobile.png
    titre: Méthode gen_tel_mobile
    legende: Numéro mobile commençant par 06 ou 07.
    type: Code
  - titre: Cahier des charges
    legende: "[Capture du cahier des charges de l'AP2-1]"
    type: Document
  - titre: Documentation personnelle
    legende: "[Capture de la documentation utilisateur du générateur]"
    type: Document
  - titre: Cahier de tests
    legende: "[Capture du cahier de tests]"
    type: Document
bilan: "[Bilan personnel — par exemple : manipulation de classes Python, génération de données réalistes, importance de documenter et de faciliter le déploiement d'un outil pour ses utilisateurs.]"
---

## Contexte

Le lycée utilise le **PGI Odoo** dans les cours des sections **STMG** et des **BTS tertiaires**. Pour que les élèves puissent s'exercer, les enseignants ont besoin de bases clients réalistes. Utiliser de vraies données personnelles est exclu par le **RGPD**. Il fallait donc un outil qui produise à la demande des clients **entièrement fictifs** mais crédibles, directement importables dans Odoo.

> [!IMAGE] Cahier des charges
> Capture du cahier des charges de l'AP2-1.

Cet atelier de professionnalisation (AP2-1) a été réalisé en binôme avec **Romain Chatellier** (option SISR), qui gérait la partie réseau. Je me suis chargé de la **partie développement**.

## Objectifs

- Générer des **clients particuliers** : civilité, nom, prénom, e-mail, téléphones, adresse.
- Générer des **clients sociétés** : raison sociale, adresse, secteur d'activité, **SIRET**, **TVA intracommunautaire**.
- Exporter le résultat au format **CSV**, compatible avec l'import d'Odoo.
- Rendre l'outil utilisable par un enseignant non technicien.

## Réalisation

### 1. Un menu simple pour l'utilisateur

J'ai écrit un **script d'orchestration** qui pose trois questions : quel type de clients créer, combien, et où enregistrer le fichier. Il appelle ensuite la bonne classe de génération.

![Menu du générateur dans le terminal](./images/genereclientodootest.png "Le script guide l'utilisateur en trois questions.")

### 2. Les données des sociétés

J'ai complété la classe `GenerateurDonneesPerso` avec les méthodes propres aux sociétés. La raison sociale est tirée d'une liste. Le SIRET est une suite de 14 chiffres. Le **numéro de TVA** est construit à partir du SIRET : `FR`, une clé à deux chiffres, puis les 9 premiers chiffres du SIRET. Les deux numéros restent ainsi cohérents.

![Méthodes de génération des sociétés](./images/donnesociete.png "Raison sociale, SIRET et TVA intracommunautaire construite à partir du SIRET.")

### 3. Les numéros de téléphone

> [!PROBLEME] Une anomalie dans la génération des numéros de téléphone
> Le code fourni au départ générait mal les numéros de téléphone. [Préciser le symptôme observé : préfixe, longueur…]

> [!SOLUTION]
> J'ai repris les deux méthodes pour respecter le format français. `gen_tel_fixe` impose un indicatif de **01 à 05**, et `gen_tel_mobile` un indicatif **06 ou 07**. Les chiffres suivants sont ensuite tirés au hasard jusqu'à la longueur demandée.

![Méthode gen_tel_fixe](./images/gentelfixe.png "Le préfixe est tiré entre 1 et 5, puis complété jusqu'à 10 chiffres.")

![Méthode gen_tel_mobile](./images/gentelmobile.png "Même logique pour les mobiles, avec un préfixe 06 ou 07.")

### 4. Déployer l'outil sur les postes

> [!PROBLEME] Python n'est pas installé sur tous les postes
> Les enseignants qui utilisent l'outil n'ont pas forcément Python sur leur ordinateur, et ne savent pas l'installer.

> [!SOLUTION]
> J'ai écrit un **script de déploiement (Batch / PowerShell)** qui vérifie la présence de l'interpréteur Python et l'installe automatiquement si besoin. Une **documentation utilisateur** explique ensuite comment lancer le générateur.

> [!IMAGE] Documentation personnelle
> Capture de la documentation utilisateur du générateur.

## Résultat final

L'utilisateur lance le script, répond à trois questions et obtient un fichier CSV de clients fictifs, particuliers ou sociétés, directement importable dans Odoo.

![CSV des clients particuliers](./images/particulier-ap2.png "Exemple de fichier généré : 4 clients particuliers.")

![CSV des clients sociétés](./images/scvsocieteexel.png "Exemple de fichier généré : 4 clients sociétés.")

Le bon fonctionnement de l'outil a été vérifié à l'aide d'un cahier de tests.

> [!IMAGE] Cahier de tests
> Capture du cahier de tests et de ses résultats.
