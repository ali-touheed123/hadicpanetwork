import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

interface IntroCurtainProps {
  onRevealStart: () => void;
  onComplete: () => void;
}

const BRAND_LETTERS = ['H', 'A', 'D', 'I', 'C', 'P', 'A'];

export function IntroCurtain({ onRevealStart, onComplete }: IntroCurtainProps) {
  const curtainRef = useRef<HTMLDivElement>(null);
  const lockupRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const networkRef = useRef<HTMLSpanElement>(null);
  const revealFiredRef = useRef(false);
  const onRevealStartRef = useRef(onRevealStart);
  const onCompleteRef = useRef(onComplete);
  onRevealStartRef.current = onRevealStart;
  onCompleteRef.current = onComplete;

  useLayoutEffect(() => {
    const curtain = curtainRef.current;
    const lockup = lockupRef.current;
    const dot = dotRef.current;
    const network = networkRef.current;
    if (!curtain || !lockup || !dot || !network) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      document.documentElement.classList.remove('intro-pending');
      onRevealStartRef.current();
      onCompleteRef.current();
      return;
    }

    const ctx = gsap.context(() => {
      // Measure center offset so the vermilion ball drops straight down screen-center
      const lockupRect = lockup.getBoundingClientRect();
      const dotRect = dot.getBoundingClientRect();
      const centerOffsetX =
        lockupRect.left + lockupRect.width / 2 - (dotRect.left + dotRect.width / 2);

      const letters = letterRefs.current.filter(Boolean) as HTMLSpanElement[];

      gsap.set(dot, {
        x: centerOffsetX,
        y: -window.innerHeight * 0.48,
        scale: 0.85,
        opacity: 1,
        transformOrigin: 'center bottom',
      });
      gsap.set(letters, { yPercent: 120, rotate: -7, opacity: 1 });
      gsap.set(network, { yPercent: 115, opacity: 0 });

      const tl = gsap.timeline({
        onComplete: () => {
          onCompleteRef.current();
        },
      });

      // Act 1: Orange ball drops into viewport center with squash-and-bounce landing
      tl.to(dot, {
        y: 0,
        scale: 1,
        duration: 0.44,
        ease: 'power2.in',
      })
        .to(dot, {
          scaleX: 1.32,
          scaleY: 0.72,
          duration: 0.08,
          ease: 'power1.out',
        })
        .to(dot, {
          y: -24,
          scaleX: 0.9,
          scaleY: 1.12,
          duration: 0.16,
          ease: 'power2.out',
        })
        .to(dot, {
          y: 0,
          scaleX: 1,
          scaleY: 1,
          duration: 0.2,
          ease: 'bounce.out',
        })

        // Act 2: Ball glides into period spot as "HADICPA" letters dance upward
        .to(
          dot,
          {
            x: 0,
            duration: 0.46,
            ease: 'power3.inOut',
          },
          '+=0.04'
        )
        .to(
          letters,
          {
            yPercent: 0,
            rotate: 0,
            duration: 0.56,
            stagger: 0.045,
            ease: 'back.out(2.1)',
          },
          '<'
        )
        .to(
          network,
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.42,
            ease: 'power3.out',
          },
          '-=0.28'
        )

        // Act 3: Curved charcoal curtain lifts smoothly upward into the Ivory Hero
        .to(
          lockup,
          {
            y: -34,
            scale: 0.94,
            opacity: 0,
            duration: 0.45,
            ease: 'power2.in',
          },
          '+=0.26'
        )
        .call(
          () => {
            if (!revealFiredRef.current) {
              revealFiredRef.current = true;
              document.documentElement.classList.remove('intro-pending');
              onRevealStartRef.current();
            }
          },
          [],
          '-=0.14'
        )
        .to(
          curtain,
          {
            yPercent: -124,
            duration: 0.92,
            ease: 'power4.inOut',
          },
          '-=0.12'
        );
    }, curtainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="paper-grain-dark fixed inset-0 z-[100] flex items-center justify-center select-none pointer-events-auto"
    >
      {/* Centered HADICPA. NETWORK Lockup */}
      <div ref={lockupRef} className="relative flex flex-col items-start px-6">
        <div className="flex items-baseline leading-none">
          <div className="flex items-baseline text-[clamp(2.4rem,6.8vw,4.75rem)] font-extrabold tracking-[-0.035em] text-[#F3EDE6] leading-[0.88]">
            {BRAND_LETTERS.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                className="inline-block overflow-hidden py-[0.06em]"
              >
                <span
                  ref={(el) => {
                    letterRefs.current[idx] = el;
                  }}
                  className="inline-block opacity-0 will-change-transform"
                >
                  {char}
                </span>
              </span>
            ))}
          </div>

          {/* Vermilion Ball / Period */}
          <span
            ref={dotRef}
            className="inline-block ml-[0.14em] w-[clamp(0.5rem,1.35vw,0.94rem)] aspect-square rounded-full bg-[#DD5036] opacity-0 will-change-transform shrink-0"
          />
        </div>

        {/* Wide-tracked NETWORK Subtitle */}
        <div className="overflow-hidden mt-1.5 sm:mt-2 pl-[0.12em]">
          <span
            ref={networkRef}
            className="block text-[clamp(0.76rem,1.9vw,1.28rem)] font-medium tracking-[0.58em] text-[#EAE3DB]/92 uppercase opacity-0 will-change-transform"
          >
            NETWORK
          </span>
        </div>
      </div>

      {/* Full-bleed curved bottom charcoal belly for fluid lift into Ivory Hero */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute left-0 right-0 top-[99.5%] w-full h-[64px] sm:h-[92px] lg:h-[120px] pointer-events-none"
      >
        <path
          d="M 0 -2 L 1440 -2 L 1440 16 Q 720 132 0 16 Z"
          fill="#11100E"
        />
      </svg>
    </div>
  );
}
