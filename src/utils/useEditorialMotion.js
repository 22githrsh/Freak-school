import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Reusable GSAP + ScrollTrigger hook for clean section reveals and staggered children.
 * Automatically respects prefers-reduced-motion and cleans up ScrollTriggers on unmount.
 */
export function useSectionMotion(scopeRef, { hero = false } = {}) {
  useEffect(() => {
    if (!scopeRef.current || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      if (hero) {
        const heroTargets = scopeRef.current.querySelectorAll('[data-hero-reveal]');
        if (heroTargets.length) {
          gsap.from(heroTargets, {
            y: 34,
            opacity: 0,
            duration: 0.85,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
        }

        const floatEl = scopeRef.current.querySelector('[data-hero-float]');
        if (floatEl) {
          gsap.to(floatEl, {
            y: -10,
            rotation: 1.5,
            duration: 3.2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        }
      }

      const revealBlocks = scopeRef.current.querySelectorAll('[data-reveal]');
      revealBlocks.forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      const staggerGroups = scopeRef.current.querySelectorAll('[data-stagger-group]');
      staggerGroups.forEach((group) => {
        const items = group.querySelectorAll('[data-stagger-item]');
        if (!items.length) return;
        gsap.from(items, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, scopeRef);

    return () => ctx.revert();
  }, [scopeRef, hero]);
}
