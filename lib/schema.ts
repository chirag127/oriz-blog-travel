// Frontmatter contract (okf/decisions.md). Every post must pass this schema or the build fails.
import { z } from 'zod';

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD');

export const frontmatterSchema = z.object({
  title: z.string().min(10),
  description: z.string().min(50),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase words joined by hyphens'),
  hub: z.literal('travel'),
  category: z.string(),
  subcategory: z.string(),
  tags: z.array(z.string()).min(1),
  type: z.enum(['pillar', 'supporting']),
  tldr: z.string().min(40),
  author: z.string(),
  published: isoDate,
  updated: isoDate,
  sources: z.array(z.string().url()).min(1),
  ymyl: z.boolean(),
  sensitive: z.boolean(),
  lastChecked: isoDate,
});

export type Frontmatter = z.infer<typeof frontmatterSchema>;
