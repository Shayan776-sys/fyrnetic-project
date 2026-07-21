'use client';

import { useState } from 'react';
import { processSteps } from '@/data/process';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Container } from '@/components/common/Container';
import { useGsapContext } from '@/hooks/useGsapContext';
import { ScrollTrigger, prefersReducedMotion } from '@/lib/gsap';
import { cn } from '@/utils/cn';

export function Process() {
  const [active, setActive] = useState(0);

  const scope = useGsapContext<HTMLDivElement>((_ctx, ref) => {
    const section = ref.current;
    if (!section || prefersReducedMotion()) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: () => `+=${processSteps.length * 400}`,
      pin: true,
      scrub: 1,
      onUpdate: (self) => {
        const index = Math.min(
          processSteps.length - 1,
          Math.floor(self.progress * processSteps.length),
        );
        setActive(index);
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <section ref={scope} className="relative py-28 sm:py-36 bg-black">
      <Container className="flex flex-col gap-16 lg:flex-row lg:gap-24">
        <SectionHeading title="A process built for momentum." className="lg:max-w-sm" />

        <div className="flex flex-1 flex-col gap-2">
          {processSteps.map((step, index) => (
            <div
              key={step.id}
              className={cn(
                'border-border flex items-start gap-6 border-t py-6 transition-opacity duration-650',
                index === active ? 'opacity-100' : 'opacity-40',
              )}
            >
              <span
                className={cn(
                  'font-display text-sm',
                  index === active ? 'text-accent' : 'text-muted',
                )}
              >
                {step.index}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-foreground text-2xl font-medium sm:text-3xl">
                  {step.title}
                </h3>
                <p
                  className={cn(
                    'text-muted max-w-md overflow-hidden text-sm leading-relaxed transition-all duration-650',
                    index === active ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0',
                  )}
                >
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
