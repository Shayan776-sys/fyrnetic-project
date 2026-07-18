'use client';

import { createElement, type ElementType, type ReactNode } from 'react';
import { useRevealAnimation, type RevealType } from '@/hooks/useRevealAnimation';

interface RevealOnScrollProps {
  children: ReactNode;
  as?: ElementType;
  type?: RevealType;
  delay?: number;
  duration?: number;
  stagger?: number;
  start?: string;
  className?: string;
  /** When true, animates each direct child staggered instead of the wrapper as one unit. */
  group?: boolean;
  id?: string;
}

export function RevealOnScroll({
  children,
  as: Tag = 'div',
  type,
  delay,
  duration,
  stagger,
  start,
  className,
  group,
  id,
}: RevealOnScrollProps) {
  const scope = useRevealAnimation<HTMLElement>({ type, delay, duration, stagger, start });

  return createElement(
    Tag,
    { ref: scope, id, className, 'data-reveal-group': group ? '' : undefined },
    children,
  );
}
