# PILAR SUPPLY (pilarsupply.com)

Paket dokumentasi + agent instructions untuk membangun **pilarsupply.com** — B2B Material & Specifying Hub untuk kontraktor, arsitek, dan developer di Bali & Nusantara.

> **Status dokumen:** direvisi (revisi 1). Struktur dan konten bisnis tetap sesuai rencana awal; yang dikoreksi adalah detail teknis yang sudah usang / ambigu, plus beberapa keputusan arsitektur yang belum diambil. Lihat `06-DECISIONS-AND-OPEN-QUESTIONS.md` untuk daftar lengkap temuan dan alasannya.

## Daftar Berkas

| Berkas | Isi |
| --- | --- |
| `01-BLUEPRINT.md` | Arsitektur sistem, aturan bisnis B2B, IA/URL, sistem desain, SEO, budget performa. |
| `02-SCHEMAS-AND-DATA.md` | Skema Content Collections (Astro 5 Content Layer), sampel JSON, aturan penulisan data. |
| `03-FOLDER-STRUCTURE-AND-LAYOUTS.md` | Struktur folder, konfigurasi inti, dan pola komponen kunci. |
| `04-ROADMAP-AND-TASKS.md` | Rencana kerja bertahap dengan acceptance criteria per fase. |
| `05-AI-AGENT-INSTRUCTIONS.md` | Rules untuk AI Coding Agent (isi `AGENTS.md` / `.cursorrules`). |
| `06-DECISIONS-AND-OPEN-QUESTIONS.md` | Apa yang ambigu, keputusan yang diambil, dan apa yang masih perlu Anda konfirmasi. |

## Ringkasan Keputusan Teknis

| # | Keputusan | Alasan |
| --- | --- | --- |
| D-01 | Astro **5.18+** (bukan 4.x/5.x) | 4.x sudah EOL; API Content Collections berbeda antar versi. |
| D-02 | **Tanpa React** — Astro murni + `<script>` kecil | Kebutuhan interaktif minimal; studio3bali.com (mitra co-brand) juga tanpa React. Menghemat ~40KB+ dan tidak ada hydration. |
| D-03 | Tailwind **3.4.x** via `@astrojs/tailwind` | Konsisten dengan studio3bali.com (brand & token warna sama). |
| D-04 | Content **Layer API** (`loader: glob`), bukan `type: 'data'` | `type: 'data'` sudah legacy-emulated di Astro 5; routing jadi ambigu. |
| D-05 | Lokasi config: `src/content.config.ts` | Lokasi modern; `src/content/config.ts` masih jalan, tapi hanya sebagai fallback. |
| D-06 | Form → endpoint env-driven + fallback WhatsApp | Static hosting tidak bisa proses upload sendiri; tidak boleh ada lead yang hilang. |
| D-07 | Gambar di `src/assets` + helper `image()` | Optimasi WebP/AVIF + responsive + LCP terkontrol. |
| D-08 | Route berbahasa Indonesia | Audiens lokal; URL katalog produk tetap English (nama material). |

## Cara Menggunakan

1. Semua berkas ada di root repo.
2. Salin `05-AI-AGENT-INSTRUCTIONS.md` → `AGENTS.md` (Codex/Claude/Cline) atau `.cursorrules` (Cursor).
3. Eksekusi tugas mulai dari `04-ROADMAP-AND-TASKS.md` (Phase 0 → 6).

## Prasyarat

- Node.js ≥ 22 (teruji di v24.13.0), pnpm `12.4.2` (`corepack pnpm@12.4.2 …`).
- Akses network ke registry npm saat instalasi dependency.
- Akses hPanel/FTP Hostinger untuk deploy (Phase 6).

> **Catatan:** repo ini belum di-`git init`. Node 24 sudah tersedia, tetapi registry npm diblokir di environment saya — jadi instalasi dependency perlu dijalankan dari mesin Anda atau dengan akses registry diaktifkan.
