import type { Metadata } from 'next';
import { services } from '@/data/services';
import { ServicesOverview } from '@/components/sections/ServicesOverview';
import { Process } from '@/components/sections/Process';
import { CtaSection } from '@/components/sections/CtaSection';
import { Container } from '@/components/common/Container';
import { SplitTextReveal } from '@/components/animations/SplitTextReveal';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Brand strategy, digital design, web development, motion design, growth marketing, and product consulting.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-20 sm:pt-48">
        <Container className="flex flex-col gap-8">
          <span className="text-accent text-xs font-medium tracking-[0.2em] uppercase">
            Services
          </span>
          <SplitTextReveal
            as="h1"
            text="Every discipline a premium brand needs, under one roof."
            className="font-display max-w-3xl text-5xl leading-[1.05] font-medium sm:text-6xl lg:text-7xl"
          />
          <RevealOnScroll type="fade-up" delay={0.6}>
            <p className="text-muted max-w-xl text-lg leading-relaxed">
              From the first positioning workshop to a shipped product, our team stays embedded end
              to end.
            </p>
          </RevealOnScroll>
        </Container>
      </section>

      <ServicesOverview services={services} showHeading={false} />
      <Process />
      <CtaSection />
    </>
  );
}
