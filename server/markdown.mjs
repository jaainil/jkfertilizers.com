import { pages, SITE_URL } from './catalog.mjs';

/** A page for a reader that prefers Markdown; middleware.ts decides who that is. */
export function handleMarkdown(path) {
  const page = pages[path.replace(/(.)\/$/, '$1')];
  const body = page
    ? page.markdown ?? `# ${page.title}\n\n${page.description}\n\nThis page is only published as HTML: ${SITE_URL}${path}\n`
    : `# Page not found\n\nThere is no page at this address.\n\n- [Overview of this site](${SITE_URL}/llms.txt)\n- [Sitemap](${SITE_URL}/sitemap.xml)\n- [API documentation](${SITE_URL}/developers)\n- [Products](${SITE_URL}/products)\n`;
  return new Response(body, {
    status: page ? 200 : 404,
    headers: { 'Content-Type': 'text/markdown; charset=utf-8', Vary: 'Accept, User-Agent' },
  });
}
