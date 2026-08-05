import type { Metadata } from 'next';
import { Container } from '@/components/common/Container';
import { SplitTextReveal } from '@/components/animations/SplitTextReveal';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';
import { ContactForm } from '@/components/sections/ContactForm';
import { contactInfo } from '@/data/contact';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Tell us about your project. Frontend-only demo, form submissions show a dummy success state.',
};

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden pt-40 pb-28 sm:pt-48">
      <div className="fixed top-0 left-0 h-full w-full overflow-hidden">
        <div className="absolute top-0 left-0 h-screen w-full">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            src="/videos/contact.mp4"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
      </div>

      <Container className="relative z-10 flex flex-col gap-16 lg:flex-row lg:gap-24">
        <div className="flex flex-col gap-8 lg:max-w-sm">
          <span className="text-accent text-xs font-medium tracking-[0.2em] uppercase">
            Contact
          </span>
          <SplitTextReveal
            as="h1"
            text="Let's build something worth remembering."
            className="font-display text-5xl leading-[1.05] font-medium sm:text-6xl"
          />
          <RevealOnScroll
            type="fade-up"
            delay={0.5}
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
                    className="text-foreground hover:text-accent text-base transition-colors"
                  >
                    {item.value}
                  </a>
                ) : (
                  <span className="text-foreground text-base">{item.value}</span>
                )}
              </div>
            ))}
          </RevealOnScroll>
        </div>

        <div className="flex-1">
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
