import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/cn';

/**
 * السطح الزجاجي الأساسي: تعبئة شبه شفافة + حدّ شعري + ضبابية.
 * العمق يأتي من الحدّ الشعري لا من ظلّ ثقيل — هذا ما يجعل التصميم هادئاً.
 */
export function GlassCard({
  as: Tag = 'div',
  className,
  children,
  interactive = false,
  padded = true,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  /** يضيف تأثير مرور المؤشّر (للبطاقات القابلة للنقر). */
  interactive?: boolean;
  padded?: boolean;
}) {
  return (
    <Tag
      className={cn(
        'glass rounded-card',
        padded && 'p-5',
        interactive &&
          'transition-[border-color,background-color,transform] duration-200 ease-out-soft ' +
            'hover:border-hairline-2 hover:bg-glass-2 hover:-translate-y-0.5',
        className,
      )}
    >
      {children}
    </Tag>
  );
}
