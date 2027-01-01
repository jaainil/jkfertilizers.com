import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { isPublished } from './published.mjs';

const PREFIX = 'virtual:content/';

const all = (frontmatter) => frontmatter;

// What menus, cards and the home page show. The long specification text stays out of the main bundle.
const productCard = ({ title, category, tagline, fit, imageUrl, howToApply }) => ({
  title, category, tagline, fit, imageUrl, firstStep: howToApply?.[0]?.detail,
});

// Section titles for the contents list, and the reading time at 200 words a minute.
const article = (frontmatter, body) => ({
  ...frontmatter,
  headings: [...body.matchAll(/^## (.+?)\s*$/gm)].map(([, text]) => text.replace(/[*`_]/g, '')),
  minutes: Math.max(1, Math.round(body.split(/\s+/).length / 200)),
});

const INDEXES = {
  blog: ['blog', article],
  services: ['services', all],
  docs: ['docs', article],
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
      // import.meta.glob still finds a scheduled article; empty it so its text is not in the build.
      if (/\/content\/blog\/[^/]+\/index\.mdx$/.test(id)) {
        const yaml = readFileSync(id, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1];
        return yaml && !isPublished(parse(yaml)) ? '' : undefined;
      }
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
          const [, yaml, body] = readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---([\s\S]*)$/) ?? [];
          if (!yaml) this.error(`Missing frontmatter: ${file}`);
          return [slug, parse(yaml), body];
        })
        // Blog posts dated in the future wait for a later build. Products and services have no date.
        .filter(([, frontmatter]) => isPublished(frontmatter))
        .map(([slug, frontmatter, body]) => [slug, pick(frontmatter, body)]);
      return `export default ${JSON.stringify(Object.fromEntries(entries))}`;
    },
  };
}
