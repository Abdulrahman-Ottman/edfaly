import { site } from '@/config/site';
import { getCatalogData, appliesTo, fieldValue } from '@/lib/admin-store';
import { hasExchangeRate, formatRate, formatSyp, formatUsd, sypFromUsd } from '@/lib/money';
import type { Product, ProductVariant } from '@/data/types';

export function waLink(text: string, numberOverride: string = site.whatsapp.primary): string {
  return `https://wa.me/${numberOverride}?text=${encodeURIComponent(text)}`;
}
export function formatPhone(number: string): string {
  const digits = number.replace(/\D/g, '');
  if (digits.startsWith('963') && digits.length === 12) {
    const local = digits.slice(3);
    return `+963 ${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`;
  }
  return `+${digits}`;
}
/** The same inquiry is used on cards and product details. No message is sent automatically. */
export function buildInquiryMessage(product: Product, variant?: ProductVariant): string {
  const catalog = getCatalogData();
  const selected = variant ? [variant] : product.variants;
  const fields = catalog.fields.filter(f => appliesTo(f, product) && (f.showOnCard || f.showOnDetail)
    && product.customFields?.[f.id] !== undefined && product.customFields[f.id] !== '');
  const lines = [
    `مرحباً ${site.brand.name} 👋`,
    'اريد ان استفسر عن هذا المنتج',
    '', `المنتج: ${product.name}`, product.shortDesc,
    ...selected.map(v => `${variant ? 'الخيار' : 'خيار متاح'}: ${v.label} — ${formatUsd(v.usd)}${hasExchangeRate() ? ' ≈ ' + formatSyp(sypFromUsd(v.usd)) : ''}${v.stock === 'out' ? ' (غير متوفر حالياً)' : ''}`),
    ...fields.map(f => `${f.label}: ${fieldValue(product.customFields?.[f.id])}`),
    `التسليم المتوقع: ${product.deliveryEta}`,
    ...(hasExchangeRate() ? [`سعر الصرف المعتمد: ${formatRate()}`] : []),
    `رابط المنتج: ${site.url}/products/${product.slug}`,
  ];
  return lines.join('\n');
}
export function buildGeneralMessage(): string {
  return `مرحباً ${site.brand.name} 👋\nأرغب بالاستفسار عن المنتجات الرقمية المتوفّرة.`;
}
