'use client';

import { useEffect, useRef, useState } from 'react';
import { Container } from '@/components/common/Container';
import { Logo } from '@/components/common/Logo';
import { FullScreenMenu } from './FullScreenMenu';
import { gsap, ScrollTrigger, DURATION, prefersReducedMotion } from '@/lib/gsap';
import { cn } from '@/utils/cn';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const linesRef = useRef<HTMLSpanElement>(null);
  const crossRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      start: 'top -24',
      onEnter: () => setScrolled(true),
      onLeaveBack: () => setScrolled(false),
    });
    return () => trigger.kill();
  }, []);

  useEffect(() => {
    const lines = linesRef.current;
    const cross = crossRef.current;
    if (!lines || !cross) return;

    if (prefersReducedMotion()) {
      gsap.set(lines, { autoAlpha: open ? 0 : 1 });
      gsap.set(cross, { autoAlpha: open ? 1 : 0 });
      return;
    }

    gsap.to(lines, {
      autoAlpha: open ? 0 : 1,
      rotate: open ? 45 : 0,
      scale: open ? 0.6 : 1,
      duration: DURATION.fast,
      ease: 'power3.out',
    });
    gsap.to(cross, {
      autoAlpha: open ? 1 : 0,
      rotate: open ? 0 : -45,
      scale: open ? 1 : 0.6,
      duration: DURATION.fast,
      ease: 'power3.out',
    });
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <Container
          className={cn(
            'flex items-center justify-between transition-[margin,height] duration-[650ms]',
            scrolled ? 'mt-3 h-16' : 'mt-0 h-20',
          )}
        >
          <div
            className={cn(
              'flex items-center rounded-full border border-transparent px-4 py-2 transition-all duration-[650ms]',
              scrolled && 'border-border bg-background/70 backdrop-blur-xl',
            )}
          >
            <Logo />
          </div>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            data-cursor="link"
            className={cn(
              'relative flex h-12 items-center justify-center gap-2.5 rounded-full border px-5 text-sm font-medium transition-colors duration-[650ms]',
              scrolled || open
                ? 'border-border bg-background/70 backdrop-blur-xl'
                : 'border-white/15 bg-white/10 backdrop-blur-sm',
            )}
          >
            <span className="relative flex h-4 w-4 items-center justify-center">
              <span
                ref={linesRef}
                className="absolute inset-0 flex flex-col items-center justify-center gap-[5px]"
              >
                <span className="h-px w-4 bg-current" />
                <span className="h-px w-4 bg-current" />
              </span>
              <span
                ref={crossRef}
                className="absolute inset-0 flex items-center justify-center opacity-0"
              >
                <span className="absolute h-px w-4 rotate-45 bg-current" />
                <span className="absolute h-px w-4 -rotate-45 bg-current" />
              </span>
            </span>
            <span className="hidden sm:inline">{open ? 'Close' : 'Menu'}</span>
          </button>
        </Container>
      </header>

      <FullScreenMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
