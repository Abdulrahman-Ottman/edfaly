import { HOW_STEPS } from '@/data/faq';
import { StepIcon } from '@/components/ui/Icons';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/cn';

/** أربع خطوات. الترقيم بأرقام غربية (0-9) كما في بقية الموقع. */
export function HowItWorks({ compact = false }: { compact?: boolean }) {
  return (
    <section className={cn('container-page', compact ? 'py-10' : 'py-16 md:py-20')}>
      {compact ? null : (
        <SectionHeading
          eyebrow="كيف يعمل"
          title="أربع خطوات بسيطة"
          subtitle="من اختيار المنتج إلى استلامه — كل خطوة واضحة مسبقاً، بما فيها ما نحتاجه منك."
          align="center"
        />
      )}

      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {HOW_STEPS.map((step, index) => (
          <li
            key={step.title}
            className="group relative flex flex-col gap-3 rounded-card glass p-5 transition-colors duration-200 hover:border-hairline-2"
          >
            <div className="flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-xl bg-mint-dim text-mint transition-colors group-hover:bg-mint group-hover:text-mint-ink">
                <StepIcon icon={step.icon} className="size-5" />
              </span>
              <span className="font-display text-h1 font-bold leading-none text-hairline-2">
                <bdi>{index + 1}</bdi>
              </span>
            </div>

            <h3 className="font-display text-h3">{step.title}</h3>
            <p className="text-caption leading-relaxed text-ink-muted">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
