'use client';

import type { ReactNode } from 'react';
import { useGsapContext } from '@/hooks/useGsapContext';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { cn } from '@/utils/cn';

interface MaskRevealProps {
  children: ReactNode;
  className?: string;
  scrollTrigger?: boolean;
  delay?: number;
}

export function MaskReveal({
  children,
  className,
  scrollTrigger = true,
  delay = 0,
}: MaskRevealProps) {
  const scope = useGsapContext<HTMLDivElement>(
    (_ctx, ref) => {
      const el = ref.current;
      const mask = el?.querySelector<HTMLElement>('[data-reveal-mask]');
      if (!el || !mask) return;

      if (prefersReducedMotion()) {
        gsap.set(mask, { scaleY: 0 });
        return;
      }

      gsap.to(mask, {
        scaleY: 0,
        transformOrigin: 'top',
        duration: 1,
        delay,
        ease: 'power4.inOut',
        scrollTrigger: scrollTrigger
          ? { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
          : undefined,
      });
    },
    [scrollTrigger, delay],
  );

  return (
    <div ref={scope} className={cn('relative overflow-hidden', className)}>
      {children}
      <div data-reveal-mask className="bg-background pointer-events-none absolute inset-0" />
    </div>
  );
}
