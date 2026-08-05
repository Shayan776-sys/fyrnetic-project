'use client';

import { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { LOADER_DONE_EVENT, LOADER_SESSION_KEY } from '@/lib/loader';

export function Loader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    if (sessionStorage.getItem(LOADER_SESSION_KEY)) {
      overlay.style.display = 'none';
      window.dispatchEvent(new Event(LOADER_DONE_EVENT));
      return;
    }

    if (prefersReducedMotion()) {
      overlay.style.display = 'none';
      sessionStorage.setItem(LOADER_SESSION_KEY, '1');
      window.dispatchEvent(new Event(LOADER_DONE_EVENT));
      return;
    }

    document.body.style.overflow = 'hidden';

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = '';
        overlay.style.display = 'none';
        sessionStorage.setItem(LOADER_SESSION_KEY, '1');
        window.dispatchEvent(new Event(LOADER_DONE_EVENT));
      },
    });

    tl.set(overlay, { display: 'flex' })
      .from(barRef.current, {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 1,
        ease: 'power3.inOut',
      })
      .to(overlay, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '+=0.1');

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      className="bg-background fixed inset-0 z-[200] hidden flex-col items-center justify-center gap-6"
      aria-hidden="true"
    >
      <span className="font-display text-foreground text-2xl tracking-tight">
        Fyrnetic<span className="text-accent">.</span>
      </span>
      <div className="bg-border h-px w-40 overflow-hidden">
        <div ref={barRef} className="bg-accent h-full w-full" />
      </div>
    </div>
  );
}
