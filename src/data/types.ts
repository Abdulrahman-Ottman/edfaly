/** Shared storefront and dashboard data. */

/** instant = كود جاهز يُسلّم فوراً · manual = يحتاج تنفيذاً بشرياً. */
export type Fulfillment = 'instant' | 'manual';

export type StockState = 'in' | 'low' | 'out';

export type ProductBadge = 'bestseller' | 'new' | 'limited';

export interface ProductVariant {
  id: string;
  /** ما يراه الزائر: «محفظة 10$» أو «660 UC». */
  label: string;
  /** السعر بالدولار — المصدر الوحيد للحقيقة؛ الليرة تُحسب من سعر الصرف. */
  usd: number;
  stock?: StockState;
}

export interface Product {
  coverImage?: string;
  iconImage?: string;
  brandLabel?: string;
  customFields?: Record<string, string | number | boolean>;
  cardDesign?: CardDesign;
  id: string;
  /** يُستخدم في الرابط: /products/<slug> */
  slug: string;
  category: string;
  name: string;
  nameEn?: string;
  /** سطر واحد يظهر على البطاقة. */
  shortDesc: string;
  /** وصف كامل يظهر في صفحة المنتج. */
  description: string;
  /** كلمات للبحث (بالعربية والإنجليزية) — لا تظهر للزائر. */
  keywords?: string[];
  badge?: ProductBadge;
  fulfillment: Fulfillment;
  /** «5–15 دقيقة» — يظهر على البطاقة وفي رسالة واتساب. */
  deliveryEta: string;
  /** ما نحتاجه من العميل قبل التنفيذ: «رقم ID اللاعب» مثلاً. */
  requirements?: string[];
  /** ملاحظات مهمة (المنطقة، شروط الاستخدام). */
  notes?: string[];
  /** مسار شعار حقيقي في public/brands — إن غاب نرسم بطاقة هندسية. */
  logo?: string;
  variants: ProductVariant[];
  active: boolean;
  featured?: boolean;
}

export interface CustomField {
  id: string;
  label: string;
  type: 'text' | 'number' | 'select' | 'boolean' | 'textarea';
  options: string[];
  required: boolean;
  showOnCard: boolean;
  showOnDetail: boolean;
  categories: string[];
  /** When set, this field applies only to these products. */
  productIds?: string[];
}

export interface CardBlock {
  id: string;
  visible: boolean;
}

export interface CardDesign {
  imageFit?: 'contain' | 'cover';
  imageRatio?: 'landscape' | 'square';
  layout: 'classic' | 'cover' | 'minimal';
  accent: string;
  background: string;
  radius: number;
  padding: number;
  align: 'start' | 'center';
  blocks: CardBlock[];
}

export interface SavedCardDesign {
  id: string;
  name: string;
  design: CardDesign;
}

export interface ExchangeRate {
  usdToSyp: number;
  roundTo: number;
  updatedAt: string;
  note: string;
}

export interface ManagedFaq extends FaqItem {
  id: string;
  active: boolean;
}

export interface Category {
  id: string;
  name: string;
  /** سطر تعريفي قصير يظهر في صفحة المنتجات. */
  blurb: string;
  /** مفتاح الأيقونة — يُربط في components/ui/CategoryIcon.tsx */
  icon: 'gamepad' | 'zap' | 'gift' | 'play' | 'palette';
  order: number;
}

export interface PaymentMethod {
  id: string;
  name: string;
  /** وصف قصير: لمن تناسب هذه الطريقة. */
  tagline: string;
  icon: 'wallet' | 'phone' | 'bank' | 'hand-coins' | 'coins';
  /** رقم الحساب / المحفظة / العنوان — يظهر للزائر مع زر نسخ. */
  account: string;
  /** اسم صاحب الحساب كما يجب أن يظهر عند التحويل. */
  accountName?: string;
  /** خطوات الدفع بهذه الطريقة. */
  steps: string[];
  notes?: string[];
  /** true = يُعرض كطريقة دفع مفضلة. */
  recommended?: boolean;
}

export interface FaqItem {
  q: string;
  a: string;
  /** للتجميع في صفحة الأسئلة. */
  group: 'orders' | 'payment' | 'delivery' | 'trust';
  /** يظهر في مقتطف الرئيسية. */
  featured?: boolean;
}

export interface HowStep {
  title: string;
  body: string;
  icon: 'search' | 'message' | 'wallet' | 'package';
}

export interface Testimonial {
  /** الاسم كما يسمح العميل بنشره — لا تضع أسماء بدون إذن. */
  name: string;
  text: string;
  /** المنتج الذي اشتراه. */
  product?: string;
}
