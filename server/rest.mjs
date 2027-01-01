import { articles, categories, findProducts, orderingTerms, products, productSummary, quoteUrl, searchArticles, services, SITE_URL } from './catalog.mjs';
import { json, problem } from './http.mjs';

const MAX_LIMIT = 50;

const encodeCursor = (offset) => Buffer.from(String(offset)).toString('base64url');

/** One page of a list, or a 400 when `limit` or `cursor` is wrong. */
function paginate(items, params) {
  const limit = Number(params.get('limit') ?? 20);
  if (!Number.isInteger(limit) || limit < 1 || limit > MAX_LIMIT) {
    return problem(400, 'invalid_limit', `limit must be a whole number from 1 to ${MAX_LIMIT}.`, 'Leave limit out to get 20 items.');
  }
  const cursor = params.get('cursor');
  const decoded = cursor === null ? '0' : Buffer.from(cursor, 'base64url').toString();
  if (!/^\d{1,9}$/.test(decoded)) {
    return problem(400, 'invalid_cursor', 'This cursor was not issued by the API.', 'Send the next_cursor value from the previous page, unchanged.');
  }
  const start = Number(decoded);
  const end = start + limit;
  const hasMore = end < items.length;
  return json({ data: items.slice(start, end), total: items.length, has_more: hasMore, next_cursor: hasMore ? encodeCursor(end) : null });
}

export function handleRest(path, params) {
  if (path === '/api' || path === '/api/v1') {
    return json({
      name: 'J K Fertilizers API',
      version: 'v1',
      documentation: `${SITE_URL}/developers`,
      openapi: `${SITE_URL}/openapi.json`,
      endpoints: ['products', 'products/{slug}', 'services', 'articles', 'ordering-terms'].map((name) => `${SITE_URL}/api/v1/${name}`),
    });
  }

  const [resource, slug, ...rest] = path.replace(/^\/api\/v1\//, '').split('/');
  if (path.startsWith('/api/v1/') && !rest.length) {
    if (resource === 'products' && slug) {
      const product = products.find((p) => p.slug === slug);
      return product
        ? json({ data: { ...product, quote_url: quoteUrl(product.name) } })
        : problem(404, 'product_not_found', `There is no product with the slug "${slug}".`, 'List the valid slugs with GET /api/v1/products.');
    }
    if (!slug) {
      const query = params.get('q')?.trim();
      if (resource === 'products') {
        const category = params.get('category');
        if (category && !categories.includes(category)) {
          return problem(400, 'invalid_category', `There is no category "${category}".`, `Use one of: ${categories.join(', ')}.`);
        }
        return paginate(findProducts({ query, category }).map(productSummary), params);
      }
      if (resource === 'services') return paginate(services, params);
      if (resource === 'articles') return paginate(query ? searchArticles(query) : articles, params);
      if (resource === 'ordering-terms') return json({ data: orderingTerms });
    }
  }
  return problem(404, 'endpoint_not_found', `There is no endpoint at ${path}.`, `See ${SITE_URL}/openapi.json for every endpoint.`);
}
