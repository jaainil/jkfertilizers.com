import { next, rewrite } from "@vercel/functions";

/** Page addresses only: no files, and none of the addresses vercel.json sends to the API. */
export const config = {
  runtime: "nodejs",
  matcher: ["/((?!api(?:/|$)|mcp(?:/|$)|ask$|assets/|\\.well-known/|.*\\.[^/]+$).*)"],
};

/** Agents that open a page because a person asked them to. */
const AGENTS = /\b(?:ChatGPT-User|Claude-User|Perplexity-User)\b/i;

/** How much the client wants a media type (0 to 1), or undefined when it does not name it. */
function weight(accept: string, type: string) {
  for (const part of accept.toLowerCase().split(",")) {
    const [name, ...params] = part.split(";").map((text) => text.trim());
    if (name !== type) continue;
    const q = params.find((param) => param.startsWith("q="));
    return q ? Number(q.slice(2)) || 0 : 1;
  }
  return undefined;
}

export function prefersMarkdown(headers: Headers) {
  const accept = headers.get("accept") ?? "*/*";
  const html = weight(accept, "text/html");
  const markdown = weight(accept, "text/markdown");
  if (markdown !== undefined) return markdown > 0 && markdown >= (html ?? 0);
  return html === undefined && weight(accept, "*/*") !== undefined && AGENTS.test(headers.get("user-agent") ?? "");
}

export default function middleware(request: Request) {
  if (!["GET", "HEAD"].includes(request.method) || !prefersMarkdown(request.headers)) return next();
  const url = new URL(request.url);
  return rewrite(new URL(`/api?page=${encodeURIComponent(url.pathname)}`, url));
}
