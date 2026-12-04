import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
const s03PlanExecuteGrow = 'https://cdn.hadicpanetwork.com/assets/extracted/sections/s03-plan-execute-grow.webp';
import {
  PROCESS_HEADER_IMAGE,
  PROCESS_STEPS,
  type ProcessStepItem,
} from '../data/landingData';
import { CurvedWaveEdge, VermilionBurstTicks, VermilionScribble } from './EditorialDecor';

gsap.registerPlugin(ScrollTrigger);

interface ProcessSectionProps {
  onOpenQuote: (context?: string) => void;
  onBookCall: (context?: string) => void;
  onStepSelect: (step: ProcessStepItem) => void;
  onScrollNext: () => void;
}

// 1440 x 1460 full-bleed SVG coordinate space (starts at left wall, exits at right wall)
const SEGMENTS = [
  'M -30 210 C 160 25, 435 45, 565 165',
  'C 640 234, 675 395, 675 495',
  'C 675 615, 610 735, 515 735 C 425 735, 420 570, 525 570 C 635 570, 765 695, 835 845',
  'C 877 935, 815 1030, 715 1150',
  'C 663 1230, 710 1390, 965 1390 C 1175 1390, 1340 1285, 1470 1165',
] as const;

const FULL_PROCESS_PATH = SEGMENTS.join(' ');

interface DesktopStepLayout {
  nodeLeft: string;
  nodeTop: string;
  copyStyle: {
    left: string;
    top: string;
  };
  copyAlign: 'left' | 'right';
  photoStyle: {
    left?: string;
    right?: string;
    top: string;
  };
}

const DESKTOP_LAYOUT: DesktopStepLayout[] = [
  {
    nodeLeft: '39.24%',
    nodeTop: '11.30%',
    copyStyle: { left: '48.5%', top: '5.5%' },
    copyAlign: 'left',
    photoStyle: { left: '6.5%', top: '16.5%' },
  },
  {
    nodeLeft: '46.88%',
    nodeTop: '33.90%',
    copyStyle: { left: '53.2%', top: '29.8%' },
    copyAlign: 'left',
    photoStyle: { right: '3%', top: '37.5%' },
  },
  {
    nodeLeft: '57.99%',
    nodeTop: '57.88%',
    copyStyle: { left: '31.5%', top: '54.2%' },
    copyAlign: 'right',
    photoStyle: { left: '5.5%', top: '53.0%' },
  },
  {
    nodeLeft: '49.65%',
    nodeTop: '78.77%',
    copyStyle: { left: '22.5%', top: '75.2%' },
    copyAlign: 'right',
    photoStyle: { right: '4%', top: '65.0%' },
  },
];

