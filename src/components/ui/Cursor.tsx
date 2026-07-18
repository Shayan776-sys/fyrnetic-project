'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { useCursorContext } from '@/providers/CursorProvider';
import { cn } from '@/utils/cn';

const BASE_SIZE = 14;
const MAX_MORPH_WIDTH = 168;
const MAX_MORPH_HEIGHT = 76;
const MORPH_PADDING = 20;

export function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const rippleLayerRef = useRef<HTMLDivElement>(null);
  const { cursor, setCursor, resetCursor } = useCursorContext();
  const [hasMoved, setHasMoved] = useState(false);

  useEffect(() => {
    const ringEl = ringRef.current;
    const dotEl = dotRef.current;
    const rippleLayerEl = rippleLayerRef.current;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!ringEl || !dotEl || !rippleLayerEl || !isFinePointer) return;

    const ring: HTMLDivElement = ringEl;
    const dot: HTMLDivElement = dotEl;
    const rippleLayer: HTMLDivElement = rippleLayerEl;

    document.documentElement.classList.add('has-custom-cursor');
    const reduceMotion = prefersReducedMotion();

    gsap.set(ring, { width: BASE_SIZE, height: BASE_SIZE, borderRadius: 999 });

    const ringX = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3' });
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power2' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power2' });

    let lastX = window.innerWidth / 2;
    let lastY = window.innerHeight / 2;
    let lastT = performance.now();
    let magnetized = false;

    function morphTo(target: HTMLElement) {
      const rect = target.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const width = Math.min(rect.width + MORPH_PADDING, MAX_MORPH_WIDTH);
      const height = Math.min(rect.height + MORPH_PADDING, MAX_MORPH_HEIGHT);
      const radius = getComputedStyle(target).borderRadius || '999px';

      ringX(cx);
      ringY(cy);
      dotX(cx);
      dotY(cy);

      if (!reduceMotion) {
        gsap.to(ring, {
          width,
          height,
          borderRadius: radius,
          rotate: 0,
          scaleX: 1,
          scaleY: 1,
          duration: 0.4,
          ease: 'power3.out',
        });
      }
    }

    function morphReset() {
      if (reduceMotion) return;
      gsap.to(ring, {
        width: BASE_SIZE,
        height: BASE_SIZE,
        borderRadius: 999,
        duration: 0.4,
        ease: 'power3.out',
      });
    }

    function onMove(e: MouseEvent) {
      const now = performance.now();
      const dt = Math.max(now - lastT, 1);
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const speed = Math.hypot(dx, dy) / dt;

      lastX = e.clientX;
      lastY = e.clientY;
      lastT = now;

      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]');

      if (target) {
        if (!magnetized) morphTo(target);
        else {
          // Stay locked to the target's own box, not the raw pointer - the
          // "magnetic" part of a magnetic cursor.
          const rect = target.getBoundingClientRect();
          ringX(rect.left + rect.width / 2);
          ringY(rect.top + rect.height / 2);
          dotX(rect.left + rect.width / 2);
          dotY(rect.top + rect.height / 2);
        }
        magnetized = true;

        const variant = target.dataset.cursor === 'view' ? 'view' : 'link';
        setCursor(variant, target.dataset.cursorText);
      } else {
        if (magnetized) morphReset();
        magnetized = false;

        ringX(e.clientX);
        ringY(e.clientY);
        dotX(e.clientX);
        dotY(e.clientY);

        // Velocity stretch: the ring elongates along its direction of travel
        // and relaxes back to a circle as the pointer slows - a fast flick
        // reads as a little streak of motion instead of a rigid dot.
        if (!reduceMotion) {
          const pull = Math.min(speed * 10, 0.85);
          if (pull > 0.05) {
            const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
            gsap.to(ring, {
              rotate: angle,
              scaleX: 1 + pull,
              scaleY: 1 - pull * 0.4,
              duration: 0.25,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          } else {
            gsap.to(ring, { scaleX: 1, scaleY: 1, duration: 0.4, ease: 'power2.out' });
          }
        }

        resetCursor();
      }

      if (!hasMoved) setHasMoved(true);
    }

    function onDown(e: MouseEvent) {
      if (reduceMotion) return;
      const ripple = document.createElement('span');
      ripple.className =
        'pointer-events-none fixed top-0 left-0 z-99 h-10 w-10 rounded-full border border-foreground mix-blend-difference';
      rippleLayer.appendChild(ripple);
      gsap.set(ripple, {
        xPercent: -50,
        yPercent: -50,
        x: e.clientX,
        y: e.clientY,
        scale: 0.4,
        opacity: 1,
      });
      gsap.to(ripple, {
        scale: 2.2,
        opacity: 0,
        duration: 0.55,
        ease: 'power2.out',
        onComplete: () => ripple.remove(),
      });
    }

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [setCursor, resetCursor, hasMoved]);

  const isHidden = cursor.variant === 'hidden';
  const visible = hasMoved && !isHidden;

  return (
    <>
      <div ref={rippleLayerRef} aria-hidden="true" />

      {/* Outer ring - lags behind the raw pointer, morphs to match whatever
          interactive element it's hovering (size, shape, and position). */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={cn(
          'border-foreground pointer-events-none fixed top-0 left-0 z-100 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center border opacity-0 mix-blend-difference sm:flex',
          visible && 'opacity-100',
        )}
      >
        {cursor.text && (
          <span className="text-foreground px-2 text-[10px] font-medium tracking-wide whitespace-nowrap uppercase">
            {cursor.text}
          </span>
        )}
      </div>

      {/* Center dot - tracks the raw pointer almost 1:1, hides while the ring
          is magnetized onto a target. */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={cn(
          'bg-foreground pointer-events-none fixed top-0 left-0 z-100 hidden h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 mix-blend-difference transition-[opacity,transform] duration-150 ease-out sm:flex',
          visible && cursor.variant === 'default' && 'opacity-100',
          cursor.variant !== 'default' && 'scale-0',
        )}
      />
    </>
  );
}
