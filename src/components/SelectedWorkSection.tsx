import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  SELECTED_WORK,
  WORK_METRICS,
  type ProjectCaseStudy,
} from '../data/landingData';
import { VermilionScribble } from './EditorialDecor';

gsap.registerPlugin(ScrollTrigger);

interface SelectedWorkSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
  onViewAllProjects: () => void;
}

export function SelectedWorkSection({
  onSelectProject,
  onViewAllProjects,
}: SelectedWorkSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Single strict 1-2-3 Master Timeline
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
          once: true,
          refreshPriority: 6,
        },
      });

      // Beat 1: Eyebrow & rule
      tl.from('[data-s05-eyebrow-text]', { y: 12, opacity: 0, duration: 0.45 })
        .from(
          '[data-s05-eyebrow-rule]',
          { scaleX: 0, transformOrigin: 'left center', duration: 0.45 },
          '-=0.32'
        )
        // Beat 2: Masked serif headline -> copy -> CTA -> metrics
        .from(
          '[data-s05-headline-line]',
          { yPercent: 108, duration: 0.7, stagger: 0.08, ease: 'power4.out' },
          '-=0.28'
        )
        .from('[data-s05-intro]', { y: 16, opacity: 0, duration: 0.48, stagger: 0.08 }, '-=0.35')
        .from('[data-s05-metric]', { y: 18, opacity: 0, duration: 0.45, stagger: 0.08 }, '-=0.28')
        // Beat 3: Controls + 5 vertical work strips left-to-right 01 -> 05
        .from('[data-s05-controls]', { opacity: 0, y: 10, duration: 0.4 }, '-=0.35')
        .from(
          '[data-s05-strip]',
          { y: 42, opacity: 0, duration: 0.65, stagger: 0.08 },
          '-=0.3'
        );

      // Gentle background margin blob parallax (background ink accents only)
      gsap.fromTo(
        '[data-s05-top-blob]',
        { y: -16 },
        {
          y: 16,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            refreshPriority: 6,
          },
        }
      );

      gsap.fromTo(
        '[data-s05-bottom-blob]',
        { y: 16 },
        {
          y: -16,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            refreshPriority: 6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SELECTED_WORK.length) % SELECTED_WORK.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SELECTED_WORK.length);
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-labelledby="selected-work-heading"
      className="paper-grain-light relative w-full text-[#171717] overflow-x-clip pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24"
    >
      {/* Complete rounded organic vermilion ink blob & dashed accent (top-right, clear of cards) */}
      <svg
        data-s05-top-blob
        aria-hidden="true"
        viewBox="0 0 280 155"
        fill="none"
        className="hidden sm:block absolute top-3 right-[3%] w-[210px] lg:w-[255px] h-auto pointer-events-none z-0"
      >
        <path
          d="M66 96 C26 78, 22 36, 62 22 C84 14, 108 22, 118 38"
          stroke="#171717"
          strokeWidth="2.2"
          strokeDasharray="6 5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M84 44 C112 16, 178 14, 218 40 C258 66, 256 112, 212 128 C168 144, 116 122, 82 102 C58 88, 56 68, 84 44 Z"
          fill="#DD5036"
        />
      </svg>

      {/* Bottom-left vermilion scribble */}
      <VermilionScribble className="hidden sm:block absolute -left-8 bottom-6 w-32 lg:w-40 h-auto pointer-events-none z-0 -rotate-6" />

      {/* Complete rounded dark + vermilion organic accent cleanly inside lower-right margin */}
      <svg
        data-s05-bottom-blob
        aria-hidden="true"
        viewBox="0 0 220 150"
        fill="none"
        className="hidden lg:block absolute right-6 xl:right-10 bottom-4 w-[165px] xl:w-[190px] h-auto pointer-events-none z-0"
      >
        <path
          d="M24 94 C16 58, 54 26, 102 32 C148 38, 178 68, 166 102 C154 134, 96 144, 52 132 C28 124, 28 112, 24 94 Z"
          fill="#141414"
        />
        <path
          d="M84 88 C94 52, 134 26, 172 34 C206 42, 212 80, 192 108 C170 138, 118 144, 92 124 C78 112, 78 104, 84 88 Z"
          fill="#DD5036"
        />
      </svg>

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-[2.75%]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4 mb-5">
              <span
                data-s05-eyebrow-text
                className="text-[11px] sm:text-[12px] font-bold tracking-[0.16em] uppercase text-[#DD5036] whitespace-nowrap tabular-nums"
              >
                05 / OUR WORK
              </span>
              <span
                data-s05-eyebrow-rule
                aria-hidden="true"
                className="w-32 sm:w-44 h-[1px] bg-[#171717]/25"
              />
            </div>

            <h2
              id="selected-work-heading"
              className="font-editorial text-[clamp(2.35rem,4.3vw,3.95rem)] font-bold leading-[1.0] tracking-[-0.025em] text-[#141414]"
            >
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span data-s05-headline-line className="block">
                  Selected Work.
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <em data-s05-headline-line className="block italic text-[#DD5036]">
                  Real growth.
                </em>
              </span>
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <em data-s05-headline-line className="block italic text-[#DD5036]">
                  Real results.
                </em>
              </span>
            </h2>

            <p data-s05-intro className="mt-5 text-[14.5px] sm:text-[16px] leading-[1.48] text-[#171717]/80 max-w-[36ch]">
              A selection of brands we&apos;ve helped grow through strategy, creativity and digital marketing.
            </p>

            <div data-s05-intro>
              <button
                type="button"
                onClick={onViewAllProjects}
                className="mt-7 group inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#171717]/65 text-[#141414] text-[13px] sm:text-[14px] font-medium hover:bg-[#141414] hover:text-[#F3EDE6] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]"
              >
                <span>View All Projects</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

            {/* 3-Column Quantitative Metrics Strip */}
            <div className="mt-10 pt-2 grid grid-cols-3 gap-4 max-w-[430px]">
              {WORK_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  data-s05-metric
                  className={idx > 0 ? 'border-l border-[#171717]/18 pl-4 sm:pl-5' : ''}
                >
                  <div className="font-editorial text-[clamp(1.6rem,2.6vw,2.25rem)] font-bold leading-none text-[#141414] tabular-nums">
                    {metric.value}
                  </div>
                  <div className="mt-1.5 text-[11.5px] sm:text-[12.5px] text-[#171717]/75 leading-tight">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 Vertical Case-Study Strips + Carousel Controls */}
          <div className="lg:col-span-7 relative">
            {/* Carousel Controls */}
            <div data-s05-controls className="flex items-center justify-end gap-2.5 mb-5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Highlight previous project"
                className="w-10 h-10 rounded-full border border-[#171717]/40 flex items-center justify-center text-[#141414] hover:bg-[#141414] hover:text-[#F3EDE6] hover:border-[#141414] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
              >
                <ArrowLeft className="w-4 h-4 stroke-[1.8]" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Highlight next project"
                className="w-10 h-10 rounded-full border border-[#171717]/40 flex items-center justify-center text-[#141414] hover:bg-[#141414] hover:text-[#F3EDE6] hover:border-[#141414] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
              >
                <ArrowRight className="w-4 h-4 stroke-[1.8]" />
              </button>
            </div>

            {/* 5 Tall Rounded Vertical Project Strips */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 lg:gap-3.5">
              {SELECTED_WORK.map((project, idx) => {
                const isHighlighted = idx === activeIndex;
                return (
                  <button
                    key={project.number}
                    data-s05-strip
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      onSelectProject(project);
                    }}
                    className={`group relative flex flex-col justify-between rounded-[14px] bg-[#10100E] text-[#F3EDE6] overflow-hidden h-[380px] sm:h-[430px] lg:h-[470px] text-left shadow-[0_14px_30px_rgba(0,0,0,0.22)] transition-transform duration-300 ease-out hover:-translate-y-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DD5036] ${
                      isHighlighted ? 'ring-2 ring-[#DD5036] -translate-y-1' : ''
                    }`}
                  >
                    {/* Top Header inside Dark Strip */}
                    <div className="relative z-20 px-3.5 pt-4 pb-2 bg-gradient-to-b from-[#10100E] via-[#10100E]/90 to-transparent">
                      <div className="flex items-center gap-2 text-[11px] font-medium text-[#EAE3DB]/75 tabular-nums">
                        <span>{project.number}</span>
                        <span aria-hidden="true" className="w-6 h-[1px] bg-white/30" />
                      </div>
                      <h3 className="mt-1 text-[14.5px] lg:text-[15.5px] font-medium leading-[1.2] text-[#F3EDE6]">
                        {project.category}
                      </h3>
                    </div>

                    {/* Central Extracted Artwork */}
                    <div className="relative flex-1 w-full overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        draggable={false}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#10100E] to-transparent pointer-events-none"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#10100E] to-transparent pointer-events-none"
                      />
                    </div>

                    {/* Bottom View Project Footer inside Strip */}
                    <div className="relative z-20 px-3.5 pb-4 pt-2 bg-[#10100E] flex items-center justify-between gap-2">
                      <span className="text-[11.5px] leading-[1.2] text-[#EAE3DB]/90 font-medium">
                        View
                        <br />
                        Project
                      </span>
                      <span className="w-8 h-8 rounded-full border border-white/45 group-hover:bg-[#DD5036] group-hover:border-[#DD5036] group-hover:text-[#141414] flex items-center justify-center transition-colors duration-200 shrink-0">
                        <ArrowUpRight className="w-3.5 h-3.5 stroke-[2]" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
