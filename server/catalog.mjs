import { readFileSync } from 'node:fs';

/** Written by scripts/generate-agent-files.mjs on every build. */
const data = JSON.parse(readFileSync(new URL('./data.json', import.meta.url), 'utf8'));

export const { products, services, articles, pages, orderingTerms } = data;
export const SITE_URL = 'https://jkfertilizers.com';
export const categories = [...new Set(products.map((p) => p.category))];

const STOP_WORDS = new Set(
  'a an and any are as at be best by can do does for from get give have how i in is it list me my need of on or our show tell that the their there to us use want what when where which who why will with you your'.split(' '),
);

const words = (text) => String(text).toLowerCase().normalize('NFKD').match(/[\p{L}\p{N}]+/gu) ?? [];

/** Ranks items by how many of the query's words they contain. Rare words and title matches count for more. */
function createSearch(items, { title, body }) {
  const index = items.map((item) => ({ item, title: new Set(words(title(item))), body: new Set(words(body(item))) }));
  const has = (set, word) => set.has(word) || (word.length > 3 && [...set].some((w) => w.startsWith(word)));

  return (query) => {
    const wanted = [...new Set(words(query))].filter((word) => !STOP_WORDS.has(word));
    if (!wanted.length) return [];
    const scores = index.map(() => 0);
    for (const word of wanted) {
      const hits = index.map((entry) => (has(entry.title, word) ? 4 : 0) + (has(entry.body, word) ? 1 : 0));
      const found = hits.filter(Boolean).length;
      if (found) hits.forEach((hit, i) => { scores[i] += hit * Math.log(1 + index.length / found); });
    }
    return index
      .map(({ item }, i) => ({ item, score: scores[i] }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .map(({ item }) => item);
  };
}

export const searchProducts = createSearch(products, {
  title: (p) => `${p.name} ${p.slug} ${p.category}`,
  body: (p) => JSON.stringify([p.tagline, p.summary, p.features, p.specifications, p.benefits]),
});

export const searchArticles = createSearch(articles, {
  title: (a) => `${a.title} ${a.topic}`,
  body: (a) => `${a.excerpt} ${pages[new URL(a.url).pathname]?.markdown ?? ''}`,
});

export const searchPages = createSearch(
  Object.entries(pages).map(([path, page]) => ({ path, url: `${SITE_URL}${path}`, ...page })),
  { title: (p) => `${p.title} ${p.path}`, body: (p) => `${p.description} ${p.markdown ?? ''}` },
);

/** What lists show; the single-product response has the rest. */
export const productSummary = ({ slug, name, category, tagline, features, url, markdown_url }) =>
  ({ slug, name, category, tagline, features, url, markdown_url });

export function findProducts({ query, category }) {
  return (query ? searchProducts(query) : products).filter((p) => !category || p.category === category);
}

/** A link to the quote form. Nothing is sent until the buyer submits it. */
export const quoteUrl = (product, tonnes) =>
  `${SITE_URL}/contact?${new URLSearchParams({ product, ...(tonnes ? { tonnes: String(tonnes) } : {}) })}#inquiry`;
