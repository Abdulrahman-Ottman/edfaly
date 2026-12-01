import type { Product, ProductVariant } from '@/data/types';
import { cn } from '@/lib/cn';
import { sypFromUsd } from '@/lib/money';
import { Syp, Usd } from '@/components/ui/Price';

/**
 * اختيار الفئة السعرية.
 *
 * نعرض السعر داخل كل خيار لا بعد الاختيار: الزائر يقارن الفئات دفعةً واحدة،
 * وهو القرار الأساسي في صفحة المنتج.
 */
export function VariantSelector({
  product,
  value,
  onChange,
}: {
  product: Product;
  value: string;
  onChange: (variantId: string) => void;
}) {
  return (
    <div role="radiogroup" aria-label="الفئة السعرية" className="flex flex-col gap-2">
      {product.variants.map((variant) => (
        <VariantOption
          key={variant.id}
          variant={variant}
          selected={variant.id === value}
          onSelect={() => onChange(variant.id)}
        />
      ))}
    </div>
  );
}

function VariantOption({
  variant,
  selected,
  onSelect,
}: {
  variant: ProductVariant;
  selected: boolean;
  onSelect: () => void;
}) {
  const soldOut = variant.stock === 'out';

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      disabled={soldOut}
      onClick={onSelect}
      className={cn(
        'flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-start',
        'transition-[border-color,background-color] duration-200',
        selected
          ? 'border-mint/50 bg-mint-dim'
          : 'border-hairline bg-glass hover:border-hairline-2 hover:bg-glass-2',
        soldOut && 'cursor-not-allowed opacity-45 hover:border-hairline',
      )}
    >
      <span className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className={cn(
            'grid size-5 shrink-0 place-items-center rounded-full border transition-colors',
            selected ? 'border-mint' : 'border-hairline-2',
          )}
        >
          <span
            className={cn(
              'size-2.5 rounded-full transition-transform duration-200',
              selected ? 'scale-100 bg-mint' : 'scale-0 bg-transparent',
            )}
          />
        </span>
        <span className="font-display text-sm2 font-medium">
          <bdi>{variant.label}</bdi>
        </span>
        {variant.stock === 'low' ? (
          <span className="text-caption text-warn">كمية قليلة</span>
        ) : null}
        {soldOut ? <span className="text-caption text-danger">غير متوفّر</span> : null}
      </span>

      <span className="flex flex-col items-end leading-tight">
        <Syp
          value={sypFromUsd(variant.usd)}
          className={cn('font-display font-semibold', selected ? 'text-mint' : 'text-ink')}
        />
        <Usd value={variant.usd} className="text-caption text-ink-faint" />
      </span>
    </button>
  );
}
