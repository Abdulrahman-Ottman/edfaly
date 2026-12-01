import { useId, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';

/**
 * عنصر قابل للفتح والطي، يعمل بلوحة المفاتيح كما يعمل بالفأرة.
 * الحركة بـ grid-template-rows (0fr → 1fr) لتفادي تثبيت ارتفاع ثابت.
 */
export function AccordionItem({
  question,
  children,
  defaultOpen = false,
  className,
}: {
  question: string;
  children: ReactNode;
  defaultOpen?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const panelId = `${id}-panel`;
  const buttonId = `${id}-button`;

  return (
    <div
      className={cn(
        'glass overflow-hidden rounded-card transition-colors duration-200',
        open && 'border-hairline-2 bg-glass-2',
        className,
      )}
    >
      <button
        type="button"
        id={buttonId}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start"
      >
        <span className="font-display text-sm2 font-semibold text-ink md:text-body">
          {question}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            'size-5 shrink-0 text-mint transition-transform duration-300 ease-out-soft',
            open && 'rotate-180',
          )}
        />
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={cn(
          'grid transition-[grid-template-rows] duration-300 ease-out-soft',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5 text-sm2 leading-relaxed text-ink-muted">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function Accordion({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('flex flex-col gap-3', className)}>{children}</div>;
}
