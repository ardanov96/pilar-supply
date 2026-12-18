export const SITE_CONFIG = {
  brandName: 'Karya Rahayu',
  tagline: 'Toko Material & Bahan Bangunan Bali',
  domain: 'material.tikajaya.com',
  whatsappNumber:
    import.meta.env.PUBLIC_WHATSAPP_NUMBER || '6285645454897',
  whatsappDisplay: '+62 856-4545-4897',
  contactEmail:
    import.meta.env.PUBLIC_CONTACT_EMAIL || 'procurement@pilarsupply.com',
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT || '',
  showroomAddress: 'Jl. Sunset Road No. 88, Seminyak, Badung, Bali 80361',
  operatingHours: 'Senin – Sabtu, 08:30 – 17:30 WITA',
} as const;

export const CATEGORY_LABELS = {
  flooring: 'Lantai & Batu Alam',
  sanitary: 'Sanitair & Kamar Mandi',
  finishing: 'Dinding, Cat & Kayu',
  structural: 'Waterproofing & Perekat',
  lighting: 'Lampu & Pencahayaan',
  hardware: 'Pintu & Hardware',
} as const;

export type ProductCategory = keyof typeof CATEGORY_LABELS;

export const STOCK_STATUS_META = {
  in_stock: {
    label: 'Ready Stock Bali',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  pre_order: {
    label: 'Pre-Order (14–21 Hari)',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  project_only: {
    label: 'Indent Proyek',
    badgeClass: 'bg-stone-100 text-stone-700 border-stone-300',
  },
} as const;

export type StockStatus = keyof typeof STOCK_STATUS_META;
