---
titre: AP2-1 — Générateur de données clients pour Odoo
resume: Scripts Python qui génèrent des clients fictifs (particuliers et sociétés) au format CSV pour alimenter le PGI Odoo utilisé en cours, dans le respect du RGPD.
annee: 1
cadre: formation
type: En binôme — avec Romain Chatellier
categorie: Script / outil
date: Janvier – février 2026
periode: "du 15/01/26 au 03/02/26"
ordre: 1
logos:
  - Odoo
  - Python
technologies:
  - Python
  - CSV
  - JSON
  - Visual Studio Code
  - Odoo
pointsCles:
  - Aucune donnée réelle utilisée (RGPD)
  - Partie développement du binôme (Romain Chatellier sur la partie réseau)
  - Deux anomalies trouvées et corrigées, documentées pas à pas
competences:
  - code: B1.2
    detail: Prise en charge d'une demande d'évolution (méthodes manquantes pour les sociétés) et correction d'une anomalie dans la génération des numéros de téléphone.
  - code: B1.4
    detail: Travail à partir du sujet de mission de M. Coignat, découpé en trois parties (particuliers, sociétés, déploiement), avec répartition des tâches dans le binôme.
  - code: B1.5
    detail: "[À valider] Mise à disposition d'un script unique qui guide l'enseignant et d'une documentation qui retrace le fonctionnement de l'outil."
  - code: B2.1
    detail: Développement des méthodes gen_raison_sociale, gen_siret et gen_numtva, et d'un script d'orchestration interactif.
  - code: B2.2
    detail: Correction de l'anomalie de gen_tel_fixe et gen_tel_mobile, et du problème d'exécution à l'import des modules.
  - code: B2.3
    detail: Production de jeux de données fictifs structurés et export au format CSV importable dans Odoo.
galerie:
  - src: ./images/cahier-des-charges.png
    titre: Cahier des charges
    legende: Sujet de la mission 1 — contexte, besoins et productions attendues.
    type: Document
  - src: ./images/gentelfixe.png
    titre: Méthode gen_tel_fixe
    legende: Numéro fixe commençant par 01 à 05.
    type: Code
  - src: ./images/gentelmobile.png
    titre: Méthode gen_tel_mobile
    legende: Numéro mobile commençant par 06 ou 07.
    type: Code
  - src: ./images/documentation-anomalie-telephone.png
    titre: Documentation personnelle — anomalie des téléphones
    legende: Analyse de l'anomalie et correction avec random.randint(0, 9).
    type: Document
  - src: ./images/copilot-raisons-sociales.png
    titre: Fichier des raisons sociales
    legende: Plus de 300 raisons sociales fictives, générées avec Copilot.
    type: Données
  - src: ./images/donnesociete.png
    titre: Méthodes de génération des sociétés
    legende: Raison sociale, SIRET et TVA intracommunautaire construite à partir du SIRET.
    type: Code
  - src: ./images/documentation-import-main.png
    titre: Documentation personnelle — exécution à l'import
    legende: Les instructions encapsulées dans if __name__ == "__main__".
    type: Document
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
bilan: "[Bilan personnel — par exemple : lire et corriger du code existant, structurer un script Python en modules réutilisables, documenter sa démarche au fil du travail.]"
---

## Contexte

Le lycée utilise le **PGI Odoo** dans les cours des sections **STMG** et des **BTS tertiaires**. Les enseignants ont besoin de bases clients pour faire travailler les élèves, sans les saisir une par une. Utiliser de vraies données personnelles est exclu par le **RGPD**.

**M. Coignat**, référent académique Odoo, a donc demandé un générateur de clients **entièrement fictifs** mais crédibles, au format **CSV** importable dans Odoo. Le sujet découpe la mission en trois parties : clients particuliers, clients sociétés, puis déploiement et documentation.

![Cahier des charges de l'AP2-1](./images/cahier-des-charges.png "Le sujet de la mission : besoins, ressources fournies et productions attendues.")

Cet atelier de professionnalisation a été réalisé en binôme avec **Romain Chatellier** (option SISR), qui gérait la partie réseau. Je me suis chargé de la **partie développement**, en partant d'une classe Python fournie, `GenerateurDonneesPerso`.

## Réalisation

### 1. Les clients particuliers

J'ai d'abord écrit `genere_clients_particuliers_odoo_csv.py`. Pour chaque client, le script remplit un dictionnaire dont les clés reprennent l'en-tête du fichier d'exemple : civilité, nom, prénom, e-mail, téléphones, adresse. L'utilisateur choisit le nombre de clients, puis le script les écrit dans un fichier CSV avec `csv.DictWriter` (une ligne d'en-tête, puis un client par ligne).

