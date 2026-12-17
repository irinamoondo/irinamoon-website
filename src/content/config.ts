import { defineCollection, z } from "astro:content";

const work = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    role: z.string(),
    tools: z.array(z.string()),
    outcome: z.string(),
    repoUrl: z.string().url().optional(),
    featured: z.boolean().optional().default(false),
    order: z.number().optional(),
    draft: z.boolean().optional().default(false),
    /** Teaser only; detail page shows “coming soon” until you replace content */
    placeholder: z.boolean().optional().default(false),
  }),
});

export const collections = { work };
