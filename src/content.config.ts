import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const coaches = defineCollection({
  // Files starting with _ are drafts and stay off the site
  loader: glob({ pattern: ['*.md', '!_*.md'], base: './src/content/coaches' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      order: z.number(),
      role: z.enum(['Head Coach', 'Coach']),
      /** Co-founders get a badge and their own row on the coaches page */
      founder: z.boolean().default(false),
      certification: z.string(),
      /** Where this coach's contact form messages go */
      email: z.email(),
      /** One sentence that helps a visitor decide if this coach suits them */
      summary: z.string(),
      highlights: z.array(z.string()).max(4),
      photo: image(),
      /** CSS object-position, so the face stays in frame when the photo is cropped */
      photoFocus: z.string().default('50% 20%'),
      instagram: z.object({ handle: z.string(), url: z.url() }).optional(),
    }),
});

export const collections = { coaches };
