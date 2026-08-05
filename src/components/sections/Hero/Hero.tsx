'use client';

import { ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/common/Container';
import { useGsapContext } from '@/hooks/useGsapContext';
import { useScrollVelocityBlur } from '@/hooks/useScrollVelocityBlur';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { useTextReveal } from '@/hooks/useTextReveal';

const HERO_PHRASES = [
  'shaped into experiences people remember.',
  'built with strategy, motion, and code.',
  'engineered to move ambitious brands forward.',
];

export function Hero() {
  const blurRef = useScrollVelocityBlur<HTMLParagraphElement>(HERO_PHRASES);

  const contentScope = useGsapContext<HTMLDivElement>((_ctx, ref) => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      gsap.set(el, { autoAlpha: 1, y: 0 });
      return;
    }

    gsap.from(el, { autoAlpha: 0, y: 28, duration: 1, delay: 0.4, ease: 'power3.out' });
  }, []);

  const workLabelScope = useGsapContext<HTMLSpanElement>((_ctx, ref) => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      gsap.set(el, { autoAlpha: 1, y: 0 });
      return;
    }

    gsap.from(el, { autoAlpha: 0, y: 20, duration: 0.8, delay: 1.4, ease: 'power3.out' });
  }, []);

  const titleRef = useTextReveal();

  return (
    <>
      <section className="relative flex h-screen flex-col justify-end overflow-hidden pb-24">
        <div className='fixed top-0 left-0 h-full w-full overflow-hidden'>
          <div className='absolute h-screen w-full top-0 left-0'>
            <figure>
              <video
                className="absolute inset-0 h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                src="/videos/hero.mp4"
                aria-hidden="true"
              />
            </figure>
          </div>
        </div>

        {/* <div className="from-background/20 via-background/10 pointer-events-none absolute inset-0 bg-gradient-to-b to-transparent" />
        <div className="from-background pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[60vh] bg-gradient-to-t to-transparent" /> */}

        
        {/* <div className="pointer-events-none absolute bottom-6 left-0 z-10 pl-6 sm:pl-8 lg:pl-12">
          <span
            ref={workLabelScope}
            className="font-display text-foreground text-2xl font-medium tracking-tight sm:text-3xl"
          >
            Work
          </span>
        </div> */}

        <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex justify-center">
          <span className="text-muted flex flex-col items-center gap-2 text-xs tracking-[0.3em] uppercase">
            Scroll
            <ChevronDown className="animate-bounce" size={16} strokeWidth={1.75} />
          </span>
        </div>

      </section>
        <Container className="relative z-10 pb-10">
          <div ref={contentScope} className="flex flex-col gap-8">
            <p
              ref={titleRef}
              className="text-muted text-3xl leading-[1.15] font-bold sm:text-5xl lg:text-[4rem] capitalize"
            >
              shaped into experiences 
              <br />
              people remember.
            </p>

            <Button href="/contact" className="w-fit">
              Start a project <ArrowRight size={16} strokeWidth={1.75} />
            </Button>
          </div>
        </Container>
    </>
  );
}