En observant les clients générés, j'ai remarqué que les numéros de téléphone n'avaient rien d'aléatoire.

> [!PROBLEME] Des numéros de téléphone tous identiques
> Dans `gen_tel_fixe` et `gen_tel_mobile`, la boucle ajoutait `str(i)` au numéro. Or `i` est le compteur de la boucle : il vaut 0, 1, 2, 3… Chaque numéro se terminait donc par la même suite de chiffres, seul l'indicatif changeait.

> [!SOLUTION]
> J'ai remplacé `str(i)` par `str(random.randint(0, 9))` : chaque chiffre est maintenant tiré au hasard. Les indicatifs restent conformes au format français, **01 à 05** pour un fixe et **06 ou 07** pour un mobile.

![Méthode gen_tel_fixe](./images/gentelfixe.png "Version corrigée : le préfixe est tiré entre 1 et 5, puis complété jusqu'à 10 chiffres.")

![Méthode gen_tel_mobile](./images/gentelmobile.png "Même logique pour les mobiles, avec un préfixe 06 ou 07.")

J'ai consigné cette analyse dans ma documentation, au fur et à mesure du travail.

![Documentation de l'anomalie des téléphones](./images/documentation-anomalie-telephone.png "Extrait de ma documentation : repérage de l'anomalie, puis correction.")

### 2. Les clients sociétés

La classe ne savait pas encore générer de sociétés. J'ai ajouté les méthodes manquantes :

- `gen_raison_sociale` tire une raison sociale au hasard dans un fichier texte. Pour remplir ce fichier, j'ai fait générer **plus de 300 raisons sociales fictives** par Copilot ;
- `gen_siret` produit un numéro de **14 chiffres** ;
- `gen_numtva` construit le **numéro de TVA intracommunautaire** à partir du SIRET : `FR`, une clé à deux chiffres, puis les 9 premiers chiffres du SIRET. Les deux numéros restent ainsi cohérents.

![Fichier des raisons sociales](./images/copilot-raisons-sociales.png "Le fichier texte dans lequel gen_raison_sociale pioche au hasard.")

![Méthodes de génération des sociétés](./images/donnesociete.png "Raison sociale, SIRET et TVA intracommunautaire construite à partir du SIRET.")

Le script `genere_clients_societes_odoo.py` reprend ensuite la logique des particuliers, avec l'en-tête propre aux sociétés.

### 3. Un script unique pour l'enseignant

Pour finir, j'ai écrit `genere_clients_odoo.py`, qui regroupe les deux générateurs. Il demande le type de clients, leur nombre et le fichier de sortie. Une boucle `while True` repose la question tant que l'utilisateur n'a pas répondu 1 (particuliers) ou 2 (sociétés).

> [!PROBLEME] Les questions des autres scripts s'affichaient au lancement
> Pour réutiliser mes fonctions, j'ai importé les deux scripts précédents. Mais un import exécute tout le fichier : leurs `input()` et leur écriture du CSV se lançaient avant même mon menu.

> [!SOLUTION]
> J'ai placé ces instructions dans un bloc `if __name__ == "__main__":`. Elles ne s'exécutent plus que si le fichier est lancé directement, pas lorsqu'il est importé. Seule la fonction de génération est réutilisée.

![Documentation de l'exécution à l'import](./images/documentation-import-main.png "Extrait de ma documentation : le bloc __main__ ajouté dans les deux scripts.")

## Résultat final

L'enseignant lance un seul script, répond à trois questions et obtient un fichier CSV de clients fictifs, particuliers ou sociétés, prêt à être importé dans Odoo.

![Menu du générateur dans le terminal](./images/genereclientodootest.png "Le script guide l'utilisateur en trois questions.")

![CSV des clients particuliers](./images/particulier-ap2.png "Exemple de fichier généré : clients particuliers.")

![CSV des clients sociétés](./images/scvsocieteexel.png "Exemple de fichier généré : clients sociétés.")
