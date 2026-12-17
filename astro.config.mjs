import mdx from "@astrojs/mdx";
import { defineConfig } from "astro/config";

// Set to your production URL before deploy (used for canonical and Open Graph).
// On Astro 5 + Node 22+, you can add `@astrojs/sitemap` for automatic sitemaps.
export default defineConfig({
  site: "https://www.irinamoon.com",
  integrations: [mdx()],
  markdown: {
    shikiConfig: {
      theme: "github-light",
    },
  },
});
