'use client';

import { useEffect, useState, type RefObject } from 'react';
import { ScrollTrigger } from '@/lib/gsap';

/**
 * Returns 0-1 scroll progress through `target` (or the whole page if omitted).
 */
export function useScrollProgress(target?: RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = target?.current ?? document.documentElement;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: target?.current ? 'bottom bottom' : 'max',
      scrub: true,
      onUpdate: (self) => setProgress(self.progress),
    });

    return () => trigger.kill();
  }, [target]);

  return progress;
}
