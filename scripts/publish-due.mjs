#!/usr/bin/env node
/**
 * Puts scheduled posts live. Run every day by .github/workflows/publish-scheduled-posts.yml.
 *
 * The site is static, so a post appears only when the site is built on or after its date.
 * This compares the posts that are due with the live sitemap and asks Vercel for a new build
 * when one is missing. A missed run therefore fixes itself the next day.
 *
 *   node scripts/publish-due.mjs --list   show the schedule, change nothing
 */
import { isPublished, readPosts } from './published.mjs';

const SITE_URL = 'https://jkfertilizers.com';
const posts = readPosts();

if (process.argv.includes('--list')) {
  for (const post of posts) console.log(`${post.date}  ${isPublished(post) ? 'live     ' : 'scheduled'}  ${post.slug}`);
  process.exit();
}

const response = await fetch(`${SITE_URL}/sitemap.xml`, { cache: 'no-store' });
if (!response.ok) throw new Error(`Could not read the live sitemap: ${response.status}`);
const sitemap = await response.text();
const missing = posts.filter((post) => isPublished(post) && !sitemap.includes(`<loc>${SITE_URL}/blog/${post.slug}</loc>`));

if (missing.length === 0) {
  console.log('Every due post is already live.');
} else {
  console.log(`Due but not live: ${missing.map(({ slug }) => slug).join(', ')}`);
  const hook = process.env.VERCEL_DEPLOY_HOOK_URL;
  if (!hook) throw new Error('The VERCEL_DEPLOY_HOOK_URL secret is not set, so no build was started.');
  const deploy = await fetch(hook, { method: 'POST' });
  if (!deploy.ok) throw new Error(`Vercel refused the deploy hook: ${deploy.status}`);
  console.log('Asked Vercel for a new build.');
}
