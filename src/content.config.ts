import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tag: z.enum(['case study', 'essay', 'note']),
    // Path to an image in /public, e.g. '/writing/my-cover.jpg'
    cover: z.string().optional(),
    coverAlt: z.string().default(''),
    stack: z.string().optional(),
    source: z.string().url().optional(),
    // Drafts show up in `npm run dev` but are left out of the published site.
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing };
