import Image from 'next/image';
import { workItems } from '@/data/testimonials';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';

interface WorkGridProps {
  showHeading?: boolean;
}

export function WorkGrid({ showHeading = true }: WorkGridProps) {
  return (
    <section className="py-28 sm:py-36">
      <Container className="flex flex-col gap-16">
        {showHeading && (
          <SectionHeading
            eyebrow="Selected Work"
            title="Work that speaks for itself."
            description="A look at the brands, products, and platforms we've helped shape."
          />
        )}

        <RevealOnScroll group className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {workItems.map((item) => (
            <div
              key={item.id}
              data-cursor="view"
              data-cursor-text="View"
              className="border-border bg-background relative aspect-[4/5] overflow-hidden rounded-2xl border"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="pointer-events-none object-cover"
              />
              <div className="from-background via-background/10 absolute inset-0 bg-gradient-to-t to-transparent" />
              <div className="absolute bottom-0 left-0 flex w-full flex-col gap-1 p-6">
                <span className="text-muted text-xs tracking-[0.2em] uppercase">
                  {item.category}
                </span>
                <h3 className="font-display text-foreground text-2xl font-medium">{item.title}</h3>
                <span className="text-muted text-xs">{item.year}</span>
              </div>
            </div>
          ))}
        </RevealOnScroll>
      </Container>
    </section>
  );
}