export function ProcessSection({
  onOpenQuote,
  onBookCall,
  onStepSelect,
  onScrollNext,
}: ProcessSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);
  const activePathRef = useRef<SVGPathElement>(null);
  const mobileStageRef = useRef<HTMLDivElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Strict 1-2-3 ordered Header Master Timeline
      const headerTl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: section,
          start: 'top 74%',
          once: true,
          refreshPriority: 7,
        },
      });

      headerTl
        .from('[data-s03-eyebrow-text]', { y: 12, opacity: 0, duration: 0.45 })
        .from(
          '[data-s03-eyebrow-rule]',
          { scaleX: 0, transformOrigin: 'left center', duration: 0.45 },
          '-=0.32'
        )
        .from(
          '[data-s03-headline-line]',
          {
            yPercent: 108,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power4.out',
          },
          '-=0.28'
        )
        .from('[data-s03-copy]', { y: 16, opacity: 0, duration: 0.5 }, '-=0.34')
        .from('[data-s03-collage]', { y: 28, opacity: 0, duration: 0.68 }, '-=0.34');

      // Desktop: lightly smoothed SVG ribbon draw + independent 60fps GPU step entrances
      mm.add('(min-width: 1024px)', () => {
        const stage = desktopStageRef.current;
        const activePath = activePathRef.current;
        if (!stage || !activePath) return;

        const totalLength = activePath.getTotalLength();

        gsap.fromTo(
          activePath,
          { strokeDasharray: totalLength, strokeDashoffset: totalLength },
          {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: stage,
              start: 'top 68%',
              end: 'bottom 76%',
              scrub: 0.25,
              refreshPriority: 7,
            },
          }
        );

        // Decoupled per-step 60fps GPU entrances (never freeze half-clipped on slow wheel ticks)
        PROCESS_STEPS.forEach((_, idx) => {
          const nodeEl = stage.querySelector<HTMLElement>(`[data-desktop-node="${idx}"]`);
          const numEl = stage.querySelector<HTMLElement>(`[data-desktop-node-num="${idx}"]`);
          const wipes = stage.querySelectorAll(`[data-desktop-wipe="${idx}"]`);
          const photoEl = stage.querySelector(`[data-desktop-photo="${idx}"]`);
          if (!nodeEl) return;

          const setNodeActive = (active: boolean) => {
            nodeEl.style.backgroundColor = active ? '#141414' : '#8B857C';
            if (numEl) numEl.style.color = active ? '#DD5036' : '#F3EDE6';
          };

          setNodeActive(false);

          const stepTl = gsap.timeline({
            scrollTrigger: {
              trigger: nodeEl,
              start: 'top 76%',
              toggleActions: 'play none none reverse',
              refreshPriority: 7,
              onEnter: () => setNodeActive(true),
              onLeaveBack: () => setNodeActive(false),
            },
          });

          stepTl.fromTo(
            nodeEl,
            { scale: 0.88 },
            { scale: 1, duration: 0.36, ease: 'back.out(1.7)', force3D: true },
            0
          );

          if (wipes.length) {
            stepTl.fromTo(
              wipes,
              { yPercent: 104, opacity: 0 },
              {
                yPercent: 0,
                opacity: 1,
                duration: 0.52,
                stagger: 0.06,
                ease: 'power3.out',
                force3D: true,
              },
              0.04
            );
          }

          if (photoEl) {
            stepTl.fromTo(
              photoEl,
              { y: 24, opacity: 0, scale: 0.96 },
              {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.58,
                ease: 'power3.out',
                force3D: true,
              },
              0.08
            );
          }
        });
      });

      // Mobile & tablet vertical scroll-drawn spine + crisp GPU step reveals
      mm.add('(max-width: 1023px)', () => {
        const mobileStage = mobileStageRef.current;
        const mobileLine = mobileLineRef.current;
        if (!mobileStage) return;

        if (mobileLine) {
          gsap.fromTo(
            mobileLine,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              transformOrigin: 'top center',
              force3D: true,
              scrollTrigger: {
                trigger: mobileStage,
                start: 'top 72%',
                end: 'bottom 78%',
                scrub: 0.25,
                refreshPriority: 7,
              },
            }
          );
        }

        const stepCards = mobileStage.querySelectorAll('[data-mobile-step]');
        stepCards.forEach((card) => {
          const badge = card.querySelector<HTMLElement>('[data-mobile-badge]');
          const wipes = card.querySelectorAll('[data-mobile-wipe]');
          const photo = card.querySelector('[data-mobile-photo]');

          const setBadgeActive = (active: boolean) => {
            if (!badge) return;
            badge.style.backgroundColor = active ? '#141414' : '#8B857C';
            badge.style.color = active ? '#DD5036' : '#F3EDE6';
          };

          setBadgeActive(false);

          const stepTl = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
              refreshPriority: 7,
              onEnter: () => setBadgeActive(true),
              onLeaveBack: () => setBadgeActive(false),
            },
          });

          if (badge) {
            stepTl.fromTo(
              badge,
              { scale: 0.9 },
              { scale: 1, duration: 0.35, ease: 'back.out(1.6)', force3D: true },
              0
            );
          }
          if (wipes.length) {
            stepTl.fromTo(
              wipes,
              { yPercent: 104, opacity: 0 },
              {
                yPercent: 0,
                opacity: 1,
                duration: 0.5,
                stagger: 0.06,
                ease: 'power3.out',
                force3D: true,
              },
              0.05
            );
          }
          if (photo) {
            stepTl.fromTo(
              photo,
              { y: 20, opacity: 0, scale: 0.96 },
              { y: 0, opacity: 1, scale: 1, duration: 0.52, ease: 'power3.out', force3D: true },
              0.1
            );
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="paper-grain-light relative w-full text-[#171717] overflow-x-clip"
    >
      {/* Smooth Curved Wave Transition from Section 02 Charcoal into Ivory */}
      <CurvedWaveEdge fillColor="#11100E" direction="down" className="-mt-px" />

      {/* Top Header + Right Polaroid Collage */}
      <div className="w-full px-5 sm:px-8 lg:px-[2.75%] pt-10 sm:pt-14 lg:pt-16">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10 lg:gap-8">
          {/* Left Header */}
          <div className="lg:max-w-[54%]">
            <div className="flex items-center gap-4 mb-5">
              <span
                data-s03-eyebrow-text
                className="text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] uppercase text-[#171717] whitespace-nowrap tabular-nums"
              >
                OUR PROCESS &nbsp;/&nbsp; 03
              </span>
              <span
                data-s03-eyebrow-rule
                aria-hidden="true"
                className="block w-28 sm:w-40 h-[1px] bg-[#171717]/25 shrink-0"
              />
            </div>

            <h2
              id="process-heading"
              className="text-[clamp(2.35rem,4.5vw,4.1rem)] font-extrabold leading-[1.0] tracking-[-0.035em] text-[#141414]"
            >
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span data-s03-headline-line className="block">
                  Good marketing
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span data-s03-headline-line className="block">
                  isn&apos;t guesswork.
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <em data-s03-headline-line className="block italic font-extrabold text-[#DD5036] tracking-[-0.025em]">
                  It&apos;s a process.
                </em>
              </span>
            </h2>

            <p data-s03-copy className="mt-5 text-[15px] sm:text-[18px] leading-[1.42] text-[#171717]/80 max-w-[34ch]">
              A clear strategy. A proven process.
              <br />
              A partner who&apos;s with you at every step.
            </p>
          </div>

          {/* Right Header Collage: Laptop Chart + Vermilion Square + Handwritten Note */}
          <div
            data-s03-collage
            className="relative flex items-center justify-center lg:justify-end gap-5 sm:gap-7 lg:pr-6 pt-4"
          >
            <div className="relative">
              <VermilionBurstTicks className="w-11 h-8 absolute -top-8 -left-7 -rotate-12 pointer-events-none" />
              <div
                aria-hidden="true"
                className="absolute -left-5 top-3 w-[82%] h-[86%] bg-[#DD5036] -rotate-[4deg]"
              />
              <div className="relative z-10 bg-white p-2 sm:p-2.5 shadow-[0_14px_30px_rgba(23,23,23,0.14)] -rotate-[4.5deg] w-[200px] sm:w-[236px] lg:w-[252px]">
                <img
                  src={PROCESS_HEADER_IMAGE}
                  alt="Laptop screen displaying ascending marketing performance chart"
                  referrerPolicy="no-referrer"
                  decoding="async"
                  className="w-full h-auto block"
                  draggable={false}
                />
              </div>
            </div>

            <div className="w-[104px] sm:w-[130px] lg:w-[144px] shrink-0 select-none">
              <img
                src={s03PlanExecuteGrow}
                alt="Handwritten note: Plan. Execute. Grow."
                referrerPolicy="no-referrer"
                decoding="async"
                className="w-full h-auto block mix-blend-multiply"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Full-Bleed Scroll-Drawn Curve Stage (lg+) */}
      <div
        ref={desktopStageRef}
        className="hidden lg:block relative w-full mt-12 h-[1460px]"
      >
        {/* Dual-Layer Progressive SVG Path with Loop-de-Loop (bounded paint & zero filter lag) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 1460"
          preserveAspectRatio="none"
          fill="none"
          className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden"
        >
          {/* Subtle static ground shadow under the track */}
          <path
            d={FULL_PROCESS_PATH}
            transform="translate(0 6)"
            stroke="rgba(20, 20, 20, 0.07)"
            strokeWidth={32}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Muted static base ribbon */}
          <path
            d={FULL_PROCESS_PATH}
            stroke="#E3DBD0"
            strokeWidth={32}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Scroll-scrubbed vermilion ribbon */}
          <path
            ref={activePathRef}
            d={FULL_PROCESS_PATH}
            stroke="#DD5036"
            strokeWidth={32}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Vertical SCROLL DOWN indicator on right margin */}
        <button
          type="button"
          onClick={onScrollNext}
          aria-label="Scroll down to Connected Growth strategy"
          className="hidden xl:flex flex-col items-center gap-3 absolute right-6 bottom-6 z-30 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]"
        >
          <span className="[writing-mode:vertical-rl] rotate-180 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#171717]/80 group-hover:text-[#DD5036] transition-colors">
            SCROLL DOWN
          </span>
          <span className="w-9 h-9 rounded-full border border-[#171717]/40 group-hover:border-[#DD5036] group-hover:bg-[#DD5036] group-hover:text-[#F3EDE6] flex items-center justify-center transition-colors duration-200">
            <ArrowDown className="w-4 h-4 stroke-[1.8]" />
          </span>
        </button>

        {/* Step Nodes, Clipped Copy & Polaroid Cards */}
        {PROCESS_STEPS.map((step, idx) => {
          const layout = DESKTOP_LAYOUT[idx];
          const isRightAlignedCopy = layout.copyAlign === 'right';

          return (
            <div key={step.number} className="contents">
              {/* Interactive Number Node centered directly on SVG curve */}
              <button
                type="button"
                data-desktop-node={idx}
                onClick={() => onStepSelect(step)}
                aria-label={`Step ${step.number}: ${step.title} — get details`}
                style={{ left: layout.nodeLeft, top: layout.nodeTop }}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-[52px] h-[52px] rounded-full bg-[#8B857C] ring-[3px] ring-[#F3EDE6]/85 flex items-center justify-center z-20 cursor-pointer shadow-[0_8px_18px_rgba(20,20,20,0.18)] hover:ring-[#DD5036] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] will-change-transform"
              >
                <span
                  data-desktop-node-num={idx}
                  className="text-[14px] font-extrabold tabular-nums text-[#F3EDE6] transition-colors duration-300"
                >
                  {step.number}
                </span>
              </button>

              {/* Clipped Reveal Text Block anchored beside the node */}
              <div
                style={layout.copyStyle}
                className={`absolute z-20 w-[205px] xl:w-[250px] ${
                  isRightAlignedCopy ? 'text-right' : 'text-left'
                }`}
              >
                <div className="overflow-hidden mb-1">
                  <span
                    data-desktop-wipe={idx}
                    className="inline-block text-[11px] font-bold tracking-[0.14em] uppercase text-[#DD5036] tabular-nums will-change-transform"
                  >
                    {step.tag}
                  </span>
                </div>

                <div className="overflow-hidden pb-1.5 -mb-1.5">
                  <h3
                    data-desktop-wipe={idx}
                    className="text-[24px] xl:text-[28px] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#141414] will-change-transform"
                  >
                    {step.title}
                  </h3>
                </div>

                <div className="overflow-hidden mt-2">
                  <p
                    data-desktop-wipe={idx}
                    className="text-[14px] xl:text-[15px] leading-[1.45] text-[#171717]/82 will-change-transform"
                  >
                    {step.description}
                  </p>
                </div>

                <div className="overflow-hidden mt-3">
                  <button
                    type="button"
                    data-desktop-wipe={idx}
                    onClick={() => onStepSelect(step)}
                    aria-label={`Discuss step ${step.number}: ${step.title}`}
                    className={`inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#DD5036] hover:text-[#141414] transition-colors cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] will-change-transform ${
                      isRightAlignedCopy ? 'flex-row-reverse' : ''
                    }`}
                  >
                    <span>Explore step</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[2.2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>

              {/* Editorial Polaroid Card */}
              <div
                data-desktop-photo={idx}
                style={layout.photoStyle}
                className="absolute z-10 will-change-transform"
              >
                <ProcessPhotoFrame step={step} compactDesktop />
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile & Tablet Vertical Scroll-Drawn Process Stage (< lg) */}
      <div
        ref={mobileStageRef}
        className="lg:hidden relative max-w-[640px] mx-auto px-5 sm:px-8 pt-12 pb-16"
      >
        <div
          aria-hidden="true"
          className="absolute left-9 sm:left-12 top-16 bottom-20 w-[6px] rounded-full bg-[#E3DBD0]"
        />
        <div
          ref={mobileLineRef}
          aria-hidden="true"
          className="absolute left-9 sm:left-12 top-16 bottom-20 w-[6px] rounded-full bg-[#DD5036]"
        />

        <div className="relative z-10 flex flex-col gap-12 sm:gap-14">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              data-mobile-step
              className="grid grid-cols-[44px_1fr] gap-4 sm:gap-6 items-start"
            >
              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  data-mobile-badge
                  onClick={() => onStepSelect(step)}
                  aria-label={`Step ${step.number}: ${step.title}`}
                  className="w-10 h-10 rounded-full bg-[#8B857C] text-[#F3EDE6] ring-[3px] ring-[#F3EDE6] flex items-center justify-center text-[12px] font-extrabold tabular-nums shadow-md cursor-pointer transition-colors duration-300"
                >
                  {step.number}
                </button>
              </div>

              <div className="flex flex-col gap-5">
                <div className="text-left">
                  <div className="overflow-hidden mb-1">
                    <span
                      data-mobile-wipe
                      className="inline-block text-[11px] font-bold tracking-[0.14em] uppercase text-[#DD5036] tabular-nums"
                    >
                      {step.tag}
                    </span>
                  </div>
                  <div className="overflow-hidden pb-1 -mb-1">
                    <h3
                      data-mobile-wipe
                      className="text-[22px] sm:text-[26px] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#141414]"
                    >
                      {step.title}
                    </h3>
                  </div>
                  <div className="overflow-hidden mt-2">
                    <p
                      data-mobile-wipe
                      className="text-[14px] sm:text-[15px] leading-[1.45] text-[#171717]/80"
                    >
                      {step.description}
                    </p>
                  </div>
                  <div className="overflow-hidden mt-3">
                    <button
                      type="button"
                      data-mobile-wipe
                      onClick={() => onStepSelect(step)}
                      className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#DD5036] hover:text-[#141414] transition-colors cursor-pointer"
                    >
                      <span>Explore step</span>
                      <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                    </button>
                  </div>
                </div>

                <div data-mobile-photo className="pt-1">
                  <ProcessPhotoFrame step={step} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Angled Dark Transition Banner ("Ready to grow? Let's talk.") */}
      <div className="relative w-full mt-6 -mb-px">
        <VermilionScribble className="absolute -left-3 top-7 sm:top-8 w-24 sm:w-32 lg:w-36 h-auto pointer-events-none z-20 -rotate-[3deg]" />

        <div
          className="paper-grain-dark w-full px-5 sm:px-8 lg:px-[2.75%] pt-20 sm:pt-24 lg:pt-24 pb-10 sm:pb-12"
          style={{
            clipPath: 'polygon(0 64px, 100% 0, 100% 100%, 0 100%)',
          }}
        >
          <div className="max-w-[1240px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
            <h3 className="font-editorial text-[clamp(1.85rem,3.6vw,3.1rem)] font-bold leading-tight tracking-[-0.02em] text-[#F3EDE6] text-center sm:text-left">
              Ready to grow?{' '}
              <em className="italic text-[#DD5036]">Let&apos;s talk.</em>
            </h3>

            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-5">
              <button
                type="button"
                onClick={() => onBookCall('Discovery Call')}
                className="inline-flex items-center gap-1.5 pb-1 border-b border-[#EAE3DB]/60 text-[#F3EDE6] text-[13px] sm:text-[14px] font-medium hover:text-[#DD5036] hover:border-[#DD5036] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Book a Call</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2]" />
              </button>

              <button
                type="button"
                onClick={() => onOpenQuote('Free Growth Consultation')}
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#EAE3DB]/45 text-[#F3EDE6] text-[13px] sm:text-[14px] font-medium hover:bg-[#DD5036] hover:border-[#DD5036] hover:text-[#141414] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DD5036]"
              >
                <span>Get a Free Quote</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessPhotoFrame({
  step,
  compactDesktop = false,
}: {
  step: ProcessStepItem;
  compactDesktop?: boolean;
}) {
  return (
    <div className="relative inline-block">
      {step.hasTape && (
        <span
          aria-hidden="true"
          className="absolute -top-3.5 left-6 w-14 h-5 bg-[#DD5036] -rotate-[12deg] z-20 shadow-sm"
        />
      )}
      {step.hasTopBurst && (
        <VermilionBurstTicks className="w-12 h-8 absolute -top-9 right-2 rotate-12 pointer-events-none z-20" />
      )}
      {step.hasVermilionBacking && (
        <div
          aria-hidden="true"
          className="absolute -left-3.5 -top-1.5 w-[92%] h-[92%] bg-[#DD5036] -rotate-[4deg] z-0"
        />
      )}
      {step.hasBottomScribble && (
        <VermilionScribble className="w-20 h-10 absolute -right-7 bottom-2 -rotate-12 pointer-events-none z-20" />
      )}

      <div
        className={`relative z-10 bg-white p-2 sm:p-2.5 shadow-[0_12px_26px_rgba(23,23,23,0.12)] ${
          compactDesktop
            ? 'w-[205px] xl:w-[240px]'
            : 'w-[235px] sm:w-[265px]'
        } ${step.photoTilt}`}
      >
        <img
          src={step.image}
          alt={step.imageAlt}
          referrerPolicy="no-referrer"
          decoding="async"
          className="w-full h-auto block"
          draggable={false}
        />
      </div>
    </div>
  );
}
