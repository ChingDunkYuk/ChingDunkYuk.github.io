import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    order: z.number().default(0),
    excerpt: z.string(),
    description: z.string(),
    locale: z.enum(['en', 'zh-hk']),
  }),
});

export const collections = { writing };
