# PROJECT_STRUCTURE.md

Folder layout and file-placement rules for the Fantasy.co-inspired website. Follows the
`src/` structure mandated in `.claude/requirement.md`.

---

## Top-Level Layout

```
fyrnetic/
├── .claude/
│   ├── requirement.md
│   ├── ANIMATION_GUIDE.md
│   ├── PROJECT_STRUCTURE.md
│   ├── CODING_STANDARDS.md
│   └── skills/
│       └── frontend.md
├── public/
│   ├── images/
│   ├── fonts/
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── app/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── sections/
│   │   ├── animations/
│   │   ├── three/
│   │   └── ui/
│   ├── hooks/
│   ├── lib/
│   ├── providers/
│   ├── styles/
│   ├── types/
│   ├── utils/
│   └── data/
├── .eslintrc.json / eslint.config.mjs
├── .prettierrc
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## `src/app/` — Routes (App Router)

Only route-level files live here: `page.tsx`, `layout.tsx`, `loading.tsx`, `not-found.tsx`,
`metadata` exports, and route groups. No business logic or animation implementation
directly in a `page.tsx` beyond composing section components.

```
src/app/
├── layout.tsx              # root layout: fonts, providers, cursor, nav, footer
├── page.tsx                # Home
├── globals.css             # Tailwind directives + CSS variables only
├── services/
│   └── page.tsx            # Services page
├── contact/
│   └── page.tsx            # Contact page
├── robots.ts                # or public/robots.txt
└── sitemap.ts
```

Rule: a `page.tsx` should read like a table of contents —
`<Hero /> <ServicesOverview /> <FeaturedWork /> ...` — with all real implementation
delegated to `components/sections`.

---

## `src/components/`

### `common/`
Small, generic, cross-cutting building blocks not tied to a single section:
`Container`, `SectionHeading`, `Logo`, `SocialIcons`, `Divider`.

### `layout/`
Structural chrome shared across every page: `Navbar`, `MobileMenu`, `Footer`,
`PageTransition`, `Loader`.

### `sections/`
One folder per page section, each self-contained and reusable across pages where it
makes sense (e.g. `ContactPreview` on Home vs. the full form on `Contact`):

```
components/sections/
├── Hero/
│   ├── Hero.tsx
│   └── index.ts
├── ServicesOverview/
├── FeaturedWork/
├── Process/
├── WhyChooseUs/
├── Statistics/
├── CtaSection/
├── ContactPreview/
└── ContactForm/
```

Each section folder contains only that section's `.tsx` file(s) plus an `index.ts`
barrel export. Section-specific sub-components (e.g. a `ProcessStep`) live alongside
in the same folder, not in `ui/`.

### `animations/`
Reusable animation *wrapper* components — not one-off tweens, but composable primitives
used across many sections:

```
components/animations/
├── RevealOnScroll.tsx     # wraps children, applies fade/slide + ScrollTrigger
├── SplitTextReveal.tsx
├── MaskReveal.tsx
├── ParallaxLayer.tsx
└── MagneticWrapper.tsx
```

Sections compose these instead of writing raw `gsap.from(...)` inline whenever a
pattern repeats across 2+ sections.

### `three/`
All React Three Fiber scenes and their sub-pieces:

```
components/three/
├── HeroScene.tsx
├── FloatingGeometry.tsx
├── SceneLighting.tsx
└── CanvasWrapper.tsx       # handles dynamic import + fallback + visibility pausing
```

### `ui/`
Presentational, highly reusable primitives with no section-specific knowledge:
`Button`, `Card`, `Input`, `TextArea`, `Badge`, `Cursor`.

---

## `src/hooks/`

One hook per file, named to match `.claude/requirement.md`'s custom hooks list:

```
src/hooks/
├── useSmoothScroll.ts
├── useCursor.ts
├── useMousePosition.ts
├── useParallax.ts
├── useScrollDirection.ts
├── useScrollProgress.ts
├── useMagnetic.ts
├── useRevealAnimation.ts
├── useGsapContext.ts
└── useWindowSize.ts
```

Hooks are pure and framework-generic where possible (no direct DOM section coupling) so
they're reusable across sections/pages.

---

## `src/lib/`

Third-party client setup/config that isn't a hook or a pure util: GSAP plugin
registration, Zod schemas, `lenis` instance config helpers.

```
src/lib/
├── gsap.ts        # registerPlugin calls, shared eases/durations config
├── validations/
│   └── contactSchema.ts
└── fonts.ts
```

## `src/providers/`

React context providers wrapped around the app in `app/layout.tsx`:

```
src/providers/
├── SmoothScrollProvider.tsx
├── CursorProvider.tsx
└── Providers.tsx     # composes all providers into one export
```

## `src/styles/`

Anything beyond Tailwind's own config that's genuinely global: custom `@font-face`,
CSS custom properties for the design system (colors, easing tokens), `@keyframes` used
by Tailwind's `animate-*` utilities.

## `src/types/`

Shared TypeScript types/interfaces, grouped by domain:

```
src/types/
├── navigation.ts
├── service.ts
├── testimonial.ts
└── contact.ts
```

Component-local prop types stay next to the component; only cross-cutting/domain types
live here.

## `src/utils/`

Pure, framework-agnostic helper functions: `cn.ts` (classnames merge), `formatNumber.ts`,
`clamp.ts`, `mapRange.ts`. No React, no DOM APIs beyond what's passed in as arguments.

## `src/data/`

All dummy content as typed exports — this is the single source of truth components read
from. **No hardcoded copy inside a component.**

```
src/data/
├── navigation.ts
├── services.ts
├── testimonials.ts
├── statistics.ts
├── process.ts
├── footer.ts
└── seo.ts
```

Each file exports a typed const, typed against `src/types/`, e.g.:

```ts
// src/data/services.ts
import type { Service } from '@/types/service';

export const services: Service[] = [
  { id: 'brand', title: 'Brand Strategy', description: '...', icon: 'Sparkles' },
  // ...
];
```

---

## `public/`

- `images/` — placeholder imagery (optimized, using `next/image`-compatible formats)
- `fonts/` — self-hosted font files if not using `next/font`
- `robots.txt`, and/or `sitemap.xml` if not generated via the Metadata API route handlers

---

## Naming Conventions

- Components: `PascalCase.tsx`, one component per file, folder-per-section for anything
  with sub-parts.
- Hooks: `camelCase.ts`, always prefixed `use`.
- Data/util/lib files: `camelCase.ts`.
- Types/interfaces: `PascalCase`, file name matches the primary exported type in
  lowercase (`service.ts` exports `Service`).
- Barrel `index.ts` files are used inside `sections/*` and `ui/` folders only, to keep
  import paths short (`import { Hero } from '@/components/sections/Hero'`).

## Import Aliases

Use the `@/` alias (configured in `tsconfig.json`) for all `src/` imports — no deep
relative `../../../` chains.
