import { createMcpHandler, McpServer } from '@modelcontextprotocol/server';
import * as z from 'zod/v4';
import { categories, findProducts, orderingTerms, pages, products, productSummary, quoteUrl, searchPages, services, SITE_URL } from './catalog.mjs';
import { MCP_SERVERS } from './servers.mjs';

const readOnly = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const reply = (value) => ({ content: [{ type: 'text', text: JSON.stringify(value, null, 2) }], structuredContent: value });
const fail = (message) => ({ isError: true, content: [{ type: 'text', text: message }] });

const create = ({ name, title, version, description }, instructions) =>
  new McpServer({ name, title, version, description, websiteUrl: SITE_URL }, { instructions });

function catalogServer() {
  const server = create(
    MCP_SERVERS.catalog,
    'Use this server to find organic fertilizers and granules made by J K Fertilizers in Gujarat, India, check their specifications, and prepare a bulk quote request. Prices are not published. prepare_quote_request only makes a link: the buyer must open it and submit the form.',
  );

  server.registerTool('search_products', {
    title: 'Search products',
    description: 'Find J K Fertilizers products by nutrient, use or name. Returns the best matches first. Leave query out to list the whole catalog.',
    inputSchema: z.object({
      query: z.string().max(200).optional().describe('What to look for, such as "potash", "replace DAP" or "mycorrhiza"'),
      category: z.enum(categories).optional().describe('Only return products in this category'),
      limit: z.number().int().min(1).max(50).default(10).describe('The most products to return'),
    }),
    annotations: readOnly,
  }, async ({ query, category, limit }) => {
    const found = findProducts({ query, category });
    return reply({ total: found.length, products: found.slice(0, limit).map(productSummary) });
  });

  server.registerTool('get_product', {
    title: 'Get a product',
    description: 'Get one product with its specifications, benefits and application steps. Use search_products first to find the slug.',
    inputSchema: z.object({ slug: z.string().describe('Product slug, such as "prom", "pdm" or "organic-manure"') }),
    annotations: readOnly,
  }, async ({ slug }) => {
    const product = products.find((p) => p.slug === slug);
    return product ? reply(product) : fail(`There is no product "${slug}". Valid slugs: ${products.map((p) => p.slug).join(', ')}.`);
  });

  server.registerTool('list_services', {
    title: 'List services',
    description: 'List manufacturing services: coating, contract manufacturing, private-label packaging, plant leasing and storage.',
    inputSchema: z.object({}),
    annotations: readOnly,
  }, async () => reply({ services }));

  server.registerTool('get_ordering_terms', {
    title: 'Get ordering terms',
    description: 'Get minimum order quantities, price basis and sales contacts. Prices are quoted for each order and are not included.',
    inputSchema: z.object({}),
    annotations: readOnly,
  }, async () => reply(orderingTerms));

  server.registerTool('prepare_quote_request', {
    title: 'Prepare a quote request',
    description: 'Make a link to the quote form with the product and quantity filled in. This sends nothing: give the link to the buyer, who checks and submits the form.',
    inputSchema: z.object({
      product: z.string().min(1).max(200).describe('Product name or the formulation needed'),
      tonnes: z.number().positive().max(100000).optional().describe('Quantity in metric tonnes'),
    }),
    annotations: readOnly,
  }, async ({ product, tonnes }) => reply({
    status: 'not_submitted',
    quote_url: quoteUrl(product, tonnes),
    next_step: 'The buyer opens quote_url, adds contact details and submits the form.',
    ...(tonnes && tonnes < 10 ? { note: 'The normal minimum order is 10 tonnes.' } : {}),
  }));

  return server;
}

function docsServer() {
  const server = create(
    MCP_SERVERS.docs,
    'Use this server to answer questions from the J K Fertilizers website: crop and fertilizer guides, product pages, order terms and API documentation. Search first, then read the page you need and cite its URL.',
  );

  server.registerTool('search_docs', {
    title: 'Search documentation',
    description: 'Search every page of the J K Fertilizers website, including crop guides, product pages and API documentation. Returns the best matches first.',
    inputSchema: z.object({
      query: z.string().min(1).max(200).describe('Topic or question, such as "wheat fertilizer schedule"'),
      limit: z.number().int().min(1).max(20).default(5).describe('The most pages to return'),
    }),
    annotations: readOnly,
  }, async ({ query, limit }) => reply({
    results: searchPages(query).slice(0, limit).map(({ path, url, title, description }) => ({ path, url, title, description })),
  }));

  server.registerTool('read_doc', {
    title: 'Read a page',
    description: 'Read one page as Markdown. Use a path returned by search_docs.',
    inputSchema: z.object({ path: z.string().describe('Page path, such as "/blog/wheat-fertilizer-schedule-gujarat"') }),
    annotations: readOnly,
  }, async ({ path }) => {
    const markdown = pages[path]?.markdown;
    return markdown ? { content: [{ type: 'text', text: markdown }] } : fail(`There is no page at "${path}". Use search_docs to find one.`);
  });

  return server;
}

const handlers = { '/mcp': createMcpHandler(catalogServer), '/mcp/docs': createMcpHandler(docsServer) };

export const handleMcp = (path, request) => handlers[path].fetch(request);
