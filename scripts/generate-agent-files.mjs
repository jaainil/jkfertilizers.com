#!/usr/bin/env node
/**
 * Runs after the Vite build, when every page exists. Writes:
 *   server/data.json                  what the API and MCP servers in api/ read
 *   dist/.well-known/*, dist/mcp/*    server cards and the resource catalog
 *   dist/schemamap.xml, dist/feeds/   structured data of every page in one file
 *   dist/<section>/llms.txt           a short index for each part of the site
 *   skills/                           copies of our public agent skills, for skills.sh and plugin.json
 */
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { parse } from 'yaml';
import { isPublished, readPosts } from './published.mjs';
import { MCP_SERVERS } from '../server/servers.mjs';

const SITE_URL = 'https://jkfertilizers.com';
const DIST = 'dist';
const PUBLIC_SKILLS = ['b2b-procurement', 'contract-manufacturing', 'product-catalog'];

const write = (file, content) => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, typeof content === 'string' ? content : `${JSON.stringify(content, null, 2)}\n`);
};

// ─── Content ────────────────────────────────────────────────────────────────
const frontmatter = (folder) =>
  readdirSync(join('src/content', folder), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name: slug }) => {
      const raw = readFileSync(join('src/content', folder, slug, 'index.mdx'), 'utf8');
      return { slug, ...parse(raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]) };
    });

const links = (path) => ({ url: `${SITE_URL}${path}`, markdown_url: `${SITE_URL}${path}.md` });

const products = frontmatter('products').map((p) => ({
  slug: p.slug,
  name: p.title,
  category: p.category,
  tagline: p.tagline,
  summary: p.summary,
  features: p.fit,
  specifications: p.specs.map(({ label, value }) => ({ name: label, value })),
  benefits: p.benefits.map(({ title, detail }) => ({ title, detail })),
  how_to_apply: p.howToApply.map(({ title, detail }) => ({ title, detail })),
  ...links(`/products/${p.slug}`),
}));

const services = frontmatter('services').map((s) => ({ slug: s.slug, name: s.title, description: s.description, ...links(`/services/${s.slug}`) }));

const articles = readPosts().filter(isPublished).reverse().map((post) => ({
  slug: post.slug,
  title: post.title,
  excerpt: post.excerpt ?? post.seoDescription ?? '',
  topic: post.topic ?? 'Agriculture',
  date: String(post.date),
  ...links(`/blog/${post.slug}`),
}));

// Keep in step with src/content/docs/pricing/index.mdx.
const orderingTerms = {
  pricing: 'Quoted for each order. There is no public price list.',
  minimum_order: { standard_tonnes: 10, custom_batch_tonnes: 20, export: 'One 20-foot container, about 20 to 25 tonnes' },
  price_basis: ['Ex-factory (Vasad, Gujarat)', 'FOR destination', 'FOB or CIF at Indian ports (Mundra, Kandla, Nhava Sheva)'],
  quote_needs: ['product', 'quantity in tonnes', 'delivery place or port', 'packaging'],
  contact: { email: 'sales@jkfertilizers.com', phone: '+91 98250 45894', form: `${SITE_URL}/contact` },
  details: `${SITE_URL}/pricing`,
};

// ─── Pages, read from the HTML the build just wrote ──────────────────────────
const decode = (text = '') => text.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
const paths = [...sitemap.matchAll(/<loc>https:\/\/jkfertilizers\.com([^<]*)<\/loc>/g)].map(([, path]) => path || '/');

const pages = {};
const schemas = new Map();
for (const path of paths) {
  const name = path === '/' ? '/index' : path;
  const html = readFileSync(join(DIST, `${name}.html`), 'utf8');
  const markdownFile = join(DIST, `${name}.md`);
  pages[path] = {
    title: decode(html.match(/<title>([^<]*)<\/title>/)?.[1]),
    description: decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1]),
    ...(existsSync(markdownFile) ? { markdown: readFileSync(markdownFile, 'utf8') } : {}),
  };
  for (const [, block] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const { '@graph': graph, ...single } = JSON.parse(block);
    for (const node of graph ?? [single]) {
      const key = node['@id'] ?? `${path} ${node['@type']}`;
      if (node['@type'] !== 'BreadcrumbList') schemas.set(key, { '@context': 'https://schema.org', ...node });
    }
  }
}
write('server/data.json', JSON.stringify({ products, services, articles, pages, orderingTerms }));

