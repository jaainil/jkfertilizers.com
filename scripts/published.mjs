import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

/** Posts go live at 7:00 in the morning, India time, on their `date`. */
const PUBLISH_TIME = 'T07:00:00+05:30';

/**
 * False while a post's `date` is still ahead. Every build leaves those posts out.
 * To read them early on your own computer: SHOW_SCHEDULED=1 bun run dev
 */
export const isPublished = ({ date }) =>
  !date || process.env.SHOW_SCHEDULED === '1' || Date.parse(`${date}${PUBLISH_TIME}`) <= Date.now();

/** Frontmatter of every post, scheduled ones included, oldest first. */
export function readPosts(root = process.cwd()) {
  const dir = join(root, 'src/content/blog');
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name: slug }) => {
      const yaml = readFileSync(join(dir, slug, 'index.mdx'), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1];
      if (!yaml) throw new Error(`Missing frontmatter: ${slug}`);
      return { slug, ...parse(yaml) };
    })
    .sort((a, b) => String(a.date).localeCompare(String(b.date)));
}
