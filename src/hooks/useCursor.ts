'use client';

import { useCursorContext, type CursorVariant } from '@/providers/CursorProvider';

export function useCursor() {
  const { cursor, setCursor, resetCursor } = useCursorContext();

  const onEnter =
    (variant: CursorVariant = 'link', text?: string) =>
    () =>
      setCursor(variant, text);

  return { cursor, onEnter, onLeave: resetCursor, setCursor, resetCursor };
}
