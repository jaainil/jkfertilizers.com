/**
 * Smaller copies of photos, made by `bun run image-sizes` into src/image-sizes/<width>/<path>.
 * A photo without copies returns undefined, and the page simply uses the original.
 */
const copies = import.meta.glob<string>("../image-sizes/*/**/*.webp", { eager: true, query: "?url", import: "default" });
const originals = import.meta.glob<string>("../content/*/*/*.{webp,jpg,jpeg,png}", { eager: true, query: "?url", import: "default" });

const withoutExtension = (path: string) => path.replace(/\.[^.]+$/, "");

const copiesByPath: Record<string, string[]> = {};
for (const [file, url] of Object.entries(copies)) {
  const [, width, path] = file.match(/image-sizes\/(\d+)\/(.+)$/)!;
  (copiesByPath[withoutExtension(path)] ??= []).push(`${url} ${width}w`);
}

const srcSets: Record<string, string> = {};
const add = (url: string, path: string) => {
  const list = copiesByPath[withoutExtension(path)];
  if (!list) return;
  // The original is always the largest choice, so its exact width does not matter.
  const width = path.endsWith("/dish.webp") ? 720 : path.startsWith("content/products/") ? 1080 : 1600;
  srcSets[url] = [...list, `${url} ${width}w`].join(", ");
};
for (const [file, url] of Object.entries(originals)) add(url, file.replace("../", ""));
for (const path of Object.keys(copiesByPath)) {
  if (path.startsWith("public/")) add(`${path.slice("public".length)}.webp`, path);
}

/** @param url - the photo's `src`: an imported asset URL or a /images/ path */
export const getSrcSet = (url?: string): string | undefined => (url ? srcSets[url] : undefined);
