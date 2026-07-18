import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const EASE = {
  out: 'power3.out',
  inOut: 'power4.inOut',
  elastic: 'elastic.out(1, 0.4)',
} as const;

// Motion durations extracted from the fantasy.co design tokens
// (.claude/skills/design.md: motion.duration.instant/fast/normal).
export const DURATION = {
  instant: 0.15,
  fast: 0.3,
  normal: 0.65,
} as const;

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export { gsap, ScrollTrigger };
