import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const products = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/products' }),
  schema: ({ image }) =>
    z.object({
      id: z.string(),
      name: z.string(),
      slug: z.string(),
      category: z.enum([
        'sanitary',
        'flooring',
        'finishing',
        'structural',
        'lighting',
        'hardware',
      ]),
      brand: z.string(),
      sku: z.string(),
      shortDescription: z.string(),
      fullDescription: z.string(),
      specifications: z.record(z.string(), z.string()),
      featuredImage: image(),
      galleryImages: z.array(image()).optional(),
      specSheetPdf: z.string().optional(),
      isArchitectApproved: z.boolean().default(true),
      isTikaJayaTested: z.boolean().default(true),
      stockStatus: z.enum(['in_stock', 'pre_order', 'project_only']),
      unit: z.string().default('m2'),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      id: z.string(),
      title: z.string(),
      slug: z.string(),
      location: z.string(),
      year: z.string(),
      architect: z.string().default('Studio 3 Bali'),
      contractor: z.string().default('Tika Jaya Group'),
      heroImage: image(),
      galleryImages: z.array(image()),
      usedMaterialSkus: z.array(z.string()),
      description: z.string(),
    }),
});

export const collections = { products, projects };
