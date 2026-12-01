import { cn } from '@/lib/cn';
import { SYP_LABEL, hasExchangeRate, formatSypAmount, formatUsd, sypFromUsd } from '@/lib/money';

/**
 * عرض المبالغ.
 *
 * تفصيل ثنائي الاتجاه مهم: نعزل الرقم وحده داخل <bdi> ونترك «ل.س» تتدفّق مع
 * اتجاه الصفحة. النتيجة هي الترتيب العربي الطبيعي الذي تعرضه المتاجر العربية
 * (العملة يسار الرقم)، مع ضمان ألا تنقلب خانات الرقم نفسه أبداً.
 * أما الدولار فيبقى معزولاً كاملاً (11.50$) لأنه رمز لاتيني.
 */
export function Syp({ value, className }: { value: number; className?: string }) {
  if (!hasExchangeRate()) return null;
  return (
    <span className={className}>
      <bdi>{formatSypAmount(value)}</bdi> {SYP_LABEL}
    </span>
  );
}

export function Usd({ value, className }: { value: number; className?: string }) {
  return <bdi className={className}>{formatUsd(value)}</bdi>;
}

/**
 * السعر بالعملتين: الليرة أولاً وبالنعناعي لأنها العملة التي يدفع بها العميل،
 * والدولار تحتها بلون هادئ لأنه المرجع الثابت الذي لا يتغيّر بتغيّر الصرف.
 */
export function Price({
  usd,
  size = 'md',
  prefix,
  className,
}: {
  usd: number;
  size?: 'sm' | 'md' | 'lg';
  /** «يبدأ من» مثلاً. */
  prefix?: string;
  className?: string;
}) {
  const sypSize =
    size === 'lg' ? 'text-h1' : size === 'md' ? 'text-h3' : 'text-sm2 font-semibold';
  const usdSize = size === 'lg' ? 'text-sm2' : 'text-caption';

  return (
    <div className={cn('flex flex-col gap-0.5', className)}>
      {prefix ? <span className="text-caption text-ink-faint">{prefix}</span> : null}
      <Syp
        value={sypFromUsd(usd)}
        className={cn('font-display font-semibold leading-tight text-mint', sypSize)}
      />
      <Usd value={usd} className={cn(hasExchangeRate() ? 'text-ink-faint' : 'font-display font-semibold text-mint', hasExchangeRate() ? usdSize : sypSize)} />
    </div>
  );
}

/** سطر سعر مضغوط للاستخدام داخل السلّة وقوائم الملخّص. */
export function PriceInline({ usd, className }: { usd: number; className?: string }) {
  return (
    <span className={cn('flex items-baseline gap-2', className)}>
      <Syp value={sypFromUsd(usd)} className="font-display font-semibold text-mint" />
      <Usd value={usd} className="text-caption text-ink-faint" />
    </span>
  );
}

/** عمود سعر محاذى إلى نهاية السطر (السلّة، صندوق الطلب). */
export function PriceStack({
  usd,
  sypClassName,
  className,
}: {
  usd: number;
  sypClassName?: string;
  className?: string;
}) {
  return (
    <span className={cn('flex flex-col items-end leading-tight', className)}>
      <Syp
        value={sypFromUsd(usd)}
        className={cn('font-display font-semibold text-mint', sypClassName)}
      />
      <Usd value={usd} className="text-caption text-ink-faint" />
    </span>
  );
}
