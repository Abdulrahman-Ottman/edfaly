import { Banknote } from 'lucide-react';
import { useCatalogData } from '@/lib/admin-store';
import { formatDateShort, formatRate } from '@/lib/money';
import { cn } from '@/lib/cn';

/**
 * سعر الصرف المعتمد + تاريخ تحديثه.
 *
 * التاريخ ليس تفصيلاً جمالياً: العميل يقارن سعرنا بسعر السوق اليوم، ورقمٌ
 * بلا تاريخ يبدو كأنه مخفيّ الحقيقة. إظهار التاريخ يحوّل السعر من ادّعاء
 * إلى معلومة قابلة للتحقّق.
 */
export function RateBadge({ className, compact = false }: { className?: string; compact?: boolean }) {
  const { rate } = useCatalogData();
  if (rate.usdToSyp <= 0) return null;
  return (
    <span
      title={rate.note}
      className={cn(
        'inline-flex items-center gap-2 rounded-pill glass px-3 py-1.5 text-caption',
        className,
      )}
    >
      <Banknote className="size-3.5 text-mint" aria-hidden="true" />
      <span className="text-ink-muted">
        <bdi className="font-semibold text-ink">{formatRate()}</bdi>
      </span>
      {compact ? null : (
        <span className="text-ink-faint">
          · محدّث <bdi>{formatDateShort(rate.updatedAt)}</bdi>
        </span>
      )}
    </span>
  );
}
