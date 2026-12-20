import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowUpRight, Calendar } from 'lucide-react';
const arrowVermilion = 'https://hadicpanetwork.com/media/assets/extracted/arrow-vermilion.webp';
import { Navbar } from './components/Navbar';
import { DeveloperSignature } from './components/DeveloperSignature';
import {
  DesktopCollageLayers,
  MobileCollageStage,
  type CollageHighlightTarget,
} from './components/CollageStage';
import { ServiceStrip } from './components/ServiceStrip';
import { WhatWeDoSection } from './components/WhatWeDoSection';
import { WhoWeHelpSection } from './components/WhoWeHelpSection';
import { ProcessSection } from './components/ProcessSection';
import { ConnectedGrowthSection } from './components/ConnectedGrowthSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqAndCtaSection } from './components/FaqAndCtaSection';
import { FooterSection } from './components/FooterSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import {
  CaseStudyDrawer,
  LegalModal,
  PricingDrawer,
  QuoteModal,
  ReviewsDrawer,
  ServicesDrawer,
} from './components/InteractiveOverlays';
import { IntroCurtain } from './components/IntroCurtain';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { AboutPage } from './pages/AboutPage';
import { PricingPage } from './pages/PricingPage';
import { WorkPage } from './pages/WorkPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { AdminPanelPage } from './pages/AdminPanelPage';
import { NotFoundPage } from './pages/NotFoundPage';
import type { ServiceItem } from './data/heroContent';
import type { CoreServiceCard, ProjectCaseStudy } from './data/landingData';
import {
  normalizeRoute,
  routeToActiveNav,
  serviceIdToRoute,
  type AppRoute,
} from './lib/routing';
import { usePageSeo } from './lib/seo';
import { testSupabaseConnection } from './lib/supabase';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const heroRef = useRef<HTMLElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const pendingScrollIdRef = useRef<string | null>(null);

  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() => {
    if (typeof window === 'undefined') return '/';
    return normalizeRoute(window.location.pathname);
  });
  const [activeNav, setActiveNav] = useState<string>(() =>
    typeof window === 'undefined'
      ? 'home'
      : routeToActiveNav(normalizeRoute(window.location.pathname))
  );
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [highlightedCard, setHighlightedCard] = useState<CollageHighlightTarget>(null);
  const [talkActive, setTalkActive] = useState(false);

  // Interactive Overlay State
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteModalMode, setQuoteModalMode] = useState<'quote' | 'call'>('quote');
  const [quoteContext, setQuoteContext] = useState<string | undefined>(undefined);
  const [pricingDrawerOpen, setPricingDrawerOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [allProjectsDrawerOpen, setAllProjectsDrawerOpen] = useState(false);
  const [reviewsDrawerOpen, setReviewsDrawerOpen] = useState(false);
  const [selectedCoreService, setSelectedCoreService] = useState<CoreServiceCard | null>(null);
  const [allServicesDrawerOpen, setAllServicesDrawerOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);

  // Opening Preloader Curtain State (Home "/" only)
  const [introMounted, setIntroMounted] = useState(() => {
    if (typeof window === 'undefined') return false;
    const initial = normalizeRoute(window.location.pathname);
    return initial === '/' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [heroRevealReady, setHeroRevealReady] = useState(() => {
    if (typeof window === 'undefined') return true;
    const initial = normalizeRoute(window.location.pathname);
    return initial !== '/' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  // Dynamic per-route SEO, AEO (FAQPage), GEO & BreadcrumbList JSON-LD
  usePageSeo(currentRoute);

  useEffect(() => {
    void testSupabaseConnection();
  }, []);

  useEffect(() => {
    if (currentRoute !== '/') {
      document.documentElement.classList.remove('intro-pending');
    }
  }, [currentRoute]);

  const handleIntroRevealStart = useCallback(() => {
    document.documentElement.classList.remove('intro-pending');
    setHeroRevealReady(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    document.documentElement.classList.remove('intro-pending');
    setIntroMounted(false);
    requestAnimationFrame(() => {
      window.dispatchEvent(new Event('hadicpa:refresh-scroll'));
    });
  }, []);

  // Lenis Smooth Inertial Scroll Coordinator synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const handleRefresh = () => {
      lenis.resize();
      ScrollTrigger.refresh();
    };
    window.addEventListener('hadicpa:refresh-scroll', handleRefresh);
    window.addEventListener('resize', handleRefresh);

    return () => {
      window.removeEventListener('hadicpa:refresh-scroll', handleRefresh);
      window.removeEventListener('resize', handleRefresh);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Sync browser back/forward history
  useEffect(() => {
    const handlePopState = () => {
      const next = normalizeRoute(window.location.pathname);
      document.documentElement.classList.remove('intro-pending');
      setIntroMounted(false);
      setHeroRevealReady(true);
      setCurrentRoute(next);
      setActiveNav(routeToActiveNav(next));
      requestAnimationFrame(() => {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { immediate: true, force: true });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        window.setTimeout(() => {
          window.dispatchEvent(new Event('hadicpa:refresh-scroll'));
        }, 60);
      });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Lock background Lenis scroll while intro curtain or interactive drawers/modals are active
  const isOverlayOpen =
    introMounted ||
    quoteModalOpen ||
    pricingDrawerOpen ||
    Boolean(selectedProject) ||
    allProjectsDrawerOpen ||
    reviewsDrawerOpen ||
    Boolean(selectedCoreService) ||
    allServicesDrawerOpen ||
    Boolean(legalModalType);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (isOverlayOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isOverlayOpen]);

  const scrollToSection = useCallback((sectionId: string) => {
    const lenis = lenisRef.current;
    if (sectionId === 'top') {
      if (lenis) {
        lenis.scrollTo(0, {
          duration: 1.1,
          force: true,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      if (lenis) {
        lenis.scrollTo(target, {
          duration: 1.15,
          force: true,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, []);

  const navigateToRoute = useCallback(
    (route: AppRoute, pendingSection?: string) => {
      setQuoteModalOpen(false);
      setPricingDrawerOpen(false);
      setSelectedProject(null);
      setAllProjectsDrawerOpen(false);
      setReviewsDrawerOpen(false);
      setSelectedCoreService(null);
      setAllServicesDrawerOpen(false);
      setLegalModalType(null);

      if (pendingSection) {
        pendingScrollIdRef.current = pendingSection;
      }

      if (route !== currentRoute) {
        window.history.pushState({}, '', route);
        document.documentElement.classList.remove('intro-pending');
        setIntroMounted(false);
        setHeroRevealReady(true);
        setCurrentRoute(route);
        setActiveNav(routeToActiveNav(route));
      } else {
        setActiveNav(routeToActiveNav(route));
      }

      requestAnimationFrame(() => {
        if (!pendingSection) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(0, { immediate: true, force: true });
          } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
        }
        window.setTimeout(() => {
          window.dispatchEvent(new Event('hadicpa:refresh-scroll'));
        }, 70);
      });
    },
    [currentRoute]
  );

  // Execute deferred cross-page section scroll (e.g. clicking FAQ from subpage footer)
  useEffect(() => {
    const pendingId = pendingScrollIdRef.current;
    if (!pendingId) return;
    const timer = window.setTimeout(() => {
      scrollToSection(pendingId);
      pendingScrollIdRef.current = null;
    }, 120);
    return () => window.clearTimeout(timer);
  }, [currentRoute, scrollToSection]);

  // Refresh ScrollTrigger measurements whenever route changes
  useEffect(() => {
    const timer = window.setTimeout(() => {
      window.dispatchEvent(new Event('hadicpa:refresh-scroll'));
    }, 90);
    return () => window.clearTimeout(timer);
  }, [currentRoute]);

  useLayoutEffect(() => {
    const root = heroRef.current;
    if (currentRoute !== '/' || !root || !heroRevealReady) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        gsap.set('.hero-stage', { autoAlpha: 1 });
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.from('[data-animate="navbar"]', {
          y: -14,
          opacity: 0,
          duration: 0.65,
        });

        tl.from(
          '[data-animate="eyebrow-text"]',
          { y: 10, opacity: 0, duration: 0.5 },
          '-=0.4'
        ).from(
          '[data-animate="eyebrow-rule"]',
          { scaleX: 0, transformOrigin: 'left center', duration: 0.55 },
          '-=0.4'
        );

        tl.from(
          '[data-animate="headline-line"]',
          {
            yPercent: 105,
            opacity: 0,
            duration: 0.72,
            stagger: 0.1,
            ease: 'power4.out',
          },
          '-=0.35'
        );

        tl.from(
          '[data-animate="support-copy"]',
          { y: 16, opacity: 0, duration: 0.55 },
          '-=0.38'
        ).from(
          '[data-animate="hero-ctas"] > *',
          { y: 14, opacity: 0, duration: 0.5, stagger: 0.08 },
          '-=0.4'
        );

        tl.from(
          '[data-animate="skyline"]',
          { y: -24, opacity: 0, duration: 0.75 },
          0.12
        )
          .from(
            '[data-animate="vermilion"]',
            { scale: 0.94, opacity: 0, duration: 0.65 },
            0.18
          )
          .fromTo(
            '[data-animate="portrait"]',
            { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.2 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              duration: 0.9,
              ease: 'power3.out',
            },
            0.22
          )
          .from(
            [
              '[data-animate="card-smartphone"]',
              '[data-animate="card-team"]',
              '[data-animate="card-building"]',
              '[data-animate="quote"]',
              '[data-animate="peek"]',
              '[data-animate="arrow-vermilion"]',
            ],
            {
              y: 22,
              opacity: 0,
              duration: 0.65,
              stagger: 0.08,
            },
            0.34
          )
          .from(
            '[data-animate="service-strip"]',
            { y: 12, opacity: 0, duration: 0.5 },
            0.55
          );

        gsap.to('[data-animate="portrait"]', {
          yPercent: -3,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
            refreshPriority: 10,
          },
        });

        const servicesEl = document.getElementById('services');
        const heroStageEl = root.querySelector('.hero-stage');
        if (servicesEl && heroStageEl) {
          gsap.to(heroStageEl, {
            scale: 0.96,
            y: -18,
            opacity: 0.55,
            ease: 'none',
            scrollTrigger: {
              trigger: servicesEl,
              start: 'top bottom',
              end: 'top top',
              scrub: true,
              refreshPriority: 10,
              invalidateOnRefresh: true,
            },
          });
        }
      });

      mm.add('(max-width: 1023px)', () => {
        gsap.fromTo(
          '[data-animate="mobile-hero"]',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' }
        );
      });

      requestAnimationFrame(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      });
    }, heroRef);

    return () => ctx.revert();
  }, [heroRevealReady, currentRoute]);

  const handleOpenQuote = useCallback((context?: string, mode: 'quote' | 'call' = 'quote') => {
    setQuoteContext(context);
    setQuoteModalMode(mode);
    setQuoteModalOpen(true);
    setTalkActive(true);
  }, []);

  const handleOpenCall = useCallback(
    (context?: string) => {
      handleOpenQuote(context || 'Discovery Call', 'call');
    },
    [handleOpenQuote]
  );

  const handleNavSelect = (id: string) => {
    setActiveNav(id);
    if (id === 'home') {
      setActiveServiceId(null);
      setHighlightedCard(null);
      if (currentRoute !== '/') {
        navigateToRoute('/');
      } else {
        scrollToSection('top');
      }
    } else if (id === 'services') {
      navigateToRoute('/services/digital-marketing');
    } else if (id === 'pricing') {
      navigateToRoute('/pricing');
    } else if (id === 'work') {
      navigateToRoute('/work');
    } else if (id === 'about') {
      navigateToRoute('/about');
    } else if (id === 'contact') {
      navigateToRoute('/contact');
    }
  };

  const handleSelectService = (service: ServiceItem) => {
    if (currentRoute === '/') {
      setActiveNav('services');
      setActiveServiceId((prev) => {
        const next = prev === service.id ? null : service.id;
        setHighlightedCard(next ? service.targetCard : null);
        return next;
      });
      return;
    }
    navigateToRoute(serviceIdToRoute(service.id));
  };

  const handleCardClick = (target: Exclude<CollageHighlightTarget, null>) => {
    setHighlightedCard((prev) => (prev === target ? null : target));
  };

  const handleQuoteClick = () => {
    handleOpenQuote('Connected Growth Strategy', 'quote');
  };

  const handleScrollExplore = () => {
    scrollToSection('services');
  };

  const renderPageContent = () => {
    if (
      currentRoute === '/services/digital-marketing' ||
      currentRoute === '/services/email-marketing' ||
      currentRoute === '/services/social-media-marketing'
    ) {
      return (
        <ServiceDetailPage
          slug={currentRoute}
          onNavigateRoute={navigateToRoute}
          onOpenQuote={(ctx) => handleOpenQuote(ctx, 'quote')}
          onBookCall={(ctx) => handleOpenCall(ctx)}
        />
      );
    }

    if (currentRoute === '/about') {
      return (
        <AboutPage
          onNavigateRoute={navigateToRoute}
          onOpenQuote={(ctx) => handleOpenQuote(ctx, 'quote')}
          onBookCall={(ctx) => handleOpenCall(ctx)}
        />
      );
    }

    if (currentRoute === '/pricing') {
      return (
        <PricingPage
          onNavigateRoute={navigateToRoute}
          onOpenQuote={(ctx) => handleOpenQuote(ctx, 'quote')}
          onBookCall={(ctx) => handleOpenCall(ctx)}
        />
      );
    }

    if (currentRoute === '/work') {
      return (
        <WorkPage
          onNavigateRoute={navigateToRoute}
          onOpenQuote={(ctx) => handleOpenQuote(ctx, 'quote')}
          onBookCall={(ctx) => handleOpenCall(ctx)}
        />
      );
    }

    if (currentRoute === '/contact') {
      return (
        <ContactPage
          initialContext={quoteContext}
          onNavigateRoute={navigateToRoute}
          onOpenQuote={(ctx) => handleOpenQuote(ctx, 'quote')}
        />
      );
    }

    if (currentRoute === '/privacy-policy' || currentRoute === '/terms') {
      return (
        <LegalPage
          type={currentRoute === '/privacy-policy' ? 'privacy' : 'terms'}
          onNavigateRoute={navigateToRoute}
          onOpenQuote={(ctx) => handleOpenQuote(ctx, 'quote')}
        />
      );
    }

    if (currentRoute === '/admin') {
      return (
        <ErrorBoundary fallbackTitle="Admin Console Recovery">
          <AdminPanelPage onNavigateRoute={navigateToRoute} />
        </ErrorBoundary>
      );
    }

    if (currentRoute === '/404') {
      return (
        <NotFoundPage
          attemptedPath={typeof window !== 'undefined' ? window.location.pathname : '/404'}
          onNavigateRoute={navigateToRoute}
          onOpenQuote={(ctx) => handleOpenQuote(ctx, 'quote')}
        />
      );
    }

    return (
      <>
        {/* SECTION 01 + 02 OVERLAP STAGE: Sticky Hero recedes beneath Section 02's dome */}
        <div className="relative w-full">
          {/* SECTION 01: HERO */}
          <section
            ref={heroRef}
            aria-label="Hadicpa Network Hero"
            className="hero-cqw relative lg:sticky lg:top-0 z-10 w-full min-h-screen bg-[#F3EDE6] overflow-x-clip flex flex-col justify-between"
          >
            {/* Desktop aspect-locked stage (fits cleanly inside 100svh on all desktop viewports) */}
            <div
              className={`hero-stage hidden lg:block relative w-full h-[calc(56.28*var(--u))] my-auto ${
                heroRevealReady ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {/* Navbar bottom hairline divider sits at z-10 beneath skyline z-20 */}
              <div
                aria-hidden="true"
                className="absolute top-[calc(5.98*var(--u))] left-[2.69%] right-[2.69%] h-[1px] bg-[#171717]/25 pointer-events-none z-10"
              />

              <Navbar
                variant="light"
                activeNav={activeNav}
                activeServiceId={activeServiceId}
                currentRoute={currentRoute}
                onSelectNav={handleNavSelect}
                onSelectService={handleSelectService}
                onNavigateRoute={navigateToRoute}
                onQuoteClick={handleQuoteClick}
                onOpenPricing={() => setPricingDrawerOpen(true)}
              />

              {/* Right-side layered photographic & graphic collage */}
              <DesktopCollageLayers
                highlightedCard={highlightedCard}
                onCardClick={handleCardClick}
              />

              {/* Hand-drawn vermilion arrow pointing to the smartphone card */}
              <div
                data-animate="arrow-vermilion"
                className="absolute right-[calc(62.56*var(--u))] top-[68.44%] w-[calc(11.48*var(--u))] z-30 pointer-events-none select-none"
              >
                <img
                  src={arrowVermilion}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-auto block mix-blend-multiply"
                  draggable={false}
                />
              </div>

              {/* Exact absolute-positioned Left Editorial Column relative to 1672x941 stage */}
              <div className="absolute inset-0 z-30 pointer-events-none">
                <div className="absolute left-[2.75%] top-[20.19%] flex items-center gap-[calc(1.50*var(--u))]">
                  <span
                    data-animate="eyebrow-text"
                    className="text-[calc(0.75*var(--u))] font-semibold tracking-[0.23em] uppercase text-[#171717] whitespace-nowrap"
                  >
                    CREATIVE DIGITAL GROWTH AGENCY · WORLDWIDE
                  </span>
                  <span
                    data-animate="eyebrow-rule"
                    aria-hidden="true"
                    className="block w-[calc(7.2*var(--u))] h-[1px] bg-[#171717]/35 shrink-0"
                  />
                </div>

                <h1 className="absolute left-[2.75%] top-[25.9%] text-[calc(6.35*var(--u))] font-extrabold leading-[0.92] tracking-[-0.035em] text-[#141414]">
                  <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                    <span data-animate="headline-line" className="block">
                      Good businesses
                    </span>
                  </span>
                  <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                    <span data-animate="headline-line" className="block">
                      deserve
                    </span>
                  </span>
                  <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
                    <span data-animate="headline-line" className="block">
                      <em className="italic font-extrabold text-[#DD5036] tracking-[-0.025em] pr-[0.04em]">great</em>{' '}
                      marketing.
                    </span>
                  </span>
                </h1>

                <p
                  data-animate="support-copy"
                  className="absolute left-[2.81%] top-[61.6%] w-[calc(37.5*var(--u))] text-[calc(1.28*var(--u))] font-normal leading-[1.38] tracking-[-0.01em] text-[#171717]/90"
                >
                  <strong className="font-semibold text-[#141414]">More reach. More leads. More growth.</strong>{' '}
                  We help businesses generate qualified enquiries through connected digital, email, and social marketing.
                </p>

                <div
                  data-animate="hero-ctas"
                  className="absolute left-[2.81%] top-[73.4%] flex items-center gap-[calc(2.15*var(--u))] pointer-events-auto"
                >
                  <button
                    type="button"
                    onClick={handleQuoteClick}
                    className={`group px-[calc(1.55*var(--u))] h-[calc(3.53*var(--u))] rounded-full text-[#F3EDE6] transition-colors duration-200 inline-flex items-center justify-center gap-[calc(0.5*var(--u))] text-[calc(1.0*var(--u))] font-medium whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] ${
                      talkActive ? 'bg-[#DD5036]' : 'bg-[#141414] hover:bg-[#DD5036]'
                    }`}
                  >
                    <span>Get a Free Quote</span>
                    <ArrowUpRight className="w-[calc(1.08*var(--u))] h-[calc(1.08*var(--u))] stroke-[2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenCall('Hero Discovery Call')}
                    className="group inline-flex items-center gap-[calc(0.45*var(--u))] pb-[calc(0.24*var(--u))] border-b border-[#171717] text-[calc(1.03*var(--u))] font-medium text-[#171717] hover:text-[#DD5036] hover:border-[#DD5036] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]"
                  >
                    <Calendar className="w-[calc(0.95*var(--u))] h-[calc(0.95*var(--u))] stroke-[2]" />
                    <span>Book a Call</span>
                  </button>
                </div>
              </div>

              <div className="absolute left-0 right-0 top-[92.1%] z-40">
                <ServiceStrip
                  activeServiceId={activeServiceId}
                  onSelectService={handleSelectService}
                  onScrollExplore={handleScrollExplore}
                />
              </div>
            </div>

            {/* Tablet & Mobile Clean Single-Column Layout (< lg) */}
            <div
              data-animate="mobile-hero"
              className={`lg:hidden flex flex-col flex-1 justify-between ${
                heroRevealReady ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div>
                <Navbar
                  variant="light"
                  activeNav={activeNav}
                  activeServiceId={activeServiceId}
                  currentRoute={currentRoute}
                  onSelectNav={handleNavSelect}
                  onSelectService={handleSelectService}
                  onNavigateRoute={navigateToRoute}
                  onQuoteClick={handleQuoteClick}
                  onOpenPricing={() => setPricingDrawerOpen(true)}
                />

                <div className="px-5 sm:px-8 pt-8 sm:pt-10 pb-2">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#171717]">
                      CREATIVE DIGITAL GROWTH AGENCY · WORLDWIDE
                    </span>
                    <span aria-hidden="true" className="w-12 sm:w-24 h-[1px] bg-[#171717]/30 shrink-0" />
                  </div>

                  <h1 className="text-[clamp(2.5rem,10.5vw,4.5rem)] font-extrabold leading-[1.01] tracking-[-0.04em] text-[#141414]">
                    Good businesses
                    <br />
                    deserve
                    <br />
                    <em className="italic text-[#DD5036] pr-1.5">great</em> marketing.
                  </h1>

                  <p className="mt-5 text-base sm:text-xl leading-[1.42] tracking-[-0.01em] text-[#171717]/90 max-w-xl">
                    <strong className="font-semibold text-[#141414]">More reach. More leads. More growth.</strong>{' '}
                    We help businesses generate qualified enquiries through connected digital, email, and social marketing.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-5 sm:gap-7">
                    <button
                      type="button"
                      onClick={handleQuoteClick}
                      className={`group px-6 py-3.5 rounded-full text-[#F3EDE6] transition-colors duration-200 inline-flex items-center gap-2 text-sm sm:text-base font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                        talkActive ? 'bg-[#DD5036]' : 'bg-[#141414] hover:bg-[#DD5036]'
                      }`}
                    >
                      <span>Get a Free Quote</span>
                      <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenCall('Mobile Hero Discovery Call')}
                      className="group inline-flex items-center gap-1.5 pb-1 border-b border-[#171717] text-sm sm:text-base font-medium text-[#171717] hover:text-[#DD5036] hover:border-[#DD5036] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Calendar className="w-4 h-4 stroke-[2]" />
                      <span>Book a Call</span>
                    </button>
                  </div>
                </div>

                <div className="px-4 sm:px-8 pt-2">
                  <MobileCollageStage
                    highlightedCard={highlightedCard}
                    onCardClick={handleCardClick}
                  />
                </div>
              </div>

              <ServiceStrip
                activeServiceId={activeServiceId}
                onSelectService={handleSelectService}
                onScrollExplore={handleScrollExplore}
              />
            </div>
          </section>

          {/* SECTION 02: WHAT WE DO */}
          <WhatWeDoSection
            onSelectServiceCard={(service) => setSelectedCoreService(service)}
            onExploreAllServices={() => setAllServicesDrawerOpen(true)}
            onOpenPricing={() => setPricingDrawerOpen(true)}
          />
        </div>

        {/* SECTION 02B: WHO WE HELP & TARGET MARKETS (Global Delivery) */}
        <WhoWeHelpSection
          onBookCall={(ctx) => handleOpenCall(ctx || 'Who We Help Inquiry')}
          onOpenQuote={(ctx) => handleOpenQuote(ctx || 'Who We Help Scope', 'quote')}
          onOpenPricing={() => setPricingDrawerOpen(true)}
        />

        {/* SECTION 03: OUR PROCESS + READY TO GROW TRANSITION */}
        <ProcessSection
          onOpenQuote={(ctx) => handleOpenQuote(ctx, 'quote')}
          onBookCall={(ctx) => handleOpenCall(ctx)}
          onStepSelect={(step) => handleOpenQuote(`${step.title} (${step.tag})`, 'quote')}
          onScrollNext={() => scrollToSection('about')}
        />

        {/* SECTION 04: WHY HADICPA NETWORK + THE HADICPA ADVANTAGE */}
        <ConnectedGrowthSection
          onSeeServices={() => setAllServicesDrawerOpen(true)}
          onOpenQuote={(svc) => handleOpenQuote(svc, 'quote')}
        />

        {/* SECTION 05: SELECTED WORK */}
        <SelectedWorkSection
          onSelectProject={(project) => setSelectedProject(project)}
          onViewAllProjects={() => navigateToRoute('/work')}
        />

        {/* SECTION 06: CLIENT TESTIMONIALS + MARKETING TOOLS MARQUEE */}
        <TestimonialsSection
          onViewMoreReviews={() => setReviewsDrawerOpen(true)}
        />

        {/* SECTIONS 07 & 08: FAQ + CTA */}
        <FaqAndCtaSection
          onOpenQuote={(ctx) => handleOpenQuote(ctx, 'quote')}
          onBookCall={(ctx) => handleOpenCall(ctx)}
        />
      </>
    );
  };

  return (
    <main id="top" className="min-h-screen w-full bg-[#F3EDE6] text-[#171717] overflow-x-clip">
      {introMounted && currentRoute === '/' && (
        <IntroCurtain
          onRevealStart={handleIntroRevealStart}
          onComplete={handleIntroComplete}
        />
      )}

      {renderPageContent()}

      {/* SECTION 09: GLOBAL FOOTER ACROSS ALL PUBLIC PAGES */}
      {currentRoute !== '/admin' && (
        <FooterSection
          onNavigateSection={(sectionId) => {
            if (sectionId === 'top') {
              setActiveNav('home');
              scrollToSection('top');
              return;
            }
            if (currentRoute !== '/') {
              navigateToRoute('/', sectionId);
              return;
            }
            scrollToSection(sectionId);
          }}
          onNavigateRoute={navigateToRoute}
          onSelectService={(serviceLabel) => handleOpenQuote(serviceLabel, 'quote')}
          onOpenPricing={() => navigateToRoute('/pricing')}
          onOpenQuote={(ctx) => handleOpenQuote(ctx, 'quote')}
          onBookCall={(ctx) => handleOpenCall(ctx)}
          onOpenLegal={(type) => navigateToRoute(type === 'privacy' ? '/privacy-policy' : '/terms')}
        />
      )}

      {/* PERSISTENT FLOATING WHATSAPP (+92 326 6610009) ON PUBLIC PAGES */}
      <FloatingWhatsApp isHidden={isOverlayOpen || currentRoute === '/admin'} />

      {/* INTERACTIVE DRAWERS & MODALS */}
      <QuoteModal
        isOpen={quoteModalOpen}
        initialMode={quoteModalMode}
        initialContext={quoteContext}
        onClose={() => {
          setQuoteModalOpen(false);
          setTalkActive(false);
        }}
        onOpenLegal={(type) => {
          setQuoteModalOpen(false);
          navigateToRoute(type === 'privacy' ? '/privacy-policy' : '/terms');
        }}
      />

      <PricingDrawer
        isOpen={pricingDrawerOpen}
        onClose={() => setPricingDrawerOpen(false)}
        onOpenQuote={(ctx) => handleOpenQuote(ctx, 'quote')}
        onBookCall={(ctx) => handleOpenCall(ctx)}
      />

      <CaseStudyDrawer
        project={selectedProject}
        isAllProjectsMode={allProjectsDrawerOpen}
        onSelectProject={(project) => setSelectedProject(project)}
        onStartSimilar={(category) => handleOpenQuote(category, 'quote')}
        onClose={() => {
          setSelectedProject(null);
          setAllProjectsDrawerOpen(false);
        }}
      />

      <ReviewsDrawer
        isOpen={reviewsDrawerOpen}
        onClose={() => setReviewsDrawerOpen(false)}
        onOpenQuote={(ctx) => handleOpenQuote(ctx, 'call')}
      />

      <ServicesDrawer
        selectedService={selectedCoreService}
        isAllServicesOpen={allServicesDrawerOpen}
        onSelectService={(svc) => setSelectedCoreService(svc)}
        onOpenQuote={(svc) => handleOpenQuote(svc, 'quote')}
        onBookCall={(svc) => handleOpenCall(svc)}
        onOpenPricing={() => navigateToRoute('/pricing')}
        onClose={() => {
          setSelectedCoreService(null);
          setAllServicesDrawerOpen(false);
        }}
      />

      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />

      {currentRoute !== '/admin' && <DeveloperSignature />}
    </main>
  );
}
