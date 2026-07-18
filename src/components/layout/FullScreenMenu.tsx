'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { navLinks, socialLinks } from '@/data/navigation';
import { SocialIcons } from '@/components/common/SocialIcons';
import { Container } from '@/components/common/Container';
import { cn } from '@/utils/cn';

interface FullScreenMenuProps {
  open: boolean;
  onClose: () => void;
}

export function FullScreenMenu({ open, onClose }: FullScreenMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    const links = el.querySelectorAll('[data-menu-link]');
    const rest = el.querySelectorAll('[data-menu-fade]');

    if (prefersReducedMotion()) {
      gsap.set(el, { display: open ? 'flex' : 'none', autoAlpha: 1 });
      gsap.set(links, { autoAlpha: 1, y: 0 });
      gsap.set(rest, { autoAlpha: 1, y: 0 });
      document.body.style.overflow = open ? 'hidden' : '';
      return;
    }

    if (open) {
      document.body.style.overflow = 'hidden';
      gsap.set(el, { display: 'flex' });
      gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, ease: 'power2.out' });
      gsap.fromTo(
        links,
        { autoAlpha: 0, y: 56 },
        { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08, delay: 0.2, ease: 'power4.out' },
      );
      gsap.fromTo(
        rest,
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.06, delay: 0.5, ease: 'power3.out' },
      );
    } else {
      document.body.style.overflow = '';
      gsap.to(el, {
        autoAlpha: 0,
        duration: 0.4,
        ease: 'power2.in',
        onComplete: () => gsap.set(el, { display: 'none' }),
      });
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <div
      ref={panelRef}
      className="bg-background fixed inset-0 z-40 hidden flex-col justify-between overflow-hidden opacity-0"
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
    >
      <div className="flex flex-1 items-center justify-center pt-20">
        <nav className="flex flex-col items-center gap-1 sm:gap-2" aria-label="Primary">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                data-menu-link
                data-cursor="link"
                onClick={onClose}
                className={cn(
                  'font-display group text-4xl leading-[1.15] font-medium transition-colors duration-300 sm:text-6xl lg:text-7xl',
                  active ? 'text-foreground' : 'text-foreground/30 hover:text-foreground/80',
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <Container className="flex flex-col gap-8 pb-10 sm:flex-row sm:items-end sm:justify-between">
        <div data-menu-fade className="flex flex-col gap-2">
          <span className="text-muted text-xs font-medium tracking-[0.2em] uppercase">
            Have a project in mind?
          </span>
          <Link
            href="/contact"
            onClick={onClose}
            data-cursor="link"
            className="text-foreground hover:text-accent inline-flex w-fit items-center gap-1.5 text-lg font-medium underline decoration-1 underline-offset-4 transition-colors"
          >
            Start a project <ArrowUpRight size={16} strokeWidth={1.75} />
          </Link>
        </div>

        <div data-menu-fade>
          <SocialIcons links={socialLinks} />
        </div>
      </Container>
    </div>
  );
}
