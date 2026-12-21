/**
 * Plugin rehype : dans le texte Markdown, entoure chaque [placeholder]
 * d'une balise <mark class="ph"> pour le rendre bien visible sur le site.
 * (Les liens Markdown [texte](url) ne sont pas concernés.)
 */
const SKIP = new Set(['code', 'pre', 'script', 'style', 'mark']);
const RE = /\[(?!!)[^\]\n]+\]/g;

function transform(node) {
  if (!node.children) return;
  if (node.type === 'element' && SKIP.has(node.tagName)) return;
  const out = [];
  for (const child of node.children) {
    if (child.type === 'text' && RE.test(child.value)) {
      RE.lastIndex = 0;
      let last = 0;
      for (const m of child.value.matchAll(RE)) {
        if (m.index > last) out.push({ type: 'text', value: child.value.slice(last, m.index) });
        out.push({
          type: 'element',
          tagName: 'mark',
          properties: { className: ['ph'], title: 'À compléter' },
          children: [{ type: 'text', value: m[0] }],
        });
        last = m.index + m[0].length;
      }
      if (last < child.value.length) out.push({ type: 'text', value: child.value.slice(last) });
    } else {
      transform(child);
      out.push(child);
    }
  }
  node.children = out;
}

export default function rehypePlaceholders() {
  return (tree) => transform(tree);
}
