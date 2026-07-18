'use client';

import { createElement, Fragment, useMemo, type ElementType } from 'react';
import { useGsapContext } from '@/hooks/useGsapContext';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { cn } from '@/utils/cn';

interface SplitTextRevealProps {
  text: string;
  as?: ElementType;
  className?: string;
  wordClassName?: string;
  /** 'word' staggers whole words in; 'char' staggers individual letters in
   * (finer, more theatrical - reserve for hero-scale headlines). */
  splitBy?: 'word' | 'char';
  stagger?: number;
  delay?: number;
  duration?: number;
  scrollTrigger?: boolean;
  /** Word index (0-based) from which words switch to a muted tone - the
   * "bold primary clause + de-emphasized trailing clause" pattern. */
  mutedFrom?: number;
}

/**
 * Word- or char-level stagger reveal. Splits visually into per-unit spans
 * while keeping the real string available to assistive tech via a
 * screen-reader-only mirror.
 */
export function SplitTextReveal({
  text,
  as: Tag = 'h1',
  className,
  wordClassName,
  splitBy = 'word',
  stagger = 0.05,
  delay = 0,
  duration = 0.9,
  scrollTrigger = false,
  mutedFrom,
}: SplitTextRevealProps) {
  const words = useMemo(() => text.split(' '), [text]);

  const scope = useGsapContext<HTMLElement>(
    (_ctx, ref) => {
      const el = ref.current;
      if (!el) return;

      const units = el.querySelectorAll<HTMLElement>('[data-split-unit]');

      if (prefersReducedMotion()) {
        gsap.set(units, { autoAlpha: 1, yPercent: 0 });
        return;
      }

      gsap.set(units, { autoAlpha: 0, yPercent: 100 });

      gsap.to(units, {
        autoAlpha: 1,
        yPercent: 0,
        duration,
        delay,
        stagger,
        ease: 'power4.out',
        scrollTrigger: scrollTrigger
          ? { trigger: el, start: 'top 80%', toggleActions: 'play none none reverse' }
          : undefined,
      });
    },
    [text, splitBy, stagger, delay, duration, scrollTrigger],
  );

  const visible = (
    <span key="visible" aria-hidden="true">
      {words.map((word, wi) => {
        const muted = mutedFrom !== undefined && wi >= mutedFrom;
        return (
          <Fragment key={wi}>
            <span className="inline-block overflow-hidden pb-[0.08em] align-top">
              {splitBy === 'char' ? (
                <span className="inline-flex">
                  {word.split('').map((char, ci) => (
                    <span
                      key={ci}
                      data-split-unit
                      className={cn('inline-block', muted && 'text-muted', wordClassName)}
                    >
                      {char}
                    </span>
                  ))}
                </span>
              ) : (
                <span
                  data-split-unit
                  className={cn('inline-block', muted && 'text-muted', wordClassName)}
                >
                  {word}
                </span>
              )}
            </span>
            {wi < words.length - 1 ? ' ' : ''}
          </Fragment>
        );
      })}
    </span>
  );

  const srOnly = (
    <span key="sr" className="sr-only">
      {text}
    </span>
  );

  return createElement(
    Tag,
    { ref: scope, className: cn('overflow-hidden', className) },
    visible,
    srOnly,
  );
}
