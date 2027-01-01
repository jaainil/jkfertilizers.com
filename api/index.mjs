import { handleAsk } from '../server/ask.mjs';
import { checkRate, CORS, problem } from '../server/http.mjs';
import { handleMarkdown } from '../server/markdown.mjs';
import { handleMcp } from '../server/mcp.mjs';
import { handleRest } from '../server/rest.mjs';

/** vercel.json and middleware.ts send every dynamic address here, with the original path in `route`. */
async function route(request) {
  const { pathname, searchParams } = new URL(request.url);
  const path = (searchParams.get('route') ?? pathname).replace(/(.)\/$/, '$1');

  const page = searchParams.get('page');
  if (page !== null) return handleMarkdown(page);

  if (request.method === 'OPTIONS') return new Response(null, { status: 204 });
  const rate = checkRate(request);
  const respond = async () => {
    if (!rate.allowed) return problem(429, 'rate_limited', 'Too many requests from this address.', 'Wait for the number of seconds in Retry-After.');
    if (path === '/mcp' || path === '/mcp/docs') return handleMcp(path, request);
    const allowed = path === '/ask' ? ['GET', 'HEAD', 'POST'] : ['GET', 'HEAD'];
    if (!allowed.includes(request.method)) {
      return problem(405, 'method_not_allowed', `${path} does not accept ${request.method}.`, `Use ${allowed.join(' or ')}.`, { Allow: allowed.join(', ') });
    }
    return path === '/ask' ? handleAsk(request, searchParams) : handleRest(path, searchParams);
  };
  const response = await respond();
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(rate.headers)) headers.set(name, value);
  return new Response(response.body, { status: response.status, headers });
}

export default {
  async fetch(request) {
    let response;
    try {
      response = await route(request);
    } catch (error) {
      console.error(error);
      response = problem(500, 'internal_error', 'Something went wrong on our side.', 'Try again in a minute.');
    }
    for (const [name, value] of Object.entries(CORS)) response.headers.set(name, value);
    return response;
  },
};
