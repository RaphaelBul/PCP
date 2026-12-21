// @ts-check
import { defineConfig } from 'astro/config';
import rehypePlaceholders from './plugins/rehype-placeholders.mjs';
import rehypeRecit from './plugins/rehype-recit.mjs';

/**
 * Configuration pensée pour GitHub Pages.
 *
 * - Le build est écrit dans `public/` (outDir) ; les fichiers statiques bruts
 *   sont rangés dans `static/` (publicDir).
 * - Le site est servi sous un sous-chemin (https://raphaelbul.github.io/PCP/).
 *   Ce sous-chemin est fourni par le workflow GitHub Actions via BASE_PATH
 *   (voir .github/workflows/deploy.yml). En local, il vaut "/".
 * - SITE_URL sert aux balises canoniques / Open Graph.
 */
const base = process.env.BASE_PATH ?? '/';
const site = process.env.SITE_URL ?? 'https://raphaelbul.github.io';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  publicDir: './static',
  outDir: './public',
  build: {
    format: 'directory',
    assets: 'assets',
  },
  image: {
    // Les captures d'écran contiennent souvent du texte : on garde une bonne qualité.
    responsiveStyles: false,
  },
  markdown: {
    rehypePlugins: [rehypeRecit, rehypePlaceholders],
  },
  devToolbar: { enabled: false },
});
