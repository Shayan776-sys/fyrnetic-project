'use client';

import { useEffect, useState } from 'react';
import { ScrollTrigger } from '@/lib/gsap';

export type ScrollDirection = 'up' | 'down';

export function useScrollDirection(): ScrollDirection {
  const [direction, setDirection] = useState<ScrollDirection>('down');

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => setDirection(self.direction === 1 ? 'down' : 'up'),
    });

    return () => trigger.kill();
  }, []);

  return direction;
}
