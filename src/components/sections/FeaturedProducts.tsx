import { ArrowLeft } from 'lucide-react';
import { getFeaturedProducts } from '@/lib/catalog';
import { ButtonLink } from '@/components/ui/Button';
import { ProductGrid } from '@/components/product/ProductGrid';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function FeaturedProducts() {
  const products = getFeaturedProducts(6);

  return (
    <section className="relative border-y border-hairline bg-bg-deep/40 py-16 md:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64"
        style={{
          background: 'radial-gradient(50% 100% at 50% 0%, rgb(60 240 176 / 0.07), transparent 70%)',
        }}
      />

      <div className="container-page relative">
        <SectionHeading
          title="الأكثر مبيعاً"
          subtitle="الأسعار بالليرة محسوبة على سعر الصرف المعلن، وتُثبّت عند تأكيد الطلب."
          action={
            <ButtonLink to="/products" variant="secondary" size="sm">
              تصفّح الكاتالوج
              <ArrowLeft className="size-4" aria-hidden="true" />
            </ButtonLink>
          }
        />

        {products.length ? <ProductGrid products={products} /> : <p className="rounded-card glass p-8 text-center text-ink-muted">نعمل على تجهيز منتجاتنا. تابعنا قريباً.</p>}
      </div>
    </section>
  );
}
