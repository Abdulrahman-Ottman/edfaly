import type { CardDesign, Category, CustomField, ExchangeRate, ManagedFaq, Product, SavedCardDesign, PaymentMethod } from '@/data/types';

export interface CatalogData {
  version: 2;
  products: Product[];
  categories: Category[];
  fields: CustomField[];
  card: CardDesign;
  designs: SavedCardDesign[];
  rate: ExchangeRate;
  faq: ManagedFaq[];
  paymentMethods?: PaymentMethod[];
}
export const blockLabels: Record<string, string> = {
  brand: 'صورة المنتج', title: 'الاسم والشارة', description: 'الوصف المختصر',
  fields: 'الحقول المخصصة', price: 'السعر', delivery: 'معلومات التسليم', button: 'زر التواصل على واتساب',
};
export const appliesTo = (field: CustomField, product: Product) => field.productIds?.length
  ? field.productIds.includes(product.id)
  : !field.categories.length || field.categories.includes(product.category);
export const fieldValue = (value: unknown) => typeof value === 'boolean' ? value ? 'نعم' : 'لا' : String(value ?? '');
const record = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value);
const string = (value: unknown): value is string => typeof value === 'string';
const nonempty = (value: unknown): value is string => string(value) && !!value.trim();
const unique = (values: string[]) => new Set(values).size === values.length;
const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const validImage = (url: string) => !url || /^\/(?!\/)/.test(url) || /^https?:\/\//i.test(url)
  || url.length <= 1_000_000 && /^data:image\/(png|jpeg|webp);base64,[a-z0-9+/]+=*$/i.test(url);

export function validateDesign(value: unknown): value is CardDesign {
  if (!record(value)) return false;
  return ['classic', 'cover', 'minimal'].includes(String(value.layout))
    && (value.imageFit === undefined || ['contain', 'cover'].includes(String(value.imageFit)))
    && (value.imageRatio === undefined || ['landscape', 'square'].includes(String(value.imageRatio)))
    && /^#[\da-f]{6}$/i.test(String(value.accent)) && /^#[\da-f]{6}$/i.test(String(value.background))
    && typeof value.radius === 'number' && value.radius >= 0 && value.radius <= 40
    && typeof value.padding === 'number' && value.padding >= 12 && value.padding <= 40
    && ['start', 'center'].includes(String(value.align))
    && Array.isArray(value.blocks) && value.blocks.length === 7
    && unique(value.blocks.map(b => record(b) ? String(b.id) : ''))
    && value.blocks.every(b => record(b) && Object.prototype.hasOwnProperty.call(blockLabels, String(b.id)) && typeof b.visible === 'boolean');
}

