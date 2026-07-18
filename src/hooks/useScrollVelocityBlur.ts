'use client';

import { useEffect, useRef } from 'react';
import { useSmoothScroll } from './useSmoothScroll';
import { gsap, prefersReducedMotion } from '@/lib/gsap';

const MAX_BLUR = 10;
const VELOCITY_DIVISOR = 3;
const IDLE_DELAY = 120;
const SWAP_THRESHOLD = MAX_BLUR * 0.6;
const RESET_THRESHOLD = MAX_BLUR * 0.25;

/**
 * Blurs the element while the page is actively scrolling, then eases back to sharp
 * once it settles. If `texts` has more than one entry, the element's content swaps
 * to the next phrase once the blur peaks past scroll each burst - masked by the blur
 * itself so the swap reads as a reveal rather than a jump cut.
 */
export function useScrollVelocityBlur<T extends HTMLElement>(texts?: string[]) {
  const ref = useRef<T>(null);
  const { lenis } = useSmoothScroll();

  useEffect(() => {
    const el = ref.current;
    if (!el || !lenis || prefersReducedMotion()) return;

    const state = { blur: 0 };
    let textIndex = 0;
    let hasSwappedThisBurst = false;

    const setBlur = gsap.quickTo(state, 'blur', {
      duration: 0.3,
      ease: 'power2.out',
      onUpdate: () => {
        el.style.filter = state.blur > 0.05 ? `blur(${state.blur.toFixed(2)}px)` : '';

        if (!texts || texts.length < 2) return;

        if (state.blur >= SWAP_THRESHOLD && !hasSwappedThisBurst) {
          hasSwappedThisBurst = true;
          textIndex = (textIndex + 1) % texts.length;
          el.textContent = texts[textIndex];
        } else if (state.blur < RESET_THRESHOLD) {
          hasSwappedThisBurst = false;
        }
      },
    });

    let idleTimeout: ReturnType<typeof setTimeout>;

    function onScroll(instance: { velocity: number }) {
      const speed = Math.min(Math.abs(instance.velocity) / VELOCITY_DIVISOR, 1) * MAX_BLUR;
      setBlur(speed);
      clearTimeout(idleTimeout);
      idleTimeout = setTimeout(() => setBlur(0), IDLE_DELAY);
    }

    lenis.on('scroll', onScroll);

    return () => {
      lenis.off('scroll', onScroll);
      clearTimeout(idleTimeout);
      gsap.killTweensOf(state);
      el.style.filter = '';
    };
  }, [lenis, texts]);

  return ref;
}
