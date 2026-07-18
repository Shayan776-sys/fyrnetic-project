'use client';

import { useEffect, useState } from 'react';

interface MousePosition {
  x: number;
  y: number;
  normalizedX: number;
  normalizedY: number;
}

const initial: MousePosition = { x: 0, y: 0, normalizedX: 0, normalizedY: 0 };

/**
 * Tracks mouse position, throttled to one update per animation frame so
 * consumers that need React state (e.g. a parallax layer) don't re-render
 * on every native mousemove event.
 */
export function useMousePosition() {
  const [position, setPosition] = useState<MousePosition>(initial);

  useEffect(() => {
    let frame = 0;
    let latest: MousePosition | null = null;

    function onMove(e: MouseEvent) {
      latest = {
        x: e.clientX,
        y: e.clientY,
        normalizedX: (e.clientX / window.innerWidth) * 2 - 1,
        normalizedY: -(e.clientY / window.innerHeight) * 2 + 1,
      };

      if (!frame) {
        frame = requestAnimationFrame(() => {
          if (latest) setPosition(latest);
          frame = 0;
        });
      }
    }

    window.addEventListener('mousemove', onMove);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return position;
}
