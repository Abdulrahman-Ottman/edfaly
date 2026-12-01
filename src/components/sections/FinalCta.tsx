import { site } from '@/config/site';
import { buildGeneralMessage, formatPhone, waLink } from '@/lib/whatsapp';
import { ButtonAnchor, ButtonLink } from '@/components/ui/Button';
import { WhatsAppIcon } from '@/components/ui/Icons';

export function FinalCta() {
  const { primary, secondary } = site.whatsapp;

  return (
    <section className="container-page py-16 md:py-20">
      <div className="relative overflow-hidden rounded-card-lg border border-mint/20 bg-surface p-8 text-center md:p-14">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(70% 90% at 50% 0%, rgb(60 240 176 / 0.14), transparent 70%)',
          }}
        />
        <div aria-hidden="true" className="absolute inset-0 grid-emerald opacity-40" />

        <div className="relative flex flex-col items-center gap-6">
          <h2 className="max-w-2xl text-h1 text-balance-ar md:text-display">
            جاهز؟ أرسل طلبك الآن وسيكون بين يديك بعد دقائق
          </h2>
          <p className="max-w-xl text-sm2 leading-relaxed text-ink-muted">
            لا تسجيل، ولا نماذج طويلة. اختر المنتج أو راسلنا مباشرةً وسنتولّى الباقي.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonAnchor href={waLink(buildGeneralMessage(), primary)} size="lg">
              <WhatsAppIcon className="size-5" />
              اطلب عبر واتساب
            </ButtonAnchor>
            <ButtonLink to="/products" variant="secondary" size="lg">
              تصفّح المنتجات
            </ButtonLink>
          </div>

          <p className="text-caption text-ink-faint">
            الرقم الأول: <bdi>{formatPhone(primary)}</bdi>
            {secondary ? (
              <>
                {' · الرقم الثاني: '}
                <bdi>{formatPhone(secondary)}</bdi>
              </>
            ) : null}
          </p>
        </div>
      </div>
    </section>
  );
}
