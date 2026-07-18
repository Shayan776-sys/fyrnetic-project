'use client';

import { useGsapContext } from './useGsapContext';
import { gsap, prefersReducedMotion } from '@/lib/gsap';

export type RevealType = 'fade-up' | 'fade-down' | 'fade-in' | 'scale' | 'blur';

interface UseRevealAnimationOptions {
  type?: RevealType;
  delay?: number;
  duration?: number;
  stagger?: number;
  start?: string;
}

const REVEAL_FROM: Record<RevealType, gsap.TweenVars> = {
  'fade-up': { autoAlpha: 0, y: 48 },
  'fade-down': { autoAlpha: 0, y: -48 },
  'fade-in': { autoAlpha: 0 },
  scale: { autoAlpha: 0, scale: 0.92 },
  blur: { autoAlpha: 0, filter: 'blur(16px)' },
};

/**
 * Reveals an element (or, when it has `data-reveal-group`, each of its
 * direct children staggered) as it scrolls into view.
 */
export function useRevealAnimation<T extends HTMLElement>({
  type = 'fade-up',
  delay = 0,
  duration = 0.9,
  stagger = 0.08,
  start = 'top 82%',
}: UseRevealAnimationOptions = {}) {
  return useGsapContext<T>(
    (_ctx, ref) => {
      const el = ref.current;
      if (!el) return;

      const targets = el.hasAttribute('data-reveal-group') ? el.children : el;

      if (prefersReducedMotion()) {
        gsap.set(targets, { autoAlpha: 1, y: 0, scale: 1, filter: 'blur(0px)' });
        return;
      }

      gsap.from(targets, {
        ...REVEAL_FROM[type],
        duration,
        delay,
        stagger,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start,
          toggleActions: 'play none none reverse',
        },
      });
    },
    [type, delay, duration, stagger, start],
  );
}
