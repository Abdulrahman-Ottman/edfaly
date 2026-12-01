import { CheckCircle2, ShieldAlert } from 'lucide-react';
import { useDocumentMeta } from '@/lib/meta';
import { PageHeader } from '@/components/layout/PageHeader';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { PaymentStrip } from '@/components/sections/PaymentStrip';
import { FinalCta } from '@/components/sections/FinalCta';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';

const WHAT_WE_NEED = [
  {
    title: 'بطاقات الأكواد',
    body: 'لا نحتاج شيئاً من حسابك. نرسل لك الكود، وتفعّله أنت بنفسك في المتجر.',
    icon: CheckCircle2,
  },
  {
    title: 'تعبئة الألعاب',
    body: 'رقم الـ ID الخاص بك في اللعبة (ومعه رقم السيرفر في بعض الألعاب). هذا كل شيء.',
    icon: CheckCircle2,
  },
  {
    title: 'مقاعد الفرق',
    body: 'بريدك الإلكتروني فقط، لنرسل إليه دعوة الفريق الرسمية وتقبلها أنت.',
    icon: CheckCircle2,
  },
  {
    title: 'اشتراكات الأدوات الرقمية',
    body: 'سيتم طلب التفاصيل منك عند التواصل معنا , بحسب الأداة الرقمية التي اخترتها.',
    icon: CheckCircle2,
  },
];

export default function HowItWorksPage() {

  useDocumentMeta({
    title: 'كيف نعمل',
    description:
      'من اختيار المنتج إلى استلامه: أربع خطوات واضحة، وما نحتاجه منك، وأزمنة التسليم، وماذا يحدث إن حصل خطأ.',
    path: '/how-it-works',
  });

  return (
    <>
      <PageHeader
        title="كيف يعمل ادفعلي"
        subtitle="نحن وسيط شراء: ندفع عنك في المتاجر العالمية، وتدفع لنا بالليرة محلياً. وهذه كل تفاصيل العملية قبل أن تبدأ."
        crumbs={[{ label: 'الرئيسية', to: '/' }, { label: 'كيف يعمل' }]}
      />

      <HowItWorks compact />

      {/* ما نحتاجه منك */}
      <section className="container-page py-14">
        <SectionHeading
          eyebrow="الشفافية"
          title="ما نحتاجه منك "
        />

        <div className="grid gap-4 lg:grid-cols-3">
          {WHAT_WE_NEED.map((item) => (
            <GlassCard key={item.title} className="flex flex-col gap-2">
              <span className="flex items-center gap-2 font-display text-sm2 font-semibold">
                <item.icon className="size-5 text-mint" aria-hidden="true" />
                {item.title}
              </span>
              <p className="text-caption leading-relaxed text-ink-muted">{item.body}</p>
            </GlassCard>
          ))}
        </div>

      
      </section>

    

      {/* ماذا لو حدث خطأ */}
      <section className="container-page py-14">
        <SectionHeading
          eyebrow="الضمان"
          title="وإن حدث خطأ؟"
          subtitle="لا شيء يبني الثقة مثل معرفة ما يحدث في أسوأ الحالات."
        />

        <div className="grid gap-4 md:grid-cols-2">
             <GlassCard className="flex gap-3">
            <ShieldAlert className="mt-0.5 size-5 shrink-0 text-mint" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <span className="font-display text-sm2 font-semibold">حظر الحساب بسبب  خطأ في طريقة الدفع</span>
              <p className="text-caption leading-relaxed text-ink-muted">
                في حال حظر حسابك بسبب خطأ منّا في طريقة الدفع، نعيد لك المبلغ كاملاً،أو نقوم بانشاء حساب جديد لك ونفعّل المنتج فيه.
              </p>
            </div>
          </GlassCard>

          <GlassCard className="flex gap-3">
            <ShieldAlert className="mt-0.5 size-5 shrink-0 text-mint" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <span className="font-display text-sm2 font-semibold">الكود لا يعمل</span>
              <p className="text-caption leading-relaxed text-ink-muted">
                أرسل رقم الطلب وصورة رسالة الخطأ خلال 48 ساعة. نستبدل الكود فوراً، أو نعيد كامل
                المبلغ بالطريقة نفسها التي دفعت بها.
              </p>
            </div>
          </GlassCard>

          <GlassCard className="flex gap-3">
            <ShieldAlert className="mt-0.5 size-5 shrink-0 text-mint" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <span className="font-display text-sm2 font-semibold">الطلب تأخّر</span>
              <p className="text-caption leading-relaxed text-ink-muted">
                إن تجاوز الطلب مدّته المعلنة بلا سبب واضح منّا، يحقّ لك إلغاؤه واستعادة مبلغك
                كاملاً.
              </p>
            </div>
          </GlassCard>

          <GlassCard className="flex gap-3">
            <ShieldAlert className="mt-0.5 size-5 shrink-0 text-warn" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <span className="font-display text-sm2 font-semibold">حظر الحساب بسبب اساءة الاستخدام</span>
              <p className="text-caption leading-relaxed text-ink-muted">
               نحن غير مسؤولين نهائيا عن اي حساب يتم حظره بسبب اساءة استخدامه من قبل الزبون , و لا يمكننا استرجاع المبلغ في هذه الحالة. يرجى الالتزام بشروط استخدام الخدمة.
              </p>
            </div>
          </GlassCard>

          <GlassCard className="flex gap-3">
            <ShieldAlert className="mt-0.5 size-5 shrink-0 text-warn" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <span className="font-display text-sm2 font-semibold">أرسلت رقم ID خاطئاً</span>
              <p className="text-caption leading-relaxed text-ink-muted">
                التعبئة لحساب خاطئ لا يمكن التراجع عنها بعد تنفيذها — ولهذا نطلب تأكيد الرقم قبل
                البدء. راجعه مرّتين من داخل اللعبة.
              </p>
            </div>
          </GlassCard>

          <GlassCard className="flex gap-3">
            <ShieldAlert className="mt-0.5 size-5 shrink-0 text-warn" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <span className="font-display text-sm2 font-semibold">
                بطاقة كود بمنطقة مختلفة عن حسابك
              </span>
              <p className="text-caption leading-relaxed text-ink-muted">
                البطاقة لا تعمل إلا على حساب بالمنطقة نفسها، وهذا مكتوب على صفحة كل منتج. إن
                اشتريتها بعد التنبيه فلا يشملها الضمان — فاسألنا إن لم تكن متأكّداً.
              </p>
            </div>
          </GlassCard>
        </div>
      </section>

      <PaymentStrip />
      <FinalCta />
    </>
  );
}
