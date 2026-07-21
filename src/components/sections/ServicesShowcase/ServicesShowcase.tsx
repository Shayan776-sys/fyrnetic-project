'use client'
import { Container } from '@/components/common/Container';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';
import { Button } from '@/components/ui/Button';
import { ArrowUpRight } from 'lucide-react';
import { useTextReveal } from '@/hooks/useTextReveal';

export function ServicesShowcase() {

  const titleRef = useTextReveal();
  const descRef = useTextReveal(3);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src="/videos/animation1.mp4" type="video/mp4" />
      </video>
      <div className="bg-background/40 pointer-events-none absolute inset-0" />

      <Container className="relative z-10 flex flex-col  gap-8">
        <RevealOnScroll type="fade-up" className="flex flex-col  gap-6">
          <h2 ref={titleRef} className="font-display max-w-2xl text-4xl leading-[1.05] font-medium text-balance sm:text-6xl lg:text-7xl">
            Our Services
          </h2>
          <p ref={descRef} className="text-muted max-w-xl text-base leading-relaxed text-balance sm:text-lg">
            We partner with ambitious brands to shape strategy, design, and technology into work
            that performs - from brand identity and digital product design to motion, web
            engineering, and the growth systems that keep it all compounding.
          </p>
        </RevealOnScroll>
        <RevealOnScroll type="fade-up" delay={2}>
          <Button href="/services" className="w-fit">
            View all services <ArrowUpRight size={16} strokeWidth={1.75} />
          </Button>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
