#!/usr/bin/env python3
"""
Génère le tableau de synthèse officiel (épreuve E5) à partir du contenu du site.

Le modèle (scripts/modele-tableau-synthese.xlsx) est rempli avec :
  - chaque réalisation (src/content/projets/*/index.md, hors brouillons),
  - sa période (champ `periode`),
  - ses productions : les images du champ `galerie` (numérotées P1, P2… comme
    sur le site) puis les documents du champ `documents`,
  - une croix dans chaque compétence du bloc 1 (B1.1 à B1.6) mobilisée.

Résultat : static/documents/tableau-de-synthese.xlsx, publié sur le site.

Usage :  python3 scripts/tableau_synthese.py
Dépendances :  pip install openpyxl pyyaml
"""
from copy import copy
from pathlib import Path
import re

import openpyxl
import yaml
from openpyxl.styles import Alignment

RACINE = Path(__file__).resolve().parent.parent
MODELE = RACINE / "scripts" / "modele-tableau-synthese.xlsx"
SORTIE = RACINE / "static" / "documents" / "tableau-de-synthese.xlsx"
PROJETS = RACINE / "src" / "content" / "projets"

# ------------------------------------------------------------------ réglages
SESSION = "SESSION 2027"
URL_PORTFOLIO = "https://raphaelbul.github.io/PCP/"
COLONNES = {"B1.1": "C", "B1.2": "D", "B1.3": "E", "B1.4": "F", "B1.5": "G", "B1.6": "H"}
LIGNES_VIDES = 1  # lignes vides laissées à la fin de chaque section

SECTIONS = [
    ("Réalisations en cours de formation", lambda p: p["cadre"] == "formation"),
    ("Réalisations en milieu professionnel en cours de première année",
     lambda p: p["cadre"] == "stage" and p["annee"] == 1),
    ("Réalisations en milieu professionnel en cours de seconde année",
     lambda p: p["cadre"] == "stage" and p["annee"] == 2),
]


def lire_projets():
    projets = []
    for f in sorted(PROJETS.glob("*/index.md")):
        texte = f.read_text(encoding="utf-8")
        m = re.match(r"^---\n(.*?)\n---", texte, re.S)
        data = yaml.safe_load(m.group(1))
        if data.get("brouillon"):
            continue
        projets.append(data)
    return sorted(projets, key=lambda p: (p["annee"], p.get("ordre", 100)))


def texte_realisation(p):
    lignes = [p["titre"], ""]
    vus, n = set(), 0
    for i, g in enumerate(p.get("galerie", []), start=1):
        # Les productions de même intitulé (ex. « Workflow en 3 parties ») sont regroupées
        if g["titre"] in vus:
            continue
        vus.add(g["titre"])
        meme = [j for j, h in enumerate(p["galerie"], start=1) if h["titre"] == g["titre"]]
        num = f"P{meme[0]}" if len(meme) == 1 else f"P{meme[0]} à P{meme[-1]}"
        lignes.append(f"{num} – {g['titre']}")
        n += 1
    for d in p.get("documents", []):
        lignes.append(d)
    return "\n".join(lignes)


def periode(p):
    per = p.get("periode") or p.get("date", "")
    return per.replace(" au ", "\nau ")


def copier_style(src, dst):
    dst.font, dst.border, dst.fill = copy(src.font), copy(src.border), copy(src.fill)
    dst.number_format, dst.protection = src.number_format, copy(src.protection)
    dst.alignment = copy(src.alignment)


def main():
    wb = openpyxl.load_workbook(MODELE)
    ws = wb.active

    # Styles de référence pris dans le modèle
    style_titre = [copy(ws.cell(8, c)._style) for c in range(1, 9)]
    style_ligne = [copy(ws.cell(13, c)._style) for c in range(1, 9)]
    style_croix = ws["F13"]

    ws["G1"] = SESSION
    ws["A5"] = f"Adresse URL du portfolio : {URL_PORTFOLIO}"

    # On efface tout à partir de la ligne 8 puis on reconstruit les sections
    for rng in list(ws.merged_cells.ranges):
        if rng.min_row >= 8:
            ws.unmerge_cells(str(rng))
    for row in ws.iter_rows(min_row=8, max_row=max(ws.max_row, 60)):
        for c in row:
            c.value = None
            c.style = "Normal"
    for r in range(8, max(ws.max_row, 60) + 1):
        ws.row_dimensions[r].height = None

    projets = lire_projets()
    r = 8
    for titre, filtre in SECTIONS:
        for c in range(1, 9):
            ws.cell(r, c)._style = copy(style_titre[c - 1])
        ws.cell(r, 1).value = titre
        ws.merge_cells(start_row=r, start_column=1, end_row=r, end_column=8)
        ws.row_dimensions[r].height = 18
        r += 1
        lignes = [p for p in projets if filtre(p)]
        for p in lignes + [None] * LIGNES_VIDES:
            for c in range(1, 9):
                ws.cell(r, c)._style = copy(style_ligne[c - 1])
            if p:
                cell = ws.cell(r, 1, texte_realisation(p))
                cell.alignment = Alignment(wrap_text=True, vertical="center")
                ws.cell(r, 2, periode(p)).alignment = Alignment(wrap_text=True, vertical="center")
                codes = {c["code"] for c in p.get("competences", [])}
                for code, col in COLONNES.items():
                    if code in codes:
                        x = ws[f"{col}{r}"]
                        x.value = "X"
                        copier_style(style_croix, x)
                        x.alignment = Alignment(horizontal="center", vertical="center")
                nb = cell.value.count("\n") + 1
                ws.row_dimensions[r].height = max(40, 15 * nb + 10)
            else:
                ws.row_dimensions[r].height = 40
            r += 1

    ws.print_area = f"A1:H{r}"
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True

    SORTIE.parent.mkdir(parents=True, exist_ok=True)
    wb.save(SORTIE)
    print(f"Tableau généré : {SORTIE.relative_to(RACINE)} ({len(projets)} réalisations)")


if __name__ == "__main__":
    main()
