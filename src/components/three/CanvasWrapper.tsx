'use client';

import dynamic from 'next/dynamic';

const HeroScene = dynamic(() => import('./HeroScene').then((m) => m.HeroScene), {
  ssr: false,
  loading: () => null,
});

interface CanvasWrapperProps {
  className?: string;
}

export function CanvasWrapper({ className }: CanvasWrapperProps) {
  return (
    <div className={className} aria-hidden="true">
      {/* Always present behind the canvas — the scene renders on top once
          WebGL initializes, but this is what's visible while it loads, if a
          browser has WebGL disabled, or if the GPU context is ever lost. */}
      <div className="from-surface to-background absolute inset-0 h-full w-full bg-gradient-to-br" />
      <HeroScene />
    </div>
  );
}
