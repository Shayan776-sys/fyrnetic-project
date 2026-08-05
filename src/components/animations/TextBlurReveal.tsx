'use client';

import { createElement, Fragment, type ElementType } from 'react';
import { useTextReveal } from '@/hooks/useTextReveal';

interface TextBlurRevealProps {
  /** Use "\n" to break the text onto separate lines. */
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  /** Play the reveal once on mount instead of scrubbing with scroll - use when
   * the text is already visible in the first viewport on load. */
  immediate?: boolean;
}

/** Per-character blur-in reveal driven by scroll, matching the home Hero's phrase text. */
export function TextBlurReveal({
  text,
  as: Tag = 'p',
  className,
  delay = 0,
  immediate = false,
}: TextBlurRevealProps) {
  const ref = useTextReveal(delay, immediate);
  const lines = text.split('\n');

  return createElement(
    Tag,
    { ref, className },
    lines.map((line, i) => (
      <Fragment key={i}>
        {line}
        {i < lines.length - 1 && <br />}
      </Fragment>
    )),
  );
}
