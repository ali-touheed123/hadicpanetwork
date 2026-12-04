import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SubpageHero } from '../components/SubpageHero';
import { CurvedWaveEdge, VermilionScribble } from '../components/EditorialDecor';
import { SELECTED_WORK, WORK_METRICS } from '../data/landingData';
import type { AppRoute } from '../lib/routing';
import { useSubpageMotion } from '../lib/useSubpageMotion';

interface WorkPageProps {
  onNavigateRoute: (route: AppRoute) => void;
  onOpenQuote: (context?: string) => void;
  onBookCall: (context?: string) => void;
}

const WORK_CATEGORIES = [
  'All',
  'Brand Growth',
  'E-Commerce',
  'Social Media',
  'Digital Marketing',
  'Email Strategy',
] as const;

export function WorkPage({
  onNavigateRoute,
  onOpenQuote,
  onBookCall,
}: WorkPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  useSubpageMotion(pageRef, '/work');

  const filteredProjects =
    activeCategory === 'All'
      ? SELECTED_WORK
      : SELECTED_WORK.filter((project) => project.category === activeCategory);

  const heroRightVisual = (
    <div className="w-full max-w-[440px] grid grid-cols-3 gap-2.5 sm:gap-3 pt-2">
      {SELECTED_WORK.slice(0, 3).map((item, idx) => (
        <button
          key={item.number}
          type="button"
          onClick={() => setActiveCategory(item.category)}
          className={`group relative rounded-[12px] bg-[#10100E] border border-white/15 overflow-hidden h-[210px] sm:h-[250px] text-left flex flex-col justify-between p-2.5 transition-transform duration-300 hover:-translate-y-1.5 cursor-pointer ${
            idx === 1 ? 'translate-y-2' : ''
          }`}
        >
          <img
            src={item.image}
            alt={item.imageAlt}
            referrerPolicy="no-referrer"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:opacity-75 group-hover:scale-105 transition-all duration-500"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#10100E] via-[#10100E]/35 to-[#10100E]/80"
          />
          <span className="relative z-10 text-[10px] font-bold tracking-[0.14em] text-[#DD5036] tabular-nums">
            {item.number}
          </span>
          <div className="relative z-10">
            <div className="text-[11px] font-bold text-[#F3EDE6] leading-tight">
              {item.client}
            </div>
            <div className="mt-1 text-[10px] font-semibold text-[#EAE3DB]/75">
              {item.primaryMetric}
            </div>
          </div>
        </button>
      ))}
    </div>
  );

  return (
    <div ref={pageRef} className="w-full bg-[#F3EDE6] text-[#171717]">
      <SubpageHero
        eyebrow="05 / OUR WORK"
        breadcrumbLabel="Our Work"
        headlineTop="Selected Work."
        headlineAccent="Real growth & measurable results."
        lead="Verified campaigns across US and Gulf brands connecting technical search, paid acquisition, short-form creative, and lifecycle email automation."
        ctaLabel="Request Similar Results"
        onCtaClick={() => onOpenQuote('Our Work Page')}
        secondaryCtaLabel="Book a Discovery Call"
        onSecondaryCtaClick={() => onBookCall('Our Work Discovery Call')}
        metrics={WORK_METRICS}
        rightVisual={heroRightVisual}
        activeNav="work"
        currentRoute="/work"
        onNavigateRoute={onNavigateRoute}
        onOpenQuote={onOpenQuote}
      />

      {/* Underline Filter Bar + Unboxed Asymmetric Editorial Case Spreads */}
      <section
        data-reveal-section
        className="paper-grain-light w-full px-5 sm:px-8 lg:px-[2.75%] pt-12 sm:pt-16 pb-16 sm:pb-24"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171717]/15">
          <div
            role="tablist"
            aria-label="Filter case studies by discipline"
            className="flex flex-wrap gap-6 sm:gap-8"
          >
            {WORK_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`pb-3.5 -mb-px border-b-2 text-[13px] sm:text-[14px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'border-[#DD5036] text-[#141414]'
                      : 'border-transparent text-[#171717]/50 hover:text-[#141414]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <span className="pb-3.5 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#171717]/60 tabular-nums">
            {filteredProjects.length} {filteredProjects.length === 1 ? 'Case Study' : 'Case Studies'}
          </span>
        </div>

        <div className="mt-10 divide-y divide-[#171717]/15">
          {filteredProjects.map((project, index) => (
            <article
              key={project.number}
              data-reveal-item
              className="py-12 first:pt-4 last:pb-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Tactile Dark Case Strip Visual Frame */}
              <div
                className={`lg:col-span-5 ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <div className="relative rounded-[14px] bg-[#10100E] overflow-hidden aspect-[16/11] shadow-[0_22px_48px_rgba(20,20,20,0.2)]">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#10100E]/90 to-transparent pointer-events-none"
                  />
                  <div className="absolute left-5 bottom-4 z-10 flex items-center gap-3 text-[11px] font-bold tracking-[0.16em] uppercase text-[#F3EDE6]">
                    <span className="text-[#DD5036] tabular-nums">CASE {project.number}</span>
                    <span aria-hidden="true" className="text-white/30">
                      /
                    </span>
                    <span>{project.category}</span>
                  </div>
                </div>
              </div>

              {/* Unboxed Typographic Editorial Breakdown */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h2 className="font-editorial text-[clamp(1.85rem,3vw,2.75rem)] font-bold leading-tight text-[#141414]">
                    {project.client}
                  </h2>
                  <span className="font-editorial italic text-[22px] sm:text-[26px] font-bold text-[#DD5036] tabular-nums">
                    {project.primaryMetric}
                  </span>
                </div>

                <p className="mt-2.5 text-[16.5px] font-medium leading-[1.48] text-[#141414]">
                  {project.headline}
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[#171717]/12 text-[14.5px] leading-[1.58] text-[#171717]/80">
                  <div>
                    <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#141414] mb-1.5">
                      The Challenge
                    </div>
                    <p>{project.challenge}</p>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#DD5036] mb-1.5">
                      Connected Strategy
                    </div>
                    <p>{project.solution}</p>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-[#171717]/12 flex flex-wrap items-center justify-between gap-6">
                  <div className="grid grid-cols-3 gap-6">
                    {project.secondaryMetrics.map((m) => (
                      <div key={m.label}>
                        <div className="font-editorial text-[20px] font-bold text-[#141414] tabular-nums">
                          {m.value}
                        </div>
                        <div className="text-[11.5px] text-[#171717]/65 mt-0.5">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenQuote(`Similar Scope: ${project.category}`)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141414] hover:bg-[#DD5036] text-[#F3EDE6] text-[13px] font-semibold transition-colors cursor-pointer shrink-0"
                  >
                    <span>Request Similar Scope</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom Charcoal CTA Band */}
      <CurvedWaveEdge fillColor="#11100E" direction="up" className="-mb-px" />
      <section className="paper-grain-dark relative w-full text-[#F3EDE6] px-5 sm:px-8 lg:px-[2.75%] py-14 sm:py-18 overflow-x-clip">
        <VermilionScribble className="hidden lg:block absolute right-12 bottom-3 w-32 h-auto opacity-85 rotate-6 pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#DD5036]">
              NEXT CASE STUDY
            </span>
            <h2 className="mt-1.5 font-editorial text-[clamp(1.9rem,3.3vw,2.9rem)] font-bold">
              Ready to see what connected channels do for{' '}
              <em className="italic text-[#DD5036]">your pipeline?</em>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onBookCall('Work Page Discovery Call')}
              className="inline-flex items-center gap-1.5 pb-1 border-b border-white/40 text-[#F3EDE6] hover:text-[#DD5036] hover:border-[#DD5036] text-[13.5px] font-medium transition-colors cursor-pointer"
            >
              <span>Book a Call</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onOpenQuote('Work Page Quote')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#DD5036] hover:bg-[#F3EDE6] text-[#141414] text-[13.5px] font-semibold transition-colors cursor-pointer"
            >
              <span>Get a Free Quote</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
