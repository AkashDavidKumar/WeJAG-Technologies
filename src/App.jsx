import React, { Suspense, useCallback, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MainLayout } from './layouts/MainLayout';
import {
  LaunchCountdownOverlay,
  UNLOCK_TIME_MS,
} from './components/LaunchCountdownOverlay';
import { IntroVideoOverlay } from './components/IntroVideoOverlay';
import { WelcomeOverlay } from './components/WelcomeOverlay';
import { HomePage } from './pages/HomePage';
import { useReducedMotion } from './hooks/useReducedMotion';

// Code-split secondary routes
const AboutPage = React.lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.default || m.AboutPage }))
);
const ServicesPage = React.lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.default || m.ServicesPage }))
);
const ProductsPage = React.lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.default || m.ProductsPage }))
);
const IndustriesPage = React.lazy(() =>
  import('./pages/IndustriesPage').then((m) => ({ default: m.default || m.IndustriesPage }))
);
const ProjectsPage = React.lazy(() =>
  import('./pages/ProjectsPage').then((m) => ({ default: m.default || m.ProjectsPage }))
);
const OurProcessPage = React.lazy(() =>
  import('./pages/OurProcessPage').then((m) => ({ default: m.default || m.OurProcessPage }))
);
const ContactPage = React.lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.default || m.ContactPage }))
);
const PrivacyPolicyPage = React.lazy(() =>
  import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.default || m.PrivacyPolicyPage }))
);
const TermsPage = React.lazy(() =>
  import('./pages/TermsPage').then((m) => ({ default: m.default || m.TermsPage }))
);
const CookiePolicyPage = React.lazy(() =>
  import('./pages/CookiePolicyPage').then((m) => ({ default: m.default || m.CookiePolicyPage }))
);
const NotFoundPage = React.lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.default || m.NotFoundPage }))
);

const INTRO_SESSION_KEY = 'wejag_intro_seen';
const WELCOME_SESSION_KEY = 'wejag_welcome_seen';
const BOT_REGEX = /Googlebot|Bingbot|Slurp|DuckDuckBot|Baiduspider|YandexBot|Sogou|facebookexternalhit|Twitterbot|LinkedInBot/i;

function isSearchCrawler() {
  if (typeof navigator === 'undefined') return false;
  return BOT_REGEX.test(navigator.userAgent || '');
}

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-white">
      <div className="flex items-center gap-3 text-sm font-medium text-[#64748B]">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#1B3B52]/20 border-t-[#F5A623]" />
        Loading...
      </div>
    </div>
  );
}

function AnimatedRoutes({ heroReady }) {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  const pageTransition = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
        transition: { duration: 0.22, ease: 'easeOut' },
      };

  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} {...pageTransition}>
        <Suspense fallback={<PageLoader />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage heroReady={heroReady} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/our-process" element={<OurProcessPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />
            <Route path="/cookie-policy" element={<CookiePolicyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [isLocked, setIsLocked] = useState(() => Date.now() < UNLOCK_TIME_MS);

  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (isSearchCrawler()) return false;
    if (Date.now() < UNLOCK_TIME_MS) return false;
    try {
      return !window.sessionStorage.getItem(INTRO_SESSION_KEY);
    } catch {
      return true;
    }
  });

  const [showWelcome, setShowWelcome] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (isSearchCrawler()) return false;
    if (Date.now() < UNLOCK_TIME_MS) return false;
    try {
      const introSeen = Boolean(window.sessionStorage.getItem(INTRO_SESSION_KEY));
      const welcomeSeen = Boolean(window.sessionStorage.getItem(WELCOME_SESSION_KEY));
      return introSeen && !welcomeSeen;
    } catch {
      return false;
    }
  });

  const handleUnlock = useCallback(() => {
    setIsLocked(false);
    try {
      window.sessionStorage.removeItem(INTRO_SESSION_KEY);
      window.sessionStorage.removeItem(WELCOME_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    setShowWelcome(false);
    setShowIntro(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
    setShowIntro(false);

    try {
      if (!window.sessionStorage.getItem(WELCOME_SESSION_KEY)) {
        setShowWelcome(true);
      }
    } catch {
      setShowWelcome(true);
    }
  }, []);

  const handleWelcomeComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(WELCOME_SESSION_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
    setShowWelcome(false);
  }, []);

  // Until 2026-12-24 23:59:55, show only the interactive countdown (no logo reveal or site)
  if (isLocked) {
    return <LaunchCountdownOverlay onUnlock={handleUnlock} />;
  }

  return (
    <BrowserRouter>
      <IntroVideoOverlay isOpen={showIntro} onComplete={handleIntroComplete} />
      <WelcomeOverlay isOpen={showWelcome} onComplete={handleWelcomeComplete} />
      <MainLayout>
        <AnimatedRoutes heroReady={!showIntro && !showWelcome} />
      </MainLayout>
    </BrowserRouter>
  );
}
