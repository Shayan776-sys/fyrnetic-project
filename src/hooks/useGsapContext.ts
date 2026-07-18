'use client';

import { useLayoutEffect, useRef, type RefObject, type DependencyList } from 'react';
import { gsap } from '@/lib/gsap';

export function useGsapContext<T extends HTMLElement>(
  callback: (context: gsap.Context, scope: RefObject<T | null>) => void,
  deps: DependencyList = [],
) {
  const scope = useRef<T>(null);

  useLayoutEffect(() => {
    // gsap.context() invokes its setup function synchronously, before the
    // `const ctx = ...` assignment below completes — so `ctx` can't be
    // referenced directly inside the callback (TDZ ReferenceError). Route
    // through a ref instead; it's already-initialized when the callback runs.
    const ctxRef: { current: gsap.Context | null } = { current: null };
    ctxRef.current = gsap.context(() => callback(ctxRef.current as gsap.Context, scope), scope);
    return () => ctxRef.current?.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scope;
}