export function validateRate(value: unknown): value is ExchangeRate {
  if (!record(value) || typeof value.usdToSyp !== 'number' || !Number.isFinite(value.usdToSyp) || value.usdToSyp < 0
    || typeof value.roundTo !== 'number' || !Number.isFinite(value.roundTo) || value.roundTo < 0
    || !string(value.note) || !string(value.updatedAt)) return false;
  if (value.usdToSyp === 0) return value.updatedAt === '' && value.roundTo === 0 && value.note === '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value.updatedAt)) return false;
  const date = new Date(`${value.updatedAt}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value.updatedAt;
}

export function validateCatalog(value: unknown): asserts value is CatalogData {
  const fail = (message: string): never => { throw new Error(message); };
  if (!record(value) || value.version !== 2 || !Array.isArray(value.products) || !Array.isArray(value.categories)
    || !Array.isArray(value.fields) || !Array.isArray(value.designs) || !Array.isArray(value.faq) || !validateDesign(value.card)) {
    fail('ملف النسخة الاحتياطية غير صالح أو إصدار غير مدعوم.');
  }
  const data = value as unknown as CatalogData;
  if (!validateRate(data.rate)) fail('سعر الصرف يجب أن يكون موجباً، والتقريب غير سالب، وتاريخ التحديث صالحاً.');
  if (!data.categories.every(c => record(c) && nonempty(c.id) && idPattern.test(c.id)
    && nonempty(c.name) && nonempty(c.blurb) && ['gamepad', 'zap', 'gift', 'play', 'palette'].includes(c.icon)
    && Number.isFinite(c.order)) || !unique(data.categories.map(c => c.id))) fail('تحقق من أسماء الفئات ومعرّفاتها وأوصافها.');
  if (!data.fields.every(f => record(f) && string(f.id) && /^[a-z][a-z0-9_-]*$/.test(f.id)
    && !['constructor', 'prototype', '__proto__'].includes(f.id) && nonempty(f.label)
    && ['text', 'number', 'select', 'boolean', 'textarea'].includes(f.type)
    && Array.isArray(f.options) && f.options.every(string) && unique(f.options)
    && (f.type !== 'select' || f.options.length > 0 && f.options.every(nonempty))
    && ['required', 'showOnCard', 'showOnDetail'].every(k => typeof f[k] === 'boolean')
    && Array.isArray(f.categories) && f.categories.every(id => data.categories.some(c => c.id === id))
    && (f.productIds === undefined || Array.isArray(f.productIds) && f.productIds.every(id => data.products.some(p => record(p) && p.id === id))))
    || !unique(data.fields.map(f => f.id))) fail('تحقق من الحقول وخياراتها والمنتجات والفئات المرتبطة بها.');
  if (!data.designs.every(d => record(d) && nonempty(d.id) && nonempty(d.name) && validateDesign(d.design))
    || !unique(data.designs.map(d => d.id)) || !unique(data.designs.map(d => d.name.trim().toLowerCase()))) fail('أسماء التصاميم ومعرّفاتها يجب أن تكون فريدة والتصاميم صالحة.');
  if (!data.faq.every(f => record(f) && nonempty(f.id) && nonempty(f.q) && nonempty(f.a)
    && typeof f.active === 'boolean' && ['orders', 'payment', 'delivery', 'trust'].includes(f.group))
    || !unique(data.faq.map(f => f.id))) fail('تحقق من السؤال والإجابة ومجموعة كل سؤال.');
  if (data.paymentMethods !== undefined && (!Array.isArray(data.paymentMethods) || !unique(data.paymentMethods.map(m => record(m) ? String(m.id) : '')) || !data.paymentMethods.every(m => record(m) && nonempty(m.id) && idPattern.test(m.id) && nonempty(m.name) && string(m.tagline) && ['wallet','phone','bank','hand-coins','coins'].includes(m.icon) && string(m.account) && Array.isArray(m.steps) && m.steps.every(string) && (m.accountName === undefined || string(m.accountName)) && (m.notes === undefined || Array.isArray(m.notes) && m.notes.every(string)) && (m.recommended === undefined || typeof m.recommended === 'boolean')))) fail('تحقق من طرق الدفع وبياناتها.');
  for (const p of data.products) {
    if (!record(p) || !['id', 'slug', 'name', 'shortDesc', 'description', 'category', 'deliveryEta'].every(k => nonempty(p[k]))
      || !idPattern.test(p.slug) || !data.categories.some(c => c.id === p.category)
      || !['instant', 'manual'].includes(p.fulfillment) || typeof p.active !== 'boolean'
      || p.featured !== undefined && typeof p.featured !== 'boolean'
      || p.nameEn !== undefined && !string(p.nameEn)
      || !['coverImage', 'iconImage'].every(key => p[key] === undefined || string(p[key]) && validImage(p[key]))
      || p.brandLabel !== undefined && (!string(p.brandLabel) || p.brandLabel.length > 60)
      || p.logo !== undefined && (!string(p.logo) || !validImage(p.logo))
      || p.badge !== undefined && !['bestseller', 'new', 'limited'].includes(p.badge)
      || !['keywords', 'requirements', 'notes'].every(k => p[k] === undefined || Array.isArray(p[k]) && p[k].every(string))
      || !Array.isArray(p.variants) || !p.variants.length
      || !p.variants.every(v => record(v) && nonempty(v.id) && nonempty(v.label) && typeof v.usd === 'number'
        && Number.isFinite(v.usd) && v.usd > 0 && (v.stock === undefined || ['in', 'low', 'out'].includes(v.stock)))
      || !unique(p.variants.map(v => v.id)) || p.cardDesign !== undefined && !validateDesign(p.cardDesign)) {
      fail(`بيانات المنتج غير مكتملة: ${p?.name ?? ''}`);
    }
    if (p.customFields !== undefined && (!record(p.customFields) || !Object.values(p.customFields).every(v => string(v)
      || typeof v === 'boolean' || typeof v === 'number' && Number.isFinite(v)))) fail('قيم الحقول غير صالحة.');
    for (const f of data.fields.filter(f => appliesTo(f, p))) {
      const v = p.customFields?.[f.id];
      const empty = v === undefined || typeof v === 'string' && !v.trim();
      if (f.required && p.active && empty) fail(`الحقل «${f.label}» مطلوب للمنتج «${p.name}».`);
      if (!empty && (f.type === 'number' ? typeof v !== 'number' : f.type === 'boolean' ? typeof v !== 'boolean'
        : f.type === 'select' ? !f.options.includes(String(v)) : typeof v !== 'string')) {
        fail(`قيمة غير صالحة للحقل «${f.label}» في «${p.name}».`);
      }
    }
  }
  if (!unique(data.products.map(p => p.id)) || !unique(data.products.map(p => p.slug))) fail('معرّف أو رابط منتج مكرر.');
}

/** Upgrade old browser data/backups without republishing any inactive product. */
export function migrateCatalog(value: unknown, defaults: Pick<CatalogData, 'rate' | 'faq'>): CatalogData {
  if (!record(value) || value.version !== 1 && value.version !== 2) throw new Error('إصدار النسخة الاحتياطية غير مدعوم.');
  if (value.version === 2) { validateCatalog(value); return value; }
  if (!Array.isArray(value.products)) throw new Error('بيانات المنتجات غير صالحة.');
  const cleanDesign = (design: unknown) => {
    if (!record(design)) return design;
    const { buttonLabel: _label, ...rest } = design;
    return rest;
  };
  const next = {
    ...value, version: 2, designs: [], rate: defaults.rate, faq: defaults.faq,
    card: cleanDesign(value.card),
    products: value.products.map(p => {
      if (!record(p)) return p;
      const { eligibility: _legacy, ...rest } = p;
      return { ...rest, ...(p.cardDesign ? { cardDesign: cleanDesign(p.cardDesign) } : {}) };
    }),
  };
  validateCatalog(next);
  return next;
}
