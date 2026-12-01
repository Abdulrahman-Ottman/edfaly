import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

const BASE =
  'inline-flex items-center justify-center gap-2 font-display font-semibold rounded-pill ' +
  'transition-[background-color,border-color,color,transform] duration-200 ease-out-soft ' +
  'select-none active:translate-y-px disabled:opacity-50 disabled:pointer-events-none ' +
  'whitespace-nowrap';

/* انتباه: المساحة الدنيا للمس 44px — لا تصغّر الحجم md على الموبايل. */
const SIZES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-caption',
  md: 'h-11 px-5 text-sm2',
  lg: 'h-13 px-7 text-body',
};

const VARIANTS: Record<ButtonVariant, string> = {
  /* النعناعي = الفعل الأساسي الوحيد في كل مجموعة بصرية. */
  primary: 'bg-mint text-mint-ink hover:bg-mint-deep',
  secondary: 'glass text-ink hover:bg-glass-2 hover:border-hairline-2',
  ghost: 'text-ink-muted hover:text-ink hover:bg-glass',
  danger: 'bg-transparent border border-danger/40 text-danger hover:bg-danger/10',
};

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  /** يمدّد الزر ليأخذ العرض الكامل. */
  block?: boolean;
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', className, children, block, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      className={cn(BASE, SIZES[size], VARIANTS[variant], block && 'w-full', className)}
      {...rest}
    >
      {children}
    </button>
  );
});

/** رابط داخلي بشكل زر. */
export function ButtonLink({
  to,
  variant = 'primary',
  size = 'md',
  className,
  children,
  block,
  ...rest
}: CommonProps & { to: string } & Omit<React.ComponentProps<typeof Link>, 'to' | 'className'>) {
  return (
    <Link
      to={to}
      className={cn(BASE, SIZES[size], VARIANTS[variant], block && 'w-full', className)}
      {...rest}
    >
      {children}
    </Link>
  );
}

/** رابط خارجي بشكل زر (واتساب مثلاً). */
export function ButtonAnchor({
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
  block,
  ...rest
}: CommonProps & { href: string } & Omit<
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    'className' | 'href'
  >) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(BASE, SIZES[size], VARIANTS[variant], block && 'w-full', className)}
      {...rest}
    >
      {children}
    </a>
  );
}
