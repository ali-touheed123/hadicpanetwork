import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Calendar, Check, Minus, Plus, ShieldCheck } from 'lucide-react';
import { SubpageHero } from '../components/SubpageHero';
import {
  CurvedWaveEdge,
  VermilionBurstTicks,
  VermilionScribble,
} from '../components/EditorialDecor';
import { SERVICE_PAGES, type ServicePageData } from '../data/pagesData';
import { FAQ_ITEMS, SELECTED_WORK } from '../data/landingData';
import { routeToActiveNav, type AppRoute } from '../lib/routing';
import { useSubpageMotion } from '../lib/useSubpageMotion';

interface ServiceDetailPageProps {
  slug: ServicePageData['slug'];
  onNavigateRoute: (route: AppRoute) => void;
  onOpenQuote: (context?: string) => void;
  onBookCall: (context?: string) => void;
}

export function ServiceDetailPage({
  slug,
  onNavigateRoute,
  onOpenQuote,
  onBookCall,
}: ServiceDetailPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const data = SERVICE_PAGES[slug];
  const [activeTabId, setActiveTabId] = useState(data.interactiveTabs[0].id);
  const [openFaqIds, setOpenFaqIds] = useState<string[]>([data.faqNumbers[0]]);

  useSubpageMotion(pageRef, slug);

  useEffect(() => {
    setActiveTabId(data.interactiveTabs[0].id);
    setOpenFaqIds([data.faqNumbers[0]]);
  }, [slug, data]);

  const activeTab =
    data.interactiveTabs.find((tab) => tab.id === activeTabId) ?? data.interactiveTabs[0];

  const featuredCase =
    SELECTED_WORK.find((item) => item.number === data.featuredCaseNumber) ?? SELECTED_WORK[0];

  const relatedFaqs = FAQ_ITEMS.filter((item) => data.faqNumbers.includes(item.number));

  const otherServices = Object.values(SERVICE_PAGES).filter((svc) => svc.slug !== slug);

  const toggleFaq = (num: string) => {
    setOpenFaqIds((prev) =>
      prev.includes(num) ? prev.filter((id) => id !== num) : [...prev, num]
    );
  };

  const heroRightVisual = (
    <div className="relative inline-block w-full max-w-[330px] sm:max-w-[360px] pt-3">
      <VermilionBurstTicks className="w-11 h-8 absolute -top-5 -left-6 -rotate-12 pointer-events-none z-20" />
      <div
        aria-hidden="true"
        className="absolute -left-3.5 top-5 w-[86%] h-[88%] bg-[#DD5036] -rotate-[5deg]"
      />
      <div className="relative z-10 bg-[#EFE9E1] p-2.5 sm:p-3 shadow-[0_26px_60px_rgba(0,0,0,0.5)] rotate-[2deg]">
        <div className="aspect-[1.08] overflow-hidden bg-[#1D1C1A]">
          <img
            src={data.image}
            alt={data.imageAlt}
            referrerPolicy="no-referrer"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="pt-3 pb-1 px-1 flex items-center justify-between gap-3 text-[#141414]">
          <span className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#DD5036]">
            {data.eyebrow}
          </span>
          <span className="text-[11px] font-semibold text-[#171717]/75 tabular-nums">
            {data.metrics[0]?.value}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div ref={pageRef} className="w-full bg-[#F3EDE6] text-[#171717]">
      <SubpageHero
        eyebrow={data.eyebrow}
        breadcrumbLabel={data.eyebrow.split('/')[1]?.trim() ?? 'Service'}
        headlineTop={data.headlineTop}
        headlineAccent={data.headlineAccent}
        lead={data.lead}
        ctaLabel="Get a Custom Proposal"
        onCtaClick={() => onOpenQuote(data.eyebrow)}
        secondaryCtaLabel="Book a Discovery Call"
        onSecondaryCtaClick={() => onBookCall(data.eyebrow)}
        metrics={data.metrics}
        rightVisual={heroRightVisual}
        activeNav={routeToActiveNav(slug)}
        currentRoute={slug}
        onNavigateRoute={onNavigateRoute}
        onOpenQuote={onOpenQuote}
      />

      {/* Ivory Section 1: Tactile Photo Spread + Unboxed Hairline Deliverables Ledger */}
      <section
        data-reveal-section
        className="paper-grain-light relative w-full px-5 sm:px-8 lg:px-[2.75%] pt-12 sm:pt-16 pb-16 sm:pb-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          {/* Left Editorial Thesis + Parallax Framed Photo */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5 mb-5">
              <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#DD5036]">
                IN-HOUSE EXECUTION
              </span>
              <span aria-hidden="true" className="w-20 h-[1px] bg-[#171717]/20" />
            </div>

            <h2 className="font-editorial text-[clamp(1.95rem,3.4vw,3rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#141414]">
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span data-reveal-line className="block">
                  Built around qualified
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
                <em data-reveal-line className="block italic text-[#DD5036]">
                  enquiries, not vanity charts.
                </em>
              </span>
            </h2>

            <div data-reveal-media data-parallax-frame className="relative mt-9 inline-block w-full max-w-[380px]">
              <div
                aria-hidden="true"
                className="absolute -right-3 -bottom-3 w-[78%] h-[78%] bg-[#DD5036] rotate-[3deg]"
              />
              <VermilionScribble className="w-24 h-12 absolute -left-8 -bottom-6 -rotate-12 pointer-events-none z-20" />
              <div className="relative z-10 bg-white p-2.5 shadow-[0_18px_40px_rgba(23,23,23,0.14)] -rotate-[2deg]">
                <div className="aspect-[16/11] overflow-hidden bg-[#1D1C1A]">
                  <img
                    src={data.secondaryImage}
                    alt={data.imageAlt}
                    referrerPolicy="no-referrer"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onOpenQuote(data.eyebrow)}
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#141414] hover:bg-[#DD5036] text-[#F3EDE6] text-[13.5px] font-semibold transition-colors cursor-pointer"
              >
                <span>Scope This Channel</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2]" />
              </button>

              <button
                type="button"
                onClick={() => onBookCall(data.eyebrow)}
                className="inline-flex items-center gap-2 pb-1 border-b border-[#171717] text-[13.5px] font-medium text-[#141414] hover:text-[#DD5036] hover:border-[#DD5036] transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Call</span>
              </button>
            </div>
          </div>

          {/* Right 4 Numbered Deliverables — Unboxed Editorial Ledger */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
            {data.pillars.map((pillar) => (
              <article
                key={pillar.number}
                data-reveal-item
                className="border-t-2 border-[#141414] pt-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#DD5036] tabular-nums">
                      {pillar.number}
                    </span>
                  </div>
                  <h3 className="mt-2 text-[20px] font-extrabold tracking-[-0.02em] text-[#141414]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.54] text-[#171717]/78">
                    {pillar.summary}
                  </p>
                </div>

                <ul className="mt-5 pt-4 border-t border-[#171717]/12 flex flex-col gap-2">
                  {pillar.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.45] text-[#141414]/90"
                    >
                      <Check className="w-3.5 h-3.5 text-[#DD5036] shrink-0 mt-1 stroke-[2.5]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ivory Section 2: Hairline Underline Tab Playbook */}
      <section
        data-reveal-section
        className="w-full px-5 sm:px-8 lg:px-[2.75%] pb-16 sm:pb-22"
      >
        <div className="border-t border-[#171717]/18 pt-12 sm:pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#DD5036]">
                EXECUTION PLAYBOOK
              </span>
              <h2 className="mt-2 font-editorial text-[clamp(1.85rem,3vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#141414]">
                <span data-reveal-line className="block">
                  {data.interactiveHeading}
                </span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-[14.5px] text-[#171717]/78 leading-[1.55]">
              {data.interactiveSubtext}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={data.interactiveHeading}
            className="mt-8 flex flex-wrap gap-6 sm:gap-9 border-b border-[#171717]/15"
          >
            {data.interactiveTabs.map((tab) => {
              const active = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`pb-3.5 -mb-px border-b-2 text-[13.5px] sm:text-[14.5px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'border-[#DD5036] text-[#141414]'
                      : 'border-transparent text-[#171717]/50 hover:text-[#141414]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            data-reveal-item
            className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            <div className="lg:col-span-7">
              <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#DD5036]">
                {activeTab.kicker}
              </span>
              <h3 className="mt-2 text-[24px] sm:text-[30px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#141414]">
                {activeTab.title}
              </h3>
              <p className="mt-3 text-[15.5px] leading-[1.58] text-[#171717]/82 max-w-[56ch]">
                {activeTab.summary}
              </p>
              <ul className="mt-6 pt-5 border-t border-[#171717]/12 flex flex-col gap-3">
                {activeTab.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-[14.5px] text-[#141414]">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#DD5036] shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white p-2.5 shadow-[0_18px_40px_rgba(23,23,23,0.12)] rotate-[1.8deg]">
                <div className="aspect-[16/11] overflow-hidden bg-[#1D1C1A]">
                  <img
                    src={data.image}
                    alt={data.imageAlt}
                    referrerPolicy="no-referrer"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Charcoal Band: Featured Case Study + Tools + Transparency */}
      <CurvedWaveEdge fillColor="#11100E" direction="up" className="-mb-px" />
      <section
        data-reveal-section
        className="paper-grain-dark w-full text-[#F3EDE6] px-5 sm:px-8 lg:px-[2.75%] py-14 sm:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7" data-reveal-item>
            <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#DD5036] tabular-nums">
              VERIFIED CLIENT PROOF &nbsp;/&nbsp; CASE {featuredCase.number}
            </span>
            <h2 className="mt-2 font-editorial text-[clamp(2rem,3.3vw,3rem)] font-bold leading-[1.06] text-[#F3EDE6]">
              {featuredCase.client}:{' '}
              <em className="italic text-[#DD5036]">{featuredCase.primaryMetric}</em>
            </h2>
            <p className="mt-3.5 text-[15.5px] leading-[1.58] text-[#EAE3DB]/82 max-w-[56ch]">
              {featuredCase.headline} {featuredCase.solution}
            </p>

            <div className="mt-7 grid grid-cols-3 gap-5 pt-6 border-t border-white/15 max-w-[500px]">
              {featuredCase.secondaryMetrics.map((m) => (
                <div key={m.label}>
                  <div className="font-editorial text-[24px] sm:text-[28px] font-bold text-[#F3EDE6] tabular-nums">
                    {m.value}
                  </div>
                  <div className="text-[11.5px] text-[#EAE3DB]/68 mt-0.5">{m.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <a
                href="/work"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateRoute('/work');
                }}
                className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#EAE3DB] hover:text-[#DD5036] transition-colors"
              >
                <span>View All Case Studies</span>
                <ArrowRight className="w-4 h-4 text-[#DD5036]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-white/12 lg:pl-10 flex flex-col gap-8" data-reveal-item>
            <div>
              <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] uppercase text-[#DD5036]">
                <ShieldCheck className="w-4 h-4" />
                <span>{data.transparencyHeading}</span>
              </div>
              <p className="mt-2.5 text-[14.5px] leading-[1.58] text-[#EAE3DB]/82">
                {data.transparencyBody}
              </p>
            </div>

            <div className="pt-6 border-t border-white/12">
              <div className="text-[10.5px] font-bold tracking-[0.16em] uppercase text-[#EAE3DB]/60">
                PLATFORMS &amp; TOOLS WE MANAGE FOR YOU
              </div>
              <div className="mt-3 flex flex-wrap gap-x-3.5 gap-y-2 text-[14px] font-semibold text-[#F3EDE6]">
                {data.tools.map((tool, idx) => (
                  <span key={tool} className="inline-flex items-center gap-3">
                    <span>{tool}</span>
                    {idx < data.tools.length - 1 && (
                      <span aria-hidden="true" className="text-[#DD5036]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <CurvedWaveEdge fillColor="#F3EDE6" direction="up" className="-mt-px bg-[#11100E]" />

      {/* Ivory Section 3: Unboxed FAQ Ledger + Related Channels */}
      <section
        data-reveal-section
        className="paper-grain-light w-full px-5 sm:px-8 lg:px-[2.75%] py-16 sm:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5" data-reveal-item>
            <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#DD5036]">
              CHANNEL QUESTIONS
            </span>
            <h2 className="mt-2 font-editorial text-[clamp(1.85rem,3vw,2.65rem)] font-bold leading-[1.08] text-[#141414]">
              Direct answers before <em className="italic text-[#DD5036]">you commit.</em>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.55] text-[#171717]/78 max-w-[38ch]">
              Our three channels reinforce one another. Explore another service below to see how they connect.
            </p>

            <div className="mt-7 border-t border-[#171717]/15">
              {otherServices.map((svc) => (
                <a
                  key={svc.slug}
                  href={svc.slug}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute(svc.slug);
                  }}
                  className="group flex items-center justify-between py-4 border-b border-[#171717]/15 hover:border-[#DD5036] transition-colors"
                >
                  <div>
                    <div className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#DD5036]">
                      {svc.eyebrow}
                    </div>
                    <div className="text-[15.5px] font-bold text-[#141414] mt-0.5 group-hover:text-[#DD5036] transition-colors">
                      {svc.headlineTop} {svc.headlineAccent}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#141414] group-hover:text-[#DD5036] transition-colors shrink-0" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7" data-reveal-item>
            <div className="border-t border-[#171717]/15">
              {relatedFaqs.map((faq) => {
                const isOpen = openFaqIds.includes(faq.number);
                return (
                  <div key={faq.number} className="border-b border-[#171717]/15">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleFaq(faq.number)}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span className="text-[12.5px] font-bold text-[#DD5036] tabular-nums shrink-0">
                          {faq.number}
                        </span>
                        <span className="text-[15.5px] font-semibold text-[#141414] leading-snug">
                          {faq.question}
                        </span>
                      </div>
                      <span
                        className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#141414] border-[#141414] text-[#F3EDE6]'
                            : 'border-[#171717]/45 text-[#141414]'
                        }`}
                      >
                        {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pb-5 pl-9 sm:pl-10 text-[14.5px] leading-[1.6] text-[#171717]/80 max-w-[60ch]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t-2 border-[#141414] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#DD5036]">
                  NEXT STEP
                </div>
                <div className="mt-1 font-editorial text-[22px] font-bold text-[#141414]">
                  Request a tailored proposal or 25-minute call.
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenQuote(data.eyebrow)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141414] hover:bg-[#DD5036] text-[#F3EDE6] text-[13.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                <span>Get a Free Quote</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2]" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
