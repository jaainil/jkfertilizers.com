/// <reference types="vite/client" />

/** Frontmatter by slug, from scripts/content-index.mjs. */
declare module "virtual:content/*" {
  const index: Record<string, Record<string, unknown>>;
  export default index;
}
