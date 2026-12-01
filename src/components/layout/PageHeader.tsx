import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface Crumb {
  label: string;
  to?: string;
}

/** ترويسة الصفحات الداخلية: مسار التنقّل + عنوان + سطر شارح. */
export function PageHeader({
  title,
  subtitle,
  crumbs = [],
  children,
  className,
}: {
  title: string;
  subtitle?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('relative overflow-hidden border-b border-hairline', className)}>
      <div aria-hidden="true" className="absolute inset-0 grid-emerald opacity-40" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-48"
        style={{
          background: 'radial-gradient(50% 100% at 50% 0%, rgb(60 240 176 / 0.10), transparent 70%)',
        }}
      />

      <div className="container-page relative py-10 md:py-14">
        {crumbs.length > 0 ? (
          <nav aria-label="مسار التنقّل" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1 text-caption text-ink-faint">
              {crumbs.map((crumb, index) => (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-1">
                  {index > 0 ? (
                    <ChevronLeft className="size-3.5 shrink-0" aria-hidden="true" />
                  ) : null}
                  {crumb.to ? (
                    <Link to={crumb.to} className="transition-colors hover:text-mint">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-ink-muted">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <h1 className="text-h1 md:text-display">{title}</h1>
        {subtitle ? (
          <p className="mt-3 max-w-2xl text-sm2 leading-relaxed text-ink-muted md:text-body">
            {subtitle}
          </p>
        ) : null}

        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    </div>
  );
}
