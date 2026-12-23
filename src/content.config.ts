import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    date: z.coerce.date(),
    author: z.string().default('Weijie Chen'),
    category: z.enum([
      'User Research',
      'Research Analyst',
      'Psychological Research',
    ]),
    summary: z.string(),
    keywords: z.array(z.string()).min(1),
    domain: z.string(),
    headerImage: z.string().optional(),
    attachmentPdf: z.string().optional(),
    attachmentLabel: z.string().optional(),
  }),
});

export const collections = { projects };
