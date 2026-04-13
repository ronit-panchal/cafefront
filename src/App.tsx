import { AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { BackToTopButton } from './components/common/BackToTopButton';
import { LoadingScreen } from './components/common/LoadingScreen';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AboutPage } from './pages/AboutPage';
import { BookingPage } from './pages/BookingPage';
import { ContactPage } from './pages/ContactPage';
import { EventsPage } from './pages/EventsPage';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';

function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  return null;
}

export default function App() {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-base text-ink">
      <AnimatePresence>{isLoading ? <LoadingScreen key="loader" /> : null}</AnimatePresence>
      <ScrollManager />
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[32rem] bg-gold-radial opacity-90" />
        <div className="absolute left-[-10%] top-40 h-72 w-72 rounded-full bg-accent/8 blur-3xl" />
        <div className="absolute bottom-10 right-[-6%] h-80 w-80 rounded-full bg-[#7a5f32]/12 blur-3xl" />
      </div>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname + location.hash}>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <BackToTopButton />
    </div>
  );
}
