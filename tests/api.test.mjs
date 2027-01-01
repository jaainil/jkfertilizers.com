import assert from 'node:assert/strict';
import { test } from 'node:test';
import app from '../api/index.mjs';

let visitor = 0;
/** Each call comes from a new address, so tests do not share a rate limit. */
const call = (path, { headers, ...init } = {}) => {
  const [route, query] = path.split('?');
  return app.fetch(new Request(`https://jkfertilizers.com/api?route=${route}${query ? `&${query}` : ''}`, {
    ...init, headers: { 'x-real-ip': `10.0.0.${visitor++}`, ...headers },
  }));
};
const post = (path, body, headers) => call(path, { method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json', ...headers } });
const rpc = async (path, method, params = {}) => {
  const response = await post(path, { jsonrpc: '2.0', id: 1, method, params }, { Accept: 'application/json, text/event-stream' });
  const text = await response.text();
  return JSON.parse(text.startsWith('{') ? text : text.match(/^data: (.*)$/m)[1]);
};

test('pages cover the whole list once', async () => {
  const seen = [];
  let cursor = '';
  do {
    const body = await (await call(`/api/v1/products?limit=5${cursor && `&cursor=${cursor}`}`)).json();
    seen.push(...body.data.map((p) => p.slug));
    cursor = body.next_cursor;
    assert.equal(body.has_more, cursor !== null);
    if (!cursor) assert.equal(seen.length, body.total);
  } while (cursor);
  assert.equal(new Set(seen).size, seen.length);
});

test('search puts the right product first', async () => {
  for (const [query, slug] of [['potash', 'pdm'], ['phosphate', 'prom'], ['diatomite', 'diatomite-silicon']]) {
    const { data } = await (await call(`/api/v1/products?q=${query}`)).json();
    assert.equal(data[0].slug, slug, query);
  }
});

test('errors are typed JSON', async () => {
  for (const [path, status, code] of [
    ['/api/v1/products/nope', 404, 'product_not_found'],
    ['/api/v1/nope', 404, 'endpoint_not_found'],
    ['/api/nope', 404, 'endpoint_not_found'],
    ['/api/v1/products?limit=0', 400, 'invalid_limit'],
    ['/api/v1/products?cursor=!!', 400, 'invalid_cursor'],
    ['/api/v1/products?category=x', 400, 'invalid_category'],
  ]) {
    const response = await call(path);
    assert.equal(response.status, status, path);
    assert.match(response.headers.get('content-type'), /^application\/problem\+json/);
    assert.equal((await response.json()).code, code);
  }
  assert.equal((await post('/api/v1/products', {})).status, 405);
});

test('the rate limit counts down and then refuses', async () => {
  const headers = { 'x-real-ip': 'limited' };
  const first = await call('/api/v1/services', { headers });
  assert.match(first.headers.get('ratelimit'), /r=59;/);
  for (let i = 0; i < 59; i++) await call('/api/v1/services', { headers });
  const refused = await call('/api/v1/services', { headers });
  assert.equal(refused.status, 429);
  assert.ok(Number(refused.headers.get('retry-after')) > 0);
});

test('/ask answers, streams and fails as NLWeb describes', async () => {
  const answer = await (await post('/ask', { query: { text: 'What is an organic replacement for DAP?' } })).json();
  assert.equal(answer._meta.response_type, 'answer');
  assert.ok(answer.results.some((r) => r.url.includes('prom')));

  const stream = await post('/ask', { query: { text: 'potash' }, prefer: { streaming: true } });
  assert.match(stream.headers.get('content-type'), /^text\/event-stream/);
  const events = [...(await stream.text()).matchAll(/^event: (\w+)$/gm)].map(([, name]) => name);
  assert.deepEqual([events[0], events[1], events.at(-1)], ['start', 'result', 'complete']);

  assert.equal((await (await post('/ask', { query: { text: 'zzzzqqq' } })).json()).error.code, 'NO_RESULTS');
  assert.equal((await post('/ask', {})).status, 400);
  assert.equal((await call('/ask?query=potash')).status, 200);
});

test('both MCP servers connect and answer', async () => {
  for (const [path, tool, args] of [['/mcp', 'search_products', { query: 'potash' }], ['/mcp/docs', 'search_docs', { query: 'wheat' }]]) {
    const hello = await rpc(path, 'initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '1' } });
    assert.ok(hello.result.serverInfo.name.startsWith('com.jkfertilizers/'));
    const { result } = await rpc(path, 'tools/list');
    assert.ok(result.tools.some((t) => t.name === tool && t.inputSchema.type === 'object'));
    assert.ok((await rpc(path, 'tools/call', { name: tool, arguments: args })).result.content[0].text.length > 100);
  }
  assert.equal((await rpc('/mcp', 'tools/call', { name: 'get_product', arguments: { slug: 'nope' } })).result.isError, true);
});

test('pages are available as Markdown, and missing ones explain themselves', async () => {
  const page = (path) => app.fetch(new Request(`https://jkfertilizers.com/api?page=${encodeURIComponent(path)}`));
  for (const path of ['/', '/products/prom', '/developers/mcp', '/privacy']) {
    const response = await page(path);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get('content-type'), /^text\/markdown/);
    assert.match(await response.text(), /^# /);
  }
  const missing = await page('/nope');
  assert.equal(missing.status, 404);
  assert.match(await missing.text(), /llms\.txt/);
});
