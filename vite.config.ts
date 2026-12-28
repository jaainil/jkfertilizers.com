import { defineConfig, type Plugin, type ResolvedConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@mdx-js/rollup';
import remarkGfm from 'remark-gfm';
import remarkFrontmatter from 'remark-frontmatter';
import remarkMdxFrontmatter from 'remark-mdx-frontmatter';
import banner from 'vite-plugin-banner';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'node:path';
import { contentIndex } from './scripts/content-index.mjs';
import { prerenderSite } from './scripts/prerender-site.mjs';

const BUILD_DATE = new Date();
const ROOT_DIR = process.cwd();

function staticPages(): Plugin {
  let config: ResolvedConfig;
  return {
    name: 'jkf-static-pages',
    apply: 'build',
    configResolved(resolved) {
      config = resolved;
    },
    closeBundle: {
      order: 'pre',
      sequential: true,
      async handler(error) {
        if (!error && !config.build.ssr) await prerenderSite(config);
      },
    },
  };
}

export default defineConfig(({ isSsrBuild, isPreview }) => ({
  appType: isPreview ? 'mpa' : 'spa',
  plugins: [
    contentIndex(),

    mdx({
      remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter, remarkGfm],
      providerImportSource: '@mdx-js/react',
    }),

    react({
      include: /\.(js|jsx|ts|tsx)$/,
      exclude: /\.(mdx)$/,
    }),

    tailwindcss(),

    staticPages(),

    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'favicon.ico',
        'apple-touch-icon.png',
        'icon-192.png',
        'icon-512.png',
      ],
      manifest: {
        name: 'J K Fertilizers — Organic Fertilizer Manufacturer',
        short_name: 'JK Fertilizers',
        description:
          'Leading manufacturer of organic fertilizers, base granules and coated granules in Gujarat, India. FCO approved. Since 2006.',
        theme_color: '#FFFFFF',
        background_color: '#ffffff',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          {
            src: 'favicon.ico',
            sizes: '48x48',
            type: 'image/x-icon',
          },
          {
            src: 'icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'apple-touch-icon.png',
            sizes: '180x180',
            type: 'image/png',
          },
        ],
      },
      workbox: {
        navigateFallback: null,
        // Images and fonts are cached when first used. Precaching them made every
        // first visit download the whole 25 MB site.
        globPatterns: ['**/*.{js,css}'],
        globIgnores: ['_worker.js'],
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'page-cache',
              cacheableResponse: { statuses: [200] },
              expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 * 24 * 7 },
            },
          },
          {
            urlPattern: /\.(?:png|jpg|jpeg|gif|webp|avif|svg)$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'image-cache',
              expiration: {
                maxEntries: 200,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            urlPattern: /\.(?:js|css|woff2?|ttf|otf)$/i,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'asset-cache',
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
    }),

    !isSsrBuild && banner({
      outDir: 'dist',
      content: `/*
=================================================
  J K Fertilizers — jkfertilizers.com
  Copyright © ${BUILD_DATE.getFullYear()} J K Fertilizers
  Built with Vite + React
  Version: ${process.env.npm_package_version || '0.1.0'}
  Build Date: ${BUILD_DATE.toISOString()}
  File: {{filename}}
=================================================
*/`,
    }),
  ],

  resolve: {
    alias: {
      '@': path.resolve(ROOT_DIR, 'src'),
    },
  },

  server: {
    port: 3000,
  },
}));