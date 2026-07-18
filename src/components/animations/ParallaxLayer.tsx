'use client';

import type { ReactNode } from 'react';
import { useParallax } from '@/hooks/useParallax';

interface ParallaxLayerProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export function ParallaxLayer({ children, speed = 0.3, className }: ParallaxLayerProps) {
  const ref = useParallax<HTMLDivElement>(speed);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
