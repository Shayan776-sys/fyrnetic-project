'use client'
import { testimonials } from '@/data/testimonials';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Container } from '@/components/common/Container';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';
import { useTextReveal } from '@/hooks/useTextReveal';

export function Testimonials() {
  const [featured, ...rest] = testimonials;

  const blockRef = useTextReveal();
  const testRef = useTextReveal();

  return (
    <section className="relative py-28 sm:py-36 bg-black z-11">
      <Container className="flex flex-col gap-16">
        <SectionHeading title="What partners say about working with us." type="blur" />

        <RevealOnScroll
          type="fade-up"
          group
          stagger={0.12}
          className="grid gap-12 lg:grid-cols-12 lg:gap-8"
        >
          <figure ref={blockRef} className="lg:col-span-7">
            <blockquote className="font-display text-foreground text-2xl leading-snug text-balance sm:text-3xl">
              &ldquo;{featured.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 flex flex-col">
              <span className="text-foreground text-sm font-medium">{featured.name}</span>
              <span className="text-muted text-xs">
                {featured.role}, {featured.company}
              </span>
            </figcaption>
          </figure>

          <div ref={testRef} className="divide-border flex flex-col divide-y lg:col-span-5 lg:col-start-8">
            {rest.map((testimonial) => (
              <figure key={testimonial.id} className="flex flex-col gap-3 py-6 first:pt-0">
                <blockquote className="text-muted text-sm leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="flex flex-col">
                  <span className="text-foreground text-sm font-medium">{testimonial.name}</span>
                  <span className="text-muted text-xs">
                    &nbsp;{testimonial.role}, {testimonial.company}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
