import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/data/faq';
import { SectionHeading } from '@/components/ui/SectionHeading';

/**
 * آراء العملاء.
 *
 * لا يُعرض القسم إطلاقاً ما لم تُضف آراءً حقيقية في src/data/faq.ts —
 * آراء مُختلقة تُكتشف بسهولة وتهدم الثقة التي بُني عليها هذا الموقع كله.
 */
export function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section className="container-page py-16 md:py-20">
      <SectionHeading eyebrow="آراء العملاء" title="ماذا يقول من طلب منّا" align="center" />

      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {TESTIMONIALS.map((item) => (
          <li key={`${item.name}-${item.text.slice(0, 12)}`} className="flex flex-col gap-3 rounded-card glass p-5">
            <Quote className="size-6 text-mint/50" aria-hidden="true" />
            <p className="text-sm2 leading-relaxed text-ink-muted">{item.text}</p>
            <div className="mt-auto flex flex-col border-t border-hairline pt-3">
              <span className="font-display text-sm2 font-semibold">{item.name}</span>
              {item.product ? (
                <span className="text-caption text-ink-faint">{item.product}</span>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
