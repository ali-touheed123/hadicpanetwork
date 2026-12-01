import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import arrowVermilion from './assets/extracted/arrow-vermilion.webp';
import { Navbar } from './components/Navbar';
import {
  DesktopCollageLayers,
  MobileCollageStage,
  type CollageHighlightTarget,
} from './components/CollageStage';
import { ServiceStrip } from './components/ServiceStrip';
import type { ServiceItem } from './data/heroContent';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const heroRef = useRef<HTMLElement>(null);
  const [activeNav, setActiveNav] = useState<string>('home');
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [highlightedCard, setHighlightedCard] = useState<CollageHighlightTarget>(null);
  const [talkActive, setTalkActive] = useState(false);

  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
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

        // 6. Subtle cursor-based parallax across desktop collage layers
        const isFinePointer = window.matchMedia('(pointer: fine)').matches;
        let onMove: ((e: PointerEvent) => void) | null = null;
        let onLeave: (() => void) | null = null;

        if (isFinePointer) {
          const parallaxEls = gsap.utils.toArray<HTMLElement>('[data-parallax]');
          const setters = parallaxEls.map((el) => ({
            depth: parseFloat(el.dataset.parallax || '0.5'),
            setX: gsap.quickTo(el, 'x', { duration: 0.65, ease: 'power3.out' }),
            setY: gsap.quickTo(el, 'y', { duration: 0.65, ease: 'power3.out' }),
          }));

          onMove = (e: PointerEvent) => {
            const rect = root.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            setters.forEach(({ depth, setX, setY }) => {
              setX(nx * 18 * depth);
              setY(ny * 14 * depth);
            });
          };

          onLeave = () => {
            setters.forEach(({ setX, setY }) => {
              setX(0);
              setY(0);
            });
          };

          root.addEventListener('pointermove', onMove);
          root.addEventListener('pointerleave', onLeave);
        }

        // 7. Natural ScrollTrigger depth transition
        gsap.to('[data-animate="portrait"]', {
          yPercent: -3,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });

        return () => {
          if (onMove) root.removeEventListener('pointermove', onMove);
          if (onLeave) root.removeEventListener('pointerleave', onLeave);
        };
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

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
  };

  const handleTalkClick = () => {
    setActiveNav('contact');
    setTalkActive((prev) => !prev);
  };

  const handleScrollExplore = () => {
    handleExploreCycle();
    window.scrollTo({
      top: document.documentElement.scrollHeight - window.innerHeight,
      behavior: 'smooth',
    });
  };

  return (
    <main id="top" className="min-h-screen w-full bg-[#F3EDE6] text-[#171717] overflow-x-clip">
      <section
        ref={heroRef}
        aria-label="Hadicpa Network Hero"
        className="hero-cqw relative w-full min-h-screen bg-[#F3EDE6] overflow-x-clip flex flex-col justify-between"
      >
        {/* Desktop aspect-locked stage (exact 1672x941 geometry) */}
        <div className="hidden lg:block relative w-full aspect-[1672/941] my-auto">
          {/* Navbar bottom hairline divider sits at z-10 beneath skyline z-20 */}
          <div
            aria-hidden="true"
            className="absolute top-[5.98cqw] left-[2.69%] right-[2.69%] h-[1px] bg-[#171717]/25 pointer-events-none z-10"
          />

          <Navbar
            activeNav={activeNav}
            activeServiceId={activeServiceId}
            onSelectNav={(id) => {
              setActiveNav(id);
              if (id === 'home') {
                setActiveServiceId(null);
                setHighlightedCard(null);
              }
            }}
            onSelectService={handleSelectService}
            onTalkClick={handleTalkClick}
          />

          {/* Right-side layered photographic & graphic collage */}
          <DesktopCollageLayers
            highlightedCard={highlightedCard}
            onCardClick={handleCardClick}
          />

          {/* Hand-drawn vermilion arrow pointing to the smartphone card */}
          <div
            data-parallax="0.6"
            data-animate="arrow-vermilion"
            className="absolute left-[25.72%] top-[68.01%] w-[12.08%] z-30 pointer-events-none select-none will-change-transform"
          >
            <img
              src={arrowVermilion}
              alt=""
              aria-hidden="true"
              className="w-full h-auto block"
              draggable={false}
            />
          </div>

          {/* Exact absolute-positioned Left Editorial Column relative to 1672x941 stage */}
          <div className="absolute inset-0 z-30 pointer-events-none">
            {/* Eyebrow (y=190 -> 20.19% of 941) */}
            <div className="absolute left-[2.75%] top-[20.19%] flex items-center gap-[1.61%]">
              <span
                data-animate="eyebrow-text"
                className="text-[0.75cqw] font-semibold tracking-[0.23em] uppercase text-[#171717] whitespace-nowrap"
              >
                CREATIVE DIGITAL GROWTH AGENCY
              </span>
              <span
                data-animate="eyebrow-rule"
                aria-hidden="true"
                className="block w-[9.27cqw] h-[1px] bg-[#171717]/30 shrink-0"
              />
            </div>

            {/* Stacked 3-Line Headline (y=240..574 -> top ~ 25.3%) */}
            <h1 className="absolute left-[2.75%] top-[25.3%] text-[6.02cqw] font-extrabold leading-[0.98] tracking-[-0.030em] text-[#141414]">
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
                  <em className="italic font-extrabold text-[#DD5036] tracking-[-0.022em] pr-[0.03em]">great</em>{' '}
                  marketing.
                </span>
              </span>
            </h1>

            {/* Supporting Copy (y=586..664 -> top ~ 62.0%) */}
            <p
              data-animate="support-copy"
              className="absolute left-[2.81%] top-[62.0%] w-[36.2%] text-[1.40cqw] font-normal leading-[1.39] tracking-[-0.008em] text-[#171717]/90"
            >
              We help ambitious businesses turn their ideas into brands people remember.
            </p>

            {/* Primary & Secondary CTAs (y=686..745 -> top ~ 72.9%) */}
            <div
              data-animate="hero-ctas"
              className="absolute left-[2.81%] top-[72.9%] flex items-center gap-[2.15cqw] pointer-events-auto"
            >
              <button
                type="button"
                onClick={handleTalkClick}
                className={`group w-[10.05cqw] h-[3.53cqw] rounded-full text-[#F3EDE6] transition-colors duration-200 inline-flex items-center justify-center gap-[0.5cqw] text-[1.03cqw] font-medium whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] ${
                  talkActive
                    ? 'bg-[#DD5036]'
                    : 'bg-[#141414] hover:bg-[#DD5036]'
                }`}
              >
                <span>Let&apos;s talk</span>
                <ArrowUpRight className="w-[1.08cqw] h-[1.08cqw] stroke-[2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={handleExploreCycle}
                className="group inline-flex items-center gap-[0.45cqw] pb-[0.38cqw] border-b border-[#171717] text-[1.03cqw] font-medium text-[#171717] hover:text-[#DD5036] hover:border-[#DD5036] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]"
              >
                <span>Explore our work</span>
                <ArrowDown className="w-[1.02cqw] h-[1.02cqw] stroke-[2] transition-transform duration-200 group-hover:translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Bottom Service Strip (y=865..881 -> top ~ 91.9%) */}
          <div className="absolute left-0 right-0 top-[91.85%] z-40">
            <ServiceStrip
              activeServiceId={activeServiceId}
              onSelectService={handleSelectService}
              onScrollExplore={handleScrollExplore}
            />
          </div>
        </div>

        {/* Tablet & Mobile Clean Single-Column Layout (< lg) */}
        <div className="lg:hidden flex flex-col flex-1 justify-between">
          <div>
            <Navbar
              activeNav={activeNav}
              activeServiceId={activeServiceId}
              onSelectNav={(id) => {
                setActiveNav(id);
                if (id === 'home') {
                  setActiveServiceId(null);
                  setHighlightedCard(null);
                }
              }}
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
    </main>
  );
}
