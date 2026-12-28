import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { createShareImages } from './share-images.mjs';

const SITE_URL = 'https://jkfertilizers.com';

export async function prerenderSite({ root, build: { outDir } }) {
  const dist = resolve(root, outDir);
  const template = await readFile(join(dist, 'index.html'), 'utf8');
  const output = await mkdtemp(join(root, 'node_modules', '.jkf-prerender-'));

  try {
    await build({
      root,
      publicDir: false,
      logLevel: 'warn',
      build: {
        ssr: 'src/entry-prerender.tsx',
        outDir: output,
        rolldownOptions: { output: { entryFileNames: 'renderer.mjs' } },
      },
    });
    const { pagePaths, renderDocument, shareCard } = await import(pathToFileURL(join(output, 'renderer.mjs')).href);
    const drawShareImage = await createShareImages({ root, dist, shareCard });
    const sitemap = [];

    for (const path of pagePaths) {
      const html = await renderDocument(path);
      const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1];
      const body = html.match(/<body>([\s\S]*?)<\/body>/)?.[1];
      const main = body?.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
      const canonical = head?.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      if (!main?.includes('<h1') || main.includes('<!--$?-->') || canonical !== `${SITE_URL}${path}`) {
        throw new Error(`Prerendered page lacks visible main content or a self-canonical: ${path}`);
      }

      const alternate = head.match(/<link rel="alternate" type="text\/markdown" href="([^"]+)"/)?.[1];
      if (alternate && !existsSync(join(dist, new URL(alternate).pathname))) {
        throw new Error(`Missing Markdown alternate for ${path}: ${alternate}`);
      }
      let page = template
        .replace('</head>', () => `${head}</head>`)
        .replace('<div id="root"></div>', () => body);
      if (path !== '/') page = page.replace(/<link\b[^>]*\bid="home-hero-preload"[^>]*>\s*/i, '');

      const file = join(dist, path === '/' ? 'index.html' : `${path}.html`);
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, page);

      if (path !== '/404' && !head.includes('content="noindex')) {
        // The page's own photo, for image search. React already XML-escapes attribute values.
        const image = head.match(/<meta name="thumbnail" content="([^"]+)"/)?.[1];
        await drawShareImage({ path, main, photoUrl: image });
        const localImage = image?.startsWith(`${SITE_URL}/`);
        const imageEntry = image && (!localImage || existsSync(join(dist, new URL(image).pathname)))
          ? `\n    <image:image><image:loc>${image}</image:loc></image:image>`
          : '';
        // Only articles carry a real edit date; a build date would teach Google to ignore lastmod.
        const modified = head.match(/<meta property="article:modified_time" content="([^"]+)"/)?.[1];
        const lastmod = modified ? `\n    <lastmod>${modified}</lastmod>` : '';
        sitemap.push(`  <url>\n    <loc>${canonical}</loc>${lastmod}${imageEntry}\n  </url>`);
      }
    }

    await writeFile(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemap.join('\n')}
</urlset>
`);
    console.log(`[prerender] ${pagePaths.length} rendered pages, ${sitemap.length} sitemap URLs`);
  } finally {
    await rm(output, { recursive: true, force: true });
  }
}
