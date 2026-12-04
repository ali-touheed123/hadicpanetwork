import { useRef, useState } from 'react';
import { ArrowUpRight, Calendar, Check, ShieldCheck } from 'lucide-react';
import { SubpageHero } from '../components/SubpageHero';
import { CurvedWaveEdge } from '../components/EditorialDecor';
import {
  AGENCY_META,
  FAQ_ITEMS,
  PRICING_ENGAGEMENT_MODELS,
  PRICING_SCOPE_FACTORS,
} from '../data/landingData';
import type { AppRoute } from '../lib/routing';
import { useSubpageMotion } from '../lib/useSubpageMotion';

interface PricingPageProps {
  onNavigateRoute: (route: AppRoute) => void;
  onOpenQuote: (context?: string) => void;
  onBookCall: (context?: string) => void;
}

const SCOPE_CHANNELS = [
  'Digital Marketing',
  'Email Marketing',
  'Social Media Marketing',
] as const;

const REGION_OPTIONS = [
  'North America',
  'UK & Europe',
  'Gulf & MENA',
  'Asia-Pacific',
  'Latin America',
  'Global Multi-Market',
] as const;

export function PricingPage({
  onNavigateRoute,
  onOpenQuote,
  onBookCall,
}: PricingPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  useSubpageMotion(pageRef, '/pricing');

  const [selectedChannels, setSelectedChannels] = useState<string[]>([
    'Digital Marketing',
    'Email Marketing',
  ]);
  const [selectedRegion, setSelectedRegion] = useState<string>(REGION_OPTIONS[0]);
  const [selectedModelId, setSelectedModelId] = useState<string>(
    PRICING_ENGAGEMENT_MODELS[0].id
  );

  const toggleChannel = (channel: string) => {
    setSelectedChannels((prev) =>
      prev.includes(channel)
        ? prev.length > 1
          ? prev.filter((item) => item !== channel)
          : prev
        : [...prev, channel]
    );
  };

  const activeModel =
    PRICING_ENGAGEMENT_MODELS.find((m) => m.id === selectedModelId) ??
    PRICING_ENGAGEMENT_MODELS[0];

  const pricingFaqs = FAQ_ITEMS.filter((faq) => faq.topic === 'pricing' || faq.number === '01');
  const builtScopeSummary = `${activeModel.title} · ${selectedChannels.join(' + ')} · ${selectedRegion}`;

  return (
    <div ref={pageRef} className="w-full bg-[#F3EDE6] text-[#171717]">
      <SubpageHero
        eyebrow="PRICING & ENGAGEMENT"
        breadcrumbLabel="Pricing"
        headlineTop="Custom proposals,"
        headlineAccent="clear scope."
        lead="We never force your business into a cookie-cutter package. Every engagement is scoped individually around your selected channels, creative cadence, and target markets worldwide."
        ctaLabel="Request Custom Quote"
        onCtaClick={() => onOpenQuote(builtScopeSummary)}
        secondaryCtaLabel="Book a Discovery Call"
        onSecondaryCtaClick={() => onBookCall(builtScopeSummary)}
        metrics={[
          { value: '100%', label: 'Custom scoped per client' },
          { value: '$0', label: 'Hidden ad-spend markups' },
          { value: '1 Day', label: 'Working-day proposal reply' },
        ]}
        activeNav="pricing"
        currentRoute="/pricing"
        onNavigateRoute={onNavigateRoute}
        onOpenQuote={onOpenQuote}
      />

      {/* Ivory Section 1: 3 Architectural Engagement Columns (Concept 2 Framing) */}
      <section
        data-reveal-section
        className="paper-grain-light w-full px-5 sm:px-8 lg:px-[2.75%] pt-14 sm:pt-20 pb-16 sm:pb-22"
      >
        <div className="max-w-[62ch]">
          <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#DD5036]">
            01 / ENGAGEMENT MODELS
          </span>
          <h2 className="mt-2 font-editorial text-[clamp(1.95rem,3.3vw,2.9rem)] font-bold leading-[1.06] text-[#141414]">
            <span data-reveal-line className="block">
              Three structures tailored to{' '}
              <em className="italic text-[#DD5036]">how you grow.</em>
            </span>
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 border-t-2 border-[#141414]">
          {PRICING_ENGAGEMENT_MODELS.map((model, idx) => {
            const isSelected = model.id === selectedModelId;
            return (
              <article
                key={model.id}
                data-reveal-item
                className={`py-8 flex flex-col justify-between transition-colors ${
                  idx > 0 ? 'border-t lg:border-t-0 lg:border-l border-[#171717]/15 lg:pl-8' : ''
                } ${idx < 2 ? 'lg:pr-8' : ''}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#DD5036] tabular-nums">
                      {model.tag}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedModelId(model.id)}
                      className={`text-[11px] font-bold uppercase tracking-[0.12em] border-b transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#DD5036] text-[#DD5036]'
                          : 'border-transparent text-[#171717]/45 hover:text-[#141414]'
                      }`}
                    >
                      {isSelected ? 'Selected in Builder' : 'Select Model'}
                    </button>
                  </div>

                  <h3 className="mt-3 font-editorial text-[26px] font-bold leading-tight text-[#141414]">
                    {model.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] font-semibold text-[#171717]/60">
                    {model.idealFor}
                  </p>
                  <p className="mt-4 text-[14.5px] leading-[1.58] text-[#171717]/82">
                    {model.summary}
                  </p>

                  <ul className="mt-6 pt-5 border-t border-[#171717]/12 flex flex-col gap-2.5">
                    {model.included.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-[#141414]/90">
                        <Check className="w-3.5 h-3.5 text-[#DD5036] shrink-0 mt-1 stroke-[2.5]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-[#171717]/12">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedModelId(model.id);
                      onOpenQuote(model.title);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141414] hover:bg-[#DD5036] text-[#F3EDE6] text-[13px] font-semibold transition-colors cursor-pointer"
                  >
                    <span>Scope This Model</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Dark Charcoal Band: Interactive Custom Scope Configurator */}
      <CurvedWaveEdge fillColor="#11100E" direction="up" className="-mb-px" />
      <section
        data-reveal-section
        className="paper-grain-dark w-full text-[#F3EDE6] px-5 sm:px-8 lg:px-[2.75%] py-14 sm:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7" data-reveal-item>
            <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#DD5036]">
              02 / CONFIGURE YOUR SCOPE
            </span>
            <h2 className="mt-2 font-editorial text-[clamp(1.9rem,3.1vw,2.75rem)] font-bold leading-[1.08]">
              Pick your channels &amp; market for an{' '}
              <em className="italic text-[#DD5036]">accurate custom quote.</em>
            </h2>

            <div className="mt-8 space-y-7">
              <div>
                <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#EAE3DB]/60 mb-3">
                  1. Connected Channels Needed
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {SCOPE_CHANNELS.map((ch) => {
                    const active = selectedChannels.includes(ch);
                    return (
                      <button
                        key={ch}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleChannel(ch)}
                        className={`px-4 py-3 border text-left text-[13.5px] font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#DD5036] border-[#DD5036] text-[#141414]'
                            : 'bg-transparent border-white/18 text-[#F3EDE6] hover:border-white/50'
                        }`}
                      >
                        <span>{ch}</span>
                        {active && <Check className="w-4 h-4 stroke-[2.5] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#EAE3DB]/60 mb-3">
                  2. Primary Target Region
                </div>
                <div className="flex flex-wrap gap-3">
                  {REGION_OPTIONS.map((region) => {
                    const active = selectedRegion === region;
                    return (
                      <button
                        key={region}
                        type="button"
                        onClick={() => setSelectedRegion(region)}
                        className={`px-4 py-2 border text-[13px] font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#F3EDE6] border-[#F3EDE6] text-[#141414]'
                            : 'bg-transparent border-white/20 text-[#EAE3DB]/85 hover:border-white/55'
                        }`}
                      >
                        {region}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-6 border-t border-white/12">
                <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#EAE3DB]/60 mb-3">
                  What Determines Final Scope
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {PRICING_SCOPE_FACTORS.map((factor) => (
                    <div key={factor} className="flex items-start gap-2.5 text-[13.5px] text-[#EAE3DB]/82">
                      <Check className="w-4 h-4 text-[#DD5036] shrink-0 mt-0.5" />
                      <span>{factor}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Live Scope Summary */}
          <div
            data-reveal-item
            className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-10 flex flex-col justify-between"
          >
            <div>
              <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#DD5036]">
                ACTIVE BRIEF PREVIEW
              </span>
              <h3 className="mt-2 font-editorial text-[28px] font-bold leading-tight text-[#F3EDE6]">
                {activeModel.title}
              </h3>

              <div className="mt-5 pt-5 border-t border-white/12 space-y-3 text-[14px]">
                <div className="flex justify-between gap-4">
                  <span className="text-[#EAE3DB]/60">Selected Channels</span>
                  <strong className="text-right text-[#F3EDE6]">
                    {selectedChannels.join(' · ')}
                  </strong>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#EAE3DB]/60">Target Market</span>
                  <strong className="text-[#F3EDE6]">{selectedRegion}</strong>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#EAE3DB]/60">Proposal Turnaround</span>
                  <strong className="text-[#F3EDE6]">{AGENCY_META.replyWindow}</strong>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#DD5036]/45">
                <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] uppercase text-[#DD5036]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Ad Spend Paid Directly to Platforms</span>
                </div>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-[#EAE3DB]/80">
                  Paid advertising budgets go directly to Google, Meta, LinkedIn, or TikTok from your own ad account—100% separate from {AGENCY_META.brandName}&apos;s management fee.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenQuote(builtScopeSummary)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#DD5036] hover:bg-[#F3EDE6] text-[#141414] text-[13.5px] font-semibold transition-colors cursor-pointer"
              >
                <span>Request Custom Quote</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
              </button>
              <button
                type="button"
                onClick={() => onBookCall(builtScopeSummary)}
                className="inline-flex items-center gap-2 pb-1 border-b border-white/40 text-[#F3EDE6] hover:text-[#DD5036] hover:border-[#DD5036] text-[13.5px] font-medium transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Call</span>
              </button>
            </div>
          </div>
        </div>
      </section>
      <CurvedWaveEdge fillColor="#F3EDE6" direction="up" className="-mt-px bg-[#11100E]" />

      {/* Ivory Pricing FAQs (Unboxed Hairline List) */}
      <section
        data-reveal-section
        className="paper-grain-light w-full px-5 sm:px-8 lg:px-[2.75%] py-16 sm:py-20"
      >
        <div className="max-w-[840px]" data-reveal-item>
          <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#DD5036]">
            PRICING &amp; TRANSPARENCY FAQ
          </span>
          <h2 className="mt-2 font-editorial text-[clamp(1.85rem,2.9vw,2.5rem)] font-bold text-[#141414]">
            Clear terms, zero surprises.
          </h2>
          <div className="mt-7 border-t border-[#171717]/15">
            {pricingFaqs.map((faq) => (
              <div key={faq.number} className="py-5 border-b border-[#171717]/15">
                <div className="flex items-start gap-4">
                  <span className="text-[12.5px] font-bold text-[#DD5036] tabular-nums mt-0.5">
                    {faq.number}
                  </span>
                  <div>
                    <h3 className="text-[16px] font-bold text-[#141414]">{faq.question}</h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#171717]/80">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
