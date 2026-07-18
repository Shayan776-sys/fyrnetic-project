'use client';

import { useCallback } from 'react';
import { useSmoothScrollContext } from '@/providers/SmoothScrollProvider';

export function useSmoothScroll() {
  const { lenis } = useSmoothScrollContext();

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, options?: { offset?: number; duration?: number }) => {
      if (lenis) {
        lenis.scrollTo(target, options);
        return;
      }

      if (typeof target === 'string') {
        document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
      } else if (target instanceof HTMLElement) {
        target.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: target, behavior: 'smooth' });
      }
    },
    [lenis],
  );

  return { lenis, scrollTo };
}
