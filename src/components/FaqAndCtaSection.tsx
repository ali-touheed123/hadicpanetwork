import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import s07QuestionMark from '../assets/extracted/sections/s07-question-mark.webp';
import s07Woman from '../assets/extracted/sections/s07-woman.webp';
import { FAQ_ITEMS } from '../data/landingData';
import { ArcDomeCurtain, DarkBurstTicks, VermilionScribble } from './EditorialDecor';

gsap.registerPlugin(ScrollTrigger);

interface FaqAndCtaSectionProps {
  onOpenQuote: (context?: string) => void;
}

export function FaqAndCtaSection({ onOpenQuote }: FaqAndCtaSectionProps) {
  const [openIds, setOpenIds] = useState<string[]>([]);
  const [showExtended, setShowExtended] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const faqSectionRef = useRef<HTMLElement>(null);
  const ctaStageRef = useRef<HTMLDivElement>(null);

  const visibleFaqs = showExtended
    ? FAQ_ITEMS
    : FAQ_ITEMS.filter((item) => !item.isExtended);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      window.dispatchEvent(new Event('hadicpa:refresh-scroll'));
    });
    return () => cancelAnimationFrame(raf);
  }, [openIds, showExtended]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Section 07 Strict 1-2-3 Master Timeline
      if (faqSectionRef.current) {
        const faqTl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger: faqSectionRef.current,
            start: 'top 72%',
            once: true,
            refreshPriority: 4,
          },
        });

        faqTl
          .from('[data-s07-eyebrow-text]', { y: 12, opacity: 0, duration: 0.45 })
          .from(
            '[data-s07-eyebrow-rule]',
            { scaleX: 0, transformOrigin: 'left center', duration: 0.45 },
            '-=0.32'
          )
          .from(
            '[data-s07-headline-line]',
            { yPercent: 108, duration: 0.7, stagger: 0.08, ease: 'power4.out' },
            '-=0.28'
          )
          .from('[data-s07-intro]', { y: 16, opacity: 0, duration: 0.48, stagger: 0.08 }, '-=0.35')
          .from('[data-s07-collage]', { y: 28, opacity: 0, duration: 0.6 }, '-=0.38')
          .from(
            '[data-s07-faq-item]',
            { y: 26, opacity: 0, duration: 0.55, stagger: 0.075 },
            '-=0.42'
          );
      }

      // Section 08 Strict 1-2-3 Master Timeline
      if (ctaStageRef.current) {
        const ctaTl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger: ctaStageRef.current,
            start: 'top 76%',
            once: true,
            refreshPriority: 3,
          },
        });

        ctaTl
          .from('[data-s08-eyebrow-text]', { y: 12, opacity: 0, duration: 0.45 })
          .from(
            '[data-s08-eyebrow-rule]',
            { scaleX: 0, transformOrigin: 'left center', duration: 0.45 },
            '-=0.32'
          )
          .from(
            '[data-s08-headline-line]',
            { yPercent: 108, duration: 0.7, ease: 'power4.out' },
            '-=0.28'
          )
          .from('[data-s08-copy]', { y: 14, opacity: 0, duration: 0.48 }, '-=0.35')
          .from('[data-s08-cta-btn]', { y: 14, opacity: 0, duration: 0.48 }, '-=0.32');
      }
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const toggleItem = (num: string) => {
    setOpenIds((prev) =>
      prev.includes(num) ? prev.filter((id) => id !== num) : [...prev, num]
    );
  };

  const handleExploreMore = () => {
    setShowExtended((prev) => {
      const next = !prev;
      if (next) {
        setOpenIds(['01', '06']);
      }
      return next;
    });
  };

  return (
    <div ref={wrapperRef} id="faq" className="relative w-full overflow-x-clip">
      {/* Section 07: FAQ */}
      <section
        ref={faqSectionRef}
        aria-labelledby="faq-heading"
        className="paper-grain-light relative w-full text-[#171717] pt-12 sm:pt-16 lg:pt-20 pb-0"
      >
        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-[2.75%]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
            {/* Left Copy Column */}
            <div className="lg:col-span-4 pb-6 lg:pb-16">
              <div className="flex items-center gap-4 mb-5">
                <span
                  data-s07-eyebrow-text
                  className="text-[11px] sm:text-[12px] font-bold tracking-[0.16em] uppercase text-[#DD5036] whitespace-nowrap tabular-nums"
                >
                  07 / FAQ
                </span>
                <span
                  data-s07-eyebrow-rule
                  aria-hidden="true"
                  className="w-32 sm:w-44 h-[1px] bg-[#171717]/25"
                />
              </div>

              <h2
                id="faq-heading"
                className="font-editorial text-[clamp(2.3rem,4.1vw,3.75rem)] font-bold leading-[0.98] tracking-[-0.025em] text-[#141414]"
              >
                <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                  <span data-s07-headline-line className="block">
                    Got questions?
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                  <em data-s07-headline-line className="block italic text-[#DD5036]">
                    We&apos;ve got
                  </em>
                </span>
                <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                  <span data-s07-headline-line className="block">
                    answers.
                  </span>
                </span>
              </h2>

              <p data-s07-intro className="mt-5 text-[14.5px] sm:text-[16px] leading-[1.48] text-[#171717]/80 max-w-[30ch]">
                Find quick answers to the most common questions about our services, process, and how we work.
              </p>

              <div data-s07-intro>
                <button
                  type="button"
                  onClick={handleExploreMore}
                  className="mt-7 group inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#171717]/65 text-[#141414] text-[13px] sm:text-[14px] font-medium hover:bg-[#141414] hover:text-[#F3EDE6] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]"
                >
                  <span>{showExtended ? 'Show Core FAQs' : 'Explore More FAQs'}</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>

            {/* Center Cutout Collage: Textured ? + Thinking Woman */}
            <div
              data-s07-collage
              className="lg:col-span-3 relative flex flex-col items-center justify-end self-end mx-auto w-full max-w-[300px]"
            >
              {/* Distressed Question Mark + Burst Ticks */}
              <div className="relative w-[96px] sm:w-[108px] lg:w-[116px] -mb-2 sm:-mb-3 z-20 pointer-events-none select-none">
                <DarkBurstTicks className="w-10 h-8 absolute -top-1 -right-9 pointer-events-none" />
                <img
                  src={s07QuestionMark}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-auto block"
                  draggable={false}
                />
              </div>

              {/* Smooth Organic Vermilion Shapes + Thinking Woman Cutout */}
              <div className="relative w-[235px] sm:w-[265px] lg:w-full max-w-[295px] mx-auto">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 240"
                  className="absolute inset-x-0 bottom-0 w-full h-auto pointer-events-none z-0"
                >
                  <path
                    d="M24 210 C12 182, 34 156, 62 164 C88 172, 96 202, 74 222 C52 238, 32 230, 24 210 Z"
                    fill="#DD5036"
                  />
                  <path
                    d="M174 88 C184 44, 226 18, 258 34 C286 48, 290 106, 272 160 C256 208, 206 226, 178 198 C154 174, 166 124, 174 88 Z"
                    fill="#DD5036"
                  />
                </svg>
                <img
                  src={s07Woman}
                  alt="Woman wearing sunglasses resting her chin thoughtfully on her hand"
                  referrerPolicy="no-referrer"
                  className="relative z-10 w-full h-auto block"
                  draggable={false}
                />
              </div>
            </div>

            {/* Right Interactive FAQ Accordion List */}
            <div className="lg:col-span-5 pb-12 lg:pb-16 relative">
              <div className="flex flex-col gap-3">
                {visibleFaqs.map((faq) => {
                  const isOpen = openIds.includes(faq.number);
                  return (
                    <div
                      key={faq.number}
                      data-s07-faq-item
                      className="rounded-[26px] bg-[#F8F4EE] border border-[#171717]/10 shadow-[0_6px_18px_rgba(23,23,23,0.05)] transition-shadow duration-200 hover:shadow-[0_10px_24px_rgba(23,23,23,0.08)]"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleItem(faq.number)}
                        className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DD5036] rounded-[26px]"
                      >
                        <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                          <span className="text-[12.5px] sm:text-[13.5px] font-bold text-[#DD5036] tabular-nums shrink-0">
                            {faq.number}
                          </span>
                          <span className="text-[14px] sm:text-[15.5px] font-medium text-[#141414] leading-snug">
                            {faq.question}
                          </span>
                        </div>

                        <span
                          className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-colors duration-200 ${
                            isOpen
                              ? 'bg-[#141414] border-[#141414] text-[#F3EDE6]'
                              : 'border-[#171717]/65 text-[#141414]'
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="w-3.5 h-3.5 stroke-[2.2]" />
                          ) : (
                            <Plus className="w-3.5 h-3.5 stroke-[2.2]" />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="px-5 sm:px-6 pb-5 pt-0.5 pl-12 sm:pl-14 text-[13.5px] sm:text-[14.5px] leading-[1.55] text-[#171717]/80">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 08: Full-Bleed Architectural Dome Transition into Let's Grow Together CTA */}
      <section aria-labelledby="grow-together-heading" className="relative w-full overflow-x-clip bg-[#F3EDE6]">
        <ArcDomeCurtain
          fillColor="#11100E"
          backdropColor="#F3EDE6"
          className="-mb-px"
          refreshPriority={3}
        />

        <div
          ref={ctaStageRef}
          className="paper-grain-dark relative w-full text-[#F3EDE6] px-5 sm:px-8 lg:px-[2.75%] pt-8 sm:pt-12 pb-16 sm:pb-20 overflow-x-clip"
        >
          <VermilionScribble className="hidden sm:block absolute -left-8 bottom-0 w-28 sm:w-36 h-auto pointer-events-none -rotate-6" />
          <VermilionScribble className="hidden sm:block absolute -right-8 bottom-2 w-28 sm:w-36 h-auto pointer-events-none rotate-12" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div>
              <div className="flex items-center gap-4 mb-3">
                <span
                  data-s08-eyebrow-text
                  className="text-[11px] sm:text-[12px] font-bold tracking-[0.16em] uppercase text-[#DD5036] whitespace-nowrap tabular-nums"
                >
                  08 / LET&apos;S GROW TOGETHER
                </span>
                <span
                  data-s08-eyebrow-rule
                  aria-hidden="true"
                  className="w-32 sm:w-44 h-[1px] bg-white/25"
                />
              </div>

              <h2
                id="grow-together-heading"
                className="font-editorial text-[clamp(2.1rem,4vw,3.55rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#F3EDE6]"
              >
                <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                  <span data-s08-headline-line className="block">
                    Ready to <em className="italic text-[#DD5036]">grow</em> your brand?
                  </span>
                </span>
              </h2>

              <p data-s08-copy className="mt-2.5 text-[14.5px] sm:text-[16px] text-[#EAE3DB]/78">
                Let&apos;s create a marketing strategy that works. Together.
              </p>
            </div>

            <button
              data-s08-cta-btn
              type="button"
              onClick={() => onOpenQuote('Ready to Grow Inquiry')}
              className="group self-start md:self-center inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#DD5036] hover:bg-[#c8432b] text-[#141414] text-[14px] sm:text-[15px] font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3EDE6]"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
