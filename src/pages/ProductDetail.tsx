import { useMemo } from 'react';
import { appliesTo, fieldValue, useCatalogData } from '@/lib/admin-store';
import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, Clock, Info, KeyRound, PackageX, Zap } from 'lucide-react';
import { site } from '@/config/site';
import { getCategoryById, getProductBySlug, getRelatedProducts } from '@/lib/catalog';
import { useDocumentMeta } from '@/lib/meta';
import { buildInquiryMessage, waLink } from '@/lib/whatsapp';
import { PageHeader } from '@/components/layout/PageHeader';
import { ButtonAnchor, ButtonLink } from '@/components/ui/Button';
import { ProductBadgeChip } from '@/components/ui/Badge';
import { BrandTile } from '@/components/ui/BrandTile';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { OrderPanel } from '@/components/product/OrderPanel';
import { ProductGrid } from '@/components/product/ProductGrid';

export default function ProductDetail() {
  const catalog = useCatalogData();
  const { slug = '' } = useParams();
  const product = getProductBySlug(slug);
  const category = product ? getCategoryById(product.category) : undefined;
  const related = useMemo(() => (product ? getRelatedProducts(product, 3) : []), [product]);

  /* Unpublished products do not have a public detail page. */
  const jsonLd = useMemo(() => {
    if (!product) return undefined;
    return {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.shortDesc,
      category: category?.name,
      brand: { '@type': 'Brand', name: product.nameEn ?? product.name },
      offers: product.variants.map((variant) => ({
        '@type': 'Offer',
        name: variant.label,
        price: variant.usd.toFixed(2),
        priceCurrency: 'USD',
        availability:
          variant.stock === 'out'
            ? 'https://schema.org/OutOfStock'
            : 'https://schema.org/InStock',
        url: `${site.url}/products/${product.slug}`,
      })),
    };
  }, [product, category]);

  useDocumentMeta({
    title: product ? product.name : 'المنتج غير موجود',
    description: product
      ? `${product.shortDesc} السعر بالليرة السورية والدولار، والتسليم عبر واتساب خلال ${product.deliveryEta}.`
      : 'هذا المنتج غير متوفّر في الكاتالوج.',
    path: `/products/${slug}`,
    jsonLd,
  });

  if (!product) return <ProductMissing />;

  return (
    <>
      <PageHeader
        title={product.name}
        subtitle={product.shortDesc}
        crumbs={[
          { label: 'الرئيسية', to: '/' },
          { label: 'المنتجات', to: '/products' },
          ...(category ? [{ label: category.name, to: `/products?cat=${category.id}` }] : []),
          { label: product.name },
        ]}
      />

      <section className="container-page py-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:gap-12">
          {/* صندوق الطلب أولاً على الموبايل: هو سبب وجود الصفحة. */}
          <div className="order-1 lg:order-2">
            <div className="lg:sticky lg:top-24">
              <OrderPanel product={product} />

              <ButtonAnchor
                href={waLink(buildInquiryMessage(product), site.whatsapp.primary)}
                variant="ghost"
                size="sm"
                block
                className="mt-3"
              >
                <WhatsAppIcon className="size-4" />
                لديّ سؤال قبل الطلب
              </ButtonAnchor>
            </div>
          </div>

          {/* التفاصيل */}
          <div className="order-2 flex flex-col gap-8 lg:order-1">
            <div className="flex items-start gap-5">
              <BrandTile product={product} size="lg" />
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  {product.badge ? <ProductBadgeChip badge={product.badge} /> : null}
                  {category ? (
                    <Link
                      to={`/products?cat=${category.id}`}
                      className="rounded-pill border border-hairline px-2.5 py-0.5 text-caption text-ink-muted transition-colors hover:border-mint/30 hover:text-mint"
                    >
                      {category.name}
                    </Link>
                  ) : null}
                </div>

                <dl className="flex flex-wrap gap-x-6 gap-y-2 text-caption">
                  <div className="flex items-center gap-1.5">
                    <Clock className="size-3.5 text-mint" aria-hidden="true" />
                    <dt className="text-ink-faint">التسليم:</dt>
                    <dd className="text-ink-muted">{product.deliveryEta}</dd>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Zap className="size-3.5 text-mint" aria-hidden="true" />
                    <dt className="text-ink-faint">التنفيذ:</dt>
                    <dd className="text-ink-muted">
                      {product.fulfillment === 'instant' ? 'كود جاهز' : 'تنفيذ بشري'}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="font-display text-h3">عن هذا المنتج</h2>
              <p className="text-sm2 leading-loose text-ink-muted">{product.description}</p>
            </div>

            {catalog.fields.some(f => f.showOnDetail && appliesTo(f, product) && product.customFields?.[f.id] !== undefined) && <div className="glass rounded-card p-6"><h2 className="mb-4 text-h3">معلومات المنتج</h2><dl className="product-detail-fields">{catalog.fields.filter(f => f.showOnDetail && appliesTo(f, product) && product.customFields?.[f.id] !== undefined && product.customFields[f.id] !== '').map(f => <div key={f.id}><dt>{f.label}</dt><dd>{fieldValue(product.customFields?.[f.id])}</dd></div>)}</dl></div>}

            {product.requirements && product.requirements.length > 0 ? (
              <div className="flex flex-col gap-3 rounded-card border border-info/25 bg-info/8 p-5">
                <h2 className="flex items-center gap-2 font-display text-h3 text-info">
                  <Info className="size-5" aria-hidden="true" />
                  ما نحتاجه منك
                </h2>
                <ul className="flex flex-col gap-2 text-sm2 text-ink-muted">
                  {product.requirements.map((requirement) => (
                    <li key={requirement} className="flex gap-2">
                      <span aria-hidden="true" className="text-info">
                        •
                      </span>
                      {requirement}
                    </li>
                  ))}
                </ul>
                <p className="flex items-start gap-2 border-t border-info/20 pt-3 text-caption leading-relaxed text-ink-faint">
                  <KeyRound className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  لن نطلب كلمة مرور حسابك ولا رمز تحقّق في أي خطوة. إن طلب أحد ذلك باسمنا فهو
                  ليس منّا.
                </p>
              </div>
            ) : null}

            {product.notes && product.notes.length > 0 ? (
              <div className="flex flex-col gap-3 rounded-card border border-warn/25 bg-warn/8 p-5">
                <h2 className="flex items-center gap-2 font-display text-h3 text-warn">
                  <AlertTriangle className="size-5" aria-hidden="true" />
                  اقرأ قبل الطلب
                </h2>
                <ul className="flex flex-col gap-2 text-sm2 leading-relaxed text-ink-muted">
                  {product.notes.map((note) => (
                    <li key={note} className="flex gap-2">
                      <span aria-hidden="true" className="text-warn">
                        •
                      </span>
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="container-page border-t border-hairline py-14">
          <SectionHeading
            eyebrow="قد يناسبك أيضاً"
            title="منتجات مشابهة"
            subtitle="من الفئة نفسها، بالأسعار والشروط نفسها."
          />
          <ProductGrid products={related} />
        </section>
      ) : null}
    </>
  );
}

function ProductMissing() {
  return (
    <section className="container-page flex flex-col items-center gap-5 py-24 text-center">
      <span className="grid size-16 place-items-center rounded-2xl bg-glass">
        <PackageX className="size-8 text-ink-faint" aria-hidden="true" />
      </span>
      <h1 className="text-h1">هذا المنتج غير متوفّر</h1>
      <p className="max-w-md text-sm2 leading-relaxed text-ink-muted">
        ربما أُزيل من الكاتالوج أو تغيّر رابطه. تصفّح المنتجات المتوفّرة، أو اسألنا على واتساب
        عن المنتج الذي تريده.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <ButtonLink to="/products">كل المنتجات</ButtonLink>
        <ButtonLink to="/contact" variant="secondary">
          تواصل معنا
        </ButtonLink>
      </div>
    </section>
  );
}
