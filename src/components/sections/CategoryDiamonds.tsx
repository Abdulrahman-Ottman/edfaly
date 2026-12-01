import { ArrowLeft } from 'lucide-react';
import { countByCategory, getPopulatedCategories } from '@/lib/catalog';
import { ButtonLink } from '@/components/ui/Button';
import { DiamondCard } from '@/components/ui/DiamondCard';
import { SectionHeading } from '@/components/ui/SectionHeading';

/** اختصارات الفئات — الموضع الوحيد الذي نستخدم فيه شكل الماسة. */
export function CategoryDiamonds() {
  const categories = getPopulatedCategories().slice(0, 4);

  return (
    <section className="container-page py-16 md:py-20">
      <SectionHeading
        eyebrow="ابدأ من هنا"
        title="اختر فئتك"
        subtitle="كل فئة تحتوي منتجات لها مسار شراء رسمي موثّق — لا شيء آخر."
        action={
          <ButtonLink to="/products" variant="secondary" size="sm">
            كل المنتجات
            <ArrowLeft className="size-4" aria-hidden="true" />
          </ButtonLink>
        }
      />

      <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
        {categories.map((category) => (
          <DiamondCard
            key={category.id}
            category={category}
            count={countByCategory(category.id)}
          />
        ))}
      </div>
    </section>
  );
}
