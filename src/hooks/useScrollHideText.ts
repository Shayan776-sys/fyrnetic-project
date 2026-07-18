'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useSmoothScroll } from './useSmoothScroll';

const IDLE_DELAY = 120;

export function useScrollHideText() {
  const ref = useRef<HTMLElement | null>(null);
  const { lenis } = useSmoothScroll();

  useEffect(() => {
    const el = ref.current;
    if (!el || !lenis) return;

    let idleTimeout: ReturnType<typeof setTimeout>;

    const hide = gsap.quickTo(el, 'opacity', {
      duration: 0.2,
      ease: 'power2.out',
    });

    const show = gsap.quickTo(el, 'opacity', {
      duration: 0.4,
      ease: 'power2.out',
    });

    const blur = gsap.quickTo(el, 'filter', {
      duration: 0.3,
      ease: 'power2.out',
    });

    function onScroll() {
      hide(0);
      blur('blur(12px)');

      clearTimeout(idleTimeout);

      idleTimeout = setTimeout(() => {
        show(1);
        blur('blur(0px)');
      }, IDLE_DELAY);
    }

    lenis.on('scroll', onScroll);

    return () => {
      lenis.off('scroll', onScroll);
      clearTimeout(idleTimeout);
    };
  }, [lenis]);

  return ref;
}