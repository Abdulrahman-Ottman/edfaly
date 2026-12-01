import { Clock, KeyRound, RefreshCcw, Wallet } from 'lucide-react';
import { site } from '@/config/site';
import { getPaymentMethods } from '@/data/payments';

/**
 * شريط الثقة.
 *
 * كل عنصر هنا جوابٌ على سؤال يسأله العميل السوري قبل أن يدفع لأي بائع رقمي:
 * متى يصل؟ كيف أدفع؟ هل سيطلب حسابي؟ وماذا لو لم يعمل؟
 */
const items = () => [
  {
    Icon: Clock,
    title: site.trust.deliveryEta,
    body: 'تتحدد تفاصيل التسليم عند تأكيد الطلب',
  },
  {
    Icon: Wallet,
    title: `${getPaymentMethods().length} طرق دفع`,
    body: 'محافظ محلية، حوالات داخلية، تحويل بنكي، وUSDT',
  },
  {
    Icon: KeyRound,
    title: 'لا نطلب كلمة المرور',
    body: 'التعبئة برقم الـ ID وحده، ولا ندخل إلى حسابك أبداً',
  },
  {
    Icon: RefreshCcw,
    title: 'استبدال أو استرجاع',
    body: 'كود لا يعمل؟ نستبدله أو نعيد المبلغ كاملاً',
  },
];

export function TrustBar() {
  return (
    <section aria-label="ضمانات الخدمة" className="border-b border-hairline bg-bg-deep/40">
      <div className="container-page grid gap-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {items().map(({ Icon, title, body }) => (
          <div key={title} className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mint-dim">
              <Icon className="size-5 text-mint" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-0.5">
              <span className="font-display text-sm2 font-semibold text-ink">
                <bdi>{title}</bdi>
              </span>
              <span className="text-caption leading-relaxed text-ink-faint">{body}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
