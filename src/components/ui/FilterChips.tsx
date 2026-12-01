import { cn } from '@/lib/cn';

export interface ChipOption {
  id: string;
  label: string;
  count?: number;
}

/**
 * شريط فئات أفقي. على الموبايل يُمرَّر أفقياً بدل أن يتكسّر إلى أسطر —
 * وهو المكان الذي يبدأ منه معظم الزوار تصفّحهم.
 */
export function FilterChips({
  options,
  value,
  onChange,
  className,
  ariaLabel = 'تصفية حسب الفئة',
}: {
  options: ChipOption[];
  value: string | null;
  onChange: (next: string | null) => void;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn('-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 no-scrollbar', className)}
    >
      {options.map((option) => {
        const active = option.id === '' ? value === null : value === option.id;
        return (
          <button
            key={option.id || 'all'}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.id === '' ? null : option.id)}
            className={cn(
              'inline-flex h-10 shrink-0 items-center gap-2 rounded-pill px-4 text-caption font-medium',
              'transition-colors duration-200',
              active
                ? 'border border-mint/40 bg-mint-dim text-mint'
                : 'glass text-ink-muted hover:text-ink',
            )}
          >
            <span>{option.label}</span>
            {typeof option.count === 'number' ? (
              <span className={cn('text-caption', active ? 'text-mint/70' : 'text-ink-faint')}>
                <bdi>{option.count}</bdi>
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
