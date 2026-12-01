import { PackageSearch } from 'lucide-react';
import type { Product } from '@/data/types';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/Button';
import { ProductCard } from './ProductCard';

export function ProductGrid({
  products,
  className,
  columns = 3,
  view = 'grid',
}: {
  products: Product[];
  className?: string;
  columns?: 2 | 3;
  view?: 'grid' | 'list';
}) {
  if (products.length === 0) return null;

  return (
    <div
      className={cn(
        'grid gap-4',
        view === 'grid' ? columns === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-2' : 'catalog-list',
        className,
      )}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

/** حالة «لا نتائج» — تقترح مخرجاً بدل أن تترك الزائر في طريق مسدود. */
export function EmptyResults({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-card glass px-6 py-16 text-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-mint-dim">
        <PackageSearch className="size-7 text-mint" aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-1">
        <h3 className="font-display text-h3">لا نتائج مطابقة</h3>
        <p className="max-w-sm text-sm2 text-ink-muted">
          جرّب كلمة أبسط أو أزل التصفية. وإن كان المنتج الذي تريده غير موجود، راسلنا على
          واتساب ونوفّره لك إن وُجد له مسار شراء رسمي.
        </p>
      </div>
      <Button variant="secondary" onClick={onReset}>
        إظهار كل المنتجات
      </Button>
    </div>
  );
}