// ─── Structured data feed ───────────────────────────────────────────────────
write(join(DIST, 'feeds/schema.jsonl'), `${[...schemas.values()].map((node) => JSON.stringify(node)).join('\n')}\n`);
const feed = (path, type) => `  <url>\n    <loc>${SITE_URL}${path}</loc>\n    <sf:contentType>${type}</sf:contentType>\n  </url>`;
write(join(DIST, 'schemamap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:sf="http://schema.org/schemas/schemafeed/0.1">
${feed('/feeds/schema.jsonl', 'structuredData/schema.org')}
${feed('/rss.xml', 'structuredData/rss')}
</urlset>
`);

// ─── llms.txt for each section ──────────────────────────────────────────────
const section = (path, title, intro, items) =>
  write(join(DIST, path, 'llms.txt'), `# ${title}\n\n> ${intro}\n\n${items.map(({ name, url, text }) => `- [${name}](${url}): ${text}`).join('\n')}\n\nFull site index: ${SITE_URL}/llms.txt\n`);

section('products', 'J K Fertilizers products', 'Every product, with a link to its Markdown page. As JSON: https://jkfertilizers.com/api/v1/products',
  products.map((p) => ({ name: p.name, url: p.markdown_url, text: p.tagline })));
section('services', 'J K Fertilizers services', 'Manufacturing services for fertilizer brands.',
  services.map((s) => ({ name: s.name, url: s.markdown_url, text: s.description })));
section('blog', 'J K Fertilizers articles', 'Crop, soil and buying guides, newest first.',
  articles.map((a) => ({ name: a.title, url: a.markdown_url, text: a.excerpt })));
section('developers', 'J K Fertilizers for developers and AI agents', 'A free, read-only API and two MCP servers. No key or login.', [
  { name: 'API documentation', url: `${SITE_URL}/developers.md`, text: 'Endpoints, pages, errors, rate limits and versions.' },
  { name: 'MCP server documentation', url: `${SITE_URL}/developers/mcp.md`, text: 'How to connect, and what each tool does.' },
  { name: 'OpenAPI file', url: `${SITE_URL}/openapi.json`, text: 'The full API contract.' },
  { name: 'Resource catalog', url: `${SITE_URL}/.well-known/ai-catalog.json`, text: 'MCP servers, skills and the API in one file.' },
]);

// ─── MCP server cards and the resource catalog ──────────────────────────────
const card = ({ url, ...server }) => ({
  $schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
  ...server,
  websiteUrl: `${SITE_URL}/developers/mcp`,
  remotes: [{ type: 'streamable-http', url }],
});
const catalogCard = card(MCP_SERVERS.catalog);
write(join(DIST, 'mcp/server-card'), catalogCard);
write(join(DIST, 'mcp/docs/server-card'), card(MCP_SERVERS.docs));
// Older addresses. Some clients read the server address from `transport`.
for (const root of ['public', DIST]) {
  write(join(root, '.well-known/mcp/server-card.json'), catalogCard);
  write(join(root, '.well-known/mcp.json'), { ...catalogCard, transport: { type: 'streamable-http', endpoint: MCP_SERVERS.catalog.url } });
}

const skillDescription = (name) =>
  parse(readFileSync(join('public/.well-known/agent-skills', name, 'SKILL.md'), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]).description;
const QUERIES = {
  'b2b-procurement': ['buy PROM fertilizer in bulk from Gujarat', 'what is the minimum order for organic manure granules'],
  'contract-manufacturing': ['find a contract manufacturer for organic fertilizer granules in India', 'private label fertilizer packaging in Gujarat'],
  'product-catalog': ['what is the P2O5 content of PROM', 'compare specifications of organic base granules'],
};
const mcpEntry = (id, { url, title, description, version }, capabilities, representativeQueries) => ({
  identifier: `urn:air:jkfertilizers.com:mcp:${id}`,
  displayName: title,
  type: 'application/mcp-server-card+json',
  url: `${url}/server-card`,
  version,
  description,
  capabilities,
  representativeQueries,
});
const catalog = {
  specVersion: '1.0',
  host: { displayName: 'J K Fertilizers', documentationUrl: `${SITE_URL}/developers` },
  entries: [
    mcpEntry('catalog', MCP_SERVERS.catalog, ['search_products', 'get_product', 'list_services', 'get_ordering_terms', 'prepare_quote_request'],
      ['find an organic replacement for DAP fertilizer', 'get the specifications of potash derived from molasses', 'request a quote for 20 tonnes of PROM']),
    mcpEntry('docs', MCP_SERVERS.docs, ['search_docs', 'read_doc'],
      ['wheat fertilizer schedule for Gujarat', 'how does PROM compare with DAP in alkaline soil', 'how to start a private label fertilizer brand in India']),
    ...PUBLIC_SKILLS.map((name) => ({
      identifier: `urn:air:jkfertilizers.com:skill:${name}`,
      displayName: name,
      type: 'application/agent-skills+md',
      url: `${SITE_URL}/.well-known/agent-skills/${name}/SKILL.md`,
      description: skillDescription(name),
      representativeQueries: QUERIES[name],
    })),
    {
      identifier: 'urn:air:jkfertilizers.com:api:rest',
      displayName: 'J K Fertilizers API',
      type: 'application/vnd.oai.openapi+json',
      url: `${SITE_URL}/openapi.json`,
      version: JSON.parse(readFileSync('public/openapi.json', 'utf8')).info.version,
      description: 'Read-only JSON API for the product catalog, services, articles and ordering terms. No key needed.',
      representativeQueries: ['list J K Fertilizers products as JSON', 'get fertilizer specifications from an API'],
    },
  ],
};
write(join(DIST, '.well-known/ai-catalog.json'), catalog);
write(join(DIST, '.well-known/ard.json'), catalog);

for (const name of PUBLIC_SKILLS) cpSync(join('public/.well-known/agent-skills', name), join('skills', name), { recursive: true });

console.log(`[agents] ${products.length} products, ${services.length} services, ${articles.length} articles, ${Object.keys(pages).length} pages, ${schemas.size} schema objects, ${catalog.entries.length} catalog entries`);
