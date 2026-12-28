import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { isValidPageRoute, PageRoute } from './data/salonData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { BookingPage } from './pages/BookingPage';
import { ContactPage } from './pages/ContactPage';

function readRouteFromHash(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (isValidPageRoute(raw)) return raw;
  return 'home';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() => readRouteFromHash());
  const [bookingPreset, setBookingPreset] = useState<{
    categoryId?: string;
    serviceName?: string;
  }>({});

  useEffect(() => {
    const handleHashChange = () => {
      setActiveRoute(readRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = useCallback((route: PageRoute) => {
    if (window.location.hash !== `#${route}`) {
      window.location.hash = `#${route}`;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setActiveRoute(route);
  }, []);

  const handlePreselectService = useCallback(
    (categoryId: string, serviceName: string) => {
      setBookingPreset({ categoryId, serviceName });
      navigateTo('booking');
    },
    [navigateTo]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#05070B] text-white">
      <Header activeRoute={activeRoute} onNavigate={navigateTo} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRoute}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeRoute === 'home' && <HomePage onNavigate={navigateTo} />}
            {activeRoute === 'about' && <AboutPage onNavigate={navigateTo} />}
            {activeRoute === 'services' && (
              <ServicesPage
                onNavigate={navigateTo}
                onPreselectService={handlePreselectService}
              />
            )}
            {activeRoute === 'reviews' && <ReviewsPage />}
            {activeRoute === 'booking' && (
              <BookingPage
                initialCategoryId={bookingPreset.categoryId}
                initialServiceName={bookingPreset.serviceName}
              />
            )}
            {activeRoute === 'contact' && <ContactPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
