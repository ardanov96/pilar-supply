# DATA SCHEMAS & MOCK DATA

> **Revisi 1**: Menggunakan **Astro 5 Content Layer API** (`src/content.config.ts` dengan `loader: glob`) dan `image()` helper dari `astro:assets` (sesuai keputusan D-04, D-05, D-07).

## 1. Astro Content Collections Schema (`src/content.config.ts`)

```typescript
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
```

## 2. Sample Product JSON Data (`src/content/products/travertine-beige-slab-60x120.json`)

Path gambar bersifat **relatif terhadap file JSON** menuju `src/assets/` agar diproses oleh `image()` milik Astro (WebP/AVIF + responsive width/height otomatis):

```json
{
  "id": "mat-001",
  "name": "Travertine Beige Slab 60x120",
  "slug": "travertine-beige-slab-60x120",
  "category": "flooring",
  "brand": "Pilar Select",
  "sku": "PS-FL-TRV-01",
  "shortDescription": "Slab travertine arsitektural dengan tekstur alur alami dan ketahanan tinggi untuk iklim tropis.",
  "fullDescription": "Material lantai dan dinding kelas arsitektural yang tahan terhadap kelembaban tinggi Bali. Dikurasi khusus oleh Studio 3 Bali untuk villa dan resort tropis modern.",
  "specifications": {
    "Ukuran": "60 x 120 cm",
    "Ketebalan": "10 mm",
    "Surface Finish": "Honed / Matt Anti-Slip",
    "Daya Serap Air": "< 0.5%",
    "Aplikasi": "Indoor & Outdoor Pool Deck"
  },
  "featuredImage": "../../assets/images/materials/travertine-beige.png",
  "galleryImages": [
    "../../assets/images/materials/travertine-beige-detail.png"
  ],
  "specSheetPdf": "/docs/specs/PS-FL-TRV-01-spec.pdf",
  "isArchitectApproved": true,
  "isTikaJayaTested": true,
  "stockStatus": "in_stock",
  "unit": "m2"
}
```

## 3. Aturan Penulisan Data
- `slug` harus unik, lowercase kebab-case, dan menjadi parameter URL `/catalog/[slug]` atau `/proyek/[slug]`.
- `usedMaterialSkus` di `projects` harus cocok persis dengan field `sku` pada `products` agar fitur **"Shop the Project"** dapat menautkan proyek ke material secara akurat.
- `specSheetPdf` bersifat opsional; jika file PDF belum tersedia di `public/docs/specs/`, UI menampilkan tombol alternatif **"Minta Spec Sheet via WhatsApp"**.
