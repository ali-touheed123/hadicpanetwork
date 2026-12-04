import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Shared subpage GSAP entrance & ScrollTrigger choreographer scoped cleanly to each page container.
 * Animates only GPU compositor properties (transform, opacity, clip-path) while preserving instant readability.
 */
export function useSubpageMotion(
  scopeRef: RefObject<HTMLElement | null>,
  routeKey: string
) {
  useLayoutEffect(() => {
    const root = scopeRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Opening Act Immediate Timeline (plays on subpage mount/route transition)
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      const eyebrow = root.querySelectorAll('[data-sub-eyebrow]');
      const rule = root.querySelectorAll('[data-sub-rule]');
      const headlineLines = root.querySelectorAll('[data-sub-headline-line]');
      const heroCopy = root.querySelectorAll('[data-sub-copy]');
      const heroMetrics = root.querySelectorAll('[data-sub-metric]');
      const heroVisual = root.querySelectorAll('[data-sub-visual]');
      const waveRibbon = root.querySelectorAll('[data-sub-contour]');

      if (waveRibbon.length) {
        heroTl.from(
          waveRibbon,
          { opacity: 0, y: 18, duration: 0.75, stagger: 0.08, ease: 'power2.out' },
          0
        );
      }
      if (eyebrow.length) {
        heroTl.from(eyebrow, { y: 10, opacity: 0, duration: 0.42 }, 0.04);
      }
      if (rule.length) {
        heroTl.from(
          rule,
          { scaleX: 0, transformOrigin: 'left center', duration: 0.45 },
          0.08
        );
      }
      if (headlineLines.length) {
        heroTl.from(
          headlineLines,
          {
            yPercent: 108,
            opacity: 0,
            duration: 0.68,
            stagger: 0.08,
            ease: 'power4.out',
            force3D: true,
          },
          0.12
        );
      }
      if (heroCopy.length) {
        heroTl.from(
          heroCopy,
          { y: 14, opacity: 0, duration: 0.48, stagger: 0.07 },
          0.26
        );
      }
      if (heroVisual.length) {
        heroTl.from(
          heroVisual,
          { y: 26, opacity: 0, scale: 0.96, duration: 0.65, force3D: true },
          0.2
        );
      }
      if (heroMetrics.length) {
        heroTl.from(
          heroMetrics,
          { y: 16, opacity: 0, duration: 0.48, stagger: 0.07, force3D: true },
          0.32
        );
      }

      // 2. Scroll-Triggered Editorial Section Reveals
      const revealSections = root.querySelectorAll<HTMLElement>('[data-reveal-section]');
      revealSections.forEach((sec) => {
        const headingLines = sec.querySelectorAll('[data-reveal-line]');
        const items = sec.querySelectorAll('[data-reveal-item]');
        const media = sec.querySelectorAll('[data-reveal-media]');

        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger: sec,
            start: 'top 80%',
            once: true,
            refreshPriority: 6,
          },
        });

        if (headingLines.length) {
          tl.from(
            headingLines,
            { yPercent: 105, opacity: 0, duration: 0.65, stagger: 0.07, ease: 'power4.out' },
            0
          );
        }
        if (media.length) {
          tl.from(
            media,
            { y: 28, opacity: 0, scale: 0.96, duration: 0.62, force3D: true },
            0.08
          );
        }
        if (items.length) {
          tl.from(
            items,
            {
              y: 26,
              opacity: 0,
              duration: 0.56,
              stagger: 0.08,
              force3D: true,
            },
            0.12
          );
        }
      });

      // 3. Subtle Scroll Parallax on Tactile Framed Photos
      const parallaxFrames = root.querySelectorAll<HTMLElement>('[data-parallax-frame]');
      parallaxFrames.forEach((frame) => {
        gsap.fromTo(
          frame,
          { y: 16 },
          {
            y: -16,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: frame,
              start: 'top 95%',
              end: 'bottom 15%',
              scrub: 0.4,
              refreshPriority: 5,
            },
          }
        );
      });

      requestAnimationFrame(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      });
    }, scopeRef);

    return () => ctx.revert();
  }, [scopeRef, routeKey]);
}
