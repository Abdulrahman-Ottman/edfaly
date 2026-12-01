import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useCopy } from '@/lib/hooks';

/** زر نسخ صغير مع تأكيد بصري. */
export function CopyButton({
  value,
  label = 'نسخ',
  className,
}: {
  value: string;
  label?: string;
  className?: string;
}) {
  const { copied, copy } = useCopy();

  return (
    <button
      type="button"
      onClick={() => void copy(value)}
      className={cn(
        'inline-flex h-10 items-center gap-2 rounded-pill px-3.5 text-caption font-medium',
        'transition-colors duration-200',
        copied ? 'bg-mint-dim text-mint' : 'glass text-ink-muted hover:text-ink',
        className,
      )}
    >
      {copied ? (
        <Check className="size-4" aria-hidden="true" />
      ) : (
        <Copy className="size-4" aria-hidden="true" />
      )}
      <span>{copied ? 'تم النسخ' : label}</span>
    </button>
  );
}

/**
 * حقل بيانات قابل للنسخ (رقم محفظة، عنوان USDT).
 * القيمة دائماً في bdi بالاتجاه اللاتيني كي لا تتبدّل أرقامها بصرياً.
 */
export function CopyField({
  label,
  value,
  hint,
  className,
}: {
  label: string;
  value: string;
  hint?: string;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <span className="text-caption text-ink-faint">{label}</span>
      <div className="flex items-center gap-2 rounded-xl border border-hairline bg-bg-deep/60 p-2 ps-3.5">
        <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-sans text-sm2 text-ink no-scrollbar">
          <bdi>{value}</bdi>
        </code>
        <CopyButton value={value} className="shrink-0" />
      </div>
      {hint ? <span className="text-caption text-ink-faint">{hint}</span> : null}
    </div>
  );
}
