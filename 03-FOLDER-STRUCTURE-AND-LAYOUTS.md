# FOLDER STRUCTURE & KEY CODE CONFIGURATIONS

> **Revisi 1**: Pure Astro + `<script>` vanilla (tanpa React), Tailwind 3.4.x (`@astrojs/tailwind`), Content Layer (`src/content.config.ts`), dan gambar di `src/assets/`.

## 1. Folder Structure Tree

```text
pilarsupply/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── docs/
│       └── specs/               # Opsional: PDF spec sheet per SKU
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── materials/       # Gambar produk (dioptimasi astro:assets)
│   │       └── projects/        # Gambar proyek Studio 3 Bali / Tika Jaya
│   ├── components/
│   │   ├── common/
│   │   │   ├── Header.astro
│   │   │   ├── Footer.astro
│   │   │   └── CoBrandingBadge.astro
│   │   ├── catalog/
│   │   │   ├── ProductCard.astro
│   │   │   └── WhatsAppQuoteButton.astro
│   │   └── forms/
│   │       ├── BoQUploadForm.astro
│   │       └── SampleBoxForm.astro
│   ├── content/
│   │   ├── products/            # JSON produk B2B
│   │   └── projects/            # JSON proyek "Shop the Project"
│   ├── content.config.ts        # Astro 5 Content Layer config
│   ├── layouts/
│   │   └── MainLayout.astro
│   ├── lib/
│   │   ├── constants.ts         # Label kategori, status stok, config env
│   │   └── whatsapp.ts          # Helper pembuat URL wa.me terstruktur
│   └── pages/
│       ├── index.astro
│       ├── catalog/
│       │   ├── index.astro
│       │   └── [slug].astro
│       ├── proyek/
│       │   ├── index.astro
│       │   └── [slug].astro
│       ├── kirim-boq.astro
│       └── minta-sampel.astro
├── .env.example
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
└── package.json
```

## 2. Konfigurasi Env (`.env.example`)

```env
PUBLIC_SITE_URL=https://pilarsupply.com
PUBLIC_WHATSAPP_NUMBER=6281100000000
PUBLIC_CONTACT_EMAIL=procurement@pilarsupply.com
PUBLIC_FORM_ENDPOINT=
```

## 3. Key Astro Component (`src/components/catalog/WhatsAppQuoteButton.astro`)

Menggunakan komponen Astro murni + `<script>` ringan (tanpa React) yang membaca konfigurasi nomor WhatsApp dari `src/lib/constants.ts`:

```astro
---
import { buildWhatsAppQuoteUrl } from '../../lib/whatsapp';

interface Props {
  productName: string;
  sku: string;
  unit?: string;
  class?: string;
  label?: string;
}

const {
  productName,
  sku,
  unit = 'm2',
  class: className = '',
  label = 'Minta Penawaran Proyek (WhatsApp)',
} = Astro.props;

const href = buildWhatsAppQuoteUrl({ productName, sku, unit });
---

<a
  href={href}
  target="_blank"
  rel="noopener noreferrer"
  data-wa-quote
  data-product={productName}
  data-sku={sku}
  data-unit={unit}
  class:list={[
    'inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-800',
    className,
  ]}
>
  {label}
</a>
```
