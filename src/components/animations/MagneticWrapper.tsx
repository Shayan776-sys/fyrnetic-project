'use client';

import type { ReactNode } from 'react';
import { useMagnetic } from '@/hooks/useMagnetic';
import { cn } from '@/utils/cn';

interface MagneticWrapperProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export function MagneticWrapper({ children, strength = 0.4, className }: MagneticWrapperProps) {
  const ref = useMagnetic<HTMLDivElement>(strength);

  return (
    <div ref={ref} className={cn('inline-block', className)}>
      {children}
    </div>
  );
}
