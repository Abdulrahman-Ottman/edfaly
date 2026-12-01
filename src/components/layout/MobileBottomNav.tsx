import { NavLink } from 'react-router-dom';
import { MessageCircle, HelpCircle, Home, LayoutGrid } from 'lucide-react';
import { site } from '@/config/site';
import { buildGeneralMessage, waLink } from '@/lib/whatsapp';
import { cn } from '@/lib/cn';
import { WhatsAppIcon } from '@/components/ui/Icons';

const ITEMS = [
  { to: '/', label: 'الرئيسية', Icon: Home },
  { to: '/products', label: 'المنتجات', Icon: LayoutGrid },
  { to: '/contact', label: 'التواصل', Icon: MessageCircle },
  { to: '/faq', label: 'الأسئلة', Icon: HelpCircle },
] as const;

/**
 * شريط التنقّل السفلي العائم (موبايل فقط).
 *
 * معظم زوّار هذا الموقع على الهاتف، وزرّ واتساب هو الفعل الأهمّ في الموقع
 * كله — فيأخذ مركز الشريط بدل أن يكون رابطاً بين روابط.
 */
export function MobileBottomNav() {
  return (
    <nav
      aria-label="التنقّل السريع"
      className="fixed inset-x-0 bottom-0 z-50 px-3 pb-safe lg:hidden"
    >
      <div className="glass-strong mx-auto flex max-w-md items-center justify-between gap-1 rounded-card-lg px-2 py-2 shadow-2xl">
        {ITEMS.slice(0, 2).map((item) => (
          <NavItem key={item.to} {...item} />
        ))}

        <a
          href={waLink(buildGeneralMessage(), site.whatsapp.primary)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="راسلنا على واتساب"
          className={cn(
            'grid size-13 shrink-0 place-items-center rounded-pill bg-mint text-mint-ink',
            'shadow-[0_0_24px_rgb(60_240_176_/_0.35)] transition-transform duration-200 active:scale-95',
          )}
        >
          <WhatsAppIcon className="size-6" />
        </a>

        {ITEMS.slice(2).map((item) => (
          <NavItem key={item.to} {...item} />
        ))}
      </div>
    </nav>
  );
}

function NavItem({
  to,
  label,
  Icon,
}: {
  to: string;
  label: string;
  Icon: typeof Home;
}) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        cn(
          'flex min-w-0 flex-1 flex-col items-center gap-1 rounded-xl py-2 transition-colors duration-200',
          isActive ? 'text-mint' : 'text-ink-faint hover:text-ink-muted',
        )
      }
    >
      {({ isActive }) => (
        <>
          <Icon className="size-5" aria-hidden="true" />
          <span className="text-[0.6875rem] font-medium leading-none">{label}</span>
          <span
            aria-hidden="true"
            className={cn(
              'h-0.5 w-5 rounded-full transition-colors',
              isActive ? 'bg-mint' : 'bg-transparent',
            )}
          />
        </>
      )}
    </NavLink>
  );
}
