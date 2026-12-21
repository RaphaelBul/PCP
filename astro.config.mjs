// @ts-check
import { defineConfig } from 'astro/config';
import rehypePlaceholders from './plugins/rehype-placeholders.mjs';

/**
 * Configuration pensée pour GitLab Pages.
 *
 * - GitLab Pages publie le dossier `public/` : on y écrit donc le build (outDir)
 *   et on range les fichiers statiques bruts dans `static/` (publicDir).
 * - Le site est servi sous un sous-chemin (ex. https://pseudo.gitlab.io/pcp/).
 *   Ce sous-chemin est fourni par la CI via la variable BASE_PATH
 *   (voir .gitlab-ci.yml). En local, il vaut "/".
 * - SITE_URL sert aux balises canoniques / Open Graph.
 */
const base = process.env.BASE_PATH ?? '/';
const site = process.env.SITE_URL ?? 'https://example.gitlab.io';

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
    rehypePlugins: [rehypePlaceholders],
  },
  devToolbar: { enabled: false },
});
