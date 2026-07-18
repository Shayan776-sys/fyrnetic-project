'use client';

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export type CursorVariant = 'default' | 'view' | 'link' | 'hidden';

interface CursorState {
  variant: CursorVariant;
  text: string;
}

interface CursorContextValue {
  cursor: CursorState;
  setCursor: (variant: CursorVariant, text?: string) => void;
  resetCursor: () => void;
}

const DEFAULT_STATE: CursorState = { variant: 'default', text: '' };

const CursorContext = createContext<CursorContextValue>({
  cursor: DEFAULT_STATE,
  setCursor: () => {},
  resetCursor: () => {},
});

export function useCursorContext() {
  return useContext(CursorContext);
}

export function CursorProvider({ children }: { children: ReactNode }) {
  const [cursor, setCursorState] = useState<CursorState>(DEFAULT_STATE);

  const setCursor = useCallback((variant: CursorVariant, text = '') => {
    setCursorState({ variant, text });
  }, []);

  const resetCursor = useCallback(() => setCursorState(DEFAULT_STATE), []);

  const value = useMemo(
    () => ({ cursor, setCursor, resetCursor }),
    [cursor, setCursor, resetCursor],
  );

  return <CursorContext.Provider value={value}>{children}</CursorContext.Provider>;
}
