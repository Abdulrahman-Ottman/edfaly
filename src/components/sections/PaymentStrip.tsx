import { useCatalogData } from '@/lib/admin-store';
import { PaymentIcon } from '@/components/ui/Icons';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';

export function PaymentStrip() {
  const { paymentMethods = [] } = useCatalogData();
  return (
    <section id="payment-methods" className="border-y border-hairline bg-bg-deep/40 py-16 md:py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow="الدفع"
          title="ادفع بالطريقة التي تملكها"
          subtitle="تختار الطريقة في المحادثة، فنرسل لك بياناتها ونؤكّد الاستلام قبل التنفيذ."
        />

        {!paymentMethods.length && <p className="text-center text-sm2 text-ink-muted">للاستفسار عن طرق الدفع المتاحة، تواصل معنا.</p>}
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {paymentMethods.map((method) => (
            <li
              key={method.id}
              className="flex items-start gap-3 rounded-card glass p-4 transition-colors duration-200 hover:border-hairline-2"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mint-dim">
                <PaymentIcon icon={method.icon} className="size-5 text-mint" />
              </span>
              <div className="flex flex-col gap-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-sm2 font-semibold">{method.name}</span>
                  {method.recommended ? <Badge tone="mint">الأسرع</Badge> : null}
                </span>
                <span className="text-caption leading-relaxed text-ink-faint">
                  {method.tagline}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
