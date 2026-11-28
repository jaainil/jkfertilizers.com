import { StrictMode } from "react";
import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import App, { staticPagePaths } from "@/App";
import { products } from "@/data/products";
import { getAllBlogs, getAllServices } from "@/lib/content";

export const pagePaths = [
  ...staticPagePaths,
  ...products.map(({ slug }) => `/products/${slug}`),
  ...getAllServices().map(({ slug }) => `/services/${slug}`),
  ...getAllBlogs().map(({ slug }) => `/blog/${slug}`),
  "/404",
];

export async function renderDocument(path: string) {
  const errors: unknown[] = [];
  const { prelude } = await prerenderToNodeStream(
    <html lang="en-IN">
      <head />
      <body>
        <div id="root">
          <StrictMode>
            <StaticRouter location={path}>
              <App />
            </StaticRouter>
          </StrictMode>
        </div>
      </body>
    </html>,
    {
      // Flush completed Suspense content inline, without a browser reveal script.
      progressiveChunkSize: Infinity,
      onError: (error) => { errors.push(error); },
    },
  );
  const chunks: Buffer[] = [];
  for await (const chunk of prelude) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  if (errors.length) throw new Error(`Failed to prerender ${path}`, { cause: errors[0] });
  return Buffer.concat(chunks).toString("utf8");
}
