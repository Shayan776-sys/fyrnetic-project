# ANIMATION_GUIDE.md

Animation patterns and conventions for the Fantasy.co-inspired website. GSAP is the
primary animation engine; Three.js (via React Three Fiber) handles 3D; Lenis drives
smooth scrolling; Framer Motion is a fallback only. This doc gives the recipe for every
animation type required by `.claude/requirement.md`.

---

## 1. Setup & Sync

### Lenis + GSAP ScrollTrigger sync

Lenis must drive the scroll, and GSAP's ticker must drive Lenis's `raf`, so
ScrollTrigger stays perfectly in sync with the smooth-scroll position.

```tsx
// src/providers/SmoothScrollProvider.tsx
'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      smoothWheel: true,
      syncTouch: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return <>{children}</>;
}
```

Mount this once near the root layout, above page content, below the cursor/nav providers.

### `useGsapContext` — the mandatory cleanup pattern

Every component with GSAP animations wraps its tweens in `gsap.context()` (or the React
`useGSAP` hook from `@gsap/react`) so timelines and ScrollTriggers are scoped and
reverted on unmount. Never create a bare `gsap.to()`/`ScrollTrigger.create()` without a
cleanup path.

```tsx
// src/hooks/useGsapContext.ts
import { useRef, useLayoutEffect, type RefObject, type DependencyList } from 'react';
import gsap from 'gsap';

export function useGsapContext<T extends HTMLElement>(
  callback: (context: gsap.Context, scope: RefObject<T>) => void,
  deps: DependencyList = [],
) {
  const scope = useRef<T>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => callback(ctx, scope), scope);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scope;
}
```

Usage:

```tsx
const scope = useGsapContext<HTMLDivElement>((ctx) => {
  gsap.from('.reveal-item', { autoAlpha: 0, y: 40, stagger: 0.1 });
});

return <div ref={scope}>...</div>;
```

### Reduced motion

Wrap every animation setup with a check against `matchMedia('(prefers-reduced-motion: reduce)')`.
Use `gsap.matchMedia()` so animations register conditionally:

```tsx
const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  // full animation
});
mm.add('(prefers-reduced-motion: reduce)', () => {
  gsap.set('.reveal-item', { autoAlpha: 1, y: 0 });
});
```

---

## 2. Core GSAP Recipes

### Fade In / Fade Up / Fade Down

```ts
gsap.from(el, { autoAlpha: 0, y: 40, duration: 0.8, ease: 'power3.out' }); // fade up
gsap.from(el, { autoAlpha: 0, y: -40, duration: 0.8, ease: 'power3.out' }); // fade down
gsap.from(el, { autoAlpha: 0, duration: 0.8, ease: 'power2.out' }); // fade in
```

### Scale + Rotation reveal

```ts
gsap.from(el, {
  scale: 0.85,
  rotate: -4,
  autoAlpha: 0,
  duration: 1,
  ease: 'power4.out',
});
```

### Blur Reveal

Animate a CSS `filter: blur()` alongside opacity (GPU cost is acceptable for a handful
of hero-level elements, avoid on long lists):

```ts
gsap.fromTo(
  el,
  { filter: 'blur(16px)', autoAlpha: 0 },
  { filter: 'blur(0px)', autoAlpha: 1, duration: 1, ease: 'power2.out' },
);
```

### Clip-Path Reveal

```ts
gsap.fromTo(
  el,
  { clipPath: 'inset(0 100% 0 0)' },
  { clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'power4.inOut' },
);
```

### Mask Reveal (image/text panel wipe)

Use an absolutely-positioned overlay `div` that scales/translates away, rather than
`mask-image`, for consistent cross-browser behaviour:

```tsx
<div className="relative overflow-hidden">
  <img src={src} alt={alt} className="h-full w-full object-cover" />
  <div className="reveal-mask absolute inset-0 bg-background" />
</div>
```

```ts
gsap.to('.reveal-mask', {
  scaleY: 0,
  transformOrigin: 'top',
  duration: 1,
  ease: 'power4.inOut',
});
```

### Split Text / Character / Word Animation

Use GSAP's `SplitText` (Club GSAP plugin) if available in the license; otherwise a
lightweight manual split into `<span>` chars/words:

```ts
import { SplitText } from 'gsap/SplitText';
gsap.registerPlugin(SplitText);

const split = new SplitText(headingEl, { type: 'chars,words' });
gsap.from(split.chars, {
  autoAlpha: 0,
  yPercent: 100,
  stagger: 0.02,
  duration: 0.8,
  ease: 'power4.out',
});
```

