import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** ترويسة قسم موحّدة: كلمة تمهيدية صغيرة + عنوان + سطر شارح. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'start',
  action,
  className,
  as: Tag = 'h2',
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'start' | 'center';
  /** زر أو رابط يظهر في الطرف المقابل (على الشاشات الكبيرة). */
  action?: ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}) {
  return (
    <div
      className={cn(
        'mb-8 flex flex-col gap-4 md:mb-10',
        action ? 'md:flex-row md:items-end md:justify-between' : '',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      <div className={cn('flex flex-col gap-2', align === 'center' && 'items-center')}>
        {eyebrow ? (
          <span className="flex items-center gap-2 text-caption font-medium text-mint">
            <span aria-hidden="true" className="h-px w-5 bg-mint/40" />
            {eyebrow}
          </span>
        ) : null}
        <Tag className={cn('text-h2 md:text-h1', align === 'center' && 'text-balance-ar')}>
          {title}
        </Tag>
        {subtitle ? (
          <p className={cn('max-w-2xl text-sm2 text-ink-muted', align === 'center' && 'mx-auto')}>
            {subtitle}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
