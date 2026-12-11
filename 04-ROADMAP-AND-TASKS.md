# PHASED EXECUTION ROADMAP & AGENT TASKS

> **Revisi 1**: Roadmap diperluas menjadi **Phase 0 s/d Phase 6** agar mencakup inisialisasi repo, halaman "Shop the Project" (`/proyek`), optimasi aset, dan verifikasi deploy statis Hostinger.

## Phase 0: Environment & Repo Hygiene
- [x] Task 0.1: Audit & sinkronisasi dokumen arsitektur (`01`–`06` & `README.md`).
- [ ] Task 0.2: Siapkan `.gitignore` dan `.env.example`.

## Phase 1: Initialization & Baseline Setup
- [ ] Task 1.1: Inisialisasi proyek **Astro 5.18+** (`output: 'static'`) dengan TypeScript strict.
- [ ] Task 1.2: Pasang **Tailwind CSS 3.4.x** via `@astrojs/tailwind` (tanpa React).
- [ ] Task 1.3: Konfigurasi `astro.config.mjs` dan `tailwind.config.mjs` (design tokens Pilar Supply / Studio 3 Bali).
- [ ] Task 1.4: Buat `src/content.config.ts` dengan Content Layer API (`loader: glob`) dan `image()` schema.
- [ ] Task 1.5: Buat `src/layouts/MainLayout.astro` + `src/lib/constants.ts` + `src/lib/whatsapp.ts`.

## Phase 2: Navigation & Co-Branding System
- [ ] Task 2.1: Bangun `Header.astro` dengan navigasi responsif (Katalog, Proyek, Kirim BoQ, Minta Sampel).
- [ ] Task 2.2: Bangun `CoBrandingBadge.astro` ("A Member of Tika Jaya Group" & "Curated by Studio 3 Bali").
- [ ] Task 2.3: Bangun `Footer.astro` dengan badge afiliasi, info kontak B2B, dan tautan cepat.
- [ ] Task 2.4: Bangun `WhatsAppQuoteButton.astro` + `ProductCard.astro`.

## Phase 3: Data & Visual Assets
- [ ] Task 3.1: Buat aset gambar material & proyek di `src/assets/images/` (untuk diproses `astro:assets`).
- [ ] Task 3.2: Isi minimal 6 data produk B2B lintas kategori (`flooring`, `sanitary`, `finishing`, `structural`, `lighting`, `hardware`) di `src/content/products/`.
- [ ] Task 3.3: Isi minimal 2 data proyek "Shop the Project" di `src/content/projects/` dengan `usedMaterialSkus` yang valid.

## Phase 4: Core B2B Pages
- [ ] Task 4.1: Bangun Beranda (`/index.astro`) — Hero B2B, value proposition, kategori, produk unggulan, showcase proyek, CTA BoQ & Sample Box.
- [ ] Task 4.2: Bangun Katalog (`/catalog/index.astro`) dengan filter kategori, filter status stok, dan pencarian client-side via `<script>` ringan.
- [ ] Task 4.3: Bangun Detail Produk (`/catalog/[slug].astro`) dengan galeri, tabel spesifikasi teknis, kalkulator/input estimasi kebutuhan ke WhatsApp, dan fallback spec sheet.
- [ ] Task 4.4: Bangun Galeri & Detail Proyek (`/proyek/index.astro` & `/proyek/[slug].astro`) untuk "Shop the Project".
- [ ] Task 4.5: Bangun Halaman Fast-Track BoQ (`/kirim-boq.astro`) dengan `BoQUploadForm.astro` (env-driven endpoint + fallback WhatsApp).
- [ ] Task 4.6: Bangun Halaman Permintaan Sample Box (`/minta-sampel.astro`) dengan `SampleBoxForm.astro` (pilihan material + alamat studio/proyek).

## Phase 5: Quality Assurance & Build Verification
- [ ] Task 5.1: Jalankan `astro check` (type-check & content schema validation).
- [ ] Task 5.2: Jalankan `pnpm build` dan verifikasi output statis di `/dist`.

## Phase 6: Deployment (Hostinger)
- [ ] Task 6.1: Siapkan panduan deploy & `.htaccess` (clean URLs, caching aset, fallback 404).
- [ ] Task 6.2: Upload isi `/dist` ke `public_html` Hostinger via File Manager / FTP.
