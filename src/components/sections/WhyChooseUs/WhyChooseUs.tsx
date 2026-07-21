import { values } from '@/data/statistics';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Container } from '@/components/common/Container';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';
import { ArcBackdrop } from '@/components/common/ArcBackdrop';
import { getIcon } from '@/lib/icons';

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden py-28 sm:py-36 bg-surface">
      <ArcBackdrop className="text-foreground inset-x-0 top-0 h-full w-full" />
      <Container className="relative flex flex-col gap-16">
        <SectionHeading
          eyebrow="Why choose us"
          title="Craft and speed rarely coexist. We built a studio where they do."
          className="max-w-2xl"
        />

        <RevealOnScroll
          type="fade-up"
          group
          stagger={0.5}
          className="divide-border border-border grid grid-cols-1 divide-y border-t sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4"
        >
          {values.map((value) => {
            const Icon = getIcon(value.icon);
            return (
                <div key={value.id} className="flex flex-col gap-4 px-0 py-8 sm:px-8 sm:first:pl-0">
                  <Icon className="text-accent" size={22} strokeWidth={1.5} />
                  <h3 className="text-foreground text-lg font-medium">{value.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{value.description}</p>
                </div>
            );
          })}
        </RevealOnScroll>
      </Container>
    </section>
  );
}
