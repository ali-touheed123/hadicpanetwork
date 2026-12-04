import { useRef } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Handshake,
  Lightbulb,
  MapPin,
  Target,
} from 'lucide-react';
const cardTeam = 'https://hadicpanetwork.com/media/assets/extracted/card-team.webp';
import { SubpageHero } from '../components/SubpageHero';
import {
  CurvedWaveEdge,
  VermilionBurstTicks,
  VermilionScribble,
} from '../components/EditorialDecor';
import {
  ADVANTAGE_PILLARS,
  AGENCY_META,
  PROCESS_STEPS,
  WHO_WE_HELP_GROUPS,
} from '../data/landingData';
import type { AppRoute } from '../lib/routing';
import { useSubpageMotion } from '../lib/useSubpageMotion';

interface AboutPageProps {
  onNavigateRoute: (route: AppRoute) => void;
  onOpenQuote: (context?: string) => void;
  onBookCall: (context?: string) => void;
}

export function AboutPage({
  onNavigateRoute,
  onOpenQuote,
  onBookCall,
}: AboutPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  useSubpageMotion(pageRef, '/about');

  const renderAdvantageIcon = (icon: 'target' | 'bulb' | 'handshake') => {
    if (icon === 'target') return <Target className="w-7 h-7 text-[#DD5036] stroke-[1.7]" />;
    if (icon === 'bulb') return <Lightbulb className="w-7 h-7 text-[#DD5036] stroke-[1.7]" />;
    return <Handshake className="w-7 h-7 text-[#DD5036] stroke-[1.7]" />;
  };

  const heroRightVisual = (
    <div className="relative inline-block w-full max-w-[340px] sm:max-w-[375px] pt-4">
      <VermilionBurstTicks className="w-11 h-8 absolute -top-4 right-2 rotate-12 pointer-events-none z-20" />
      <span
        aria-hidden="true"
        className="absolute -top-2 left-8 w-16 h-5 bg-[#DD5036] -rotate-[10deg] z-20 shadow-sm"
      />
      <div className="relative z-10 bg-[#EFE9E1] p-2.5 sm:p-3 shadow-[0_26px_60px_rgba(0,0,0,0.5)] -rotate-[2.5deg]">
        <div className="aspect-[1.12] overflow-hidden bg-[#1D1C1A]">
          <img
            src={cardTeam}
            alt="Hadicpa Network in-house strategy and creative team"
            referrerPolicy="no-referrer"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="pt-3 pb-1 px-1 flex items-center justify-between text-[#141414]">
          <span className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#DD5036]">
            IN-HOUSE SQUAD
          </span>
          <span className="text-[11px] font-semibold text-[#171717]/75">
            Denver HQ · Worldwide
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div ref={pageRef} className="w-full bg-[#F3EDE6] text-[#171717]">
      <SubpageHero
        eyebrow="ABOUT HADICPA NETWORK"
        breadcrumbLabel="About Us"
        headlineTop="One connected squad."
        headlineAccent="Zero agency bloat."
        lead="Headquartered in Denver, CO, our in-house team executes Digital, Email, and Social Media Marketing under one shared growth plan for ambitious brands worldwide."
        ctaLabel="Get a Free Quote"
        onCtaClick={() => onOpenQuote('About Hadicpa Network')}
        secondaryCtaLabel="Book a Discovery Call"
        onSecondaryCtaClick={() => onBookCall('About Page Discovery Call')}
        metrics={[
          { value: '1 Team', label: 'Strategy, creative & execution' },
          { value: 'Global', label: 'Worldwide market delivery' },
          { value: '98%', label: 'Client satisfaction rate' },
        ]}
        rightVisual={heroRightVisual}
        activeNav="about"
        currentRoute="/about"
        onNavigateRoute={onNavigateRoute}
        onOpenQuote={onOpenQuote}
      />

      {/* Ivory Section 1: Agency Story & Vertical Hairline Pillars */}
      <section
        data-reveal-section
        className="paper-grain-light w-full px-5 sm:px-8 lg:px-[2.75%] pt-14 sm:pt-20 pb-16 sm:pb-22"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#DD5036]">
              OUR PHILOSOPHY
            </span>
            <h2 className="mt-2 font-editorial text-[clamp(2rem,3.4vw,3.05rem)] font-bold leading-[1.06] text-[#141414]">
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span data-reveal-line className="block">
                  Why one connected team beats
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
                <em data-reveal-line className="block italic text-[#DD5036]">
                  three separate vendors.
                </em>
              </span>
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4 text-[16px] leading-[1.65] text-[#171717]/84" data-reveal-item>
            <p>
              When SEO, paid acquisition, lifecycle email, and social content sit with separate contractors, messaging fractures, attribution breaks, and budgets leak between handoffs.
            </p>
            <p>
              At <strong>{AGENCY_META.legalName}</strong>, your strategist, search specialist, email retention architect, and short-form studio operate on one weekly calendar—reporting strictly on qualified enquiries, bookings, and revenue return.
            </p>

            <div className="pt-4 border-t border-[#171717]/15 flex flex-wrap items-center justify-between gap-4 text-[13.5px]">
              <div className="inline-flex items-center gap-2 text-[#141414] font-medium">
                <MapPin className="w-4 h-4 text-[#DD5036] shrink-0" />
                <span>{AGENCY_META.address}</span>
              </div>
              <span className="text-[11.5px] font-bold tracking-[0.12em] uppercase text-[#DD5036]">
                {AGENCY_META.workingHours}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-10 border-t border-[#171717]/15 grid grid-cols-1 md:grid-cols-3 gap-8">
          {ADVANTAGE_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.id}
              data-reveal-item
              className={idx > 0 ? 'md:border-l md:border-[#171717]/15 md:pl-8' : ''}
            >
              <div className="mb-3">{renderAdvantageIcon(pillar.icon)}</div>
              <h3 className="text-[18px] font-extrabold text-[#141414]">{pillar.title}</h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#171717]/75">
                {pillar.subtitle}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Dark Charcoal Band: Tilted Polaroid Process Spread */}
      <CurvedWaveEdge fillColor="#11100E" direction="up" className="-mb-px" />
      <section
        data-reveal-section
        className="paper-grain-dark relative w-full text-[#F3EDE6] px-5 sm:px-8 lg:px-[2.75%] py-14 sm:py-20 overflow-x-clip"
      >
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#DD5036]">
              03 / HOW WE WORK
            </span>
            <h2 className="mt-2 font-editorial text-[clamp(1.95rem,3.2vw,2.85rem)] font-bold leading-[1.06]">
              <span data-reveal-line className="block">
                Four disciplined stages from audit to{' '}
                <em className="italic text-[#DD5036]">compounding growth.</em>
              </span>
            </h2>
          </div>
          <VermilionScribble className="hidden sm:block w-28 h-auto opacity-90 -rotate-6" />
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {PROCESS_STEPS.map((step, idx) => (
            <article
              key={step.number}
              data-reveal-item
              className="flex flex-col"
            >
              <div
                className={`relative bg-[#EFE9E1] p-2 shadow-[0_18px_38px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1.5 ${
                  idx % 2 === 0 ? '-rotate-[2.2deg]' : 'rotate-[2.2deg]'
                }`}
              >
                {step.hasVermilionBacking && (
                  <div
                    aria-hidden="true"
                    className="absolute -left-2 -top-2 w-full h-full bg-[#DD5036] -z-10 -rotate-[3deg]"
                  />
                )}
                <div className="aspect-[1.25] overflow-hidden bg-[#10100E]">
                  <img
                    src={step.image}
                    alt={step.imageAlt}
                    referrerPolicy="no-referrer"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="mt-5">
                <span className="text-[10.5px] font-bold tracking-[0.16em] uppercase text-[#DD5036] tabular-nums">
                  {step.tag}
                </span>
                <h3 className="mt-1.5 text-[20px] font-extrabold text-[#F3EDE6]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-[#EAE3DB]/78">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CurvedWaveEdge fillColor="#F3EDE6" direction="up" className="-mt-px bg-[#11100E]" />

      {/* Ivory Section 2: Unboxed Client-Fit Ledger */}
      <section
        data-reveal-section
        className="paper-grain-light w-full px-5 sm:px-8 lg:px-[2.75%] py-16 sm:py-22"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#DD5036]">
              WHO WE HELP
            </span>
            <h2 className="mt-2 font-editorial text-[clamp(1.9rem,3.1vw,2.75rem)] font-bold leading-[1.08] text-[#141414]">
              <span data-reveal-line className="block">
                Built for ambitious brands{' '}
                <em className="italic text-[#DD5036]">worldwide.</em>
              </span>
            </h2>
          </div>

          <a
            href="/services/digital-marketing"
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute('/services/digital-marketing');
            }}
            className="inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#141414] hover:text-[#DD5036] transition-colors"
          >
            <span>Explore Services</span>
            <ArrowRight className="w-4 h-4 text-[#DD5036]" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
          {WHO_WE_HELP_GROUPS.map((group) => (
            <article
              key={group.number}
              data-reveal-item
              className="border-t-2 border-[#141414] pt-5"
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold tracking-[0.14em] uppercase">
                <span className="text-[#DD5036] tabular-nums">
                  {group.number} / {group.shortLabel}
                </span>
                <span className="text-[#171717]/55">{group.channels}</span>
              </div>
              <h3 className="mt-2 text-[21px] font-extrabold text-[#141414]">{group.segment}</h3>
              <p className="mt-2 text-[15px] leading-[1.58] text-[#171717]/80">
                {group.summary}
              </p>
              <p className="mt-3 pt-3 border-t border-[#171717]/12 text-[13px] font-medium text-[#141414]">
                {group.globalAngle}
              </p>
            </article>
          ))}
        </div>

        <div
          data-reveal-item
          className="mt-14 pt-8 border-t-2 border-[#141414] flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <div>
            <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#DD5036]">
              WORK WITH ONE PARTNER
            </span>
            <h3 className="mt-1 font-editorial text-[26px] sm:text-[32px] font-bold leading-tight text-[#141414]">
              Want one clear roadmap for your next quarter?
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onBookCall('About Page Discovery Call')}
              className="inline-flex items-center gap-2 pb-1 border-b border-[#141414] text-[#141414] hover:text-[#DD5036] hover:border-[#DD5036] text-[13.5px] font-semibold transition-colors cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Call</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenQuote('About Page Proposal')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141414] hover:bg-[#DD5036] text-[#F3EDE6] text-[13.5px] font-semibold transition-colors cursor-pointer"
            >
              <span>Get a Free Quote</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
