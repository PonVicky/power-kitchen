import { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import { ThemeProvider, useTheme } from '@/context/ThemeContext';
import { WhatsAppProvider } from '@/context/WhatsAppContext';
import { TopTicker } from '@/components/layout/TopTicker';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CutleryBackdrop } from '@/components/layout/CutleryBackdrop';
import { WhatsAppWidget } from '@/components/layout/WhatsAppWidget';

const HomePage = lazy(() => import('@/pages/HomePage').then((m) => ({ default: m.HomePage })));
const AboutPage = lazy(() => import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ProductsPage = lazy(() => import('@/pages/ProductsPage').then((m) => ({ default: m.ProductsPage })));
const ProductDetailPage = lazy(() =>
  import('@/pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const ClientsPage = lazy(() => import('@/pages/ClientsPage').then((m) => ({ default: m.ClientsPage })));
const ContactPage = lazy(() => import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <span className="font-mono text-[12px] tracking-[0.3px] uppercase text-on-surface-variant">
        Loading…
      </span>
    </div>
  );
}

function AppShell() {
  const { theme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body relative">
      <ScrollToTop />
      <Toaster theme={theme} position="top-right" richColors />
      <TopTicker />
      <Header />
      <main className="flex-1 relative">
        <CutleryBackdrop />
        <div className="relative z-10">
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/:slug" element={<ProductDetailPage />} />
              <Route path="/clients" element={<ClientsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </div>
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <WhatsAppProvider>
        <AppShell />
      </WhatsAppProvider>
    </ThemeProvider>
  );
}
