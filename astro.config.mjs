// @ts-check
import { appendFile, rm } from "node:fs/promises";
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import optimizeImages from './integrations/optimize-images.mjs';

// https://astro.build/config
export default defineConfig({
  site: "https://svenvollbrecht.de",
  i18n: {
    defaultLocale: "de",
    locales: ["de", "en"],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false
    }
  },
  integrations: [sitemap({
    filter: url => /^\/(de|en)\//.test(new URL(url).pathname)
  }), {
    name: "exclude-test-images",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        for (const folder of ["testwerk-1", "testwerk-2"]) {
          for (const file of ["01.jpg", "02.jpg"]) {
            await rm(new URL(`works/${folder}/${file}`, dir), { force: true });
          }
        }
        // The incremental upload can leave previously deployed copies on the server.
        await appendFile(new URL(".htaccess", dir), "\nRewriteRule ^works/testwerk-[12]/0[12][.]jpg$ - [G,L]\n");
      }
    }
  }, optimizeImages()],
  vite: {
    plugins: [tailwindcss()],
    ssr: { noExternal: ['@astrojs/internal-helpers'] }
  }
});
