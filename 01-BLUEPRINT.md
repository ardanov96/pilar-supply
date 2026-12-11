# PILAR SUPPLY (pilarsupply.com) - SYSTEM ARCHITECTURE & BLUEPRINT

> **Revisi 1**: Diselaraskan dengan keputusan teknis `README.md` (D-01 s/d D-08) dan `06-DECISIONS-AND-OPEN-QUESTIONS.md`.

## 1. Executive Summary & Brand Identity
- **Brand Name**: Pilar Supply
- **Domain**: `pilarsupply.com`
- **Target Audience**: B2B (General Contractors, Architects, Interior Designers, Real Estate Developers, Sub-contractors) di Bali & Nusantara.
- **Primary Value Proposition**: "Architect-Curated. Builder-Tested Material Supply."
- **Co-Branding & Affiliation**:
  - Parent Entity: **Tika Jaya Group** (`tikajaya.com`) — Construction Expertise & Contractor Network.
  - Architectural Partner: **Studio 3 Bali** (`studio3bali.com`) — Design Curation & Aesthetic Standards.

## 2. Business Rules & Conversion Funnel
1. **No B2C E-Commerce Cart/Checkout**:
   - Produk tidak memiliki harga retail instan, keranjang belanja, atau payment gateway.
   - Harga bersifat B2B dan bergantung pada volume proyek serta penawaran (quotation).
2. **Primary Conversion Mechanisms**:
   - **Direct WhatsApp Quotation**: Mengisi otomatis nama produk, SKU, estimasi kuantitas/satuan, dan lokasi proyek ke WhatsApp tim sales Pilar Supply (`PUBLIC_WHATSAPP_NUMBER`).
   - **BoQ / RAB Fast-Track Upload**: Kontraktor dapat mengirim detail proyek dan melampirkan dokumen BoQ (`.pdf`, `.xlsx`, `.csv`, `.dwg`) untuk estimasi harga grosir. Menggunakan endpoint env-driven (`PUBLIC_FORM_ENDPOINT`) dengan fallback otomatis ke WhatsApp jika endpoint belum dikonfigurasi.
   - **Material Sample Box Request**: Arsitek & desainer interior dapat memesan kotak sampel fisik dikirim ke studio atau lokasi proyek.
   - **"Shop the Project" Showcase (`/proyek`)**: Menampilkan proyek selesai milik Studio 3 Bali / Tika Jaya Group lengkap dengan daftar material terpasang (`usedMaterialSkus`) yang langsung terhubung ke halaman produk & tombol quotation.

## 3. Information Architecture & URLs (D-08)
Route utama menggunakan bahasa Indonesia untuk audiens lokal, sedangkan URL katalog produk tetap menggunakan slug material berbahasa Inggris/internasional:
- `/` — Beranda (Value proposition, kategori unggulan, proyek kurasi, CTA BoQ & Sample Box)
- `/catalog` — Katalog Material B2B (filter kategori, status stok, pencarian client-side)
- `/catalog/[slug]` — Detail Material (spesifikasi teknis, galeri, badge kurasi, tombol WhatsApp Quote)
- `/proyek` — Galeri "Shop the Project"
- `/proyek/[slug]` — Detail Proyek & Daftar Material yang Digunakan
- `/kirim-boq` — Halaman Fast-Track Upload BoQ / RAB
- `/minta-sampel` — Halaman Permintaan Sample Box Material

## 4. Design System & Performance Budget
- **Aesthetic**: Tropical Architectural Minimalism (selaras dengan Studio 3 Bali).
- **Color Tokens**:
  - Surface / Background: Warm Stone `#FAF8F5` (`stone-50`) & `#FFFFFF`
  - Primary Ink: Deep Charcoal `#1C1917` (`stone-900`)
  - Muted Ink: `#57534E` (`stone-600`)
  - Accent / Conversion (WhatsApp & Primary CTA): Deep Emerald `#047857` (`emerald-700`) / `#065F46`
  - Architectural Accent: Warm Bronze / Terracotta `#B45309` (`amber-700`)
- **Typography**: `Plus Jakarta Sans` (body & UI) + `Cormorant Garamond` / `Instrument Serif` atau system architectural serif untuk display heading (atau Google Fonts dengan `font-display: swap`).
- **Performance Budget**: Zero client-side framework runtime (tanpa React/hydration), gambar dioptimasi lewat `astro:assets` (`image()`), target Lighthouse Performance ≥ 95.

## 5. Technical Architecture & Hosting Strategy
- **Framework**: Astro **5.18+** dalam mode SSG (`output: 'static'`).
- **Styling**: Tailwind CSS **3.4.x** via `@astrojs/tailwind`.
- **Interactivity**: Pure Astro + vanilla `<script>` ringan (tanpa React Islands) untuk filter katalog, galeri, dan form submission.
- **Content Storage**: Astro 5 Content Layer API (`src/content.config.ts` dengan `loader: glob`) untuk `src/content/products/` dan `src/content/projects/`.
- **Image Optimization**: Lokal di `src/assets/` menggunakan `image()` helper di skema Zod dan `<Image />` dari `astro:assets`.
- **Form Processing**: Env-driven endpoint (`PUBLIC_FORM_ENDPOINT`) untuk Webhook / Formspree / Supabase + fallback WhatsApp agar tidak ada lead yang hilang.
- **Deployment Platform**: Hostinger Shared Hosting (Upload statis folder `/dist` via FTP / hPanel File Manager).
