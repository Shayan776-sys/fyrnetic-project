'use client';

import { useState } from 'react';
import { statistics } from '@/data/statistics';
import { Container } from '@/components/common/Container';
import { useGsapContext } from '@/hooks/useGsapContext';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { formatNumber } from '@/utils/formatNumber';

interface StatCounterProps {
  value: number;
  suffix?: string;
  label: string;
}

function StatCounter({ value, suffix, label }: StatCounterProps) {
  const [display, setDisplay] = useState(0);

  const scope = useGsapContext<HTMLDivElement>(
    (_ctx, ref) => {
      const el = ref.current;
      if (!el) return;

      if (prefersReducedMotion()) {
        setDisplay(value);
        return;
      }

      const counter = { value: 0 };
      gsap.to(counter, {
        value,
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        onUpdate: () => setDisplay(counter.value),
      });
    },
    [value],
  );

  return (
    <div
      ref={scope}
      className="flex flex-col items-center gap-2 text-center sm:items-start sm:text-left"
    >
      <span className="font-display text-foreground text-5xl font-medium sm:text-6xl">
        {formatNumber(display)}
        {suffix}
      </span>
      <span className="text-muted text-sm">{label}</span>
    </div>
  );
}

export function Statistics() {
  return (
    <section className="border-border bg-surface/80 backdrop-blur-sm border-y py-20">
      <Container className="grid grid-cols-2 gap-10 sm:grid-cols-4">
        {statistics.map((stat) => (
          <StatCounter key={stat.id} value={stat.value} suffix={stat.suffix} label={stat.label} />
        ))}
      </Container>
    </section>
  );
}
