import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import arrowVermilion from './assets/extracted/arrow-vermilion.webp';
import { Navbar } from './components/Navbar';
import {
  DesktopCollageLayers,
  MobileCollageStage,
  type CollageHighlightTarget,
} from './components/CollageStage';
import { ServiceStrip } from './components/ServiceStrip';
import { WhatWeDoSection } from './components/WhatWeDoSection';
import { ProcessSection } from './components/ProcessSection';
import { ConnectedGrowthSection } from './components/ConnectedGrowthSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqAndCtaSection } from './components/FaqAndCtaSection';
import { FooterSection } from './components/FooterSection';
import {
  CaseStudyDrawer,
  LegalModal,
  QuoteModal,
  ReviewsDrawer,
  ServicesDrawer,
} from './components/InteractiveOverlays';
import { IntroCurtain } from './components/IntroCurtain';
import type { ServiceItem } from './data/heroContent';
import type { CoreServiceCard, ProjectCaseStudy } from './data/landingData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const heroRef = useRef<HTMLElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [activeNav, setActiveNav] = useState<string>('home');
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [highlightedCard, setHighlightedCard] = useState<CollageHighlightTarget>(null);
  const [talkActive, setTalkActive] = useState(false);

  // Interactive Overlay State
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteContext, setQuoteContext] = useState<string | undefined>(undefined);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [allProjectsDrawerOpen, setAllProjectsDrawerOpen] = useState(false);
  const [reviewsDrawerOpen, setReviewsDrawerOpen] = useState(false);
  const [selectedCoreService, setSelectedCoreService] = useState<CoreServiceCard | null>(null);
  const [allServicesDrawerOpen, setAllServicesDrawerOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);

  // Opening Preloader Curtain State
  const [introMounted, setIntroMounted] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [heroRevealReady, setHeroRevealReady] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const handleIntroRevealStart = useCallback(() => {
    setHeroRevealReady(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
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

  // Lock background Lenis scroll while intro curtain or interactive drawers/modals are active
  const isOverlayOpen =
    introMounted ||
    quoteModalOpen ||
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

  useEffect(() => {
    const root = heroRef.current;
    if (!root || !heroRevealReady) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        gsap.set('.hero-stage', { autoAlpha: 1 });
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        // 1. Navbar subtle entrance
        tl.from('[data-animate="navbar"]', {
          y: -14,
          opacity: 0,
          duration: 0.65,
        });

        // 2. Eyebrow & horizontal rule
        tl.from(
          '[data-animate="eyebrow-text"]',
          { y: 10, opacity: 0, duration: 0.5 },
          '-=0.4'
        ).from(
          '[data-animate="eyebrow-rule"]',
          { scaleX: 0, transformOrigin: 'left center', duration: 0.55 },
          '-=0.4'
        );

        // 3. Headline line reveal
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

        // 4. Supporting text & CTAs
        tl.from(
          '[data-animate="support-copy"]',
          { y: 16, opacity: 0, duration: 0.55 },
          '-=0.38'
        ).from(
          '[data-animate="hero-ctas"] > *',
          { y: 14, opacity: 0, duration: 0.5, stagger: 0.08 },
          '-=0.4'
        );

        // 5. Right-side layered collage & portrait clipping-mask reveal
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

        // 6. Subtle portrait parallax + calm Hero hold recede under Section 02 dome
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

      // Ensure document-order ScrollTrigger calculation across all sections
      requestAnimationFrame(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      });
    }, heroRef);

    return () => ctx.revert();
  }, [heroRevealReady]);

  const scrollToSection = (sectionId: string) => {
    const lenis = lenisRef.current;
    if (sectionId === 'top') {
      if (lenis) {
        lenis.scrollTo(0, {
          duration: 1.1,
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
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleOpenQuote = (context?: string) => {
    setQuoteContext(context);
    setQuoteModalOpen(true);
    setTalkActive(true);
  };

  const handleNavSelect = (id: string) => {
    setActiveNav(id);
    if (id === 'home') {
      setActiveServiceId(null);
      setHighlightedCard(null);
      scrollToSection('top');
    } else if (id === 'services') {
      scrollToSection('services');
    } else if (id === 'work') {
      scrollToSection('work');
    } else if (id === 'about') {
      scrollToSection('about');
    } else if (id === 'insights') {
      scrollToSection('testimonials');
    } else if (id === 'contact') {
      scrollToSection('contact');
    }
  };

  const handleSelectService = (service: ServiceItem) => {
    setActiveNav('services');
    setActiveServiceId((prev) => {
      const next = prev === service.id ? null : service.id;
      setHighlightedCard(next ? service.targetCard : null);
      return next;
    });
  };

  const handleCardClick = (target: Exclude<CollageHighlightTarget, null>) => {
    setHighlightedCard((prev) => (prev === target ? null : target));
  };

  const handleExploreCycle = () => {
    setActiveNav('work');
    const order: Exclude<CollageHighlightTarget, null>[] = ['smartphone', 'team', 'building', 'portrait'];
    setHighlightedCard((prev) => {
      if (!prev) return order[0];
      const nextIdx = (order.indexOf(prev) + 1) % order.length;
      return order[nextIdx];
    });
    scrollToSection('work');
  };

  const handleTalkClick = () => {
    setActiveNav('contact');
    handleOpenQuote('Connected Growth Strategy');
  };

  const handleScrollExplore = () => {
    scrollToSection('services');
  };

  return (
    <main id="top" className="min-h-screen w-full bg-[#F3EDE6] text-[#171717] overflow-x-clip">
      {introMounted && (
        <IntroCurtain
          onRevealStart={handleIntroRevealStart}
          onComplete={handleIntroComplete}
        />
      )}

      {/* SECTION 01 + 02 OVERLAP STAGE: Sticky Hero recedes beneath Section 02's dome */}
      <div className="relative w-full">
        {/* SECTION 01: PRESERVED HERO */}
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
            activeNav={activeNav}
            activeServiceId={activeServiceId}
            onSelectNav={handleNavSelect}
            onSelectService={handleSelectService}
            onTalkClick={handleTalkClick}
          />

          {/* Right-side layered photographic & graphic collage */}
          <DesktopCollageLayers
            highlightedCard={highlightedCard}
            onCardClick={handleCardClick}
          />

          {/* Hand-drawn vermilion arrow pointing to the smartphone card (anchored to right collage scale) */}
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
            {/* Eyebrow (y=190 -> 20.19% of 941) */}
            <div className="absolute left-[2.75%] top-[20.19%] flex items-center gap-[calc(1.50*var(--u))]">
              <span
                data-animate="eyebrow-text"
                className="text-[calc(0.75*var(--u))] font-semibold tracking-[0.23em] uppercase text-[#171717] whitespace-nowrap"
              >
                CREATIVE DIGITAL GROWTH AGENCY
              </span>
              <span
                data-animate="eyebrow-rule"
                aria-hidden="true"
                className="block w-[calc(9.27*var(--u))] h-[1px] bg-[#171717]/35 shrink-0"
              />
            </div>

            {/* Stacked 3-Line Headline (y=247..574 -> top ~ 25.9%) */}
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

            {/* Supporting Copy (y=586..674 -> top ~ 62.2%) */}
            <p
              data-animate="support-copy"
              className="absolute left-[2.81%] top-[62.2%] w-[calc(35.0*var(--u))] text-[calc(1.38*var(--u))] font-normal leading-[1.38] tracking-[-0.01em] text-[#171717]/90"
            >
              We help ambitious businesses turn their ideas into brands people remember.
            </p>

            {/* Primary & Secondary CTAs (y=686..745 -> top ~ 72.9%) */}
            <div
              data-animate="hero-ctas"
              className="absolute left-[2.81%] top-[72.9%] flex items-center gap-[calc(2.15*var(--u))] pointer-events-auto"
            >
              <button
                type="button"
                onClick={handleTalkClick}
                className={`group w-[calc(10.05*var(--u))] h-[calc(3.53*var(--u))] rounded-full text-[#F3EDE6] transition-colors duration-200 inline-flex items-center justify-center gap-[calc(0.5*var(--u))] text-[calc(1.03*var(--u))] font-medium whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] ${
                  talkActive
                    ? 'bg-[#DD5036]'
                    : 'bg-[#141414] hover:bg-[#DD5036]'
                }`}
              >
                <span>Let&apos;s talk</span>
                <ArrowUpRight className="w-[calc(1.08*var(--u))] h-[calc(1.08*var(--u))] stroke-[2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={handleExploreCycle}
                className="group inline-flex items-center gap-[calc(0.45*var(--u))] pb-[calc(0.24*var(--u))] border-b border-[#171717] text-[calc(1.03*var(--u))] font-medium text-[#171717] hover:text-[#DD5036] hover:border-[#DD5036] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]"
              >
                <span>Explore our work</span>
                <ArrowDown className="w-[calc(1.02*var(--u))] h-[calc(1.02*var(--u))] stroke-[2] transition-transform duration-200 group-hover:translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Bottom Service Strip (y=865..881 -> top ~ 92.1%) */}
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
              activeNav={activeNav}
              activeServiceId={activeServiceId}
              onSelectNav={handleNavSelect}
              onSelectService={handleSelectService}
              onTalkClick={handleTalkClick}
            />

            <div className="px-5 sm:px-8 pt-8 sm:pt-10 pb-2">
              <div className="flex items-center gap-3 mb-5">
                <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#171717]">
                  CREATIVE DIGITAL GROWTH AGENCY
                </span>
                <span aria-hidden="true" className="w-16 sm:w-28 h-[1px] bg-[#171717]/30 shrink-0" />
              </div>

              <h1 className="text-[clamp(2.5rem,10.5vw,4.5rem)] font-extrabold leading-[1.01] tracking-[-0.04em] text-[#141414]">
                Good businesses
                <br />
                deserve
                <br />
                <em className="italic text-[#DD5036] pr-1.5">great</em> marketing.
              </h1>

              <p className="mt-5 text-base sm:text-xl leading-[1.42] tracking-[-0.01em] text-[#171717]/90 max-w-xl">
                We help ambitious businesses turn their ideas into brands people remember.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-5 sm:gap-7">
                <button
                  type="button"
                  onClick={handleTalkClick}
                  className={`group px-6 py-3.5 rounded-full text-[#F3EDE6] transition-colors duration-200 inline-flex items-center gap-2 text-sm sm:text-base font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                    talkActive ? 'bg-[#DD5036]' : 'bg-[#141414] hover:bg-[#DD5036]'
                  }`}
                >
                  <span>Let&apos;s talk</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                </button>

                <button
                  type="button"
                  onClick={handleExploreCycle}
                  className="group inline-flex items-center gap-1.5 pb-1 border-b border-[#171717] text-sm sm:text-base font-medium text-[#171717] hover:text-[#DD5036] hover:border-[#DD5036] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore our work</span>
                  <ArrowDown className="w-4 h-4 stroke-[2]" />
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

      {/* SECTION 02: WHAT WE DO (Slides over sticky Hero via circular portal) */}
      <WhatWeDoSection
        onSelectServiceCard={(service) => setSelectedCoreService(service)}
        onExploreAllServices={() => setAllServicesDrawerOpen(true)}
      />
      </div>

      {/* SECTION 03: OUR PROCESS + READY TO GROW TRANSITION */}
      <ProcessSection
        onOpenQuote={handleOpenQuote}
        onStepSelect={(step) => handleOpenQuote(`${step.title} (${step.tag})`)}
        onScrollNext={() => scrollToSection('about')}
      />

      {/* SECTION 04: WHY HADICPA NETWORK + THE HADICPA ADVANTAGE + LET'S GROW STRIP */}
      <ConnectedGrowthSection
        onSeeServices={() => setAllServicesDrawerOpen(true)}
        onOpenQuote={handleOpenQuote}
      />

      {/* SECTION 05: SELECTED WORK */}
      <SelectedWorkSection
        onSelectProject={(project) => setSelectedProject(project)}
        onViewAllProjects={() => setAllProjectsDrawerOpen(true)}
      />

      {/* SECTION 06: CLIENT TESTIMONIALS + LOGOS */}
      <TestimonialsSection
        onViewMoreReviews={() => setReviewsDrawerOpen(true)}
      />

      {/* SECTIONS 07 & 08: FAQ + LET'S GROW TOGETHER CTA */}
      <FaqAndCtaSection onOpenQuote={handleOpenQuote} />

      {/* SECTION 09: EDITORIAL FOOTER */}
      <FooterSection
        onNavigateSection={scrollToSection}
        onSelectService={(serviceLabel) => handleOpenQuote(serviceLabel)}
        onOpenQuote={handleOpenQuote}
        onOpenLegal={(type) => setLegalModalType(type)}
      />

      {/* INTERACTIVE DRAWERS & MODALS */}
      <QuoteModal
        isOpen={quoteModalOpen}
        initialContext={quoteContext}
        onClose={() => {
          setQuoteModalOpen(false);
          setTalkActive(false);
        }}
      />

      <CaseStudyDrawer
        project={selectedProject}
        isAllProjectsMode={allProjectsDrawerOpen}
        onSelectProject={(project) => setSelectedProject(project)}
        onStartSimilar={(category) => handleOpenQuote(category)}
        onClose={() => {
          setSelectedProject(null);
          setAllProjectsDrawerOpen(false);
        }}
      />

      <ReviewsDrawer
        isOpen={reviewsDrawerOpen}
        onClose={() => setReviewsDrawerOpen(false)}
        onOpenQuote={handleOpenQuote}
      />

      <ServicesDrawer
        selectedService={selectedCoreService}
        isAllServicesOpen={allServicesDrawerOpen}
        onSelectService={(svc) => setSelectedCoreService(svc)}
        onOpenQuote={handleOpenQuote}
        onClose={() => {
          setSelectedCoreService(null);
          setAllServicesDrawerOpen(false);
        }}
      />

      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />
    </main>
  );
}
