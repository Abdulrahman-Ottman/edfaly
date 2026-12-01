import { Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/cn';

/** محدّد الكمية. أزرار 40px لتبقى قابلة للمس بإصبع واحد. */
export function Stepper({
  value,
  onChange,
  min = 1,
  max = 20,
  label = 'الكمية',
  className,
}: {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  label?: string;
  className?: string;
}) {
  const clamp = (next: number) => Math.min(max, Math.max(min, next));

  return (
    <div className={cn('inline-flex items-center gap-1 rounded-pill glass p-1', className)}>
      <button
        type="button"
        onClick={() => onChange(clamp(value - 1))}
        disabled={value <= min}
        aria-label={`إنقاص ${label}`}
        className="grid size-9 place-items-center rounded-pill text-ink-muted transition-colors hover:bg-glass-2 hover:text-ink disabled:opacity-40 disabled:hover:bg-transparent"
      >
        <Minus className="size-4" aria-hidden="true" />
      </button>

      <span
        aria-live="polite"
        aria-label={`${label}: ${value}`}
        className="min-w-9 text-center font-display text-sm2 font-semibold"
      >
        <bdi>{value}</bdi>
      </span>

      <button
        type="button"
        onClick={() => onChange(clamp(value + 1))}
        disabled={value >= max}
        aria-label={`زيادة ${label}`}
        className="grid size-9 place-items-center rounded-pill text-ink-muted transition-colors hover:bg-glass-2 hover:text-ink disabled:opacity-40 disabled:hover:bg-transparent"
      >
        <Plus className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
