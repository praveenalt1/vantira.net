import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Registers site-wide GSAP ScrollTrigger animations for the landing page:
 * - Top scroll-progress bar scrubbed with page scroll
 * - Smooth entrance reveals for each section and heading below the hero
 */
export function useGsapScrollAnimations(
  containerRef: RefObject<HTMLElement | null>,
  progressBarRef: RefObject<HTMLDivElement | null>,
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Scrubbed top scroll-progress indicator
      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.2,
            },
          },
        );
      }

      // 2. Smooth ScrollTrigger reveal for every section below #hero
      const sections = gsap.utils.toArray<HTMLElement>(
        'main > section:not(#hero)',
        container,
      );

      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { y: 28, opacity: 0.85 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              once: true,
            },
          },
        );

        // Stagger section heading elements slightly
        const headings = section.querySelectorAll('h2');
        if (headings.length > 0) {
          gsap.fromTo(
            headings,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: section,
                start: 'top 85%',
                once: true,
              },
            },
          );
        }
      });

      ScrollTrigger.refresh();
    }, container);

    return () => ctx.revert();
  }, [containerRef, progressBarRef]);
}
