import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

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

export function ClientLogoStrip() {
  return (
    <div className="flex flex-wrap items-center justify-center lg:justify-between gap-x-6 gap-y-4 w-full text-[#EAE3DB]/90">
      {/* Nike */}
      <div className="flex items-center pr-6 lg:border-r lg:border-white/15">
        <svg aria-label="Nike" viewBox="0 0 64 24" className="h-5 sm:h-6 w-auto fill-current">
          <path d="M14.2 19.8C8.3 19.8 4.4 16.5 5.4 11.1c.5-2.6 2-5.4 4.2-7.8-1.4 3.4-1.3 6.2.8 7.8 2 1.5 5.5 1.4 10.6.1L60.2 1.2 18.8 18.7c-1.7.7-3.2 1.1-4.6 1.1Z" />
        </svg>
      </div>

      {/* Google */}
      <div className="flex items-center pr-6 lg:border-r lg:border-white/15">
        <span className="text-[19px] sm:text-[21px] font-semibold tracking-[-0.03em] text-[#EAE3DB]">
          Google
        </span>
      </div>

      {/* Adobe A */}
      <div className="flex items-center pr-6 lg:border-r lg:border-white/15">
        <svg aria-label="Adobe" viewBox="0 0 32 28" className="h-5 sm:h-6 w-auto fill-current">
          <path d="M19.9 2H29v24L19.9 2Zm-7.8 0H3v24L12.1 2ZM16 10.8l5.8 15.2h-4.1l-1.8-4.8h-4.2l4.3-10.4Z" />
        </svg>
      </div>

      {/* Spotify */}
      <div className="flex items-center gap-2 pr-6 lg:border-r lg:border-white/15">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.6 14.4a.75.75 0 0 1-1.03.25c-2.83-1.73-6.4-2.12-10.6-1.16a.75.75 0 0 1-.33-1.46c4.6-1.05 8.53-.6 11.71 1.34a.75.75 0 0 1 .25 1.03Zm1.47-3.27a.94.94 0 0 1-1.29.31c-3.24-1.99-8.18-2.57-12.01-1.41a.94.94 0 0 1-.54-1.8c4.38-1.33 9.82-.68 13.53 1.6a.94.94 0 0 1 .31 1.3Zm.13-3.4c-3.89-2.31-10.31-2.52-14.02-1.4a1.13 1.13 0 1 1-.65-2.16c4.26-1.29 11.35-1.04 15.82 1.61a1.13 1.13 0 0 1-1.15 1.95Z" />
        </svg>
        <span className="text-[17px] sm:text-[18px] font-bold tracking-[-0.02em]">Spotify</span>
      </div>

      {/* Microsoft */}
      <div className="flex items-center gap-2 pr-6 lg:border-r lg:border-white/15">
        <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 fill-current">
          <rect x="1" y="1" width="8" height="8" />
          <rect x="11" y="1" width="8" height="8" />
          <rect x="1" y="11" width="8" height="8" />
          <rect x="11" y="11" width="8" height="8" />
        </svg>
        <span className="text-[16px] sm:text-[17px] font-semibold tracking-[-0.02em]">Microsoft</span>
      </div>

      {/* Meta */}
      <div className="flex items-center gap-2">
        <svg aria-hidden="true" viewBox="0 0 28 18" className="h-4 w-auto stroke-current fill-none" strokeWidth="2.3">
          <path d="M6.2 14.5c-2.6 0-4.2-2.2-4.2-5 0-3.2 2-6 4.7-6 2.3 0 4.3 2.1 7.3 6.2 3-4.1 5-6.2 7.3-6.2 2.7 0 4.7 2.8 4.7 6 0 2.8-1.6 5-4.2 5-2.2 0-4-1.7-6.3-4.9l-1.5-2.1-1.5 2.1c-2.3 3.2-4.1 4.9-6.3 4.9Z" />
        </svg>
        <span className="text-[17px] sm:text-[18px] font-semibold tracking-[-0.02em]">Meta</span>
      </div>
    </div>
  );
}
