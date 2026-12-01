import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { site } from '@/config/site';
import { buildGeneralMessage, waLink } from '@/lib/whatsapp';
import { ButtonAnchor, ButtonLink } from '@/components/ui/Button';
import { WhatsAppIcon } from '@/components/ui/Icons';

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-hairline">
      {/* الخلفية: شبكة شعرية + توهّج نعناعي واحد */}
      <div aria-hidden="true" className="absolute inset-0 grid-emerald opacity-60" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[420px]"
        style={{
          background:
            'radial-gradient(55% 70% at 50% -10%, rgb(60 240 176 / 0.16), transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg to-transparent"
      />

      <div className="container-page relative py-14 md:py-20">
        {/* النص */}
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
          <span className="inline-flex items-center gap-2 rounded-pill border border-mint/25 bg-mint-dim px-3 py-1.5 text-caption font-medium text-mint">
            <ShieldCheck className="size-4" aria-hidden="true" />
            وسيط شراء رقمي · سوريا
          </span>

          <h1 className="text-display font-bold leading-[1.15] md:text-[3.25rem]">
            ادفع بالليرة،
            <br />
            واشترِ من <span className="text-mint">العالم كلّه</span>
          </h1>

          <p className="max-w-xl text-body leading-relaxed text-ink-muted">
            خدماتك الرقمية, اشتراكاتك و ألعابك , كلها في موقع واحد - 
            ادفع بالليرة السورية و احصل على خدمات من جميع انحاء العالم بدون الحاجة لبطاقات ائتمانية او حسابات مصرفية
          </p>

          <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
            <ButtonLink to="/products" size="lg">
              تصفّح المنتجات
              <ArrowLeft className="size-5" aria-hidden="true" />
            </ButtonLink>
            <ButtonAnchor
              href={waLink(buildGeneralMessage(), site.whatsapp.primary)}
              variant="secondary"
              size="lg"
            >
              <WhatsAppIcon className="size-5 text-mint" />
              اسألنا على واتساب
            </ButtonAnchor>
          </div>


        </div>

      </div>
    </section>
  );
}

