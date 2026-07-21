import Link from 'next/link';
import { Container } from '@/components/common/Container';
import { Logo } from '@/components/common/Logo';
import { SocialIcons } from '@/components/common/SocialIcons';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';
import { footerData } from '@/data/footer';

export function Footer() {
  return (
    <footer className="border-border bg-surface border-t z-11 relative">
      <Container className="py-20">
        <RevealOnScroll type="fade-up" as='div' className="grid gap-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-6">
            <Logo />
            <p className="text-muted max-w-xs text-sm leading-relaxed">{footerData.tagline}</p>
            <SocialIcons links={footerData.social} />
          </div>

          {footerData.linkGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-4">
              <span className="text-muted text-xs font-medium tracking-[0.2em] uppercase">
                {group.title}
              </span>
              <ul className="flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      data-cursor="link"
                      className="text-foreground/80 hover:text-accent text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="flex flex-col gap-4">
            <span className="text-muted text-xs font-medium tracking-[0.2em] uppercase">
              Contact
            </span>
            <div className="text-foreground/80 flex flex-col gap-3 text-sm">
              <a
                href={`mailto:${footerData.contact.email}`}
                data-cursor="link"
                className="hover:text-accent transition-colors"
              >
                {footerData.contact.email}
              </a>
              <a
                href={`tel:${footerData.contact.phone.replace(/\s/g, '')}`}
                data-cursor="link"
                className="hover:text-accent transition-colors"
              >
                {footerData.contact.phone}
              </a>
              <span>{footerData.contact.address}</span>
            </div>
          </div>
        </RevealOnScroll>

        <div className="border-border text-muted mt-16 flex flex-col gap-4 border-t pt-8 text-xs sm:flex-row sm:items-center sm:justify-between">
          <span>&copy; {new Date().getFullYear()} Fyrnetic Studio. All rights reserved.</span>
          <span>Design inspired by fantasy.co, built with placeholder content.</span>
        </div>
      </Container>
    </footer>
  );
}
