import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';
import { contactInfo } from '@/data/contact';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/common/SectionHeading';

export function ContactPreview() {
  return (
    <section className="py-28 sm:py-36 bg-black relative z-11">
      <Container className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
        <RevealOnScroll type="fade-up" className="flex flex-col gap-6">
          {/* <h2 className="font-display max-w-xl text-4xl leading-tight font-medium text-balance sm:text-5xl">
            Tell us about the problem worth solving.
          </h2> */}
          <SectionHeading
            title='Tell us about the problem worth solving.'
          />
          <Button href="/contact" className="w-fit">
            Start a project <ArrowUpRight size={16} strokeWidth={1.75} />
          </Button>
        </RevealOnScroll>

        <RevealOnScroll
          type="fade-up"
          delay={0.15}
          group
          stagger={0.08}
          className="flex flex-col gap-4"
        >
          {contactInfo.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="text-muted text-xs tracking-[0.2em] uppercase">{item.label}</span>
              {item.href ? (
                <a
                  href={item.href}
                  data-cursor="link"
                  className="text-foreground hover:text-accent text-lg transition-colors"
                >
                  {item.value}
                </a>
              ) : (
                <span className="text-foreground text-lg">{item.value}</span>
              )}
            </div>
          ))}
        </RevealOnScroll>
      </Container>
    </section>
  );
}
