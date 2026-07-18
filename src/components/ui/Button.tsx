'use client';

import Link from 'next/link';
import type { MouseEventHandler, ReactNode } from 'react';
import { useMagnetic } from '@/hooks/useMagnetic';
import { cn } from '@/utils/cn';

type Variant = 'primary' | 'secondary' | 'ghost';

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: 'bg-accent text-accent-foreground hover:bg-accent/90',
  secondary: 'bg-surface text-foreground border border-border hover:border-accent',
  ghost: 'border border-border text-foreground hover:border-accent',
};

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: MouseEventHandler;
  magnetic?: boolean;
}

export function Button({
  children,
  href,
  variant = 'primary',
  className,
  type = 'button',
  disabled,
  onClick,
  magnetic = true,
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition-all duration-300 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100',
    VARIANT_CLASSES[variant],
    className,
  );

  if (href) {
    return (
      <MagneticLink href={href} className={classes} magnetic={magnetic}>
        {children}
      </MagneticLink>
    );
  }

  return (
    <MagneticButton
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={classes}
      magnetic={magnetic}
    >
      {children}
    </MagneticButton>
  );
}

function MagneticLink({
  href,
  className,
  children,
  magnetic,
}: {
  href: string;
  className: string;
  children: ReactNode;
  magnetic: boolean;
}) {
  const magneticRef = useMagnetic<HTMLAnchorElement>(0.35);

  return (
    <Link
      ref={magnetic ? magneticRef : undefined}
      href={href}
      data-cursor="link"
      className={className}
    >
      {children}
    </Link>
  );
}

function MagneticButton({
  type,
  disabled,
  onClick,
  className,
  children,
  magnetic,
}: {
  type: 'button' | 'submit';
  disabled?: boolean;
  onClick?: MouseEventHandler;
  className: string;
  children: ReactNode;
  magnetic: boolean;
}) {
  const magneticRef = useMagnetic<HTMLButtonElement>(0.35);

  return (
    <button
      ref={magnetic ? magneticRef : undefined}
      type={type}
      disabled={disabled}
      onClick={onClick}
      data-cursor="link"
      className={className}
    >
      {children}
    </button>
  );
}
