import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MARKETING_TOOLS, type MarketingToolItem } from '../data/landingData';

gsap.registerPlugin(ScrollTrigger);

interface CurvedWaveProps {
  fillColor: string;
  direction?: 'up' | 'down';
  className?: string;
  svgClassName?: string;
}

/**
 * Smooth organic curved wave divider cleanly joining #11100E charcoal and
 * #F3EDE6 ivory paper sections with zero sawtooth edges or hairline seams.
 */
export function CurvedWaveEdge({
  fillColor,
  direction = 'up',
  className = '',
  svgClassName = '',
}: CurvedWaveProps) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className={`block w-full h-[32px] sm:h-[44px] lg:h-[58px] ${svgClassName}`}
      >
        {direction === 'up' ? (
          <path
            d="M0,46 C260,8 540,66 860,32 C1120,4 1320,46 1440,22 L1440,74 L0,74 Z"
            fill={fillColor}
          />
        ) : (
          <path
            d="M0,-2 L1440,-2 L1440,28 C1220,62 960,8 660,40 C360,72 160,18 0,46 Z"
            fill={fillColor}
          />
        )}
      </svg>
    </div>
  );
}

interface ArcDomeCurtainProps {
  fillColor: string;
  backdropColor?: string;
  className?: string;
  refreshPriority?: number;
}

/**
 * Full-bleed architectural arc dome that rises over the preceding section and
 * morphs cleanly into a straight horizontal edge on scroll (zero floating rings).
 */
export function ArcDomeCurtain({
  fillColor,
  backdropColor = 'transparent',
  className = '',
  refreshPriority = 5,
}: ArcDomeCurtainProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const path = pathRef.current;
    if (!wrap || !path) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        path,
        {
          attr: { d: 'M 0 116 Q 720 -92 1440 116 L 1440 122 L 0 122 Z' },
        },
        {
          attr: { d: 'M 0 2 Q 720 2 1440 2 L 1440 122 L 0 122 Z' },
          ease: 'power1.out',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 98%',
            end: 'top 28%',
            scrub: 0.4,
            refreshPriority,
          },
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, [refreshPriority]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      style={{ backgroundColor: backdropColor }}
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block w-full h-[56px] sm:h-[82px] lg:h-[112px]"
      >
        <path
          ref={pathRef}
          d="M 0 40 Q 720 -16 1440 40 L 1440 122 L 0 122 Z"
          fill={fillColor}
        />
      </svg>
    </div>
  );
}

export function VermilionScribble({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 76"
      fill="none"
      className={className}
    >
      <path
        d="M8 62 L62 12 L34 52 L112 10 L74 56 L168 18 L122 66"
        stroke="#DD5036"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function VermilionBurstTicks({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 42" fill="none" className={className}>
      <path d="M10 34 L2 14" stroke="#DD5036" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M28 30 L28 4" stroke="#DD5036" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M46 34 L58 14" stroke="#DD5036" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

export function DarkBurstTicks({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 72 52" fill="none" className={className}>
      <path d="M8 24 L42 6" stroke="#171717" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M14 38 L58 26" stroke="#171717" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M18 48 L64 46" stroke="#171717" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

function ToolGlyph({ name }: { name: string }) {
  if (name.includes('Google') || name === 'Search Console' || name === 'Tag Manager') {
    return (
      <svg aria-hidden="true" viewBox="0 0 20 20" className="w-4 h-4 shrink-0 text-[#DD5036]" fill="none">
        <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.9" />
        <path d="M10 10h6.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === 'SEMrush') {
    return (
      <svg aria-hidden="true" viewBox="0 0 20 20" className="w-4 h-4 shrink-0 text-[#DD5036]" fill="none">
        <path d="M3 14.5L7.5 10l3.2 2.6L16.5 6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === 'Klaviyo' || name === 'Mailchimp' || name === 'HubSpot' || name === 'Brevo' || name === 'ActiveCampaign') {
    return (
      <svg aria-hidden="true" viewBox="0 0 20 20" className="w-4 h-4 shrink-0 text-[#DD5036]" fill="none">
        <rect x="2.5" y="4.5" width="15" height="11" rx="1.6" stroke="currentColor" strokeWidth="1.7" />
        <path d="M3.5 5.5L10 11l6.5-5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === 'Meta Business Suite') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="w-4.5 h-3.5 shrink-0 text-[#DD5036]" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5.5 12.5c-2.2 0-3.5-1.9-3.5-4.3 0-2.8 1.6-5.2 3.9-5.2 2 0 3.7 1.8 6.1 5.3 2.5-3.5 4.2-5.3 6.1-5.3 2.3 0 3.9 2.4 3.9 5.2 0 2.4-1.3 4.3-3.5 4.3-1.9 0-3.4-1.5-5.3-4.2L12 6.5l-1.2 1.8c-1.9 2.7-3.4 4.2-5.3 4.2Z" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="w-4 h-4 shrink-0 text-[#DD5036]" fill="none">
      <circle cx="10" cy="10" r="6.8" stroke="currentColor" strokeWidth="1.7" />
      <polygon points="8.2,7 13.8,10 8.2,13" fill="currentColor" />
    </svg>
  );
}

function ToolTrack({ items }: { items: MarketingToolItem[] }) {
  return (
    <div className="flex items-center shrink-0">
      {items.map((tool) => (
        <div
          key={tool.name}
          className="flex items-center gap-2.5 pr-7 sm:pr-9 mr-7 sm:mr-9 border-r border-white/12 whitespace-nowrap shrink-0"
        >
          <ToolGlyph name={tool.name} />
          <span className="text-[14.5px] sm:text-[16px] font-semibold tracking-[-0.015em] text-[#EAE3DB]/92">
            {tool.name}
          </span>
          <span className="text-[9.5px] font-bold tracking-[0.14em] uppercase text-[#EAE3DB]/45">
            {tool.channel}
          </span>
        </div>
      ))}
    </div>
  );
}

export function MarketingToolsMarquee() {
  return (
    <div className="w-full flex flex-col gap-2.5">
      <div className="flex items-center justify-between gap-4">
        <span className="text-[10px] sm:text-[10.5px] font-bold tracking-[0.18em] uppercase text-[#EAE3DB]/55">
          PLATFORMS &amp; TOOLS WE RUN ACROSS DIGITAL · EMAIL · SOCIAL
        </span>
      </div>

      <div
        className="tools-marquee-wrap relative w-full overflow-hidden py-1"
        aria-label="Digital Marketing, Email Marketing, and Social Media Marketing Tools"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 z-10 bg-gradient-to-r from-[#11100E] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 z-10 bg-gradient-to-l from-[#11100E] to-transparent"
        />

        <div className="tools-marquee-track flex items-center w-max will-change-transform">
          <ToolTrack items={MARKETING_TOOLS} />
          <div aria-hidden="true" className="tools-marquee-clone flex items-center shrink-0">
            <ToolTrack items={MARKETING_TOOLS} />
          </div>
        </div>
      </div>
    </div>
  );
}
