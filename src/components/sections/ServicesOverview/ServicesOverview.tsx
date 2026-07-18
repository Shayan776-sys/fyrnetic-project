import { services as allServices } from '@/data/services';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Container } from '@/components/common/Container';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';
import type { Service } from '@/types/service';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface ServicesOverviewProps {
  services?: Service[];
  limit?: number;
  showHeading?: boolean;
}

export function ServicesOverview({
  services = allServices,
  limit,
  showHeading = true,
}: ServicesOverviewProps) {
  const items = limit ? services.slice(0, limit) : services;

  return (
    <section className="py-28 sm:py-36">
      <Container className="flex flex-col gap-16">
        {showHeading && (
          <SectionHeading
            eyebrow="What we do"
            title="Services built around outcomes, not deliverables."
            description="Every engagement blends strategy, design, and engineering under one roof."
          />
        )}
        <RevealOnScroll type="fade-up" delay={0.15}>
          <Button href="/services" className="w-fit">
            View all services <ArrowUpRight size={16} strokeWidth={1.75} />
          </Button>
        </RevealOnScroll>
        {/* <RevealOnScroll
          type="fade-up"
          group
          stagger={0.1}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((service) => (
            <div key={service.id} id={service.id}>
              <Card
                title={service.title}
                description={service.description}
                icon={service.icon}
                eyebrow={service.index}
              />
            </div>
          ))}
        </RevealOnScroll> */}
      </Container>
    </section>
  );
}
