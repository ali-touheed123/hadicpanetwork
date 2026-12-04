import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Calendar, Minus, Plus } from 'lucide-react';
const s07QuestionMark = 'https://hadicpanetwork.com/media/assets/extracted/sections/s07-question-mark.webp';
const s07Woman = 'https://hadicpanetwork.com/media/assets/extracted/sections/s07-woman.webp';
import { AGENCY_META, FAQ_ITEMS, type FaqTopic } from '../data/landingData';
import { DarkBurstTicks, VermilionScribble } from './EditorialDecor';

gsap.registerPlugin(ScrollTrigger);

interface FaqAndCtaSectionProps {
  onOpenQuote: (context?: string) => void;
  onBookCall: (context?: string) => void;
}

const TOPIC_TABS: { id: 'all' | FaqTopic; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'services', label: 'Services' },
  { id: 'pricing', label: 'Pricing & Ads' },
  { id: 'timelines', label: 'Timelines & Regions' },
];

export function FaqAndCtaSection({ onOpenQuote, onBookCall }: FaqAndCtaSectionProps) {
  const [openIds, setOpenIds] = useState<string[]>(['01']);
  const [showExtended, setShowExtended] = useState(false);
  const [activeTopic, setActiveTopic] = useState<'all' | FaqTopic>('all');
  const [finaleMode, setFinaleMode] = useState<'quote' | 'call'>('quote');

  const wrapperRef = useRef<HTMLDivElement>(null);
  const faqSectionRef = useRef<HTMLElement>(null);
  const ctaStageRef = useRef<HTMLDivElement>(null);

  const visibleFaqs =
    activeTopic === 'all'
      ? showExtended
        ? FAQ_ITEMS
        : FAQ_ITEMS.filter((item) => !item.isExtended)
      : FAQ_ITEMS.filter((item) => item.topic === activeTopic);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      window.dispatchEvent(new Event('hadicpa:refresh-scroll'));
    }, 320);
    return () => window.clearTimeout(timer);
  }, [openIds, showExtended, activeTopic]);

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
            refreshPriority: 3,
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
            { y: 22, opacity: 0, duration: 0.5, stagger: 0.07 },
            '-=0.4'
          );

        // Scroll-linked "?" drop & gentle tilt settlement
        gsap.fromTo(
          '[data-s07-qmark]',
          { y: -24, rotate: -10 },
          {
            y: 0,
            rotate: 0,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: faqSectionRef.current,
              start: 'top 78%',
              end: 'center 52%',
              scrub: true,
              refreshPriority: 3,
            },
          }
        );
      }

      // Section 08 Grand Finale: architectural diagonal slice levels flat on scroll + scale lock-in
      if (ctaStageRef.current) {
        gsap.fromTo(
          ctaStageRef.current,
          { clipPath: 'polygon(0% 64px, 100% 0px, 100% 100%, 0% 100%)' },
          {
            clipPath: 'polygon(0% 0px, 100% 0px, 100% 100%, 0% 100%)',
            ease: 'power2.out',
            scrollTrigger: {
              trigger: ctaStageRef.current,
              start: 'top 92%',
              end: 'top 44%',
              scrub: 0.25,
              refreshPriority: 2,
            },
          }
        );

        gsap.fromTo(
          '[data-s08-finale-headline]',
          { scale: 0.94, opacity: 0.55 },
          {
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            force3D: true,
            scrollTrigger: {
              trigger: ctaStageRef.current,
              start: 'top 86%',
              end: 'top 46%',
              scrub: 0.25,
              refreshPriority: 2,
            },
          }
        );

        const ctaTl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger: ctaStageRef.current,
            start: 'top 76%',
            once: true,
            refreshPriority: 2,
          },
        });

        ctaTl
          .from('[data-s08-eyebrow-text]', { y: 12, opacity: 0, duration: 0.45 })
          .from(
            '[data-s08-eyebrow-rule]',
            { scaleX: 0, transformOrigin: 'left center', duration: 0.45 },
            '-=0.32'
          )
          .from('[data-s08-copy]', { y: 14, opacity: 0, duration: 0.48 }, '-=0.25')
          .from('[data-s08-cta-btn]', { y: 14, opacity: 0, duration: 0.48 }, '-=0.28');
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
    setActiveTopic('all');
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

            {/* Center Cutout Collage: Scroll-Settling ? + Thinking Woman */}
            <div
              data-s07-collage
              className="lg:col-span-3 relative flex flex-col items-center justify-end self-end mx-auto w-full max-w-[300px]"
            >
              <div
                data-s07-qmark
                className="relative w-[96px] sm:w-[108px] lg:w-[116px] -mb-2 sm:-mb-3 z-20 pointer-events-none select-none will-change-transform"
              >
                <DarkBurstTicks className="w-10 h-8 absolute -top-1 -right-9 pointer-events-none" />
                <img
                  src={s07QuestionMark}
                  alt=""
                  aria-hidden="true"
                  decoding="async"
                  className="w-full h-auto block"
                  draggable={false}
                />
              </div>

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
                  decoding="async"
                  className="relative z-10 w-full h-auto block"
                  draggable={false}
                />
              </div>
            </div>

            {/* Right Interactive FAQ Topic Filter + Smooth Grid Accordion */}
            <div className="lg:col-span-5 pb-12 lg:pb-16 relative">
              {/* Topic Tabs */}
              <div
                role="tablist"
                aria-label="Filter FAQ topics"
                className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-5 pb-3 border-b border-[#171717]/12"
              >
                {TOPIC_TABS.map((tab) => {
                  const isActive = activeTopic === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveTopic(tab.id);
                        if (tab.id !== 'all') {
                          const firstMatch = FAQ_ITEMS.find((f) => f.topic === tab.id);
                          if (firstMatch) setOpenIds([firstMatch.number]);
                        }
                      }}
                      className={`pb-1 -mb-[13px] border-b-2 text-[12px] font-semibold tracking-[0.04em] transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#DD5036] text-[#141414]'
                          : 'border-transparent text-[#171717]/55 hover:text-[#141414]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-3">
                {visibleFaqs.map((faq) => {
                  const isOpen = openIds.includes(faq.number);
                  return (
                    <div
                      key={faq.number}
                      data-s07-faq-item
                      className={`relative rounded-[22px] bg-[#F8F4EE] border transition-[border-color,box-shadow] duration-200 overflow-hidden ${
                        isOpen
                          ? 'border-[#DD5036]/55 shadow-[0_12px_28px_rgba(23,23,23,0.08)]'
                          : 'border-[#171717]/10 shadow-[0_6px_18px_rgba(23,23,23,0.04)] hover:border-[#171717]/25'
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleItem(faq.number)}
                        className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DD5036]"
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

                      {/* Smooth CSS Grid Expand/Collapse */}
                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="px-5 sm:px-6 pb-5 pt-0.5 pl-12 sm:pl-14 text-[13.5px] sm:text-[14.5px] leading-[1.55] text-[#171717]/80">
                            {faq.answer}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 08: Grand Finale Diagonal Architectural Sweep into Let's Grow Together */}
      <section aria-labelledby="grow-together-heading" className="relative w-full overflow-x-clip bg-[#F3EDE6]">
        <div
          ref={ctaStageRef}
          className="paper-grain-dark relative w-full text-[#F3EDE6] px-5 sm:px-8 lg:px-[2.75%] pt-20 sm:pt-24 pb-16 sm:pb-20 overflow-x-clip will-change-[clip-path]"
        >
          <VermilionScribble className="hidden sm:block absolute -left-8 bottom-0 w-28 sm:w-36 h-auto pointer-events-none -rotate-6" />
          <VermilionScribble className="hidden sm:block absolute -right-8 bottom-2 w-28 sm:w-36 h-auto pointer-events-none rotate-12" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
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
                data-s08-finale-headline
                className="font-editorial text-[clamp(2.1rem,4vw,3.55rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#F3EDE6] origin-left will-change-transform"
              >
                Ready to <em className="italic text-[#DD5036]">grow</em> your brand?
              </h2>

              <p data-s08-copy className="mt-2.5 text-[14.5px] sm:text-[16px] text-[#EAE3DB]/78">
                {finaleMode === 'quote'
                  ? `Share your goals and receive a custom channel proposal within ${AGENCY_META.replyWindow.toLowerCase()}.`
                  : `Reserve a focused strategy call (${AGENCY_META.workingHours}) for your ${AGENCY_META.regions} team.`}
              </p>
            </div>

            {/* Interactive Starting-Path Switcher + Primary Action */}
            <div data-s08-cta-btn className="self-start lg:self-center flex flex-col sm:items-end gap-4">
              <div className="inline-flex items-center gap-5 border-b border-white/15 pb-2">
                <button
                  type="button"
                  onClick={() => setFinaleMode('quote')}
                  className={`text-[11.5px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    finaleMode === 'quote'
                      ? 'text-[#DD5036]'
                      : 'text-[#EAE3DB]/50 hover:text-[#EAE3DB]'
                  }`}
                >
                  01 / Custom Quote
                </button>
                <button
                  type="button"
                  onClick={() => setFinaleMode('call')}
                  className={`text-[11.5px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    finaleMode === 'call'
                      ? 'text-[#DD5036]'
                      : 'text-[#EAE3DB]/50 hover:text-[#EAE3DB]'
                  }`}
                >
                  02 / Discovery Call
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                {finaleMode === 'quote' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onBookCall('Discovery Call')}
                      className="inline-flex items-center gap-1.5 pb-1 border-b border-[#EAE3DB]/60 text-[#F3EDE6] text-[13.5px] sm:text-[14.5px] font-medium hover:text-[#DD5036] hover:border-[#DD5036] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Calendar className="w-4 h-4 stroke-[2]" />
                      <span>Book a Call</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenQuote('Ready to Grow Inquiry')}
                      className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#DD5036] hover:bg-[#c8432b] text-[#141414] text-[14px] sm:text-[15px] font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3EDE6]"
                    >
                      <span>Get a Free Quote</span>
                      <ArrowUpRight className="w-4 h-4 stroke-[2.2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => onOpenQuote('Ready to Grow Inquiry')}
                      className="inline-flex items-center gap-1.5 pb-1 border-b border-[#EAE3DB]/60 text-[#F3EDE6] text-[13.5px] sm:text-[14.5px] font-medium hover:text-[#DD5036] hover:border-[#DD5036] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Get a Free Quote</span>
                      <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onBookCall('Finale Discovery Call')}
                      className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#DD5036] hover:bg-[#c8432b] text-[#141414] text-[14px] sm:text-[15px] font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3EDE6]"
                    >
                      <Calendar className="w-4 h-4 stroke-[2]" />
                      <span>Book a Discovery Call</span>
                      <ArrowUpRight className="w-4 h-4 stroke-[2.2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