If `SplitText` isn't licensed, implement `useSplitText` to wrap each character/word in a
`span` with `overflow: hidden` on the parent for a clip-style stagger reveal.

### Stagger Animation (cards, list items, nav links)

```ts
gsap.from('.stagger-item', {
  autoAlpha: 0,
  y: 30,
  duration: 0.6,
  stagger: 0.08,
  ease: 'power3.out',
});
```

### Image Reveal

Combine a scale-down-from-large image with the mask reveal overlay above for a premium
"uncovering" feel:

```ts
gsap.from(imgEl, { scale: 1.15, duration: 1.2, ease: 'power3.out' });
```

---

## 3. ScrollTrigger Patterns

### Standard scroll-in reveal

```ts
gsap.from(el, {
  autoAlpha: 0,
  y: 50,
  duration: 0.8,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: el,
    start: 'top 80%',
    toggleActions: 'play none none reverse',
  },
});
```

### Pinned section

```ts
ScrollTrigger.create({
  trigger: sectionEl,
  start: 'top top',
  end: '+=1500',
  pin: true,
  scrub: 1,
  anticipatePin: 1,
});
```

Use pinning sparingly — reserved for one hero-style or "Process" step-through section per
page, matching the reference site's pinned storytelling moments.

### Horizontal scroll (e.g. Featured Work / Services carousel)

```ts
const sections = gsap.utils.toArray<HTMLElement>('.horizontal-panel');

gsap.to(sections, {
  xPercent: -100 * (sections.length - 1),
  ease: 'none',
  scrollTrigger: {
    trigger: trackEl,
    pin: true,
    scrub: 1,
    end: () => `+=${trackEl.offsetWidth}`,
  },
});
```

### Section exit animation

Pair every entry reveal with an exit by using `toggleActions: 'play reverse play reverse'`
or a dedicated exit tween keyed to `leave`/`leaveBack`:

```ts
scrollTrigger: {
  trigger: el,
  start: 'top 20%',
  end: 'bottom top',
  onLeave: () => gsap.to(el, { autoAlpha: 0, y: -30, duration: 0.5 }),
  onEnterBack: () => gsap.to(el, { autoAlpha: 1, y: 0, duration: 0.5 }),
},
```

### Statistics counter (numbers count up on scroll)

```ts
gsap.to(counterState, {
  value: target,
  duration: 1.6,
  ease: 'power2.out',
  scrollTrigger: { trigger: el, start: 'top 85%' },
  onUpdate: () => setDisplay(Math.round(counterState.value)),
});
```

---

## 4. Hover & Interaction Animations

### Magnetic buttons (`useMagnetic`)

```ts
// src/hooks/useMagnetic.ts
export function useMagnetic<T extends HTMLElement>(strength = 0.4) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const { left, top, width, height } = el.getBoundingClientRect();
      const x = (e.clientX - left - width / 2) * strength;
      const y = (e.clientY - top - height / 2) * strength;
      gsap.to(el, { x, y, duration: 0.4, ease: 'power3.out' });
    };
    const onLeave = () => gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [strength]);

  return ref;
}
```

Apply to primary CTA buttons and nav items only — magnetic-everything reads as noisy.

### Card hover: scale + glow + border animation

```ts
gsap.to(cardEl, {
  scale: 1.02,
  boxShadow: '0 0 40px rgba(var(--accent-rgb), 0.35)',
  duration: 0.4,
  ease: 'power2.out',
});
gsap.to(cardEl.querySelector('.card-border'), {
  opacity: 1,
  duration: 0.3,
});
```

Card image reveal on hover (zoom the image slightly inside an `overflow-hidden` wrapper)
and text reveal (translate a details block up from `translateY(8px)` + `opacity: 0`) are
combined in one `gsap.timeline()` per card, built with `useGsapContext`, triggered on
`mouseenter`/`mouseleave` rather than ScrollTrigger.

### Mouse-follow tilt (subtle, optional, cards only)

Cap rotation to ~6deg to stay premium rather than gimmicky:

```ts
const rotateX = gsap.utils.mapRange(0, rect.height, 6, -6, offsetY);
const rotateY = gsap.utils.mapRange(0, rect.width, -6, 6, offsetX);
gsap.to(cardEl, { rotateX, rotateY, transformPerspective: 800, duration: 0.3 });
```

---

## 5. Custom Cursor

Implemented as a single fixed-position element portalled at the app root, driven by
`useMousePosition` + `useCursor`.

- **Smooth follow:** lerp the cursor's actual position toward the raw mouse position each
  frame (`gsap.quickTo` is ideal — cheaper than a new tween per mousemove).
