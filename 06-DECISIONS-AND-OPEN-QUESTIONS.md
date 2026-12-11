# 06 — DECISIONS & OPEN QUESTIONS

Dokumen ini mencatat ambiguitas yang ditemukan pada draf awal (`01`–`05`), keputusan teknis yang diambil pada Revisi 1, serta hal-hal yang masih menunggu konfirmasi data produksi dari pemilik proyek.

## 1. Ambiguitas yang Telah Diselesaikan

| # | Ambiguitas Awal | Keputusan yang Diambil |
| --- | --- | --- |
| A-01 | `README.md` memilih Astro 5.18+ tanpa React + Tailwind 3.4.x + `src/content.config.ts` (`loader: glob`), sedangkan `01`–`05` masih menyebut React Islands (`@astrojs/react`), `type: 'data'`, dan `src/content/config.ts`. | Seluruh dokumen `01`–`05` diselaraskan ke **Astro 5.18+ murni tanpa React**, Tailwind 3.4.x (`@astrojs/tailwind`), dan Content Layer API di `src/content.config.ts`. |
| A-02 | `01-BLUEPRINT.md` menyebut fitur **"Shop the Project" Showcase** dan `02-SCHEMAS-AND-DATA.md` mendefinisikan koleksi `projects`, namun tidak ada halaman proyek di `03-FOLDER-STRUCTURE-AND-LAYOUTS.md` maupun `04-ROADMAP-AND-TASKS.md`. | Ditambahkan route `/proyek` dan `/proyek/[slug]` yang menampilkan proyek Studio 3 Bali / Tika Jaya Group beserta daftar material yang terhubung lewat `usedMaterialSkus`. |
| A-03 | `README.md` (D-08) menetapkan route berbahasa Indonesia dengan URL katalog tetap English, sementara draf awal memakai `/procurement/upload-boq` dan `/specifier/sample-box`. | Route ditetapkan menjadi `/catalog`, `/catalog/[slug]`, `/proyek`, `/proyek/[slug]`, `/kirim-boq`, dan `/minta-sampel`. |
| A-04 | `02-SCHEMAS-AND-DATA.md` memakai string path `/images/materials/...` di `public/`, bertentangan dengan D-07 (`src/assets` + `image()`). | Skema diubah ke `image()` dari `astro:assets`, dan gambar disimpan di `src/assets/images/` agar terkompresi WebP/AVIF otomatis saat build. |
| A-05 | Hosting statis Hostinger tidak bisa menyimpan file upload BoQ secara langsung, dan endpoint form eksternal belum ditentukan. | Form menggunakan `PUBLIC_FORM_ENDPOINT` (opsional via `.env`). Jika kosong/gagal, form otomatis mengarahkan ke pesan WhatsApp terstruktur agar tidak ada lead yang hilang. |
| A-06 | `README.md` menyebut Phase 0–6, sedangkan `04-ROADMAP-AND-TASKS.md` hanya memiliki Phase 1–4. | `04-ROADMAP-AND-TASKS.md` diperluas menjadi Phase 0–6 dengan acceptance criteria yang jelas. |

## 2. Open Questions (Perlu Konfirmasi Data Produksi)

Sebelum launch ke domain `pilarsupply.com`, lengkapi nilai berikut di `.env` / konten produksi:

1. **Nomor WhatsApp Sales Resmi** (`PUBLIC_WHATSAPP_NUMBER`): Saat ini memakai placeholder `6281100000000`.
2. **Endpoint Form BoQ & Sample Box** (`PUBLIC_FORM_ENDPOINT`): Apakah akan menggunakan Formspree, webhook n8n/Make, atau Supabase Edge Function untuk menerima lampiran file BoQ (`.pdf`, `.xlsx`, `.dwg`)?
3. **Alamat Showroom / Gudang Bali & Jam Operasional**: Untuk ditampilkan di Footer dan halaman Sample Box.
4. **File PDF Spec Sheet & Foto Material Asli**: Data awal menggunakan data & gambar sampel agar build dan UI dapat langsung diverifikasi.
