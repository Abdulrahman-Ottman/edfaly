import { Compass } from 'lucide-react';
import { useDocumentMeta } from '@/lib/meta';
import { NAV_LINKS } from '@/components/layout/Header';
import { ButtonLink } from '@/components/ui/Button';
import { Link } from 'react-router-dom';

export default function NotFound() {
  useDocumentMeta({
    title: 'الصفحة غير موجودة',
    description: 'لم نجد هذه الصفحة. تصفّح المنتجات أو تواصل معنا على واتساب.',
    path: '/404',
  });

  return (
    <section className="container-page flex flex-col items-center gap-6 py-24 text-center">
      <span className="grid size-16 place-items-center rounded-2xl bg-mint-dim">
        <Compass className="size-8 text-mint" aria-hidden="true" />
      </span>

      <div className="flex flex-col gap-2">
        <p className="font-display text-display font-bold text-mint">
          <bdi>404</bdi>
        </p>
        <h1 className="text-h1">هذه الصفحة غير موجودة</h1>
        <p className="mx-auto max-w-md text-sm2 leading-relaxed text-ink-muted">
          ربما تغيّر الرابط أو حُذفت الصفحة. يمكنك البدء من الكاتالوج، أو سؤالنا مباشرةً على
          واتساب عمّا تبحث عنه.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <ButtonLink to="/products" size="lg">
          تصفّح المنتجات
        </ButtonLink>
        <ButtonLink to="/" variant="secondary" size="lg">
          الصفحة الرئيسية
        </ButtonLink>
      </div>

      <nav aria-label="روابط سريعة" className="mt-4 flex flex-wrap justify-center gap-2">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="rounded-pill glass px-3.5 py-1.5 text-caption text-ink-muted transition-colors hover:text-mint"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </section>
  );
}
