import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";

const markdown = (folder: string) => defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/" + folder }),
});

export const collections = {
  works: markdown("works"),
  exhibitions: markdown("exhibitions"),
  pages: markdown("pages"),
  press: markdown("press"),
  ui: defineCollection({ loader: glob({ pattern: "*.json", base: "./src/content/ui" }) }),
};
