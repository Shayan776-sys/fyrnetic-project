import { cn } from '@/utils/cn';

interface ArcBackdropProps {
  className?: string;
}

/**
 * Original abstract line-art: a few soft nested arcs, low-opacity, purely
 * decorative texture behind a section's content. Never sized or positioned
 * to compete with foreground copy.
 */
export function ArcBackdrop({ className }: ArcBackdropProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn('pointer-events-none absolute', className)}
      viewBox="0 0 1200 500"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-40 40C180 260 340 420 620 420C900 420 1060 260 1280 40"
        stroke="currentColor"
        strokeOpacity="0.08"
        strokeWidth="1.5"
      />
      <path
        d="M-40 140C160 340 320 480 620 480C920 480 1080 340 1280 140"
        stroke="currentColor"
        strokeOpacity="0.05"
        strokeWidth="1.5"
      />
      <path
        d="M-40 -60C200 180 360 360 620 360C880 360 1040 180 1280 -60"
        stroke="currentColor"
        strokeOpacity="0.05"
        strokeWidth="1.5"
      />
    </svg>
  );
}
