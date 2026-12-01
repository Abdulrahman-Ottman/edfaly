import {
  Gamepad2,
  Gift,
  HandCoins,
  Landmark,
  MessageCircle,
  Package,
  Palette,
  Phone,
  Play,
  Search,
  Wallet,
  Zap,
  Coins,
  type LucideIcon,
} from 'lucide-react';
import type { Category, HowStep, PaymentMethod } from '@/data/types';
import { cn } from '@/lib/cn';

/* أيقونة واتساب — ليست في lucide، فنرسمها مباشرةً. */
export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn('size-5', className)}
    >
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.54-3.69 8.24-8.23 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.4-.12-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.06-.39-2.02-1.25-.75-.66-1.25-1.48-1.4-1.73-.14-.25-.01-.39.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.23-.16-.48-.28z" />
    </svg>
  );
}

const CATEGORY_ICONS: Record<Category['icon'], LucideIcon> = {
  gamepad: Gamepad2,
  zap: Zap,
  gift: Gift,
  play: Play,
  palette: Palette,
};

export function CategoryIcon({
  icon,
  className,
}: {
  icon: Category['icon'];
  className?: string;
}) {
  const Icon = CATEGORY_ICONS[icon] ?? Gift;
  return <Icon className={cn('size-5', className)} aria-hidden="true" />;
}

const PAYMENT_ICONS: Record<PaymentMethod['icon'], LucideIcon> = {
  wallet: Wallet,
  phone: Phone,
  bank: Landmark,
  'hand-coins': HandCoins,
  coins: Coins,
};

export function PaymentIcon({
  icon,
  className,
}: {
  icon: PaymentMethod['icon'];
  className?: string;
}) {
  const Icon = PAYMENT_ICONS[icon] ?? Wallet;
  return <Icon className={cn('size-5', className)} aria-hidden="true" />;
}

const STEP_ICONS: Record<HowStep['icon'], LucideIcon> = {
  search: Search,
  message: MessageCircle,
  wallet: Wallet,
  package: Package,
};

export function StepIcon({ icon, className }: { icon: HowStep['icon']; className?: string }) {
  const Icon = STEP_ICONS[icon] ?? Search;
  return <Icon className={cn('size-5', className)} aria-hidden="true" />;
}
