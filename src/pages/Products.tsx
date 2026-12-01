import { useMemo } from 'react';
import { useCatalogData } from '@/lib/admin-store';
import { useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, X } from 'lucide-react';
import {
  SORT_LABELS,
  countByCategory,
  getPopulatedCategories,
  getVisibleProducts,
  queryCatalog,
  type SortKey,
} from '@/lib/catalog';
import { useDocumentMeta } from '@/lib/meta';
import { PageHeader } from '@/components/layout/PageHeader';
import { SearchInput } from '@/components/ui/SearchInput';
import { FilterChips, type ChipOption } from '@/components/ui/FilterChips';
import { EmptyResults, ProductGrid } from '@/components/product/ProductGrid';
import { RateBadge } from '@/components/layout/RateBadge';

const SORT_KEYS: SortKey[] = ['featured', 'price-asc', 'price-desc', 'name'];

function isSortKey(value: string | null): value is SortKey {
  return value !== null && (SORT_KEYS as string[]).includes(value);
}

/**
 * صفحة الكاتالوج.
 *
 * التصفية والبحث مرتبطان بعنوان الصفحة (?cat=&q=&sort=) لا بحالة داخلية —
 * فيصبح أي عرض مُصفّى رابطاً قابلاً للإرسال على واتساب، وهو تماماً ما يفعله
 * المشغّل حين يرسل للعميل «كل بطاقات الألعاب».
 */
export default function Products() {
  const catalog = useCatalogData();
  const [params, setParams] = useSearchParams();

  const category = params.get('cat');
  const query = params.get('q') ?? '';
  const sortParam = params.get('sort');
  const sort: SortKey = isSortKey(sortParam) ? sortParam : 'featured';
  const view = params.get('view') === 'list' ? 'list' : 'grid';

  const categories = getPopulatedCategories();
  const total = getVisibleProducts().length;

  const results = useMemo(
    () => queryCatalog({ category, query, sort }),
    [category, query, sort, catalog],
  );

  const activeCategory = categories.find((c) => c.id === category);

  const update = (next: Record<string, string | null>) => {
    const merged = new URLSearchParams(params);
    for (const [key, value] of Object.entries(next)) {
      if (value === null || value === '') merged.delete(key);
      else merged.set(key, value);
    }
    setParams(merged, { replace: true });
  };

  const chips: ChipOption[] = [
    { id: '', label: 'الكل', count: total },
    ...categories.map((c) => ({ id: c.id, label: c.name, count: countByCategory(c.id) })),
  ];

  useDocumentMeta({
    title: activeCategory ? activeCategory.name : 'المنتجات',
    description: activeCategory
      ? `${activeCategory.blurb} الأسعار بالليرة السورية والدولار، والتسليم عبر واتساب.`
      : 'كل المنتجات الرقمية المتوفّرة: بطاقات الألعاب، تعبئة الألعاب بالـ ID، بطاقات جوجل بلاي وآب ستور، واشتراكات رسمية — بالأسعار بالليرة السورية.',
    path: '/products',
  });

  return (
    <>
      <PageHeader
        title={activeCategory ? activeCategory.name : 'كل المنتجات'}
        subtitle={
          activeCategory
            ? activeCategory.blurb
            : 'ابحث عن منتجك، اختر الفئة المناسبة، واطلب بسهولة. أسعار واضحة بالدولار والليرة السورية.'
        }
        crumbs={[
          { label: 'الرئيسية', to: '/' },
          ...(activeCategory
            ? [{ label: 'المنتجات', to: '/products' }, { label: activeCategory.name }]
            : [{ label: 'المنتجات' }]),
        ]}
      >
        <RateBadge />
      </PageHeader>

      <section className="container-page py-8 md:py-10">
        {/* أدوات التصفية */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <SearchInput
              value={query}
              onChange={(next) => update({ q: next })}
              className="md:max-w-sm md:flex-1"
            />

            <label className="flex items-center gap-2 text-caption text-ink-faint md:ms-auto">
              <span className="shrink-0">ترتيب</span>
              <select
                value={sort}
                onChange={(event) => update({ sort: event.target.value })}
                className="h-11 rounded-pill glass px-4 text-sm2 text-ink transition-colors hover:border-hairline-2 focus:border-mint/40"
              >
                {SORT_KEYS.map((key) => (
                  <option key={key} value={key} className="bg-surface text-ink">
                    {SORT_LABELS[key]}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <FilterChips options={chips} value={category} onChange={(next) => update({ cat: next })} />
        </div>

        {/* النتائج */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <p className="text-caption text-ink-faint" aria-live="polite">
            <bdi className="text-ink-muted">{results.length}</bdi> منتج
            {query ? (
              <>
                {' '}
                مطابق لـ «<span className="text-ink-muted">{query}</span>»
              </>
            ) : null}
          </p>
          <div className="catalog-view-controls">
            {(query || category) && <button type="button" onClick={() => update({ cat: null, q: null })} className="catalog-clear"><X size={13} />مسح الفلاتر</button>}
            <button type="button" aria-label="عرض شبكي" aria-pressed={view === 'grid'} onClick={() => update({ view: null })}><LayoutGrid size={17} /></button>
            <button type="button" aria-label="عرض قائمة" aria-pressed={view === 'list'} onClick={() => update({ view: 'list' })}><List size={17} /></button>
          </div>
        </div>

        <div className="mt-4">
          {results.length > 0 ? (
            <ProductGrid products={results} view={view} />
          ) : total === 0 ? (
            <p className="rounded-card glass p-8 text-center text-ink-muted">نعمل على تجهيز منتجاتنا. تابعنا قريباً، أو تواصل معنا للاستفسار.</p>
          ) : (
            <EmptyResults onReset={() => setParams(new URLSearchParams(), { replace: true })} />
          )}
        </div>
      </section>
    </>
  );
}
