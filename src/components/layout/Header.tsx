import { NavLink } from 'react-router-dom';
import { site } from '@/config/site';
import { useScrolled } from '@/lib/hooks';
import { getSupportStatus } from '@/lib/hours';
import { buildGeneralMessage, waLink } from '@/lib/whatsapp';
import { cn } from '@/lib/cn';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { Logo } from './Logo';
import { RateBadge } from './RateBadge';

export const NAV_LINKS = [
  { to: '/products', label: 'المنتجات' },
  { to: '/how-it-works', label: 'كيف يعمل' },
  { to: '/faq', label: 'الأسئلة' },
  { to: '/contact', label: 'تواصل معنا' },
] as const;

export function Header() {
  const scrolled = useScrolled();
  const status = getSupportStatus();

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300',
        scrolled
          ? 'glass-strong border-b border-hairline'
          : 'border-b border-transparent bg-bg/70 backdrop-blur-sm',
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4 md:h-18">
        <Logo />

        <nav aria-label="التنقّل الرئيسي" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'rounded-pill px-3.5 py-2 text-sm2 transition-colors duration-200',
                  isActive ? 'bg-mint-dim text-mint' : 'text-ink-muted hover:bg-glass hover:text-ink',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* الغلاف هو من يحمل صنف العرض، لا المكوّن نفسه: لو مرّرنا "hidden"
              إلى RateBadge لتعارض مع inline-flex في صنفه الأساسي، ويحسم
              التعارضَ ترتيبُ القواعد في ملف CSS لا ترتيبُ الأصناف. */}
          <span className="hidden xl:block">
            <RateBadge />
          </span>
          <span className="hidden md:block xl:hidden">
            <RateBadge compact />
          </span>

          <span
            className="hidden items-center gap-1.5 text-caption text-ink-faint md:inline-flex"
            title={status.detail}
          >
            <span
              aria-hidden="true"
              className={cn(
                'size-2 rounded-full',
                status.open ? 'bg-mint animate-pulse-soft' : 'bg-ink-faint',
              )}
            />
            {status.label}
          </span>


          <a
            href={waLink(buildGeneralMessage(), site.whatsapp.primary)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'hidden h-11 items-center gap-2 rounded-pill bg-mint px-4 text-sm2 md:inline-flex',
              'font-display font-semibold text-mint-ink transition-colors hover:bg-mint-deep',
            )}
          >
            <WhatsAppIcon className="size-5" />
            <span className="hidden sm:inline">راسلنا</span>
          </a>
        </div>
      </div>
    </header>
  );
}
