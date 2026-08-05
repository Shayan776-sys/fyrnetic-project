'use client';

import { useState } from 'react';
import { projectShowcaseItems } from '@/data/projectShowcase';
import { Container } from '@/components/common/Container';
import { useGsapContext } from '@/hooks/useGsapContext';
import { ScrollTrigger, prefersReducedMotion } from '@/lib/gsap';
import { cn } from '@/utils/cn';

const SCROLL_DISTANCE_PER_ITEM = 700;

export function ProjectShowcase() {
  const [active, setActive] = useState(0);

  const scope = useGsapContext<HTMLDivElement>((_ctx, ref) => {
    const section = ref.current;
    if (!section || prefersReducedMotion()) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: () => `+=${projectShowcaseItems.length * SCROLL_DISTANCE_PER_ITEM}`,
      pin: true,
      scrub: 1,
      onUpdate: (self) => {
        const index = Math.min(
          projectShowcaseItems.length - 1,
          Math.floor(self.progress * projectShowcaseItems.length),
        );
        setActive(index);
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <section ref={scope} className="relative h-screen overflow-hidden bg-black">
      {projectShowcaseItems.map((item, index) => (
        <div
          key={item.id}
          className={cn(
            'absolute inset-0 transition-opacity duration-700 ease-out',
            index === active ? 'opacity-100' : 'pointer-events-none opacity-0',
          )}
        >
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            src={item.video}
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-black/45" />

          <Container className="relative z-10 flex h-full flex-col justify-end pb-20 sm:pb-28">
            <div
              data-cursor="view"
              data-cursor-text="View"
              className="flex max-w-xl flex-col gap-4"
            >
              <span className="text-xs font-medium tracking-[0.2em] text-white/60 uppercase">
                {String(index + 1).padStart(2, '0')} /{' '}
                {String(projectShowcaseItems.length).padStart(2, '0')}
              </span>
              <h3 className="font-display text-5xl font-medium text-white sm:text-6xl lg:text-7xl">
                {item.title}
              </h3>
              <p className="text-lg leading-relaxed text-white/70">{item.description}</p>
              <span className="mt-2 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white">
                View
              </span>
            </div>
          </Container>
        </div>
      ))}
    </section>
  );
}
