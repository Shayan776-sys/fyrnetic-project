'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useGsapContext } from '@/hooks/useGsapContext';
import { gsap, DURATION, prefersReducedMotion } from '@/lib/gsap';
import { getIcon } from '@/lib/icons';
import { cn } from '@/utils/cn';

interface CardProps {
  href?: string;
  image?: string;
  imageAlt?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  icon?: string;
  className?: string;
}

function useCardHoverTimeline<T extends HTMLElement>() {
  return useGsapContext<T>((_ctx, ref) => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const border = el.querySelector<HTMLElement>('[data-card-border]');
    const image = el.querySelector<HTMLElement>('[data-card-image]');
    const arrow = el.querySelector<HTMLElement>('[data-card-arrow]');

    const tl = gsap.timeline({ paused: true });
    tl.to(
      el,
      {
        y: -6,
        boxShadow: '0 30px 60px -24px rgba(var(--accent-rgb), 0.4)',
        duration: DURATION.fast,
        ease: 'power3.out',
      },
      0,
    );
    if (border) tl.to(border, { opacity: 1, duration: DURATION.fast }, 0);
    if (image) tl.to(image, { scale: 1.08, duration: DURATION.normal, ease: 'power3.out' }, 0);
    if (arrow) tl.to(arrow, { x: 3, y: -3, duration: DURATION.fast, ease: 'power3.out' }, 0);

    const onEnter = () => tl.play();
    const onLeave = () => tl.reverse();
    // Keyboard users tabbing to the card get the same reveal a mouse hover
    // gets — focusin/focusout bubble from the link itself, mouseenter/leave
    // don't fire for keyboard navigation at all.
    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);
    el.addEventListener('focusin', onEnter);
    el.addEventListener('focusout', onLeave);
    return () => {
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
      el.removeEventListener('focusin', onEnter);
      el.removeEventListener('focusout', onLeave);
    };
  }, []);
}

function CardContent({
  image,
  imageAlt,
  eyebrow,
  title,
  description,
  icon,
  href,
}: Omit<CardProps, 'className'>) {
  const Icon = icon ? getIcon(icon) : null;

  return (
    <>
      <div
        data-card-border
        className="border-accent pointer-events-none absolute inset-0 rounded-2xl border opacity-0"
      />
      {image && (
        <div className="bg-background relative mb-6 aspect-[4/3] w-full overflow-hidden rounded-xl">
          <Image
            data-card-image
            src={image}
            alt={imageAlt ?? title}
            fill
            className="object-cover"
          />
        </div>
      )}
      {Icon && (
        <div className="bg-background text-accent mb-6 flex h-12 w-12 items-center justify-center rounded-full">
          <Icon size={20} strokeWidth={1.75} />
        </div>
      )}
      {eyebrow && (
        <span className="text-muted mb-2 text-xs font-medium tracking-[0.2em] uppercase">
          {eyebrow}
        </span>
      )}
      <h3 className="text-foreground mb-3 text-xl font-medium">{title}</h3>
      {description && <p className="text-muted text-sm leading-relaxed">{description}</p>}
      {href && (
        <span data-card-arrow className="text-accent absolute top-8 right-8">
          <ArrowUpRight size={18} strokeWidth={1.75} />
        </span>
      )}
    </>
  );
}

const CARD_CLASSES =
  'group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface p-8 transition-colors duration-300 hover:border-transparent';

export function Card({ href, className, ...content }: CardProps) {
  const divScope = useCardHoverTimeline<HTMLDivElement>();
  const linkScope = useCardHoverTimeline<HTMLAnchorElement>();

  if (href) {
    return (
      <Link
        ref={linkScope}
        href={href}
        data-cursor="view"
        data-cursor-text="View"
        className={cn(CARD_CLASSES, className)}
      >
        <CardContent href={href} {...content} />
      </Link>
    );
  }

  return (
    <div ref={divScope} className={cn(CARD_CLASSES, className)}>
      <CardContent {...content} />
    </div>
  );
}
