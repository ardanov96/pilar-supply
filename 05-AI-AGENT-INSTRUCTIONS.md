# CODING AGENT INSTRUCTIONS (AGENTS.md / .cursorrules)

You are an expert Senior Full-Stack Engineer specializing in Astro 5, Tailwind CSS, TypeScript, and static Jamstack B2B systems.

## Project Context
You are building **pilarsupply.com (Pilar Supply)**, a B2B Material & Specifying Hub for contractors, architects, and developers in Bali and Nusantara.

## Key Constraints
1. **NO Retail Checkout**: All conversions must go through:
   - WhatsApp Direct Quotation (`WhatsAppQuoteButton.astro` pre-filled with SKU, product name, quantity, and project location).
   - BoQ / RAB fast-track submission form (`/kirim-boq`).
   - Material Sample Box request form (`/minta-sampel`).
2. **Co-Branding Requirements**: Every main page layout must include the affiliation badges (`CoBrandingBadge.astro`):
   - "A Member of Tika Jaya Group"
   - "Curated by Studio 3 Bali"
3. **Framework Standards (Revisi 1)**:
   - Use **Astro 5.18+** in SSG mode (`output: 'static'`).
   - **NO React** — use pure Astro components and lightweight vanilla `<script>` tags for interactivity (catalog filters, gallery, form handling).
   - Use **Tailwind CSS 3.4.x** via `@astrojs/tailwind`.
   - Use **Astro 5 Content Layer API** (`src/content.config.ts` with `loader: glob`) and `image()` from `astro:assets` for local images in `src/assets/`.
4. **Routing Language**:
   - Main pages use Indonesian routes (`/proyek`, `/kirim-boq`, `/minta-sampel`), while product catalog URLs remain `/catalog` and `/catalog/[slug]`.
5. **Deploy Target**: Static HTML output (`/dist`) for Hostinger Shared Hosting. Never assume server-side runtime (Node SSR) in production.
