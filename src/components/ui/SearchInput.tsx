import { Search, X } from 'lucide-react';
import { cn } from '@/lib/cn';

export function SearchInput({
  value,
  onChange,
  placeholder = 'ابحث عن منتج…',
  className,
  autoFocus = false,
}: {
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  className?: string;
  autoFocus?: boolean;
}) {
  return (
    <div className={cn('relative', className)}>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-ink-faint"
      />
      <input
        type="search"
        value={value}
        autoFocus={autoFocus}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="البحث في المنتجات"
        className={cn(
          'h-12 w-full rounded-pill glass ps-12 pe-12 text-sm2 text-ink',
          'transition-colors duration-200 hover:border-hairline-2',
          'focus:border-mint/40 focus:outline-none focus-visible:outline-2 focus-visible:outline-mint',
          '[&::-webkit-search-cancel-button]:hidden',
        )}
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="مسح البحث"
          className="absolute end-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-pill text-ink-faint transition-colors hover:bg-glass-2 hover:text-ink"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
