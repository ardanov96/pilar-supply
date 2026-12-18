import { SITE_CONFIG } from './constants';

export interface WhatsAppQuoteParams {
  productName: string;
  sku: string;
  quantity?: string;
  unit?: string;
  location?: string;
}

export function buildWhatsAppQuoteUrl({
  productName,
  sku,
  quantity,
  unit = 'm2',
  location,
}: WhatsAppQuoteParams): string {
  const lines = [
    'Halo Karya Rahayu, saya mau cek stok dan minta harga proyek untuk:',
    `- Produk: ${productName}`,
    `- SKU: ${sku}`,
  ];

  if (quantity && quantity.trim() !== '') {
    lines.push(`- Kebutuhan: ${quantity.trim()} ${unit}`);
  }

  if (location && location.trim() !== '') {
    lines.push(`- Lokasi Proyek: ${location.trim()}`);
  }

  lines.push('', 'Mohon info stok terbaru, harga proyek, dan jadwal kirimnya. Terima kasih.');

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWhatsAppGeneralUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
