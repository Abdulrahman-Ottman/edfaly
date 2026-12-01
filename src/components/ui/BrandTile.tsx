import { asset } from '@/lib/asset';
import { useState } from 'react';
import { cn } from '@/lib/cn';
import type { Product } from '@/data/types';
import { getCategoryById } from '@/lib/catalog';
import { CategoryIcon } from './Icons';

/**
 * بطاقة المنتج البصرية.
 *
 * لا نُحزّم شعارات الشركات (علامات تجارية مملوكة لأصحابها، ولا يجوز شحنها مع
 * الموقع). البديل ليس فراغاً: نرسم بلاطة هندسية بتدرّج مشتقّ من اسم المنتج
 * نفسه — فتبدو مقصودة ومتّسقة، وتبقى مختلفة لكل منتج.
 *
 * إذا أردت الشعار الحقيقي: ضع الملف في public/brands/steam.svg ثم أضف
 * "logo": "/brands/steam.svg" إلى المنتج في products.json.
 */

/** تجزئة ثابتة: نفس الاسم ينتج نفس الألوان في كل مرة. */
function hashString(value: string): number {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }
  return Math.abs(hash);
}

function monogram(product: Product): string {
  const source = product.nameEn?.trim() || product.name.trim();
  const words = source.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0]?.[0] ?? ''}${words[1]?.[0] ?? ''}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export function BrandTile({
  product,
  className,
  size = 'md',
}: {
  product: Product;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const [failedLogo, setFailedLogo] = useState<string | undefined>();
  const imageSource = asset(product.iconImage ?? product.logo);
  const category = getCategoryById(product.category);
  const hash = hashString(product.slug);
  /* نبقي التدرّج في نطاق الأخضر-المزرق-البنفسجي ليتناغم مع هوية الموقع. */
  const hue = 120 + (hash % 160);
  const hue2 = hue + 40;

  const sizes = {
    sm: 'size-11 rounded-xl text-caption',
    md: 'size-14 rounded-2xl text-sm2',
    lg: 'size-20 rounded-2xl text-h3',
  } as const;

  if (imageSource && imageSource !== failedLogo) {
    return (
      <div
        className={cn(
          'grid shrink-0 place-items-center overflow-hidden border border-hairline bg-surface-2',
          sizes[size],
          className,
        )}
      >
        <img
          src={imageSource}
          onError={() => setFailedLogo(imageSource)}
          alt=""
          loading="lazy"
          decoding="async"
          className="size-full object-contain p-2"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative grid shrink-0 place-items-center overflow-hidden border border-hairline',
        sizes[size],
        className,
      )}
      style={{
        backgroundImage: `linear-gradient(145deg, hsl(${hue} 55% 22%), hsl(${hue2} 45% 13%))`,
      }}
    >
      <span
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 30% 20%, white 0.5px, transparent 1px), radial-gradient(circle at 70% 60%, white 0.5px, transparent 1px)',
          backgroundSize: '12px 12px',
        }}
      />
      <span className="relative flex flex-col items-center gap-0.5 font-display font-semibold text-ink/90">
        {category ? (
          <CategoryIcon
            icon={category.icon}
            className={cn('text-mint/70', size === 'lg' ? 'size-6' : 'size-4')}
          />
        ) : null}
        <bdi className="tracking-wide">{monogram(product)}</bdi>
      </span>
    </div>
  );
}
