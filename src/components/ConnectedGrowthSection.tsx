import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Handshake,
  Lightbulb,
  Target,
} from 'lucide-react';
import {
  ADVANTAGE_PILLARS,
  CONNECTED_CHANNELS,
} from '../data/landingData';
import { CurvedWaveEdge } from './EditorialDecor';

gsap.registerPlugin(ScrollTrigger);

interface ConnectedGrowthSectionProps {
  onSeeServices: () => void;
  onOpenQuote: (preselectedService?: string) => void;
}

export function ConnectedGrowthSection({
  onSeeServices,
  onOpenQuote,
}: ConnectedGrowthSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const orbitStageRef = useRef<HTMLDivElement>(null);
  const advantageRef = useRef<HTMLDivElement>(null);

  const [hoveredChannelId, setHoveredChannelId] = useState<string | null>(null);
  const [lockedChannelId, setLockedChannelId] = useState<string | null>(null);

  const activeChannelId = hoveredChannelId ?? lockedChannelId;
  const activeChannel =
    CONNECTED_CHANNELS.find((c) => c.id === activeChannelId) ?? null;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Top horizon hairline draw synced on entry
      gsap.fromTo(
        '[data-s04-top-rule]',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          transformOrigin: 'left center',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            end: 'top 42%',
            scrub: true,
            refreshPriority: 6,
          },
        }
      );

      // Left column 1-2-3 masked intro
      const copyTl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: section,
          start: 'top 74%',
          once: true,
          refreshPriority: 6,
        },
      });

      copyTl
        .from('[data-s04-eyebrow-text]', { y: 12, opacity: 0, duration: 0.45 })
        .from(
          '[data-s04-eyebrow-rule]',
          { scaleX: 0, transformOrigin: 'left center', duration: 0.45 },
          '-=0.32'
        )
        .from(
          '[data-s04-headline-line]',
          { yPercent: 108, duration: 0.68, stagger: 0.075, ease: 'power4.out' },
          '-=0.28'
        )
        .from('[data-s04-copy]', { y: 16, opacity: 0, duration: 0.5, stagger: 0.08 }, '-=0.35');

      // Scroll-assembled orbital diagram on tablet/desktop
      mm.add('(min-width: 640px)', () => {
        const stage = orbitStageRef.current;
        if (!stage) return;

        const orbitEl = stage.querySelector<SVGEllipseElement>('[data-s04-orbit]');
        const ovalPaths = stage.querySelectorAll<SVGPathElement>('[data-s04-oval]');
        const arrowShafts = stage.querySelectorAll<SVGLineElement>('[data-s04-shaft]');
        const arrowHead = stage.querySelectorAll('[data-s04-arrowhead]');
        const wedges = stage.querySelectorAll('[data-s04-wedge]');
        const hubEl = stage.querySelector('[data-s04-hub]');
        const polaroids = stage.querySelectorAll('[data-s04-polaroid]');

        if (orbitEl) {
          const len = orbitEl.getTotalLength();
          gsap.set(orbitEl, { strokeDasharray: len, strokeDashoffset: len });
        }
        ovalPaths.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });
        arrowShafts.forEach((line) => {
          const len = line.getTotalLength();
          gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
        });

        const orbitTl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: 'top 82%',
            end: 'top 22%',
            scrub: true,
            refreshPriority: 6,
          },
        });

        if (wedges.length) {
          orbitTl.fromTo(
            wedges,
            { opacity: 0, scale: 0.92 },
            { opacity: 0.95, scale: 1, duration: 0.35, stagger: 0.08, ease: 'power2.out' },
            0
          );
        }
        if (arrowShafts.length) {
          orbitTl.to(arrowShafts, { strokeDashoffset: 0, duration: 0.45, ease: 'none' }, 0.06);
        }
        if (arrowHead.length) {
          orbitTl.fromTo(
            arrowHead,
            { scale: 0.55, opacity: 0, transformOrigin: '570px 84px' },
            { scale: 1, opacity: 1, duration: 0.25, ease: 'power2.out' },
            0.34
          );
        }
        if (orbitEl) {
          orbitTl.to(orbitEl, { strokeDashoffset: 0, duration: 0.5, ease: 'power1.inOut' }, 0.18);
        }
        if (hubEl) {
          orbitTl.fromTo(
            hubEl,
            { scale: 0.84, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.32, ease: 'power2.out', force3D: true },
            0.32
          );
        }
        if (ovalPaths.length) {
          orbitTl.to(ovalPaths, { strokeDashoffset: 0, duration: 0.42, stagger: 0.08, ease: 'power2.out' }, 0.38);
        }
        if (polaroids.length) {
          orbitTl.fromTo(
            polaroids,
            { y: 34, opacity: 0, scale: 0.93 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.42,
              stagger: 0.1,
              ease: 'power2.out',
              force3D: true,
            },
            0.46
          );
        }
      });

      // Mobile card stack entrance
      mm.add('(max-width: 639px)', () => {
        gsap.from('[data-s04-mobile-card]', {
          y: 22,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 68%',
            once: true,
            refreshPriority: 6,
          },
        });
      });

      // The Hadicpa Advantage Band: scrubbed reveal + vertical border draw
      if (advantageRef.current) {
        const advTl = gsap.timeline({
          scrollTrigger: {
            trigger: advantageRef.current,
            start: 'top 86%',
            end: 'top 50%',
            scrub: true,
            refreshPriority: 6,
          },
        });

        advTl.fromTo(
          '[data-s04-pillar]',
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power2.out', force3D: true },
          0
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const renderChannelIcon = (type: 'chart' | 'mail' | 'users') => {
    if (type === 'chart') {
      return (
        <svg aria-hidden="true" viewBox="0 0 28 28" className="w-[56%] h-[56%] text-[#F3EDE6]" fill="none">
          <path d="M4 13.5L11.5 8.5L15.5 10.5L22.5 4.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M19.2 4.2H23V8" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="4" y="17.5" width="4.2" height="6.5" rx="0.6" fill="currentColor" />
          <rect x="11.4" y="14" width="4.2" height="10" rx="0.6" fill="currentColor" />
          <rect x="18.8" y="10" width="4.2" height="14" rx="0.6" fill="currentColor" />
        </svg>
      );
    }
    if (type === 'mail') {
      return (
        <svg aria-hidden="true" viewBox="0 0 28 28" className="w-[58%] h-[58%] text-[#F3EDE6]" fill="none">
          <rect x="3.5" y="6.5" width="21" height="15" rx="1.5" stroke="currentColor" strokeWidth="2" />
          <path d="M4.5 7.5L14 15.2L23.5 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    }
    return (
      <svg aria-hidden="true" viewBox="0 0 28 28" className="w-[62%] h-[62%] text-[#F3EDE6]" fill="currentColor">
        <circle cx="14" cy="9.2" r="3.1" />
        <path d="M8.4 21.5c0-3 2.5-5.2 5.6-5.2s5.6 2.2 5.6 5.2v1H8.4v-1Z" />
        <circle cx="7" cy="11.2" r="2.3" />
        <path d="M3 21.5c0-2.2 1.8-4 4-4 .7 0 1.3.15 1.8.45-.85 1-1.35 2.2-1.35 3.55v1H3v-1Z" />
        <circle cx="21" cy="11.2" r="2.3" />
        <path d="M25 21.5c0-2.2-1.8-4-4-4-.7 0-1.3.15-1.8.45.85 1 1.35 2.2 1.35 3.55v1H25v-1Z" />
      </svg>
    );
  };

  const renderAdvantageIcon = (icon: 'target' | 'bulb' | 'handshake') => {
    if (icon === 'target') return <Target className="w-9 h-9 text-[#171717] stroke-[1.6]" />;
    if (icon === 'bulb') return <Lightbulb className="w-9 h-9 text-[#171717] stroke-[1.6]" />;
    return <Handshake className="w-9 h-9 text-[#171717] stroke-[1.6]" />;
  };

  const connectorColor = (channelId: string) => {
    if (!activeChannelId) return '#F3EDE6';
    return activeChannelId === channelId ? '#DD5036' : 'rgba(243,237,230,0.22)';
  };

  const cardOpacityClass = (channelId: string) => {
    if (!activeChannelId) return 'opacity-100';
    return activeChannelId === channelId ? 'opacity-100' : 'opacity-50';
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="connected-growth-heading"
      className="paper-grain-dark relative w-full text-[#F3EDE6] overflow-x-clip"
    >
      {/* Top Scroll-Scrubbed Seam Divider */}
      <div
        data-s04-top-rule
        aria-hidden="true"
        className="w-full h-[1px] bg-gradient-to-r from-[#DD5036] via-white/25 to-transparent will-change-transform"
      />

      {/* Top Dark Synergy Zone */}
      <div className="w-full px-5 sm:px-8 lg:px-[3.5%] pt-12 sm:pt-16 lg:pt-20 pb-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-4 items-center">
          {/* Left Copy + Interactive Synergy Selector */}
          <div className="lg:col-span-5 relative z-20">
            <div className="flex items-center gap-4 mb-6">
              <span
                data-s04-eyebrow-text
                className="text-[11px] sm:text-[12px] font-semibold tracking-[0.18em] uppercase text-[#EAE3DB]/90 whitespace-nowrap tabular-nums"
              >
                WHY HADICPA NETWORK? &nbsp;/&nbsp; 04
              </span>
              <span
                data-s04-eyebrow-rule
                aria-hidden="true"
                className="block w-20 sm:w-28 h-[1px] bg-white/30 shrink-0"
              />
            </div>

            <h2
              id="connected-growth-heading"
              className="text-[clamp(2.45rem,4.6vw,4.35rem)] font-extrabold leading-[0.96] tracking-[-0.035em]"
            >
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span data-s04-headline-line className="block text-[#F3EDE6]">
                  Three
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span data-s04-headline-line className="block text-[#F3EDE6]">
                  channels.
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span data-s04-headline-line className="block text-[#DD5036]">
                  One powerful
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <span data-s04-headline-line className="block text-[#DD5036]">
                  strategy.
                </span>
              </span>
            </h2>

            <p data-s04-copy className="mt-6 text-[15px] sm:text-[17px] leading-[1.48] text-[#EAE3DB]/80 max-w-[35ch]">
              Digital, email and social work better together. Inspect how each channel powers the connected loop, or click a card to scope it.
            </p>

            {/* Interactive Synergy Inspector Tabs */}
            <div data-s04-copy className="mt-6 pt-5 border-t border-white/12 max-w-[400px]">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10.5px] font-bold tracking-[0.16em] uppercase text-[#EAE3DB]/55">
                  INSPECT CHANNEL SYNERGY
                </span>
                {lockedChannelId && (
                  <button
                    type="button"
                    onClick={() => setLockedChannelId(null)}
                    className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#DD5036] hover:underline cursor-pointer"
                  >
                    Reset All
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                {CONNECTED_CHANNELS.map((ch) => {
                  const isActive = activeChannelId === ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onMouseEnter={() => setHoveredChannelId(ch.id)}
                      onMouseLeave={() => setHoveredChannelId(null)}
                      onClick={() =>
                        setLockedChannelId((prev) => (prev === ch.id ? null : ch.id))
                      }
                      className={`pb-1 border-b-2 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#DD5036] text-[#F3EDE6]'
                          : 'border-transparent text-[#EAE3DB]/55 hover:text-[#EAE3DB]'
                      }`}
                    >
                      {ch.shortLabel}
                    </button>
                  );
                })}
              </div>

              <p className="mt-2.5 min-h-[2.4em] text-[13px] leading-[1.42] text-[#EAE3DB]/80 transition-opacity duration-200">
                {activeChannel
                  ? activeChannel.hubNote
                  : 'Hover or tap Digital, Email, or Social to see how each feeds your pipeline.'}
              </p>
            </div>

            <div data-s04-copy className="mt-5 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={activeChannel ? () => onOpenQuote(activeChannel.title) : onSeeServices}
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#EAE3DB]/45 text-[#F3EDE6] text-[13px] sm:text-[14px] font-medium hover:bg-[#DD5036] hover:border-[#DD5036] hover:text-[#141414] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DD5036]"
              >
                <span>
                  {activeChannel ? `Scope ${activeChannel.shortLabel}` : 'See Our Services'}
                </span>
                <ArrowUpRight className="w-4 h-4 stroke-[2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Right Connected Orbital Polaroid Diagram (Scroll-Assembled + Interactive) */}
          <div className="lg:col-span-7 relative flex items-center justify-center lg:justify-end">
            <div
              ref={orbitStageRef}
              className="stage-cqw relative hidden sm:block w-full max-w-[660px] aspect-[660/620]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 660 620"
                fill="none"
                className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
              >
                <defs>
                  <linearGradient id="s04ShaftGrad" x1="28%" y1="78%" x2="88%" y2="12%">
                    <stop offset="0%" stopColor="#EAE3DB" stopOpacity="0.1" />
                    <stop offset="35%" stopColor="#EAE3DB" stopOpacity="0.34" />
                    <stop offset="72%" stopColor="#EFE9E1" stopOpacity="0.72" />
                    <stop offset="100%" stopColor="#EFE9E1" stopOpacity="0.96" />
                  </linearGradient>

                  <pattern
                    id="s04ChalkHatch"
                    width="14"
                    height="14"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(42)"
                  >
                    <line x1="0" y1="3" x2="14" y2="3" stroke="#171717" strokeWidth="0.75" strokeOpacity="0.28" />
                    <line x1="0" y1="9" x2="14" y2="9" stroke="#171717" strokeWidth="0.55" strokeOpacity="0.18" />
                    <line x1="5" y1="0" x2="5" y2="14" stroke="#F3EDE6" strokeWidth="0.8" strokeOpacity="0.35" />
                  </pattern>
                </defs>

                {/* Upper-right vermilion block */}
                <polygon
                  data-s04-wedge
                  points="476,66 588,132 426,310 342,248"
                  fill="#DD5036"
                  opacity="0.94"
                />
                {/* Lower-center vermilion wedge */}
                <polygon
                  data-s04-wedge
                  points="356,396 492,436 392,576 232,576"
                  fill="#DD5036"
                  opacity="0.96"
                />

                {/* Textured Diagonal Chalk Growth Arrow Shaft */}
                <line
                  data-s04-shaft
                  x1="286"
                  y1="430"
                  x2="574"
                  y2="78"
                  stroke="url(#s04ShaftGrad)"
                  strokeWidth="36"
                  strokeLinecap="butt"
                />
                <line
                  data-s04-shaft
                  x1="286"
                  y1="430"
                  x2="574"
                  y2="78"
                  stroke="url(#s04ChalkHatch)"
                  strokeWidth="34"
                  strokeLinecap="butt"
                  opacity="0.65"
                />

                {/* Chalk Sketched Arrowhead */}
                <g data-s04-arrowhead>
                  <path d="M 526 62 L 626 24 L 597 122 L 570 84 Z" fill="#EFE9E1" />
                  <path d="M 526 62 L 626 24 L 597 122 L 570 84 Z" fill="url(#s04ChalkHatch)" opacity="0.72" />
                  <path d="M 526 62 L 626 24 L 597 122 L 570 84 Z" stroke="#F3EDE6" strokeWidth="1.2" strokeOpacity="0.85" />
                </g>

                {/* Elliptical Connecting Orbit */}
                <ellipse
                  data-s04-orbit
                  cx="330"
                  cy="274"
                  rx="272"
                  ry="166"
                  stroke="rgba(243, 237, 230, 0.62)"
                  strokeWidth="1.25"
                />

                {/* 4 Vermilion Nodes */}
                <circle cx="62" cy="248" r="5.2" fill="#DD5036" stroke="#F3EDE6" strokeWidth="1.3" />
                <circle cx="62" cy="299" r="5.2" fill="#DD5036" stroke="#F3EDE6" strokeWidth="1.3" />
                <circle cx="582" cy="212" r="5.2" fill="#DD5036" stroke="#F3EDE6" strokeWidth="1.3" />
                <circle cx="592" cy="316" r="5.2" fill="#DD5036" stroke="#F3EDE6" strokeWidth="1.3" />

                {/* Interactive Directional Arrows */}
                <g className="transition-colors duration-200">
                  <path
                    d="M 384 218 Q 391 242 391 264"
                    stroke={connectorColor('digital-marketing')}
                    strokeWidth={activeChannelId === 'digital-marketing' ? '3' : '2.1'}
                    strokeLinecap="round"
                  />
                  <path
                    d="M 382 254 L 391 266 L 400 254"
                    stroke={connectorColor('digital-marketing')}
                    strokeWidth={activeChannelId === 'digital-marketing' ? '3' : '2.1'}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <path
                    d="M 318 354 Q 296 378 270 398"
                    stroke={connectorColor('email-marketing')}
                    strokeWidth={activeChannelId === 'email-marketing' ? '3' : '2.1'}
                    strokeLinecap="round"
                  />
                  <path
                    d="M 271 384 L 269 399 L 284 398"
                    stroke={connectorColor('email-marketing')}
                    strokeWidth={activeChannelId === 'email-marketing' ? '3' : '2.1'}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <path
                    d="M 454 352 Q 478 378 502 400"
                    stroke={connectorColor('social-media')}
                    strokeWidth={activeChannelId === 'social-media' ? '3' : '2.1'}
                    strokeLinecap="round"
                  />
                  <path
                    d="M 488 400 L 503 401 L 501 386"
                    stroke={connectorColor('social-media')}
                    strokeWidth={activeChannelId === 'social-media' ? '3' : '2.1'}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              </svg>

              {/* Center Hand-Drawn Double Vermilion Oval + Live Hub Label */}
              <div
                data-s04-hub
                aria-label="Connected Growth hub"
                className="pointer-events-none select-none absolute left-[42.5%] top-[41.5%] w-[33%] aspect-[218/112] z-20 flex items-center justify-center"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-[6%] rounded-full"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(17,16,14,0.92) 48%, rgba(17,16,14,0.55) 72%, rgba(17,16,14,0) 96%)',
                  }}
                />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 114"
                  fill="none"
                  className="absolute inset-0 w-full h-full overflow-visible"
                >
                  <path
                    data-s04-oval
                    d="M 18 58 C 16 24, 68 8, 120 10 C 176 12, 210 34, 206 60 C 202 88, 152 104, 102 102 C 44 100, 12 78, 16 48 C 20 22, 74 10, 134 15"
                    stroke="#DD5036"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <path
                    data-s04-oval
                    d="M 28 40 C 52 14, 118 8, 168 20 C 204 29, 212 58, 192 80 C 166 106, 86 108, 40 92 C 12 82, 8 54, 28 36"
                    stroke="#DD5036"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeOpacity="0.9"
                  />
                </svg>

                <span className="relative z-10 font-handwriting font-semibold text-[4.6cqw] leading-[0.86] text-[#F3EDE6] text-center -rotate-[5deg] tracking-[-0.01em] drop-shadow-[0_2px_6px_rgba(0,0,0,0.7)]">
                  {activeChannel ? (
                    <>
                      {activeChannel.shortLabel}
                      <br />
                      Engine
                    </>
                  ) : (
                    <>
                      Connected
                      <br />
                      Growth
                    </>
                  )}
                </span>
              </div>

              {/* Top Polaroid Card: Digital Marketing */}
              <div
                data-s04-polaroid
                className={`absolute left-[31%] top-[2.5%] w-[35.5%] z-20 transition-opacity duration-300 ${cardOpacityClass('digital-marketing')}`}
              >
                <button
                  type="button"
                  onMouseEnter={() => setHoveredChannelId('digital-marketing')}
                  onMouseLeave={() => setHoveredChannelId(null)}
                  onFocus={() => setHoveredChannelId('digital-marketing')}
                  onBlur={() => setHoveredChannelId(null)}
                  onClick={() => onOpenQuote(CONNECTED_CHANNELS[0].title)}
                  className={`group paper-card-ivory w-full text-[#171717] p-[2.1cqw] pb-[2.8cqw] shadow-[0_22px_48px_rgba(0,0,0,0.55)] -rotate-[14deg] hover:rotate-0 hover:-translate-y-1.5 transition-transform duration-300 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DD5036] ${
                    activeChannelId === 'digital-marketing' ? 'ring-2 ring-[#DD5036]' : ''
                  }`}
                >
                  <span className="absolute -top-[10.5%] -left-[7.5%] w-[20.5%] aspect-square bg-[#DD5036] flex items-center justify-center shadow-[0_6px_16px_rgba(0,0,0,0.32)]">
                    {renderChannelIcon('chart')}
                  </span>
                  <div className="w-full aspect-[1.32] overflow-hidden bg-[#1D1C1A]">
                    <img
                      src={CONNECTED_CHANNELS[0].image}
                      alt={CONNECTED_CHANNELS[0].imageAlt}
                      referrerPolicy="no-referrer"
                      decoding="async"
                      className="w-full h-full object-cover"
                      draggable={false}
                    />
                  </div>
                  <h3 className="mt-[2cqw] text-[2.55cqw] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#141414]">
                    {CONNECTED_CHANNELS[0].title}
                  </h3>
                  <p className="mt-[0.55cqw] text-[1.9cqw] leading-[1.25] text-[#171717]/80">
                    {CONNECTED_CHANNELS[0].subtitle}
                  </p>
                </button>
              </div>

              {/* Bottom-Left Polaroid Card: Email Marketing */}
              <div
                data-s04-polaroid
                className={`absolute left-[5.5%] bottom-[3%] w-[35%] z-20 transition-opacity duration-300 ${cardOpacityClass('email-marketing')}`}
              >
                <button
                  type="button"
                  onMouseEnter={() => setHoveredChannelId('email-marketing')}
                  onMouseLeave={() => setHoveredChannelId(null)}
                  onFocus={() => setHoveredChannelId('email-marketing')}
                  onBlur={() => setHoveredChannelId(null)}
                  onClick={() => onOpenQuote(CONNECTED_CHANNELS[1].title)}
                  className={`group paper-card-ivory w-full text-[#171717] p-[2.1cqw] pb-[2.8cqw] shadow-[0_22px_48px_rgba(0,0,0,0.55)] -rotate-[14deg] hover:rotate-0 hover:-translate-y-1.5 transition-transform duration-300 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DD5036] ${
                    activeChannelId === 'email-marketing' ? 'ring-2 ring-[#DD5036]' : ''
                  }`}
                >
                  <span className="absolute -top-[10.5%] left-[12%] w-[20.5%] aspect-square bg-[#DD5036] flex items-center justify-center shadow-[0_6px_16px_rgba(0,0,0,0.32)]">
                    {renderChannelIcon('mail')}
                  </span>
                  <div className="w-full aspect-[1.32] overflow-hidden bg-[#1D1C1A]">
                    <img
                      src={CONNECTED_CHANNELS[1].image}
                      alt={CONNECTED_CHANNELS[1].imageAlt}
                      referrerPolicy="no-referrer"
                      decoding="async"
                      className="w-full h-full object-cover scale-[1.05]"
                      draggable={false}
                    />
                  </div>
                  <h3 className="mt-[2cqw] text-[2.55cqw] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#141414]">
                    {CONNECTED_CHANNELS[1].title}
                  </h3>
                  <p className="mt-[0.55cqw] text-[1.9cqw] leading-[1.25] text-[#171717]/80">
                    {CONNECTED_CHANNELS[1].subtitle}
                  </p>
                </button>
              </div>

              {/* Bottom-Right Polaroid Card: Social Media Marketing */}
              <div
                data-s04-polaroid
                className={`absolute right-[1%] bottom-[2.5%] w-[35%] z-20 transition-opacity duration-300 ${cardOpacityClass('social-media')}`}
              >
                <button
                  type="button"
                  onMouseEnter={() => setHoveredChannelId('social-media')}
                  onMouseLeave={() => setHoveredChannelId(null)}
                  onFocus={() => setHoveredChannelId('social-media')}
                  onBlur={() => setHoveredChannelId(null)}
                  onClick={() => onOpenQuote(CONNECTED_CHANNELS[2].title)}
                  className={`group paper-card-ivory w-full text-[#171717] p-[2.1cqw] pb-[2.8cqw] shadow-[0_22px_48px_rgba(0,0,0,0.55)] rotate-[14deg] hover:rotate-0 hover:-translate-y-1.5 transition-transform duration-300 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DD5036] ${
                    activeChannelId === 'social-media' ? 'ring-2 ring-[#DD5036]' : ''
                  }`}
                >
                  <span className="absolute -top-[10.5%] right-[8%] w-[20.5%] aspect-square bg-[#DD5036] flex items-center justify-center shadow-[0_6px_16px_rgba(0,0,0,0.32)]">
                    {renderChannelIcon('users')}
                  </span>
                  <div className="w-full aspect-[1.32] overflow-hidden bg-[#1D1C1A]">
                    <img
                      src={CONNECTED_CHANNELS[2].image}
                      alt={CONNECTED_CHANNELS[2].imageAlt}
                      referrerPolicy="no-referrer"
                      decoding="async"
                      className="w-full h-full object-cover scale-[1.03]"
                      draggable={false}
                    />
                  </div>
                  <h3 className="mt-[2cqw] text-[2.38cqw] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#141414] whitespace-nowrap">
                    {CONNECTED_CHANNELS[2].title}
                  </h3>
                  <p className="mt-[0.55cqw] text-[1.9cqw] leading-[1.25] text-[#171717]/80">
                    {CONNECTED_CHANNELS[2].subtitle}
                  </p>
                </button>
              </div>
            </div>

            {/* Mobile Stack */}
            <div className="relative z-10 w-full grid grid-cols-1 gap-4 sm:hidden">
              {CONNECTED_CHANNELS.map((item) => (
                <button
                  key={item.id}
                  data-s04-mobile-card
                  type="button"
                  onClick={() => onOpenQuote(item.title)}
                  className="paper-card-ivory text-[#171717] p-3 flex items-center gap-4 text-left shadow-lg cursor-pointer"
                >
                  <div className="w-24 aspect-[1.32] shrink-0 overflow-hidden bg-[#1D1C1A]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      decoding="async"
                      className="w-full h-full object-cover scale-[1.04]"
                      draggable={false}
                    />
                  </div>
                  <div>
                    <h3 className="text-[16px] font-extrabold text-[#141414]">{item.title}</h3>
                    <p className="text-[12.5px] text-[#171717]/75 mt-0.5">{item.hubNote}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Organic Curved Wave Transition into THE HADICPA ADVANTAGE */}
      <CurvedWaveEdge fillColor="#F3EDE6" direction="up" className="-mb-px" />
      <div
        ref={advantageRef}
        className="paper-grain-light text-[#171717] w-full px-5 sm:px-8 lg:px-[2.75%] py-10 lg:py-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr_1fr_1fr] gap-8 lg:gap-6 items-center">
          <div data-s04-pillar>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[10.5px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase text-[#171717]/85 whitespace-nowrap">
                THE HADICPA ADVANTAGE
              </span>
              <span aria-hidden="true" className="w-20 h-[1px] bg-[#171717]/25" />
            </div>

            <h3 className="text-[clamp(1.75rem,3vw,2.7rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#141414]">
              A smarter
              <br />
              way to <em className="italic text-[#DD5036]">grow.</em>
            </h3>

            <p className="mt-2.5 text-[13.5px] sm:text-[14.5px] font-medium text-[#171717]/80">
              Strategy. Creativity. Results.
            </p>
          </div>

          {ADVANTAGE_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              data-s04-pillar
              className="lg:border-l lg:border-[#171717]/15 lg:pl-7 flex flex-col items-start lg:items-center lg:text-center"
            >
              <div className="mb-3">{renderAdvantageIcon(pillar.icon)}</div>
              <h4 className="text-[16px] sm:text-[17px] font-bold leading-snug text-[#141414]">
                {pillar.title}
              </h4>
              <p className="mt-1 text-[13px] text-[#171717]/75">{pillar.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