- **Hover expansion / text:** elements opt in via `data-cursor="view"` /
  `data-cursor-text="View Project"` attributes; a delegated listener on the document
  reads these and updates cursor scale/label.
- **Blend mode:** apply `mix-blend-mode: difference` (or `exclusion`) to the cursor
  element so it inverts against any background.
- **Magnetic interaction:** reuse `useMagnetic` on the same target elements the cursor
  reacts to, so both effects read as one coherent interaction.

```ts
const quickX = gsap.quickTo(cursorEl, 'x', { duration: 0.5, ease: 'power3' });
const quickY = gsap.quickTo(cursorEl, 'y', { duration: 0.5, ease: 'power3' });
window.addEventListener('mousemove', (e) => {
  quickX(e.clientX);
  quickY(e.clientY);
});
```

Disable the custom cursor entirely on touch devices (`(pointer: coarse)`), and hide the
default cursor only when the custom one is confirmed active, to avoid a cursor-less state
on unsupported input.

---

## 6. Three.js / React Three Fiber

Keep every scene subtle — the brief calls for premium accents, not showpieces.

```tsx
// src/components/three/HeroScene.tsx
'use client';

import { Canvas } from '@react-three/fiber';
import { Float, Environment, PerformanceMonitor } from '@react-three/drei';
import { useState } from 'react';

export function HeroScene() {
  const [dpr, setDpr] = useState(1.5);

  return (
    <Canvas
      dpr={dpr}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 6], fov: 45 }}
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 3, 3]} intensity={1.2} />
      <Float speed={1.5} rotationIntensity={0.6} floatIntensity={1.2}>
        <mesh>
          <icosahedronGeometry args={[1.4, 1]} />
          <meshStandardMaterial color="#8a8fff" roughness={0.25} metalness={0.4} />
        </mesh>
      </Float>
      <Environment preset="city" />
    </Canvas>
  );
}
```

Rules:
- One geometry group per scene — no particle swarms or heavy post-processing.
- Mouse interaction via a `useFrame` lerp of camera or mesh rotation toward normalized
  pointer coordinates (never snap directly to pointer position — always damp).
- Always render the `<Canvas>` via `next/dynamic` with `ssr: false` and a static
  placeholder/gradient fallback while loading.
- Drop `dpr` and pause the render loop (`frameloop="demand"` or visibility-based) when the
  canvas scrolls out of view, using `useScrollDirection`/an `IntersectionObserver`.
- No shadows unless a specific section calls for grounded objects; prefer fixed ambient +
  directional lighting for consistent performance.

---

## 7. Page Entrance / Loading

- A brief (600–900ms) full-screen loader/reveal on first paint: logo or heading
  clip-path/mask reveal, then a mask-wipe transition into the hero — not a spinner.
- Use GSAP timeline sequencing (`tl.add()` labels) so the loader animation and the hero's
  first reveal are one continuous timeline, avoiding a visible "seam."
- Skip the entrance animation on subsequent client-side route navigations; only show it
  on a hard/first load (guard with a module-level flag or `sessionStorage`).

---

## 8. Animation-to-Section Map

| Section | Primary animation |
|---|---|
| Nav | Blur-in background on scroll, animated underline on link hover, active-page indicator slide |
| Hero | Split-text char stagger heading, fade-up subtitle, magnetic CTA, Three.js background, scroll-indicator bounce loop |
| Services | Stagger card reveal on scroll, hover scale/glow/image-reveal per card |
| Featured Work | Horizontal scroll pin, per-panel image reveal |
| Process | Pinned step-through with progress indicator tied to scroll |
| Why Choose Us | Fade-up stagger, icon draw-in |
| Statistics | Count-up numbers on scroll entry |
| CTA | Scale + fade-up reveal, magnetic button |
| Contact Preview / Contact form | Fade-up field reveal, animated floating labels, button state morph on submit |
| Footer | Fade-up reveal on scroll into view |

---

## 9. Performance Rules for Animation Code

- Animate `transform`/`opacity`/`filter` — never `top`/`left`/`width`/`height` in a loop.
- Batch ScrollTrigger recalculation: call `ScrollTrigger.refresh()` once after layout-
  affecting async content (fonts/images) loads, not per component.
- Use `will-change: transform` sparingly and only while an element is actively animating.
- Debounce/guard `resize` handlers feeding into GSAP or Three.js (`useWindowSize`).
- Every hook in `src/hooks/` that adds a global listener (`mousemove`, `scroll`, `resize`)
  must remove it in a cleanup function — no exceptions.
