import { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';

interface HLogoMarkProps {
  className?: string;
  /** 'static' = no motion; 'mount' = plays ball-drop once on mount; 'loop' = repeats gently */
  animate?: 'static' | 'mount' | 'loop';
  /** Background fill used for the tapered shoulder cutout (matches parent surface) */
  cutoutBg?: string;
  /** Replay trigger counter (increment to replay animation) */
  replayKey?: number;
}

export function HLogoMark({
  className = 'w-8 h-8',
  animate = 'static',
  cutoutBg = '#141414',
  replayKey = 0,
}: HLogoMarkProps) {
  const clipId = useId();
  const hRef = useRef<SVGGElement>(null);
  const ballRef = useRef<SVGGElement>(null);
  const shadowRef = useRef<SVGEllipseElement>(null);

  useEffect(() => {
    if (animate === 'static') return;
    const hEl = hRef.current;
    const ballEl = ballRef.current;
    const shadowEl = shadowRef.current;
    if (!hEl || !ballEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.set(hEl, { y: 950 });
      gsap.set(ballEl, { y: -900, scaleX: 1, scaleY: 1, transformOrigin: 'center bottom' });
      if (shadowEl) gsap.set(shadowEl, { opacity: 0, scaleX: 0.4, transformOrigin: 'center center' });

      const tl = gsap.timeline({
        repeat: animate === 'loop' ? -1 : 0,
        repeatDelay: animate === 'loop' ? 1.1 : 0,
      });

      // Ball drops to baseline (y=1128 -> dy=718 from cy=410)
      tl.to(ballEl, { y: 560, duration: 0.36, ease: 'power2.in' })
        .to(
          shadowEl,
          { opacity: 0.35, scaleX: 1, duration: 0.12, ease: 'power1.out' },
          '-=0.12'
        )
        .to(ballEl, { scaleX: 1.24, scaleY: 0.78, duration: 0.06, ease: 'power1.out' })
        .to(ballEl, { y: 0, scaleX: 1, scaleY: 1, duration: 0.44, ease: 'back.out(1.6)' })
        .to(shadowEl, { opacity: 0, duration: 0.16 }, '<')
        .to(hEl, { y: 0, duration: 0.48, ease: 'power3.out' }, '<+=0.05');
    });

    return () => ctx.revert();
  }, [animate, replayKey]);

  return (
    <svg viewBox="0 0 1157 1360" className={className} aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <rect x="-200" y="-800" width="1600" height="1929" />
        </clipPath>
      </defs>

      <ellipse ref={shadowRef} cx="849" cy="1131" rx="150" ry="10" fill="#F84F22" opacity="0" />

      <g clipPath={`url(#${clipId})`}>
        <g ref={hRef}>
          <rect x="162" y="253" width="242" height="875" rx="8" fill="#F84F22" />
          <path d="M 316 664 C 345 633 375 607 404 585 L 404 650 L 330 690 Z" fill={cutoutBg} />
          <path
            fill="#F84F22"
            d="M 398 1128 L 398 910 C 398 815 475 750 570 750 C 665 750 742 815 742 910 L 742 1120 Q 742 1128 750 1128 L 950 1128 Q 958 1128 958 1120 L 958 930 C 958 720 790 560 575 560 C 475 560 360 618 316 664 L 316 1128 Z"
          />
        </g>
      </g>

      <g ref={ballRef}>
        <circle cx="849" cy="410" r="155" fill="#F84F22" />
      </g>
    </svg>
  );
}
