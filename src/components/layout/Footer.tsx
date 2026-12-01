import { Link } from 'react-router-dom';
import { Clock, Instagram, Send } from 'lucide-react';
import { site } from '@/config/site';
import { getSupportStatus } from '@/lib/hours';
import { buildGeneralMessage, formatPhone, waLink } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { Logo } from './Logo';
import { RateBadge } from './RateBadge';

const SITE_LINKS = [
  { to: '/products', label: 'كل المنتجات' },
  { to: '/how-it-works', label: 'كيف يعمل ادفعلي' },
];

const HELP_LINKS = [
  { to: '/faq', label: 'الأسئلة الشائعة' },
  { to: '/contact', label: 'تواصل معنا' },
];

export function Footer() {
  const status = getSupportStatus();
  const { primary, secondary } = site.whatsapp;

  return (
    <footer className="mt-20 border-t border-hairline bg-bg-deep">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* العلامة */}
        <div className="flex flex-col gap-4 lg:col-span-1">
          <Logo withTagline />
          <p className="max-w-sm text-caption leading-relaxed text-ink-muted">
            {site.brand.pitch}
          </p>
          <RateBadge className="self-start" />
        </div>

        {/* روابط الموقع */}
        <nav aria-label="روابط الموقع" className="flex flex-col gap-3">
          <h2 className="font-display text-sm2 font-semibold text-ink">الموقع</h2>
          <ul className="flex flex-col gap-2">
            {SITE_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-caption text-ink-muted transition-colors hover:text-mint"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* المساعدة */}
        <nav aria-label="روابط المساعدة" className="flex flex-col gap-3">
          <h2 className="font-display text-sm2 font-semibold text-ink">المساعدة</h2>
          <ul className="flex flex-col gap-2">
            {HELP_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-caption text-ink-muted transition-colors hover:text-mint"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* التواصل */}
        <div className="flex flex-col gap-3">
          <h2 className="font-display text-sm2 font-semibold text-ink">تواصل معنا</h2>

          <a
            href={waLink(buildGeneralMessage(), primary)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-caption text-ink-muted transition-colors hover:text-mint"
          >
            <WhatsAppIcon className="size-4 text-mint" />
            <span>الرقم الأول</span>
            <bdi>{formatPhone(primary)}</bdi>
          </a>

          {secondary ? (
            <a
              href={waLink(buildGeneralMessage(), secondary)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-caption text-ink-muted transition-colors hover:text-mint"
            >
              <WhatsAppIcon className="size-4 text-mint" />
              <span>الرقم الثاني</span>
              <bdi>{formatPhone(secondary)}</bdi>
            </a>
          ) : null}

          <span className="inline-flex items-center gap-2 text-caption text-ink-faint">
            <Clock className="size-4" aria-hidden="true" />
            {status.open ? status.detail : status.label}
          </span>

          {site.social.telegram || site.social.instagram ? (
            <div className="mt-1 flex items-center gap-2">
              {site.social.telegram ? (
                <a
                  href={`https://t.me/${site.social.telegram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="تيليغرام"
                  className="grid size-9 place-items-center rounded-pill glass text-ink-muted transition-colors hover:text-mint"
                >
                  <Send className="size-4" aria-hidden="true" />
                </a>
              ) : null}
              {site.social.instagram ? (
                <a
                  href={`https://instagram.com/${site.social.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="إنستغرام"
                  className="grid size-9 place-items-center rounded-pill glass text-ink-muted transition-colors hover:text-mint"
                >
                  <Instagram className="size-4" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      {/* حقوق + تنبيه العلامات التجارية */}
      <div className="container-page border-t border-hairline py-6">
        <div className="flex flex-col gap-3 text-caption leading-relaxed text-ink-faint md:flex-row md:items-center md:justify-between">
          <p>
            © <bdi>{new Date().getFullYear()}</bdi> {site.brand.name}. جميع الحقوق محفوظة.
          </p>
          <p className="max-w-2xl">
            {site.brand.name} وسيط شراء مستقل، وليس وكيلاً معتمداً لأي من المنصّات المذكورة.
            الأسماء والعلامات التجارية ملك أصحابها وتُستخدم للدلالة على المنتج فقط.
          </p>
        </div>
      </div>
    </footer>
  );
}
