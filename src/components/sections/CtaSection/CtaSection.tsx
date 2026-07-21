'use client'
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';
import { Button } from '@/components/ui/Button';
import { useTextReveal } from '@/hooks/useTextReveal';

export function CtaSection() {
  const textRef = useTextReveal();
  return (
    <section className="py-28 sm:py-36 relative bg-surface">
      <Container>
        <RevealOnScroll
          type="fade-up"
          className="border-border bg-surface relative flex flex-col items-center gap-8 overflow-hidden rounded-3xl border px-8 py-20 text-center sm:px-16"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(var(--accent-rgb),0.25),transparent_60%)]" />
          <h2 ref={textRef} className="font-display relative max-w-2xl text-4xl leading-tight font-medium text-balance sm:text-5xl">
            Have a project in mind? Let&apos;s make it impossible to ignore.
          </h2>
          <Button href="/contact" className="relative w-fit">
            Start a project <ArrowRight size={16} strokeWidth={1.75} />
          </Button>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
