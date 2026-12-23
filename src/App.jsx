import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { AiThatSection } from './components/AiThatSection';
import { FaqsSection } from './components/FaqsSection';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductPanelsSection } from './components/ProductPanelsSection';
import { StepsSection } from './components/StepsSection';
import { TrustedBySection } from './components/TrustedBySection';
import { WhatItDoesSection } from './components/WhatItDoesSection';
import { AI_THAT_ITEMS, COOKIES_DOC, PRIVACY_DOC, TERMS_DOC } from './data/siteData';

const ProductPage = lazy(() =>
  import('./components/ProductPage').then((m) => ({ default: m.ProductPage }))
);
const UseCasesPage = lazy(() =>
  import('./components/UseCasesPage').then((m) => ({ default: m.UseCasesPage }))
);
const IntegrationsPage = lazy(() =>
  import('./components/IntegrationsPage').then((m) => ({ default: m.IntegrationsPage }))
);
const PricingPage = lazy(() =>
  import('./components/PricingPage').then((m) => ({ default: m.PricingPage }))
);
const CustomersPage = lazy(() =>
  import('./components/CustomersPage').then((m) => ({ default: m.CustomersPage }))
);
const BlogPage = lazy(() =>
  import('./components/BlogPage').then((m) => ({ default: m.BlogPage }))
);
const AboutPage = lazy(() =>
  import('./components/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const CareersPage = lazy(() =>
  import('./components/CareersPage').then((m) => ({ default: m.CareersPage }))
);
const ChangelogPage = lazy(() =>
  import('./components/ChangelogPage').then((m) => ({ default: m.ChangelogPage }))
);
const SecurityPage = lazy(() =>
  import('./components/SecurityPage').then((m) => ({ default: m.SecurityPage }))
);
const LegalDocPage = lazy(() =>
  import('./components/LegalDocPage').then((m) => ({ default: m.LegalDocPage }))
);
const DemoPage = lazy(() =>
  import('./components/DemoPage').then((m) => ({ default: m.DemoPage }))
);

const PAGE_TITLES = {
  home: 'AI Voice Agent & AI Receptionist for Business | CallAnswerDesk',
  product: 'AI Voice Agent Platform and Features | CallAnswerDesk',
  'use-cases': 'AI Receptionist Use Cases by Industry | CallAnswerDesk',
  integrations: 'AI Voice Agent Integrations for CRM and Calendar | CallAnswerDesk',
  pricing: 'AI Voice Agent Pricing and Plans | CallAnswerDesk',
  customers: 'AI Voice Agent Customer Stories | CallAnswerDesk',
  blog: 'AI Voice Agent Blog: Guides and Research | CallAnswerDesk',
  about: 'About CallAnswerDesk | The team behind the AI receptionist',
  careers: 'Careers at CallAnswerDesk | Help every business answer every call',
  changelog: 'Product Updates and Changelog | CallAnswerDesk',
  security: 'Security and Data Protection | CallAnswerDesk',
  privacy: 'Privacy Policy | CallAnswerDesk AI Voice Agent',
  terms: 'Terms of Service | CallAnswerDesk AI Voice Agent',
  cookies: 'Cookie Policy | CallAnswerDesk AI Voice Agent',
  demo: 'Book an AI Voice Agent Demo | CallAnswerDesk',
};

const ROUTE_TO_PAGE = {
  '/product': 'product',
  '/use-cases': 'use-cases',
  '/integrations': 'integrations',
  '/pricing': 'pricing',
  '/customers': 'customers',
  '/blog': 'blog',
  '/about': 'about',
  '/careers': 'careers',
  '/changelog': 'changelog',
  '/legal/security': 'security',
  '/security': 'security',
  '/legal/privacy': 'privacy',
  '/privacy': 'privacy',
  '/legal/terms': 'terms',
  '/terms': 'terms',
  '/legal/cookies': 'cookies',
  '/cookies': 'cookies',
  '/demo': 'demo',
};

const KNOWN_ROUTES = Object.keys(ROUTE_TO_PAGE);

function getPageFromLocation() {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return ROUTE_TO_PAGE[path] || 'home';
}

export default function App() {
  const [page, setPage] = useState(getPageFromLocation);
  const [theme, setTheme] = useState(() => {
    if (typeof document === 'undefined') return 'light';
    return document.documentElement.getAttribute('data-dt-theme') === 'dark' ? 'dark' : 'light';
  });
  const [aiThatActiveIndex, setAiThatActiveIndex] = useState(-1);
  const aiThatRef = useRef(null);
  const pendingScrollRef = useRef(null);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      const root = document.documentElement;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduced) {
        root.classList.add('dt-theme-fade');
        clearTimeout(window.__dtFadeTimer);
        window.__dtFadeTimer = setTimeout(() => {
          root.classList.remove('dt-theme-fade');
        }, 600);
      }
      root.setAttribute('data-dt-theme', next);
      root.style.colorScheme = next;
      try {
        localStorage.setItem('dt-theme', next);
      } catch {
        // Ignore storage errors in private browsing
      }
      return next;
    });
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[page] || PAGE_TITLES.home;
  }, [page]);

  useEffect(() => {
    const onPopState = () => {
      setPage(getPageFromLocation());
      if (window.location.hash) {
        pendingScrollRef.current = window.location.hash;
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const targetHash = pendingScrollRef.current;
    if (!targetHash) return;
    pendingScrollRef.current = null;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = reduced ? 'auto' : 'smooth';
    requestAnimationFrame(() => {
      if (targetHash === '#top') {
        window.scrollTo({ top: 0, behavior });
        return;
      }
      const el = document.querySelector(targetHash);
      if (el) {
        el.scrollIntoView({ behavior, block: 'start' });
      }
    });
  }, [page]);

  useEffect(() => {
    if (page !== 'home') {
      setAiThatActiveIndex(-1);
      return undefined;
    }

    const updateActive = () => {
      const listEl = aiThatRef.current;
      if (!listEl) return;
      const threshold = window.innerHeight * 0.5;
      const rows = Array.from(listEl.children);
      let active = -1;
      rows.forEach((row, idx) => {
        if (row.getBoundingClientRect().top < threshold) {
          active = idx;
        }
      });
      setAiThatActiveIndex(active);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [page]);

  const handleNavigate = useCallback(
    (target) => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const behavior = reduced ? 'auto' : 'smooth';

      const matchedRoute = KNOWN_ROUTES.find(
        (route) => target === route || target?.startsWith(`${route}#`)
      );
      if (matchedRoute) {
        const [, hash] = target.split('#');
        const nextPage = ROUTE_TO_PAGE[matchedRoute];
        if (page !== nextPage) {
          window.history.pushState({}, '', target);
          setPage(nextPage);
          if (hash) {
            pendingScrollRef.current = `#${hash}`;
          } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
          return;
        }
        if (hash) {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior, block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior });
        }
        return;
      }

      if (page !== 'home') {
        const nextUrl = target && target !== '#top' ? `/${target}` : '/';
        window.history.pushState({}, '', nextUrl);
        pendingScrollRef.current = target || '#top';
        setPage('home');
        if (!target || target === '#top') {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        return;
      }

      if (!target || target === '#top' || target === '/') {
        window.scrollTo({ top: 0, behavior });
        return;
      }

      const el = document.querySelector(target);
      if (el) {
        el.scrollIntoView({ behavior, block: 'start' });
      }
    },
    [page]
  );

  return (
    <div id="top" className="dt-page">
      <Navbar theme={theme} onToggleTheme={toggleTheme} onNavigate={handleNavigate} />
      <div className="dt-nav-spacer" aria-hidden="true" />
      <main className="dt-main">
        {page === 'home' ? (
          <>
            <HeroSection />
            <WhatItDoesSection />
            <ProductPanelsSection />
            <AiThatSection
              items={AI_THAT_ITEMS}
              activeIndex={aiThatActiveIndex}
              containerRef={aiThatRef}
              onNavigate={handleNavigate}
            />
            <TrustedBySection />
            <StepsSection onNavigate={handleNavigate} />
            <FaqsSection />
          </>
        ) : (
          <Suspense fallback={null}>
            {page === 'product' ? (
              <ProductPage onNavigate={handleNavigate} />
            ) : page === 'use-cases' ? (
              <UseCasesPage onNavigate={handleNavigate} />
            ) : page === 'integrations' ? (
              <IntegrationsPage onNavigate={handleNavigate} />
            ) : page === 'pricing' ? (
              <PricingPage onNavigate={handleNavigate} />
            ) : page === 'customers' ? (
              <CustomersPage onNavigate={handleNavigate} />
            ) : page === 'blog' ? (
              <BlogPage onNavigate={handleNavigate} />
            ) : page === 'about' ? (
              <AboutPage onNavigate={handleNavigate} />
            ) : page === 'careers' ? (
              <CareersPage onNavigate={handleNavigate} />
            ) : page === 'changelog' ? (
              <ChangelogPage onNavigate={handleNavigate} />
            ) : page === 'security' ? (
              <SecurityPage onNavigate={handleNavigate} />
            ) : page === 'privacy' ? (
              <LegalDocPage doc={PRIVACY_DOC} />
            ) : page === 'terms' ? (
              <LegalDocPage doc={TERMS_DOC} />
            ) : page === 'cookies' ? (
              <LegalDocPage doc={COOKIES_DOC} />
            ) : (
              <DemoPage onNavigate={handleNavigate} />
            )}
          </Suspense>
        )}
      </main>
      <FooterSection onNavigate={handleNavigate} />
    </div>
  );
}
