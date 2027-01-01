import { SITE_URL } from './catalog.mjs';

const LIMIT = 60;
const WINDOW_SECONDS = 60;

/** Requests by IP address. Held in memory, so each server instance counts on its own. */
const visitors = new Map();

export function checkRate(request) {
  const now = Date.now();
  if (visitors.size > 5000) {
    for (const [ip, visitor] of visitors) if (visitor.resets <= now) visitors.delete(ip);
  }
  // Vercel sets x-real-ip itself and overwrites any value the client sends.
  const ip = request.headers.get('x-real-ip') ?? 'unknown';
  let visitor = visitors.get(ip);
  if (!visitor || visitor.resets <= now) {
    visitor = { used: 0, resets: now + WINDOW_SECONDS * 1000 };
    visitors.set(ip, visitor);
  }
  visitor.used += 1;
  const reset = Math.ceil((visitor.resets - now) / 1000);
  return {
    allowed: visitor.used <= LIMIT,
    headers: {
      'RateLimit-Policy': `"default";q=${LIMIT};w=${WINDOW_SECONDS}`,
      RateLimit: `"default";r=${Math.max(0, LIMIT - visitor.used)};t=${reset}`,
      ...(visitor.used > LIMIT ? { 'Retry-After': String(reset) } : {}),
    },
  };
}

export const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Authorization, Mcp-Session-Id, Mcp-Protocol-Version, Mcp-Method, Mcp-Name, Last-Event-ID',
  'Access-Control-Expose-Headers': 'RateLimit, RateLimit-Policy, Retry-After, Mcp-Session-Id',
};

export const json = (body, { status = 200, headers = {} } = {}) =>
  new Response(JSON.stringify(body, null, 2), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers } });

const TITLES = { 400: 'Bad Request', 404: 'Not Found', 405: 'Method Not Allowed', 429: 'Too Many Requests', 500: 'Internal Server Error' };

/** An RFC 9457 error. */
export const problem = (status, code, detail, hint, headers = {}) =>
  json(
    { type: `${SITE_URL}/developers#errors`, title: TITLES[status], status, code, detail, hint },
    { status, headers: { 'Content-Type': 'application/problem+json; charset=utf-8', ...headers } },
  );
