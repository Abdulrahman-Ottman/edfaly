import { useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useFocusTrap, useLockBodyScroll } from '@/lib/hooks';

/**
 * لوحة منبسطة من الجانب.
 *
 * تفاصيل الوصول التي لا يصحّ إغفالها: حصر التركيز داخل اللوحة، الإغلاق بـ
 * Escape، منع تمرير الصفحة خلفها، وإعادة التركيز إلى الزر الذي فتحها.
 * كلها في useFocusTrap و useLockBodyScroll.
 */
export function Drawer({
  open,
  onClose,
  title,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  useLockBodyScroll(open);
  useFocusTrap(open, panelRef, onClose);

  return (
    <div
      className={cn('fixed inset-0 z-[60]', !open && 'pointer-events-none')}
      aria-hidden={!open}
    >
      {/* الخلفية المعتمة */}
      <div
        onClick={onClose}
        className={cn(
          'absolute inset-0 bg-bg-deep/80 backdrop-blur-sm transition-opacity duration-300',
          open ? 'opacity-100' : 'opacity-0',
        )}
      />

      {/* اللوحة */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal={open}
        aria-label={title}
        className={cn(
          'absolute inset-y-0 end-0 flex w-full max-w-md flex-col',
          'border-s border-hairline bg-surface shadow-2xl',
          'transition-transform duration-300 ease-out-soft',
          open ? 'translate-x-0' : 'ltr:translate-x-full rtl:-translate-x-full',
        )}
      >
        <header className="flex items-center justify-between gap-4 border-b border-hairline px-5 py-4">
          <h2 className="font-display text-h3">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="grid size-10 place-items-center rounded-pill text-ink-muted transition-colors hover:bg-glass hover:text-ink"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4">{children}</div>

        {footer ? (
          <footer className="border-t border-hairline bg-bg-deep/60 px-5 py-4 pb-safe">
            {footer}
          </footer>
        ) : null}
      </div>
    </div>
  );
}
