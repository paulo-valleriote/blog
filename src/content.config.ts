import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '{en,pt-br}/*.{md,mdx}', base: './src/content/posts', generateId: ({ entry }) => entry.replace(/\.mdx?$/, '') }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    type: z.enum(['project', 'note']),
    draft: z.boolean().default(false),
  }),
});

const about = defineCollection({
  loader: glob({ pattern: '{en,pt-br}.md', base: './src/content/about' }),
  schema: z.object({ draft: z.boolean().default(false) }),
});

export const collections = { posts, about };
