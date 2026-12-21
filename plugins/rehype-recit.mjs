/**
 * Plugin rehype pour la mise en forme « exposé » des pages projet.
 *
 * 1. Figures : une image seule dans son paragraphe devient une figure légendée.
 *      ![Texte alternatif](./images/capture.png "Légende affichée sous l'image")
 *
 * 2. Encadrés : une citation qui commence par un marqueur devient un encadré.
 *      > [!PROBLEME] Titre du problème
 *      > Description…
 *
 *      > [!SOLUTION]
 *      > Ce qui a été fait…
 *
 *    Marqueurs disponibles : PROBLEME, SOLUTION, RESULTAT, INFO, IMAGE (emplacement d'une image à ajouter).
 */
const LABELS = {
  PROBLEME: 'Problème rencontré',
  SOLUTION: 'Solution apportée',
  RESULTAT: 'Résultat',
  INFO: 'À retenir',
  IMAGE: 'Image à ajouter',
};
const MARK = /^\s*\[!(PROBLEME|PROBLÈME|SOLUTION|RESULTAT|RÉSULTAT|INFO|IMAGE)\][ \t]*/i;

const isWs = (n) => n.type === 'text' && !n.value.trim();
const text = (value) => ({ type: 'text', value });
const el = (tagName, className, children = []) => ({
  type: 'element',
  tagName,
  properties: className ? { className: [className] } : {},
  children,
});

function figure(node) {
  const kids = node.children.filter((c) => !isWs(c));
  if (kids.length !== 1 || kids[0].type !== 'element' || kids[0].tagName !== 'img') return null;
  const img = kids[0];
  const legend = img.properties.title || '';
  delete img.properties.title;
  img.properties.loading = 'lazy';
  const fig = el('figure', 'md-figure', [img]);
  if (legend) fig.children.push(el('figcaption', null, [text(legend)]));
  return fig;
}

function callout(node, counter) {
  const first = node.children.find((c) => c.type === 'element' && c.tagName === 'p');
  if (!first || !first.children.length) return;
  const t = first.children[0];
  if (t.type !== 'text') return;
  const m = t.value.match(MARK);
  if (!m) return;
  const type = m[1].toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  // Le titre = le reste de la première ligne
  let rest = t.value.slice(m[0].length);
  let title = rest;
  const nl = rest.indexOf('\n');
  if (nl >= 0) {
    title = rest.slice(0, nl);
    t.value = rest.slice(nl + 1);
  } else {
    // Titre sur toute la ligne : le reste du paragraphe (gras, code…) reste dans le corps
    t.value = '';
  }
  first.children = first.children.filter((c) => !(c.type === 'text' && c.value === ''));
  if (!first.children.length || first.children.every(isWs)) {
    node.children = node.children.filter((c) => c !== first);
  }
  const head = el('p', 'callout-head', [el('span', 'callout-label', [text(LABELS[type])])]);
  if (title.trim()) head.children.push(el('span', 'callout-title', [text(title.trim())]));
  node.tagName = 'aside';
  node.properties = { className: ['callout', `callout-${type.toLowerCase()}`] };
  if (type === 'PROBLEME') node.properties.id = `probleme-${++counter.n}`;
  node.children = [head, el('div', 'callout-body', node.children)];
}

function walk(node, counter) {
  if (!node.children) return;
  node.children = node.children.map((c) => {
    if (c.type === 'element' && c.tagName === 'p') return figure(c) ?? c;
    return c;
  });
  for (const c of node.children) {
    if (c.type === 'element' && c.tagName === 'blockquote') callout(c, counter);
    walk(c, counter);
  }
}

export default function rehypeRecit() {
  return (tree) => walk(tree, { n: 0 });
}
