import Link from 'next/link';
import { cn } from '@/utils/cn';

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Fyrnetic Studio, home"
      className={cn('font-display text-foreground text-lg font-semibold tracking-tight', className)}
    >
      Fyrnetic<span className="text-accent">.</span>
    </Link>
  );
}
