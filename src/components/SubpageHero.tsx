import type { ReactNode } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Navbar } from './Navbar';
import { CurvedWaveEdge } from './EditorialDecor';
import type { ServiceItem } from '../data/heroContent';
import type { AppRoute } from '../lib/routing';

interface SubpageHeroMetric {
  value: string;
  label: string;
}

interface SubpageHeroProps {
  eyebrow: string;
  breadcrumbLabel: string;
  headlineTop: string;
  headlineAccent: string;
  lead: string;
  ctaLabel?: string;
  onCtaClick?: () => void;
  secondaryCtaLabel?: string;
  onSecondaryCtaClick?: () => void;
  metrics?: SubpageHeroMetric[];
  rightVisual?: ReactNode;
  activeNav: string;
  currentRoute: AppRoute;
  onNavigateRoute: (route: AppRoute) => void;
  onOpenQuote: (context?: string) => void;
  onSelectService?: (service: ServiceItem) => void;
  onOpenPricing?: () => void;
}

export function SubpageHero({
  eyebrow,
  breadcrumbLabel,
  headlineTop,
  headlineAccent,
  lead,
  ctaLabel = 'Get a Free Quote',
  onCtaClick,
  secondaryCtaLabel,
  onSecondaryCtaClick,
  metrics,
  rightVisual,
  activeNav,
  currentRoute,
  onNavigateRoute,
  onOpenQuote,
  onSelectService,
  onOpenPricing,
}: SubpageHeroProps) {
  return (
    <section
      aria-label={breadcrumbLabel}
      className="paper-grain-dark relative w-full text-[#F3EDE6] overflow-x-clip"
    >
      {/* Concept 2 Flowing Charcoal Contour Wave Ribbons */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-[360px] sm:h-[430px] overflow-hidden z-0"
      >
        <svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          className="w-full h-full block"
        >
          <path
            data-sub-contour
            d="M0,290 C280,175 560,340 900,195 C1150,88 1310,130 1440,86 L1440,420 L0,420 Z"
            fill="#191714"
            opacity="0.92"
          />
          <path
            data-sub-contour
            d="M0,335 C310,220 620,385 950,245 C1190,145 1330,195 1440,148 L1440,420 L0,420 Z"
            fill="#211E1A"
            opacity="0.88"
          />
          <path
            data-sub-contour
            d="M0,352 C340,255 670,395 1010,282 C1230,210 1350,250 1440,215"
            fill="none"
            stroke="#DD5036"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <Navbar
        variant="dark"
        activeNav={activeNav}
        activeServiceId={null}
        currentRoute={currentRoute}
        onSelectNav={(navId) => {
          if (navId === 'home') onNavigateRoute('/');
        }}
        onSelectService={(svc) => {
          if (onSelectService) onSelectService(svc);
        }}
        onNavigateRoute={onNavigateRoute}
        onQuoteClick={() => onOpenQuote(breadcrumbLabel)}
        onOpenPricing={() => {
          if (onOpenPricing) {
            onOpenPricing();
          } else {
            onNavigateRoute('/pricing');
          }
        }}
      />

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-[2.75%] pt-9 sm:pt-14 pb-14 sm:pb-20">
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
          <div className="flex items-center gap-3.5">
            <span
              data-sub-eyebrow
              className="text-[11px] sm:text-[12px] font-bold tracking-[0.18em] uppercase text-[#DD5036] tabular-nums"
            >
              {eyebrow}
            </span>
            <span
              data-sub-rule
              aria-hidden="true"
              className="w-16 sm:w-28 h-[1px] bg-white/25"
            />
            <span
              data-sub-eyebrow
              className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#EAE3DB]/65 hidden sm:inline"
            >
              Home / {breadcrumbLabel}
            </span>
          </div>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute('/');
            }}
            data-sub-eyebrow
            className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#EAE3DB]/75 hover:text-[#DD5036] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#DD5036]" />
            <span>Back to Home</span>
          </a>
        </div>

        {/* Split Opening Act: Editorial Copy Left + Tactile Collage / Stage Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          <div className={rightVisual ? 'lg:col-span-7' : 'lg:col-span-8'}>
            <h1 className="text-[clamp(2.45rem,4.7vw,4.35rem)] font-extrabold leading-[1.01] tracking-[-0.032em] text-[#F3EDE6] text-balance">
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span data-sub-headline-line className="block">
                  {headlineTop}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <em
                  data-sub-headline-line
                  className="block font-editorial italic font-bold text-[#DD5036] tracking-[-0.02em]"
                >
                  {headlineAccent}
                </em>
              </span>
            </h1>

            <p
              data-sub-copy
              className="mt-5 text-[15px] sm:text-[17.5px] leading-[1.52] text-[#EAE3DB]/82 max-w-[56ch]"
            >
              {lead}
            </p>

            {/* Primary Opening Action */}
            <div data-sub-copy className="mt-7 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onCtaClick ?? (() => onOpenQuote(breadcrumbLabel))}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#DD5036] hover:bg-[#F3EDE6] text-[#141414] text-[13.5px] font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              {secondaryCtaLabel && onSecondaryCtaClick && (
                <button
                  type="button"
                  onClick={onSecondaryCtaClick}
                  className="inline-flex items-center gap-1.5 pb-1 border-b border-white/35 text-[13.5px] font-medium text-[#F3EDE6] hover:text-[#DD5036] hover:border-[#DD5036] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{secondaryCtaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {metrics && metrics.length > 0 && (
              <div className="mt-9 pt-6 border-t border-white/14 grid grid-cols-3 gap-4 sm:gap-6 max-w-[540px]">
                {metrics.map((metric, idx) => (
                  <div
                    key={metric.label}
                    data-sub-metric
                    className={idx > 0 ? 'border-l border-white/12 pl-4 sm:pl-6' : ''}
                  >
                    <div className="font-editorial text-[clamp(1.5rem,2.4vw,2.15rem)] font-bold leading-none text-[#F3EDE6] tabular-nums">
                      {metric.value}
                    </div>
                    <div className="mt-1.5 text-[11.5px] sm:text-[12px] leading-snug text-[#EAE3DB]/68">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {rightVisual && (
            <div data-sub-visual className="lg:col-span-5 relative flex justify-center lg:justify-end">
              {rightVisual}
            </div>
          )}
        </div>
      </div>

      {/* Signature Organic Curved Wave Transition into Ivory Content */}
      <CurvedWaveEdge fillColor="#F3EDE6" direction="up" className="relative z-10 -mb-px" />
    </section>
  );
}
