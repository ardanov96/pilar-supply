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
    'Halo Pilar Supply, saya ingin meminta penawaran harga proyek untuk material berikut:',
    `- Produk: ${productName}`,
    `- SKU: ${sku}`,
  ];

  if (quantity && quantity.trim() !== '') {
    lines.push(`- Estimasi Kebutuhan: ${quantity.trim()} ${unit}`);
  }

  if (location && location.trim() !== '') {
    lines.push(`- Lokasi Proyek: ${location.trim()}`);
  }

  lines.push('', 'Mohon informasi ketersediaan stok, lead time, dan penawaran B2B. Terima kasih!');

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWhatsAppGeneralUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
