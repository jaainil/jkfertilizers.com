import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { render } from 'takumi-js';

const FONT_FILES = [
  ['Baloo Bhai 2', '@fontsource-variable/baloo-bhai-2/files/baloo-bhai-2-latin-wght-normal.woff2'],
  ['Baloo Bhai 2', '@fontsource-variable/baloo-bhai-2/files/baloo-bhai-2-latin-ext-wght-normal.woff2'],
  ['Hind Vadodara', '@fontsource/hind-vadodara/files/hind-vadodara-latin-600-normal.woff2'],
  ['Hind Vadodara', '@fontsource/hind-vadodara/files/hind-vadodara-latin-ext-600-normal.woff2'],
];

const decode = (text) => text
  .replace(/<[^>]+>/g, '')
  .replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  .trim();

/** Draws the picture each page shows when it is shared, as <dist>/og/<page>.jpg. */
export async function createShareImages({ root, dist, shareCard }) {
  const fonts = await Promise.all(FONT_FILES.map(async ([name, file]) => ({ name, data: await readFile(join(root, 'node_modules', file)) })));
  const logo = { src: 'logo', data: await readFile(join(root, 'public/logo.webp')) };

  return async ({ path, main, photoUrl }) => {
    const title = decode(main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)[1]);
    const photoFile = photoUrl && join(dist, new URL(photoUrl).pathname);
    const { element, dishes } = shareCard({ path, title, photo: photoFile && existsSync(photoFile) ? 'photo' : undefined });
    const images = [logo];
    for (const slug of dishes) images.push({ src: slug, data: await readFile(join(root, 'src/content/products', slug, 'dish.webp')) });
    if (!dishes.length && photoFile && existsSync(photoFile)) images.push({ src: 'photo', data: await readFile(photoFile) });

    const file = join(dist, 'og', path === '/' ? 'home.jpg' : `${path}.jpg`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, await render(element, { width: 1200, height: 630, format: 'jpeg', quality: 86, fonts, images }));
  };
}
