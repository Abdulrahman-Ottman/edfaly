import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from './Footer';
import { Header } from './Header';
import { MobileBottomNav } from './MobileBottomNav';

/** إعادة التمرير إلى الأعلى عند كل انتقال — وإلا فتحت الصفحة الجديدة من منتصفها. */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

export function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <ScrollToTop />

      {/* تخطّي إلى المحتوى — أول ما يصله مستخدم لوحة المفاتيح. */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:rounded-pill focus:bg-mint focus:px-4 focus:py-2 focus:font-display focus:text-sm2 focus:font-semibold focus:text-mint-ink"
      >
        تخطّي إلى المحتوى
      </a>

      <Header />

      {/* مساحة سفلية على الموبايل حتى لا يغطّي شريط التنقّل آخر المحتوى. */}
      <main id="main" className="flex-1 pb-28 lg:pb-0">
        <Outlet />
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
