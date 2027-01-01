import { products, searchPages } from './catalog.mjs';
import { json } from './http.mjs';

const VERSION = '0.55';
const MAX_RESULTS = 10;

const failure = (status, code, message) =>
  json({ _meta: { response_type: 'failure', version: VERSION }, error: { code, message } }, { status });

const typeOf = (path) => (path.startsWith('/products/') ? 'Product' : path.startsWith('/services/') ? 'Service' : path.startsWith('/blog/') ? 'BlogPosting' : 'WebPage');

function toResult({ path, url, title, description }) {
  const product = products.find((p) => `/products/${p.slug}` === path);
  return {
    '@context': 'https://schema.org',
    '@type': typeOf(path),
    name: product?.name ?? title,
    description: product?.summary ?? description,
    url,
    ...(product ? { category: product.category } : {}),
    grounding: { source_url: url },
  };
}

const event = (name, data) => `event: ${name}\ndata: ${JSON.stringify(data)}\n\n`;

/** NLWeb 0.55. Results come from keyword search, so the only mode is "list". */
export async function handleAsk(request, params) {
  let body;
  if (request.method === 'POST') {
    try {
      body = await request.json();
    } catch {
      return failure(400, 'INVALID_QUERY', 'The request body must be JSON, such as {"query": {"text": "organic potash"}}.');
    }
  } else {
    body = {
      query: { text: params.get('query') ?? params.get('q'), itemType: params.get('itemType') ?? undefined },
      prefer: { streaming: params.get('streaming') === 'true' },
    };
  }

  // Older NLWeb clients send the question as a plain string.
  const query = typeof body?.query === 'string' ? { text: body.query } : body?.query;
  const text = query?.text;
  if (typeof text !== 'string' || !text.trim() || text.length > 1000) {
    return failure(400, 'INVALID_QUERY', 'Send the question as query.text, up to 1000 characters.');
  }
  const mode = body.prefer?.mode;
  if (typeof mode === 'string' && mode.trim() && !mode.split(',').some((m) => m.trim() === 'list')) {
    return failure(200, 'UNSUPPORTED_MODE', 'This agent only supports the mode "list".');
  }

  const results = searchPages(text)
    .map(toResult)
    .filter((result) => !query.itemType || result['@type'] === query.itemType)
    .slice(0, MAX_RESULTS);
  if (!results.length) return failure(200, 'NO_RESULTS', 'Nothing on this site matches the question.');

  const meta = { response_type: 'answer', response_format: 'conversational_search', version: VERSION };
  if (body.prefer?.streaming === true) {
    const stream = [
      event('start', { _meta: { ...meta, streaming: true } }),
      ...results.map((item, index) => event('result', { index, item })),
      event('complete', { _meta: meta }),
    ].join('');
    return new Response(stream, { headers: { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-cache' } });
  }
  return json({ _meta: meta, results });
}
