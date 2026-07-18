import type { Metadata } from 'next';
import { WorkGrid } from '@/components/sections/WorkGrid';
import { CtaSection } from '@/components/sections/CtaSection';
import { Container } from '@/components/common/Container';
import { SplitTextReveal } from '@/components/animations/SplitTextReveal';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected brand, product, and platform work from the Fyrnetic studio.',
};

export default function WorkPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-20 sm:pt-48">
        <Container className="flex flex-col gap-8">
          <span className="text-accent text-xs font-medium tracking-[0.2em] uppercase">Work</span>
          <SplitTextReveal
            as="h1"
            text="Work that speaks for itself."
            className="font-display max-w-3xl text-5xl leading-[1.05] font-medium sm:text-6xl lg:text-7xl"
          />
          <RevealOnScroll type="fade-up" delay={0.6}>
            <p className="text-muted max-w-xl text-lg leading-relaxed">
              A look at the brands, products, and platforms we&apos;ve helped shape.
            </p>
          </RevealOnScroll>
        </Container>
      </section>

      <WorkGrid showHeading={false} />
      <CtaSection />
    </>
  );
}
