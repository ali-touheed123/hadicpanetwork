import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Calendar, Check, ChevronDown, Globe2 } from 'lucide-react';
import {
  AGENCY_META,
  WHO_WE_HELP_GROUPS,
  type CoreChannelName,
} from '../data/landingData';

gsap.registerPlugin(ScrollTrigger);

interface WhoWeHelpSectionProps {
  onBookCall: (context?: string) => void;
  onOpenQuote: (context?: string) => void;
  onOpenPricing: () => void;
}

const ALL_CHANNELS: CoreChannelName[] = [
  'Digital Marketing',
  'Email Marketing',
  'Social Media Marketing',
];

export function WhoWeHelpSection({
  onBookCall,
  onOpenQuote,
  onOpenPricing,
}: WhoWeHelpSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const activeGroup = WHO_WE_HELP_GROUPS[activeIndex] ?? WHO_WE_HELP_GROUPS[0];

  useEffect(() => {
    const section = sectionRef.current;
    const list = listRef.current;
    if (!section || !list) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1-2-3 Master Entrance Timeline for Left Sticky Intro
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
          refreshPriority: 8,
        },
      });

      tl.from('[data-s02b-eyebrow-text]', { y: 12, opacity: 0, duration: 0.45 })
        .from(
          '[data-s02b-eyebrow-rule]',
          { scaleX: 0, transformOrigin: 'left center', duration: 0.45 },
          '-=0.32'
        )
        .from(
          '[data-s02b-headline-line]',
          { yPercent: 108, duration: 0.68, stagger: 0.08, ease: 'power4.out' },
          '-=0.28'
        )
        .from('[data-s02b-intro]', { y: 14, opacity: 0, duration: 0.45, stagger: 0.08 }, '-=0.32')
        .from('[data-s02b-rail]', { y: 16, opacity: 0, duration: 0.48 }, '-=0.28');

      // Continuous vertical vermilion rail fill scrubbed smoothly across the 4 cards (zero hard pin)
      if (railFillRef.current) {
        gsap.fromTo(
          railFillRef.current,
          { scaleY: 0.14 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: list,
              start: 'top 58%',
              end: 'bottom 58%',
              scrub: true,
              refreshPriority: 8,
            },
          }
        );
      }

      // Scroll-synced spotlight index as each segment card crosses the viewport focus zone
      cardRefs.current.forEach((cardEl, idx) => {
        if (!cardEl) return;
        ScrollTrigger.create({
          trigger: cardEl,
          start: 'top 56%',
          end: 'bottom 46%',
          refreshPriority: 8,
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Re-sync Lenis and downstream ScrollTriggers cleanly after a card expands or collapses
  useEffect(() => {
    const timer = window.setTimeout(() => {
      window.dispatchEvent(new Event('hadicpa:refresh-scroll'));
    }, 320);
    return () => window.clearTimeout(timer);
  }, [expandedIndex]);

  const handleJumpToSegment = (idx: number) => {
    setActiveIndex(idx);
    setExpandedIndex(idx);
    const targetCard = cardRefs.current[idx];
    if (targetCard) {
      const rect = targetCard.getBoundingClientRect();
      const top = rect.top + window.scrollY - window.innerHeight * 0.24;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  const handleToggleCard = (idx: number) => {
    setActiveIndex(idx);
    setExpandedIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      ref={sectionRef}
      id="who-we-help"
      aria-labelledby="who-we-help-heading"
      className="paper-grain-dark relative w-full text-[#F3EDE6] overflow-x-clip pt-4 sm:pt-6 pb-16 lg:pb-24"
    >
      <div className="w-full px-5 sm:px-8 lg:px-[2.75%]">
        <div className="border-t border-white/12 pt-10 sm:pt-12 lg:pt-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Sticky Control, Channel Sync & CTA Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-20">
              <div className="flex items-center gap-4 mb-5">
                <span
                  data-s02b-eyebrow-text
                  className="text-[11px] sm:text-[12px] font-semibold tracking-[0.2em] uppercase text-[#DD5036] whitespace-nowrap tabular-nums"
                >
                  WHO WE HELP &nbsp;/&nbsp; US &amp; GULF
                </span>
                <span
                  data-s02b-eyebrow-rule
                  aria-hidden="true"
                  className="block w-24 sm:w-32 h-[1px] bg-white/25 shrink-0"
                />
              </div>

              <h2
                id="who-we-help-heading"
                className="font-editorial text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.04] tracking-[-0.025em] text-[#F3EDE6]"
              >
                <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                  <span data-s02b-headline-line className="block">
                    One team. One plan.
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                  <em data-s02b-headline-line className="block italic text-[#DD5036]">
                    Built for serious growth.
                  </em>
                </span>
              </h2>

              <p
                data-s02b-intro
                className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.5] text-[#EAE3DB]/78 max-w-[40ch]"
              >
                Instead of managing three separate vendors, ambitious teams partner with one in-house squad aligned around qualified enquiries.
              </p>

              {/* Desktop Interactive Scroll Progress Rail + Segment Selector */}
              <div data-s02b-rail className="hidden lg:block mt-7 relative pl-5">
                {/* Base vertical track + live vermilion fill */}
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-white/12 overflow-hidden"
                >
                  <div
                    ref={railFillRef}
                    className="w-full h-full bg-[#DD5036] will-change-transform"
                  />
                </div>

                <div className="flex flex-col gap-2" role="tablist" aria-label="Client segments">
                  {WHO_WE_HELP_GROUPS.map((group, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={group.number}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        onClick={() => handleJumpToSegment(idx)}
                        className={`group flex items-center justify-between gap-3 py-1.5 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DD5036] ${
                          isCurrent
                            ? 'text-[#F3EDE6]'
                            : 'text-[#EAE3DB]/45 hover:text-[#EAE3DB]/85'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`text-[11px] font-bold tracking-[0.14em] tabular-nums transition-colors ${
                              isCurrent ? 'text-[#DD5036]' : 'text-inherit'
                            }`}
                          >
                            {group.number}
                          </span>
                          <span className="text-[13.5px] font-semibold tracking-[-0.01em]">
                            {group.segment}
                          </span>
                        </div>
                        <span
                          aria-hidden="true"
                          className={`text-[10px] font-semibold uppercase tracking-[0.12em] transition-opacity ${
                            isCurrent ? 'opacity-100 text-[#DD5036]' : 'opacity-0 group-hover:opacity-60'
                          }`}
                        >
                          Focus
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Channel Sync Strip (Updates with Active Segment) */}
              <div
                data-s02b-intro
                className="mt-6 pt-4 border-t border-white/12"
              >
                <div className="flex items-center justify-between gap-2 text-[10.5px] font-bold tracking-[0.16em] uppercase text-[#EAE3DB]/60 mb-2.5">
                  <span>LEADING CHANNELS FOR {activeGroup.shortLabel.toUpperCase()}</span>
                  <span className="text-[#DD5036] tabular-nums">{activeGroup.number} / 04</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  {ALL_CHANNELS.map((channel) => {
                    const isActiveChannel = activeGroup.leadChannels.includes(channel);
                    return (
                      <div
                        key={channel}
                        className={`inline-flex items-center gap-2 text-[12px] font-medium transition-opacity duration-200 ${
                          isActiveChannel ? 'text-[#F3EDE6] opacity-100' : 'text-[#EAE3DB]/40 opacity-50'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
                            isActiveChannel ? 'bg-[#DD5036]' : 'bg-white/25'
                          }`}
                        />
                        <span>{channel}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Regional Coverage Line */}
              <div
                data-s02b-intro
                className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-1.5 text-[12px] text-[#EAE3DB]/72"
              >
                <div className="flex items-center gap-2 text-[#F3EDE6] font-medium">
                  <Globe2 className="w-3.5 h-3.5 text-[#DD5036] shrink-0" />
                  <span>Serving Businesses Across the {AGENCY_META.regions}</span>
                </div>
                <div className="text-[#EAE3DB]/55 pl-5.5">
                  {AGENCY_META.workingHours} · {AGENCY_META.replyWindow}
                </div>
              </div>

              {/* Context-Aware Primary & Secondary CTAs */}
              <div data-s02b-intro className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onBookCall(`${activeGroup.segment} Strategy Call`)}
                  className="group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#DD5036] hover:bg-[#c8432b] text-[#141414] text-[13px] sm:text-[13.5px] font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3EDE6]"
                >
                  <Calendar className="w-4 h-4 stroke-[2]" />
                  <span>Book a Call · {activeGroup.shortLabel}</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <button
                  type="button"
                  onClick={onOpenPricing}
                  className="inline-flex items-center gap-1.5 pb-1 border-b border-[#EAE3DB]/45 text-[13px] font-medium text-[#EAE3DB] hover:text-[#DD5036] hover:border-[#DD5036] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>How Custom Pricing Works</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[2]" />
                </button>
              </div>
            </div>

            {/* Mobile Horizontal Quick-Jump Bar (< lg) */}
            <div className="lg:hidden grid grid-cols-2 sm:grid-cols-4 gap-2">
              {WHO_WE_HELP_GROUPS.map((group, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={group.number}
                    type="button"
                    onClick={() => handleJumpToSegment(idx)}
                    className={`px-3 py-2.5 border text-left transition-colors cursor-pointer ${
                      isCurrent
                        ? 'border-[#DD5036] bg-[#1D1B18] text-[#F3EDE6]'
                        : 'border-white/12 bg-[#151412] text-[#EAE3DB]/65'
                    }`}
                  >
                    <span className="block text-[10px] font-bold tracking-[0.14em] text-[#DD5036] tabular-nums">
                      {group.number}
                    </span>
                    <span className="block text-[12px] font-semibold truncate mt-0.5">
                      {group.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Scroll-Spotlighted + Click-to-Expand Editorial Cards */}
            <div ref={listRef} className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
              {WHO_WE_HELP_GROUPS.map((item, idx) => {
                const isSpotlight = idx === activeIndex;
                const isExpanded = idx === expandedIndex;
                const isFocused = isSpotlight || isExpanded;

                return (
                  <div
                    key={item.number}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className={`relative border transition-[opacity,border-color,background-color] duration-300 ${
                      isFocused
                        ? 'border-[#DD5036]/75 bg-[#191815] opacity-100 shadow-[0_18px_44px_rgba(0,0,0,0.34)]'
                        : 'border-white/12 bg-[#141311]/80 opacity-60 hover:opacity-90 hover:border-white/28'
                    }`}
                  >
                    {/* Subtle Left Vermilion Accent Bar on Focused Card */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-0 bottom-0 w-[3px] bg-[#DD5036] transition-opacity duration-300 ${
                        isFocused ? 'opacity-100' : 'opacity-0'
                      }`}
                    />

                    {/* Clickable Main Card Header & Summary */}
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => handleToggleCard(idx)}
                      className="w-full text-left p-5 sm:p-7 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DD5036]"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#DD5036] tabular-nums">
                            {item.number} / CLIENT FIT
                          </span>
                          {isSpotlight && !isExpanded && (
                            <span className="hidden sm:inline-block text-[10px] font-semibold tracking-[0.14em] uppercase text-[#EAE3DB]/65">
                              · Active Focus
                            </span>
                          )}
                        </div>

                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#EAE3DB]/75 hover:text-[#DD5036] transition-colors shrink-0">
                          <span>{isExpanded ? 'Hide 90-day focus' : 'See 90-day focus'}</span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 text-[#DD5036] transition-transform duration-300 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </span>
                      </div>

                      <h3 className="mt-3 text-[20px] sm:text-[24px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#F3EDE6]">
                        {item.segment}
                      </h3>

                      <p className="mt-2.5 text-[14px] sm:text-[15px] leading-[1.54] text-[#EAE3DB]/78 max-w-[58ch]">
                        {item.summary}
                      </p>

                      <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#EAE3DB]/60">
                          {item.channels}
                        </span>
                        <span className="text-[11px] font-medium text-[#EAE3DB]/45">
                          {item.leadChannels.length} connected channels
                        </span>
                      </div>
                    </button>

                    {/* Smooth Inline Expandable 90-Day Focus & Direct Scope Handoff */}
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isExpanded
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 sm:px-7 pb-6 pt-1 border-t border-white/10 bg-[#12110F]/90">
                          <div className="pt-4 text-[10.5px] font-bold tracking-[0.18em] uppercase text-[#DD5036]">
                            FIRST 90 DAYS / PRIORITY EXECUTION
                          </div>

                          <ul className="mt-3 space-y-2.5">
                            {item.focusPoints.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2.5 text-[13.5px] leading-[1.48] text-[#EAE3DB]/88"
                              >
                                <Check className="w-4 h-4 text-[#DD5036] shrink-0 mt-0.5 stroke-[2.4]" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>

                          <p className="mt-4 pt-3 border-t border-white/8 text-[12px] text-[#EAE3DB]/60">
                            {item.usGulfAngle}
                          </p>

                          <div className="mt-5 flex flex-wrap items-center gap-4">
                            <button
                              type="button"
                              onClick={() => onOpenQuote(`${item.segment} (${item.channels})`)}
                              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F3EDE6] hover:bg-[#DD5036] text-[#141414] text-[12.5px] font-semibold transition-colors duration-200 whitespace-nowrap cursor-pointer"
                            >
                              <span>Scope This for My Business</span>
                              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => onBookCall(`${item.segment} Strategy Call`)}
                              className="inline-flex items-center gap-1.5 pb-0.5 border-b border-white/35 text-[12.5px] font-medium text-[#EAE3DB] hover:text-[#DD5036] hover:border-[#DD5036] transition-colors cursor-pointer"
                            >
                              <Calendar className="w-3.5 h-3.5 stroke-[2]" />
                              <span>Book a {item.shortLabel} Call</span>
                            </button>
                          </div>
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
  );
}
