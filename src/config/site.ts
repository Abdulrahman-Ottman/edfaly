/** Branding, public URL, contact numbers and support hours. Rates are managed in /admin/rate. */
export interface SupportWindow { day: number; from: number | null; to: number | null; }
export const site = {
  brand: {
    name: 'ادفعلي', nameEn: 'Edfaly', tagline: 'عليك الاختيار. علينا الباقي.',
    pitch: 'منتجاتك الرقمية من العالم، بدفع محلي بسيط. اختر منتجك وتواصل معنا على واتساب، ونحن نتكفّل بالباقي.',
  },
  url: 'https://edfaly.tech',
  whatsapp: { primary: '963983412650', secondary: '963941825319' },
  support: {
    timeZone: 'Asia/Damascus', avgReplyMinutes: 0,
    windows: [] as SupportWindow[],
  },
  social: { telegram: 'edfalyTech', instagram: '', facebook: '' },
  trust: { deliveryEta: 'بحسب المنتج', paymentMethodsCount: 0, supportLabel: 'دعم بشري على واتساب' },
} as const;
export type Site = typeof site;
