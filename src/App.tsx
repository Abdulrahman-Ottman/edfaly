import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import Home from '@/pages/Home';
import { useCatalogData } from '@/lib/admin-store';

/**
 * الصفحة الرئيسية محمّلة مباشرةً (أول ما يراه الزائر)، وبقية الصفحات مقسّمة
 * إلى حِزم منفصلة تُحمّل عند الحاجة — ما يبقي أول تحميل خفيفاً على شبكات
 * الهاتف البطيئة.
 */
const Products = lazy(() => import('@/pages/Products'));
const ProductDetail = lazy(() => import('@/pages/ProductDetail'));
const HowItWorksPage = lazy(() => import('@/pages/HowItWorksPage'));
const FaqPage = lazy(() => import('@/pages/FaqPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const NotFound = lazy(() => import('@/pages/NotFound'));

function RouteFallback() {
  return (
    <div className="container-page grid min-h-[60vh] place-items-center">
      <span
        role="status"
        aria-label="جارٍ التحميل"
        className="size-9 animate-spin rounded-full border-2 border-mint/25 border-t-mint"
      />
    </div>
  );
}

export default function App() {
  useCatalogData();
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route
          path="products"
          element={
            <Suspense fallback={<RouteFallback />}>
              <Products />
            </Suspense>
          }
        />
        <Route
          path="products/:slug"
          element={
            <Suspense fallback={<RouteFallback />}>
              <ProductDetail />
            </Suspense>
          }
        />
        <Route
          path="how-it-works"
          element={
            <Suspense fallback={<RouteFallback />}>
              <HowItWorksPage />
            </Suspense>
          }
        />
        <Route
          path="faq"
          element={
            <Suspense fallback={<RouteFallback />}>
              <FaqPage />
            </Suspense>
          }
        />
        <Route
          path="contact"
          element={
            <Suspense fallback={<RouteFallback />}>
              <ContactPage />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
            <Suspense fallback={<RouteFallback />}>
              <NotFound />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
}
