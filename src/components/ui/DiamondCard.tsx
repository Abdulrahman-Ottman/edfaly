import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';
import type { Category } from '@/data/types';
import { CategoryIcon } from './Icons';

/**
 * بطاقة الماسة: مربّع مُدار 45° ومحتواه مُدار عكسياً.
 *
 * عنصر الهوية المميّز، ولذلك يُستخدم في مكان واحد فقط (اختصارات الفئات في
 * الصفحة الرئيسية). عند مرور المؤشّر تستقيم الماسة إلى 0° — حركة واحدة
 * واضحة تكفي، فلا نضيف توهّجاً فوقها.
 */
export function DiamondCard({
  category,
  count,
  className,
}: {
  category: Category;
  count: number;
  className?: string;
}) {
  return (
    <Link
      to={`/products?cat=${category.id}`}
      className={cn('group flex flex-col items-center gap-3 text-center', className)}
    >
      <span className="grid h-32 w-32 place-items-center">
        <span
          className={cn(
            'glass grid size-22 rotate-45 place-items-center rounded-2xl',
            'transition-[transform,border-color,background-color] duration-300 ease-out-soft',
            'group-hover:rotate-0 group-hover:border-mint/40 group-hover:bg-mint-dim',
            'group-focus-visible:rotate-0 group-focus-visible:border-mint/40',
          )}
        >
          <CategoryIcon
            icon={category.icon}
            className="size-7 -rotate-45 text-mint transition-transform duration-300 ease-out-soft group-hover:rotate-0"
          />
        </span>
      </span>

      <span className="flex flex-col gap-1">
        <span className="font-display text-sm2 font-semibold text-ink transition-colors group-hover:text-mint">
          {category.name}
        </span>
        <span className="text-caption text-ink-faint">
          <bdi>{count}</bdi> منتج
        </span>
      </span>
    </Link>
  );
}
