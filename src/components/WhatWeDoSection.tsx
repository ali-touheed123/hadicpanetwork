import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CORE_SERVICES, type CoreServiceCard } from '../data/landingData';
import { ArcDomeCurtain, VermilionScribble } from './EditorialDecor';

gsap.registerPlugin(ScrollTrigger);

interface WhatWeDoSectionProps {
  onSelectServiceCard: (service: CoreServiceCard) => void;
  onExploreAllServices: () => void;
  onOpenPricing: () => void;
}

export function WhatWeDoSection({
  onSelectServiceCard,
  onExploreAllServices,
  onOpenPricing,
}: WhatWeDoSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: stage,
          start: 'top 72%',
          once: true,
          refreshPriority: 9,
        },
      });

      // Beat 1: Eyebrow & rule
      tl.from('[data-s02-eyebrow-text]', { y: 12, opacity: 0, duration: 0.5 })
        .from(
          '[data-s02-eyebrow-rule]',
          { scaleX: 0, transformOrigin: 'left center', duration: 0.5 },
          '-=0.38'
        )
        // Beat 2: Masked headline lines & supporting paragraph
        .from(
          '[data-s02-headline-line]',
          {
            yPercent: 108,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power4.out',
          },
          '-=0.3'
        )
        .from(
          '[data-s02-copy]',
          { y: 18, opacity: 0, duration: 0.55 },
          '-=0.38'
        )
        // Beat 3: 3 service cards in strict left-to-right cadence + decor & bottom link
        .from(
          '[data-s02-card]',
          {
            y: 44,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
          },
          '-=0.32'
        )
        .from(
          '[data-s02-decor]',
          { opacity: 0, scale: 0.94, duration: 0.5 },
          '-=0.4'
        )
        .from(
          '[data-s02-footer-cta]',
          { y: 14, opacity: 0, duration: 0.5 },
          '-=0.35'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="what-we-do-heading"
      className="relative z-20 w-full overflow-x-clip bg-transparent"
    >
      {/* Full-bleed architectural dome curtain rising over sticky Hero */}
      <ArcDomeCurtain
        fillColor="#11100E"
        backdropColor="transparent"
        className="-mb-px"
        refreshPriority={9}
      />

      <div
        ref={stageRef}
        className="paper-grain-dark relative w-full text-[#F3EDE6] pt-8 sm:pt-12 lg:pt-14 pb-12 lg:pb-16"
      >
        <div className="w-full px-5 sm:px-8 lg:px-[2.75%]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-5 relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <span
                  data-s02-eyebrow-text
                  className="text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] uppercase text-[#EAE3DB]/90 whitespace-nowrap tabular-nums"
                >
                  WHAT WE DO &nbsp;/&nbsp; 02
                </span>
                <span
                  data-s02-eyebrow-rule
                  aria-hidden="true"
                  className="block w-28 sm:w-36 h-[1px] bg-white/25 shrink-0"
                />
              </div>

              <h2
                id="what-we-do-heading"
                className="text-[clamp(2.15rem,4.1vw,3.65rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#F3EDE6]"
              >
                <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                  <span data-s02-headline-line className="block">
                    Growth doesn&apos;t
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                  <span data-s02-headline-line className="block">
                    happen by accident.
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                  <em data-s02-headline-line className="block italic font-extrabold text-[#DD5036] tracking-[-0.02em]">
                    It takes a connected
                  </em>
                </span>
                <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                  <em data-s02-headline-line className="block italic font-extrabold text-[#DD5036] tracking-[-0.02em]">
                    strategy.
                  </em>
                </span>
              </h2>

              <p
                data-s02-copy
                className="mt-6 text-[15px] sm:text-[17px] leading-[1.48] text-[#EAE3DB]/78 max-w-[40ch]"
              >
                One in-house team uniting digital marketing (SEO, paid ads, CRO &amp; analytics), email automation, and social media under one clear plan.
              </p>
            </div>

            {/* Right Angled 3-Card Collage */}
            <div className="lg:col-span-7 relative pt-6 sm:pt-8 lg:pt-6">
              {/* Hand-drawn white curved arrow top-right */}
              <svg
                data-s02-decor
                aria-hidden="true"
                viewBox="0 0 140 72"
                fill="none"
                className="hidden sm:block absolute -top-6 right-2 lg:right-0 w-28 lg:w-32 h-auto text-[#F3EDE6]/90 pointer-events-none z-20"
              >
                <path
                  d="M126 62 C138 22, 92 -2, 22 30"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M36 16 L18 32 L40 38"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Vermilion scribble peeking behind Card 03 right edge */}
              <div
                data-s02-decor
                className="hidden sm:block absolute -right-8 lg:-right-12 bottom-4 pointer-events-none z-0 -rotate-6"
              >
                <VermilionScribble className="w-32 lg:w-40 h-auto opacity-95" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 lg:gap-5 items-stretch relative z-10">
                {CORE_SERVICES.map((service) => (
                  <div key={service.id} data-s02-card className="relative flex">
                    {service.hasVermilionPeek && (
                      <div
                        aria-hidden="true"
                        className="hidden sm:block absolute -top-2.5 -left-2.5 w-[72%] h-[58%] bg-[#DD5036] -rotate-[9deg] z-0"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectServiceCard(service)}
                      className={`group relative z-10 w-full flex flex-col text-left bg-[#EFE9E1] text-[#171717] shadow-[0_18px_40px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out hover:-translate-y-2 hover:rotate-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DD5036] ${service.tiltClass}`}
                    >
                      <div className="w-full aspect-[1.08] overflow-hidden bg-[#1D1C1A]">
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          referrerPolicy="no-referrer"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          draggable={false}
                        />
                      </div>

                      <div className="flex-1 flex flex-col justify-between p-4 lg:p-4.5">
                        <div>
                          <span className="block text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase text-[#DD5036] tabular-nums">
                            {service.tag}
                          </span>
                          <h3 className="mt-1.5 text-[18px] lg:text-[20px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#141414]">
                            {service.title}
                          </h3>
                        </div>

                        <div className="mt-2.5 flex items-end justify-between gap-2">
                          <p className="text-[12.5px] lg:text-[13px] leading-[1.35] text-[#171717]/75">
                            {service.description}
                          </p>
                          <ArrowUpRight className="w-4 h-4 shrink-0 text-[#DD5036] stroke-[2.2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Hairline + Explore Services & Custom Pricing */}
          <div data-s02-footer-cta className="mt-14 lg:mt-16 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onExploreAllServices}
              className="group inline-flex items-center gap-2.5 text-[11px] sm:text-[12px] font-semibold tracking-[0.16em] uppercase text-[#EAE3DB] hover:text-[#DD5036] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DD5036]"
            >
              <span>EXPLORE ALL SERVICES</span>
              <ArrowRight className="w-4 h-4 text-[#DD5036] stroke-[2] transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <span aria-hidden="true" className="hidden sm:inline-block text-white/25">
              /
            </span>
            <button
              type="button"
              onClick={onOpenPricing}
              className="group inline-flex items-center gap-2 text-[11px] sm:text-[12px] font-semibold tracking-[0.16em] uppercase text-[#EAE3DB]/75 hover:text-[#DD5036] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DD5036]"
            >
              <span>CUSTOM PRICING &amp; SCOPE</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#DD5036] stroke-[2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <span aria-hidden="true" className="flex-1 min-w-[40px] h-[1px] bg-white/18" />
          </div>
        </div>
      </div>
    </section>
  );
}
