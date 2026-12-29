/**
 * Content helpers — MDX frontmatter is the single source of truth.
 *
 * How it works:
 *   virtual:content/* (scripts/content-index.mjs) holds the frontmatter of every .mdx file.
 *   The text itself is loaded only when its page opens, through lazyBodies().
 *   The slug is the folder name.
 *
 * To add a new blog post:  create src/content/blog/<slug>/index.mdx  — done.
 * To add a new service:    create src/content/services/<slug>/index.mdx — done.
 * To add a new product:    create src/content/products/<slug>/index.mdx — done.
 * Images go in the same folder and are auto-discovered.
 * Then run `bun run sitemap` to regenerate sitemap.xml.
 */

import { lazy, type ComponentType } from "react";
import blogIndex from "virtual:content/blog";
import serviceIndex from "virtual:content/services";
import { getProductBySlug } from "@/data/products";

/** Components for a lazy import.meta.glob of <slug>/index.mdx files, by slug. */
export const lazyBodies = (modules: Record<string, () => Promise<unknown>>) =>
  Object.fromEntries(
    Object.entries(modules).map(([path, load]) => [path.split("/").at(-2)!, lazy(load as () => Promise<{ default: ComponentType }>)]),
  );

// ─── Blog ────────────────────────────────────────────────────────────────────
//
// Each post lives in its own folder:
//   src/content/blog/<slug>/index.mdx   ← all details
//   src/content/blog/<slug>/*.{jpg,png} ← images for that post (img = cover filename)

const blogImageModules = import.meta.glob(
  "../content/blog/*/*.{jpg,jpeg,png,webp,avif,gif,svg,JPG,JPEG,PNG,WEBP,AVIF,GIF,SVG}",
  { eager: true, query: "?url", import: "default" }
);

const blogUrlByFile: Record<string, Record<string, string>> = {};
for (const [path, url] of Object.entries(blogImageModules)) {
  const rel = path.replace("../content/blog/", "");
  const slug = rel.split("/")[0];
  (blogUrlByFile[slug] ??= {})[rel.split("/").pop()!] = url as string;
}

interface BlogPost {
  slug: string;
  title?: string;
  date?: string;
  excerpt?: string;
  author?: string;
  image?: string;
  topic?: string;
  /** Broad group used by the filters on /blog. */
  category?: string;
  /** Section titles and reading time, worked out by scripts/content-index.mjs. */
  headings?: string[];
  minutes?: number;
  tags?: string[];
  seoTitle?: string;
  seoDescription?: string;
  relatedProducts?: string[];
  [key: string]: any;
}

/**
 * Returns all blog posts sorted newest-first, with `slug` derived from filename.
 * @returns Array of blog posts with slug and frontmatter data
 */
export function getAllBlogs(): BlogPost[] {
  return Object.entries(blogIndex)
    .map(([slug, frontmatter]): BlogPost => {
      const fm = { ...frontmatter };
      // img may be a local filename inside the post folder — resolve it.
      if (typeof fm.img === "string" && !fm.img.startsWith("/")) {
        // A post without its cover file yet shows its first related product, never a broken link.
        fm.img = blogUrlByFile[slug]?.[fm.img] ?? (getProductBySlug(fm.relatedProducts?.[0])?.imageUrl || undefined);
      }
      return { slug, ...fm };
    })
    .sort((a: BlogPost, b: BlogPost) => {
      const dateA = a.date ? new Date(a.date).getTime() : 0;
      const dateB = b.date ? new Date(b.date).getTime() : 0;
      return dateB - dateA;
    });
}

/**
 * Returns a single blog post by slug, or undefined if not found.
 * @param slug - The blog post slug
 */
export function getBlogBySlug(slug: string): BlogPost | undefined {
  return getAllBlogs().find((b) => b.slug === slug);
}

/** Articles that list this product in their `relatedProducts` frontmatter. */
export function getBlogsForProduct(productSlug: string): BlogPost[] {
  return getAllBlogs().filter((b) => b.relatedProducts?.includes(productSlug));
}

/** Other articles, the ones sharing the most related products and tags first. */
export function getRelatedBlogs(slug: string): BlogPost[] {
  const topics = (b?: BlogPost) => [...(b?.relatedProducts ?? []), ...(b?.tags ?? [])];
  const current = new Set(topics(getBlogBySlug(slug)));
  const shared = (b: BlogPost) => topics(b).filter((t) => current.has(t)).length;
  return getAllBlogs()
    .filter((b) => b.slug !== slug)
    .sort((a, b) => shared(b) - shared(a));
}

/**
 * Resolves a local blog image filename to its Vite asset URL.
 * @param slug - Blog post slug
 * @param filename - Image filename or relative path (e.g. "./inline-1.jpg" or "cover.jpg")
 */
export function getBlogImage(slug: string, filename: string): string | undefined {
  const cleanName = filename.replace(/^(\.\/|\/)/, "").split("/").pop() || filename;
  return blogUrlByFile[slug]?.[cleanName];
}

// ─── Services ────────────────────────────────────────────────────────────────
//
// Each service lives in its own folder:
//   src/content/services/<slug>/index.mdx   ← all details
//   src/content/services/<slug>/*.{jpg,png} ← all images for that service

const serviceImageModules = import.meta.glob(
  "../content/services/*/*.{jpg,jpeg,png,webp,avif,gif,svg,JPG,JPEG,PNG,WEBP,AVIF,GIF,SVG}",
  { eager: true, query: "?url", import: "default" }
);

const serviceGalleryBySlug: Record<string, string[]> = {};
const serviceUrlByFile: Record<string, Record<string, string>> = {};
for (const [path, url] of Object.entries(serviceImageModules)) {
  const rel = path.replace("../content/services/", "");
  const slug = rel.split("/")[0];
  (serviceGalleryBySlug[slug] ??= []).push(url as string);
  (serviceUrlByFile[slug] ??= {})[rel.split("/").pop()!] = url as string;
}
for (const imgs of Object.values(serviceGalleryBySlug)) imgs.sort();

interface Service {
  slug: string;
  title?: string;
  description?: string;
  image?: string;
  concept?: string;
  [key: string]: any;
}

/**
 * Returns all services in file order (alphabetical by folder name).
 * @returns Array of services with slug and frontmatter data
 */
export function getAllServices(): Service[] {
  return Object.entries(serviceIndex).map(([slug, frontmatter]) => {
    const fm = { ...frontmatter };
    // image may be a local filename inside the service folder — resolve it.
    if (typeof fm.image === "string" && !fm.image.startsWith("/")) {
      fm.image = serviceUrlByFile[slug]?.[fm.image] ?? fm.image;
    }
    return { slug, ...fm };
  });
}

/**
 * Returns a single service by slug, or undefined if not found.
 * @param slug - The service slug
 */
export function getServiceBySlug(slug: string): Service | undefined {
  return getAllServices().find((s) => s.slug === slug);
}

/**
 * Returns all gallery images for a service slug, auto-discovered from its folder.
 * @param slug - The service slug
 */
export function getServiceGallery(slug: string): string[] {
  return serviceGalleryBySlug[slug] ?? [];
}