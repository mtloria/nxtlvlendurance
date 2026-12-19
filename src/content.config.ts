import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const coaches = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/coaches' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      order: z.number(),
      role: z.enum(['Head Coach', 'Coach']),
      credentials: z.string().optional(),
      photo: image(),
      cardPhoto: image(),
      instagram: z.object({ handle: z.string(), url: z.url() }).optional(),
    }),
});

export const collections = { coaches };
