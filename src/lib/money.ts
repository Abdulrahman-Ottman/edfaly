import { getCatalogData } from '@/lib/admin-store';

export const hasExchangeRate = () => getCatalogData().rate.usdToSyp > 0;

export const SYP_LABEL = 'ل.س';

/**
 * تحويل الدولار إلى ليرة سورية بسعر الصرف المُعلن، مع تقريب مريح للعين.
 *
 * ملاحظة: الليرة هنا هي الليرة الجديدة بعد حذف الصفرين (2026-01-01).
 */
export function sypFromUsd(usd: number, rate: number = getCatalogData().rate.usdToSyp): number {
  const step = getCatalogData().rate.roundTo;
  if (step === 0) return Math.round(usd * rate * 100) / 100;
  return Math.round((usd * rate) / step) * step;
}

/**
 * تنسيق الأرقام بأرقام غربية (0-9) دائماً — مطلب MVP_SPEC §6.
 *
 * تحذير: لا تستخدم 'ar-SY' أو 'ar-EG' هنا؛ فهي تُخرج أرقاماً هندية (٠-٩).
 */
function group(value: number, fractionDigits = 0): string {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  });
}

/** «11.50» أو «6» — بدون رمز العملة. */
export function formatUsdAmount(usd: number): string {
  const hasFraction = Math.abs(usd % 1) > 0.004;
  return group(usd, hasFraction ? 2 : 0);
}

/** «1,265» — بدون اسم العملة. */
export function formatSypAmount(syp: number): string {
  return group(syp, Number.isInteger(syp) ? 0 : 2);
}

/** «11.50$» */
export function formatUsd(usd: number): string {
  return `${formatUsdAmount(usd)}$`;
}

/** «1,265 ل.س» */
export function formatSyp(syp: number): string {
  return `${formatSypAmount(syp)} ${SYP_LABEL}`;
}

/** السعر بالعملتين انطلاقاً من سعر الدولار. */
export function priceParts(usd: number): { usd: string; syp: string; sypValue: number } {
  const sypValue = sypFromUsd(usd);
  return { usd: formatUsd(usd), syp: formatSyp(sypValue), sypValue };
}

/** «110 ل.س/$» — يظهر في شريط سعر الصرف. */
export function formatRate(): string {
  return `${formatSypAmount(getCatalogData().rate.usdToSyp)} ${SYP_LABEL}/$`;
}

/** «2026-10-22» → «22/10/2026» بأرقام غربية. */
export function formatDateShort(iso: string): string {
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}
