import {defineCollection, z} from 'astro:content';
import {glob} from 'astro/loaders';

/* Every page in docs/, keyed by its path without the extension
 * (index, principles, identity/principals and so on). */
const docs = defineCollection({
    loader: glob({
        base: './docs',
        pattern: '**/*.mdx',
        generateId: ({entry}) => entry.replace(/\.mdx$/, ''),
    }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        sidebar_label: z.string().optional(),
        slug: z.string().optional(),
    }),
});

export const collections = {docs};
