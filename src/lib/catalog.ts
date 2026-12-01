import { getCatalogData } from '@/lib/admin-store';

import type { Category, Product, ProductVariant } from '@/data/types';
import { matchesQuery } from '@/lib/arabic';

/** Publication is controlled only by the active switch. */
function isPubliclyVisible(product: Product): boolean {
  return product.active === true;
}

const visibleProducts = () => getCatalogData().products.filter(isPubliclyVisible);

/* -------------------------------------------------------------------------- */
/* القراءة                                                                     */
/* -------------------------------------------------------------------------- */

export function getVisibleProducts(): Product[] {
  return visibleProducts();
}

export function getCategories(): Category[] {
  return getCatalogData().categories.slice().sort((a, b) => a.order - b.order);
}

export function getCategoryById(id: string): Category | undefined {
  return getCategories().find((c) => c.id === id);
}

/** الفئات التي تحتوي فعلاً على منتجات معروضة (لا نعرض فئة فارغة). */
export function getPopulatedCategories(): Category[] {
  return getCategories().filter((c) => visibleProducts().some((p) => p.category === c.id));
}

export function countByCategory(categoryId: string): number {
  return visibleProducts().filter((p) => p.category === categoryId).length;
}

export function getProductBySlug(slug: string): Product | undefined {
  return visibleProducts().find((p) => p.slug === slug);
}

export function getFeaturedProducts(limit = 6): Product[] {
  const featured = visibleProducts().filter((p) => p.featured);
  return (featured.length > 0 ? featured : visibleProducts()).slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = visibleProducts().filter(
    (p) => p.category === product.category && p.slug !== product.slug,
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const filler = visibleProducts().filter(
    (p) => p.slug !== product.slug && !sameCategory.includes(p),
  );
  return [...sameCategory, ...filler].slice(0, limit);
}

/* -------------------------------------------------------------------------- */
/* الأسعار                                                                     */
/* -------------------------------------------------------------------------- */

/** أرخص فئة سعرية في المنتج — «يبدأ من». */
export function minUsd(product: Product): number {
  return product.variants.reduce(
    (min, v) => (v.usd < min ? v.usd : min),
    product.variants[0]?.usd ?? 0,
  );
}

export function findVariant(product: Product, variantId: string): ProductVariant | undefined {
  return product.variants.find((v) => v.id === variantId);
}

/** الفئة الافتراضية المختارة: أول فئة متوفّرة، أو الأولى إن نفد كل شيء. */
export function defaultVariant(product: Product): ProductVariant | undefined {
  return product.variants.find((v) => v.stock !== 'out') ?? product.variants[0];
}

export function isSoldOut(product: Product): boolean {
  return product.variants.every((v) => v.stock === 'out');
}

/* -------------------------------------------------------------------------- */
/* البحث والترتيب                                                              */
/* -------------------------------------------------------------------------- */

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name';

export const SORT_LABELS: Record<SortKey, string> = {
  featured: 'الأكثر طلباً',
  'price-asc': 'الأرخص أولاً',
  'price-desc': 'الأغلى أولاً',
  name: 'أبجدياً',
};

export function searchProducts(products: Product[], query: string): Product[] {
  if (!query.trim()) return products;
  return products.filter((p) =>
    matchesQuery(
      [
        p.name,
        p.nameEn ?? '',
        p.shortDesc,
        ...(p.keywords ?? []),
        ...p.variants.map((v) => v.label),
      ],
      query,
    ),
  );
}

export function sortProducts(products: Product[], key: SortKey): Product[] {
  const list = products.slice();
  switch (key) {
    case 'price-asc':
      return list.sort((a, b) => minUsd(a) - minUsd(b));
    case 'price-desc':
      return list.sort((a, b) => minUsd(b) - minUsd(a));
    case 'name':
      return list.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
    case 'featured':
    default:
      return list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }
}

/** تصفية + بحث + ترتيب في نداء واحد (تستخدمها صفحة المنتجات). */
export function queryCatalog(options: {
  category?: string | null;
  query?: string;
  sort?: SortKey;
}): Product[] {
  const { category, query = '', sort = 'featured' } = options;
  let list = getVisibleProducts();
  if (category) list = list.filter((p) => p.category === category);
  list = searchProducts(list, query);
  return sortProducts(list, sort);
}

