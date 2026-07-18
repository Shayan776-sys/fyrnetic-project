'use client';

import type { ReactNode } from 'react';
import { SmoothScrollProvider } from './SmoothScrollProvider';
import { CursorProvider } from './CursorProvider';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <CursorProvider>
      <SmoothScrollProvider>{children}</SmoothScrollProvider>
    </CursorProvider>
  );
}
