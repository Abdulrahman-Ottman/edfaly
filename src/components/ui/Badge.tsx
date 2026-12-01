import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { ProductBadge, StockState } from '@/data/types';

type Tone = 'mint' | 'neutral' | 'warn' | 'danger' | 'info';

const TONES: Record<Tone, string> = {
  mint: 'bg-mint-dim text-mint border-mint/25',
  neutral: 'bg-glass text-ink-muted border-hairline',
  warn: 'bg-warn/12 text-warn border-warn/25',
  danger: 'bg-danger/12 text-danger border-danger/25',
  info: 'bg-info/12 text-info border-info/25',
};

export function Badge({
  tone = 'neutral',
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-pill border px-2.5 py-0.5 text-caption font-medium',
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

const PRODUCT_BADGES: Record<ProductBadge, { label: string; tone: Tone }> = {
  bestseller: { label: 'الأكثر طلباً', tone: 'mint' },
  new: { label: 'جديد', tone: 'info' },
  limited: { label: 'كمية محدودة', tone: 'warn' },
};

export function ProductBadgeChip({ badge }: { badge: ProductBadge }) {
  const config = PRODUCT_BADGES[badge];
  if (!config) return null;
  return <Badge tone={config.tone}>{config.label}</Badge>;
}

const STOCK_LABELS: Record<StockState, { label: string; tone: Tone } | null> = {
  in: null, // المتوفّر لا يحتاج وسماً — الصمت هو الحالة الطبيعية.
  low: { label: 'كمية قليلة', tone: 'warn' },
  out: { label: 'غير متوفّر', tone: 'danger' },
};

export function StockChip({ stock }: { stock?: StockState }) {
  if (!stock) return null;
  const config = STOCK_LABELS[stock];
  if (!config) return null;
  return <Badge tone={config.tone}>{config.label}</Badge>;
}
