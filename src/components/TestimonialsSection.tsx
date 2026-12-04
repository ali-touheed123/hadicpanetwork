import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight, Star } from 'lucide-react';
const s06Woman = 'https://hadicpanetwork.com/media/assets/extracted/sections/s06-woman.webp';
import { TESTIMONIALS, type TestimonialItem } from '../data/landingData';
import {
  CurvedWaveEdge,
  MarketingToolsMarquee,
  VermilionScribble,
} from './EditorialDecor';

gsap.registerPlugin(ScrollTrigger);

interface TestimonialsSectionProps {
  onViewMoreReviews: () => void;
}

export function TestimonialsSection({
  onViewMoreReviews,
}: TestimonialsSectionProps) {
  const [startIdx, setStartIdx] = useState(0);
  const [focusedSlot, setFocusedSlot] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Framed dark monolith unfolds seamlessly to full-bleed width on scroll
      gsap.fromTo(
        stage,
        { clipPath: 'inset(0% 4.5% 0% 4.5% round 28px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'power2.out',
          scrollTrigger: {
            trigger: stage,
            start: 'top 92%',
            end: 'top 38%',
            scrub: 0.25,
            refreshPriority: 4,
          },
        }
      );

      // Single strict 1-2-3 Master Timeline for header & copy
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: stage,
          start: 'top 74%',
          once: true,
          refreshPriority: 4,
        },
      });

      tl.from('[data-s06-eyebrow-text]', { y: 12, opacity: 0, duration: 0.45 })
        .from(
          '[data-s06-eyebrow-rule]',
          { scaleX: 0, transformOrigin: 'left center', duration: 0.45 },
          '-=0.32'
        )
        .from('[data-s06-arrows]', { opacity: 0, y: 10, duration: 0.4 }, '-=0.32')
        .from(
          '[data-s06-headline-line]',
          { yPercent: 108, duration: 0.7, stagger: 0.08, ease: 'power4.out' },
          '-=0.28'
        )
        .from('[data-s06-intro]', { y: 16, opacity: 0, duration: 0.48, stagger: 0.08 }, '-=0.35')
        .from('[data-s06-logos]', { y: 18, opacity: 0, duration: 0.5 }, '-=0.2');

      // Counter-parallax portrait rise synced to scroll
      gsap.fromTo(
        '[data-s06-portrait-wrap]',
        { y: 36 },
        {
          y: -12,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: stage,
            start: 'top 90%',
            end: 'bottom 25%',
            scrub: true,
            refreshPriority: 4,
          },
        }
      );

      // Scroll-scrubbed card deck fan-out on entry
      const cards = gsap.utils.toArray<HTMLElement>('[data-s06-card]', stage);
      if (cards.length) {
        gsap.fromTo(
          cards,
          {
            y: 44,
            opacity: 0.25,
            rotate: (i: number) => (i === 0 ? -4 : i === 2 ? 4 : 0),
          },
          {
            y: 0,
            opacity: 1,
            rotate: 0,
            stagger: 0.08,
            ease: 'power2.out',
            force3D: true,
            scrollTrigger: {
              trigger: stage,
              start: 'top 76%',
              end: 'top 32%',
              scrub: true,
              refreshPriority: 4,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const visibleCards: TestimonialItem[] = [
    TESTIMONIALS[startIdx % TESTIMONIALS.length],
    TESTIMONIALS[(startIdx + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(startIdx + 2) % TESTIMONIALS.length],
  ];

  const handlePrev = () => {
    setStartIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setStartIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const renderMonogram = (type: TestimonialItem['monogramType']) => {
    if (type === 'nova') {
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-white fill-none" strokeWidth="1.8">
          <polygon points="4,18 9.5,6 15,18" />
          <polygon points="10,18 15,7 20,18" />
        </svg>
      );
    }
    if (type === 'brightpath') {
      return <span className="text-[15px] font-extrabold text-white leading-none">B</span>;
    }
    if (type === 'luma') {
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-white fill-none" strokeWidth="1.9">
          <circle cx="12" cy="12" r="7.5" />
          <circle cx="12" cy="12" r="3.5" />
        </svg>
      );
    }
    return (
      <span className="text-[13px] font-bold text-white uppercase leading-none">
        {type.slice(0, 1)}
      </span>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative w-full overflow-x-clip bg-[#F3EDE6]"
    >
      <div
        ref={stageRef}
        className="paper-grain-dark relative w-full text-[#F3EDE6] overflow-x-clip will-change-[clip-path]"
      >
        <VermilionScribble className="hidden sm:block absolute top-14 sm:top-16 right-[16%] w-32 lg:w-40 h-auto pointer-events-none opacity-90 -rotate-6 z-0" />

        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-[2.75%] pt-14 sm:pt-18 lg:pt-20 pb-6">
          {/* Eyebrow + Carousel Arrows */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <span
                data-s06-eyebrow-text
                className="text-[11px] sm:text-[12px] font-bold tracking-[0.16em] uppercase text-[#DD5036] whitespace-nowrap tabular-nums"
              >
                06 / CLIENT TESTIMONIALS
              </span>
              <span
                data-s06-eyebrow-rule
                aria-hidden="true"
                className="w-24 sm:w-40 h-[1px] bg-white/25"
              />
            </div>

            <div data-s06-arrows className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonials"
                className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center text-[#F3EDE6] hover:bg-[#DD5036] hover:border-[#DD5036] hover:text-[#141414] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DD5036]"
              >
                <ArrowLeft className="w-4 h-4 stroke-[1.8]" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonials"
                className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center text-[#F3EDE6] hover:bg-[#DD5036] hover:border-[#DD5036] hover:text-[#141414] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DD5036]"
              >
                <ArrowRight className="w-4 h-4 stroke-[1.8]" />
              </button>
            </div>
          </div>

          {/* Main 2-Column Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
            {/* Left Headline + Counter-Parallax Portrait Cutout */}
            <div className="lg:col-span-5 relative">
              <h2
                id="testimonials-heading"
                className="font-editorial text-[clamp(2.35rem,4.3vw,3.95rem)] font-bold leading-[0.98] tracking-[-0.025em]"
              >
                <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                  <span data-s06-headline-line className="block text-[#F3EDE6]">
                    Real words.
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                  <em data-s06-headline-line className="block italic text-[#DD5036]">
                    Real impact.
                  </em>
                </span>
              </h2>

              <p data-s06-intro className="mt-4 text-[14.5px] sm:text-[16px] leading-[1.45] text-[#EAE3DB]/78 max-w-[32ch]">
                Hear from the brands that trusted Hadicpa Network to bring their ideas to life. Click any card to inspect its outcome.
              </p>

              <div data-s06-intro>
                <button
                  type="button"
                  onClick={onViewMoreReviews}
                  className="mt-6 group inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#EAE3DB]/55 text-[#F3EDE6] text-[13px] sm:text-[14px] font-medium hover:bg-[#DD5036] hover:border-[#DD5036] hover:text-[#141414] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DD5036]"
                >
                  <span>View More Reviews</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>

              {/* Cutout Portrait over Vermilion Semicircle */}
              <div
                data-s06-portrait-wrap
                className="relative mt-6 lg:mt-4 w-[275px] sm:w-[310px] lg:w-[340px] mx-auto lg:ml-auto lg:mr-4 pt-6 will-change-transform"
              >
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[255px] sm:w-[295px] h-[140px] sm:h-[160px] rounded-t-full bg-[#DD5036] z-0"
                />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 60 50"
                  fill="none"
                  className="absolute right-6 top-6 w-12 h-10 text-[#F3EDE6] pointer-events-none z-20"
                >
                  <path d="M8 18 L24 4" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
                  <path d="M16 28 L42 18" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
                  <path d="M18 38 L44 38" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
                </svg>

                <img
                  src={s06Woman}
                  alt="Smiling creative client wearing sunglasses and black blazer"
                  referrerPolicy="no-referrer"
                  decoding="async"
                  className="relative z-10 w-full h-auto block [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)]"
                  draggable={false}
                />
              </div>
            </div>

            {/* Right 3 Ivory Textured Testimonial Cards (Scroll-Fanned + Click-to-Spotlight) */}
            <div className="lg:col-span-7 pb-4 lg:pb-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-4 items-stretch">
                {visibleCards.map((item, idx) => {
                  const isFocused = idx === focusedSlot;
                  return (
                    <div key={item.id} data-s06-card className="flex will-change-transform">
                      <button
                        type="button"
                        onClick={() => setFocusedSlot(idx)}
                        className={`paper-card-ivory relative w-full text-left text-[#171717] rounded-md p-5 sm:p-6 shadow-[0_18px_38px_rgba(0,0,0,0.42)] flex flex-col justify-between transition-[transform,box-shadow] duration-300 hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DD5036] ${
                          idx === 0 ? 'lg:-translate-y-3' : idx === 1 ? 'lg:-translate-y-1' : 'lg:translate-y-1'
                        } ${isFocused ? 'ring-2 ring-[#DD5036]' : ''}`}
                      >
                        <div>
                          <div
                            aria-hidden="true"
                            className="font-editorial text-[54px] leading-[0.65] font-extrabold text-[#DD5036] select-none mb-3"
                          >
                            &ldquo;
                          </div>

                          <p className="text-[13.5px] sm:text-[14px] leading-[1.48] text-[#171717]/90 font-medium">
                            &ldquo;{item.quote}&rdquo;
                          </p>
                        </div>

                        <div className="mt-6">
                          <div className="w-10 h-10 rounded-full bg-[#141414] flex items-center justify-center mb-3">
                            {renderMonogram(item.monogramType)}
                          </div>

                          <div className="text-[14.5px] font-bold text-[#141414] leading-tight">
                            {item.author}
                          </div>
                          <div className="text-[12px] text-[#171717]/70 mt-0.5">
                            {item.role}
                          </div>

                          {/* Verified Impact Tag Highlighted on Focused Card */}
                          <div
                            className={`mt-3 text-[11px] font-bold uppercase tracking-[0.06em] transition-colors ${
                              isFocused ? 'text-[#DD5036]' : 'text-[#171717]/55'
                            }`}
                          >
                            {item.impactTag}
                          </div>

                          <div className="mt-3 pt-3 border-t border-[#171717]/18 flex items-center gap-2">
                            <div className="flex items-center gap-0.5 text-[#DD5036]" aria-label={`${item.rating} out of 5 stars`}>
                              {Array.from({ length: 5 }).map((_, starIdx) => (
                                <Star key={starIdx} className="w-3.5 h-3.5 fill-current stroke-none" />
                              ))}
                            </div>
                            <span className="text-[12.5px] font-bold text-[#141414] tabular-nums">
                              {item.rating}
                            </span>
                          </div>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Continuous Left-Scrolling Digital, Email & Social Tools Strip */}
          <div data-s06-logos className="mt-4 lg:mt-0 pt-6 border-t border-white/10">
            <MarketingToolsMarquee />
          </div>
        </div>

        {/* Bottom Curved Wave Transition into FAQ Ivory */}
        <CurvedWaveEdge fillColor="#F3EDE6" direction="up" className="-mb-px" />
      </div>
    </section>
  );
}
