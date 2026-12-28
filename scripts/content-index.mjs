import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const PREFIX = 'virtual:content/';

const all = (frontmatter) => frontmatter;

// What menus, cards and the home page show. The long specification text stays out of the main bundle.
const productCard = ({ title, category, tagline, fit, imageUrl, howToApply }) => ({
  title, category, tagline, fit, imageUrl, firstStep: howToApply?.[0]?.detail,
});

const INDEXES = {
  blog: ['blog', all],
  services: ['services', all],
  products: ['products', productCard],
  'product-details': ['products', all],
};

/**
 * Serves MDX frontmatter without the article around it, as { [slug]: frontmatter }.
 * Importing it from the MDX file itself would pull every article into the first download.
 */
export function contentIndex() {
  let root;
  return {
    name: 'jkf-content-index',
    configResolved(config) {
      root = config.root;
    },
    resolveId(id) {
      if (id.startsWith(PREFIX)) return `\0${id}`;
    },
    load(id) {
      if (!id.startsWith(`\0${PREFIX}`)) return;
      const [folder, pick] = INDEXES[id.slice(PREFIX.length + 1)];
      const dir = join(root, 'src/content', folder);
      const entries = readdirSync(dir, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map(({ name }) => name)
        .sort()
        .map((slug) => {
          const file = join(dir, slug, 'index.mdx');
          this.addWatchFile(file);
          const yaml = readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1];
          if (!yaml) this.error(`Missing frontmatter: ${file}`);
          return [slug, pick(parse(yaml))];
        });
      return `export default ${JSON.stringify(Object.fromEntries(entries))}`;
    },
  };
}
