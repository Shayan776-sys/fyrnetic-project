'use client'
import type { ReactNode } from 'react';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';
import type { RevealType } from '@/hooks/useRevealAnimation';
import { cn } from '@/utils/cn';
import { useTextReveal } from '@/hooks/useTextReveal';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
  type?: RevealType;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  type = 'fade-in',
}: SectionHeadingProps) {

  const titleRef = useTextReveal();
  const descRef = useTextReveal(3);

  return (
    <div
      data-reveal-group
      className={cn(
        'flex flex-col gap-5',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      <RevealOnScroll as="div" type={type} className="contents">
        {eyebrow && (
          <span className="text-muted text-xs font-medium tracking-[0.2em] uppercase">
            {eyebrow}
          </span>
        )}
        <h2 ref={titleRef} className="lg:text-scale-lg max-w-2xl text-4xl leading-[1.1] font-medium text-balance sm:text-5xl lg:leading-[1.08]">
          {title}
        </h2>
        {description && (
          <p ref={descRef} className="text-muted max-w-xl text-base leading-relaxed text-balance sm:text-lg">
            {description}
          </p>
        )}
      </RevealOnScroll>
    </div>
  );
}
