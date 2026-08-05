'use client';

import Image from 'next/image';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
// import { workItems } from '@/data/testimonials';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Container } from '@/components/common/Container';
import { useGsapContext } from '@/hooks/useGsapContext';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(Draggable, InertiaPlugin);
}

export function FeaturedWork() {
  const scope = useGsapContext<HTMLDivElement>((_ctx, ref) => {
    const sectionEl = ref.current;
    const trackEl = sectionEl?.querySelector<HTMLElement>('[data-horizontal-track]');
    if (!sectionEl || !trackEl || prefersReducedMotion()) return;

    const section: HTMLElement = sectionEl;
    const track: HTMLElement = trackEl;

    const [draggable] = Draggable.create(track, {
      type: 'x',
      inertia: true,
      dragClickables: true,
      edgeResistance: 0.85,
      bounds: { minX: -(track.scrollWidth - section.clientWidth), maxX: 0 },
    });

    function onResize() {
      draggable.applyBounds({ minX: -(track.scrollWidth - section.clientWidth), maxX: 0 });
    }

    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      draggable.kill();
    };
  }, []);

  return (
    <section ref={scope} className="bg-surface relative overflow-hidden py-28 sm:py-36 z-11">
      <Container className="mb-16 flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          title="A handful of the brands we've shaped."
          description="Placeholder case studies standing in for real client work."
        />
        <span className="text-muted hidden shrink-0 items-center gap-2 text-xs tracking-[0.2em] uppercase sm:flex">
          Drag to explore
        </span>
      </Container>

      {/* <div className="overflow-hidden pl-6 sm:pl-8 lg:pl-12">
        <div data-horizontal-track className="flex w-max cursor-grab gap-6 active:cursor-grabbing">
          {workItems.map((item, i) => (
            <RevealOnScroll key={item.id} as="div" delay={1} stagger={i}>
              <div
                data-cursor="view"
                data-cursor-text="View"
                className="border-border bg-background relative h-105 w-[320px] flex-none overflow-hidden rounded-2xl border select-none sm:w-105"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  draggable={false}
                  className="pointer-events-none object-cover"
                />
                <div className="from-background via-background/10 absolute inset-0 bg-linear-to-t to-transparent" />
                <div className="absolute bottom-0 left-0 flex w-full flex-col gap-1 p-6">
                  <span className="text-muted text-xs tracking-[0.2em] uppercase">
                    {item.category}
                  </span>
                  <h3 className="font-display text-foreground text-2xl font-medium">{item.title}</h3>
                  <span className="text-muted text-xs">{item.year}</span>
                </div>
              </div>
            </RevealOnScroll>
          ))}
          <div className="w-6 flex-none sm:w-8 lg:w-12" />
        </div>
      </div> */}

    </section>
  );
}
