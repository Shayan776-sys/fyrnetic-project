# CODING_STANDARDS.md

Coding, styling, accessibility, and SEO standards for the Fantasy.co-inspired website.
Applies to all code under `src/`.

---

## TypeScript

- `strict: true` in `tsconfig.json` — no loosening it to unblock a feature.
- No `any`. Use `unknown` + narrowing, or a proper generic/union type.
- Every component's props are an explicit `interface`/`type`, exported if the component
  is reusable outside its own file:

```tsx
interface CardProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  href?: string;
  className?: string;
}

export function Card({ title, description, icon: Icon, href, className }: CardProps) {
  // ...
}
```

- Prefer `type` for unions/utility compositions, `interface` for object shapes/props —
  stay consistent within a file.
- No non-null assertions (`!`) except where a library's own types force it (document why
  inline if so).
- Data files are always typed against `src/types/` — never `any[]` or inferred loose
  object literals for content that flows into props.

---

## Component Rules

- **Fully reusable:** a section component receives its content via props/data imports,
  never assumes a specific page. `<ServicesOverview services={services} />` not a
  component that imports `services` data directly *unless* it's a top-level page-section
  composed once in `app/`.
- **No duplicated code:** if the same JSX/logic shape appears twice, extract it —
  a `Card`, a `SectionHeading`, a `RevealOnScroll` wrapper, etc. See
  `.claude/PROJECT_STRUCTURE.md` for where extracted pieces belong.
- **Small components:** if a component file exceeds roughly 150–200 lines or mixes more
  than one visual concern, split it.
- **Client vs. Server components:** default to Server Components. Add `'use client'`
  only where state, effects, refs, or browser APIs (GSAP, Three.js, event listeners) are
  required — keep the boundary as low in the tree as possible so data-fetching/layout
  stays server-rendered.
- **Props over context** for one-off configuration; reserve React Context
  (`src/providers/`) for genuinely cross-cutting concerns (smooth scroll, cursor state).
- Every exported component gets a default-free named export (`export function Hero()`),
  not `export default`, for consistent refactor-safe imports — except `app/*` route
  files, which Next.js requires as default exports.

---

## Styling Rules (Tailwind)

- **Tailwind utility classes only.** No inline `style={{ }}` (except where a truly
  dynamic runtime value is unavoidable, e.g. a GSAP-driven transform — and even then,
  GSAP should set it imperatively via `gsap.set`/`.to`, not React `style`).
- No ad hoc CSS files per component. Global tokens/keyframes live in
  `src/styles/globals.css` and `tailwind.config.ts` only.
- Use the `cn()` utility (`clsx` + `tailwind-merge`) for any conditional className logic:

```ts
// src/utils/cn.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

- Spacing, color, and type scale come from `tailwind.config.ts` theme tokens — don't use
  arbitrary values (`w-[137px]`) unless there's genuinely no scale value that fits;
  prefer extending the theme over sprinkling arbitrary values.
- Mobile-first: base classes target mobile, then layer `sm:`/`md:`/`lg:`/`xl:` up —
  never design desktop-first and cram mobile overrides in afterward.
- Co-locate responsive variants on the same element rather than separate mobile/desktop
  component trees.

---

## Hooks & State

- One responsibility per hook (see the list in `.claude/PROJECT_STRUCTURE.md`). A hook
  that both tracks scroll position and manages cursor state should be split.
- Every hook that subscribes to a browser event, `ResizeObserver`, `IntersectionObserver`,
  or creates a GSAP context/ScrollTrigger **must** return a cleanup function and be
  called inside `useEffect`/`useLayoutEffect`.
- Avoid unnecessary re-renders: animation-driving state (mouse position, scroll offset)
  should update refs/imperative GSAP calls directly rather than triggering React
  re-renders on every frame. Only use `useState` for values that actually need to
  re-render JSX (e.g. a mobile menu's open/closed boolean, a form's submitted state).

---

## Forms (Contact Page)

- Schema-first validation with Zod, wired through `react-hook-form`'s `zodResolver`:

```ts
// src/lib/validations/contactSchema.ts
import { z } from 'zod';

export const contactSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().optional(),
  message: z.string().min(10, 'Message should be at least 10 characters'),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
```

- On submit: no network call — simulate a brief pending state, then transition the form
  to a success state (per `.claude/requirement.md`: "dummy success message"). Never fake
  a fetch to a real endpoint; keep this explicitly client-only.
- Animated labels are driven by field focus/filled state (Tailwind `peer` classes or a
  small GSAP timeline), not a separate form library.

---

## Accessibility

- Semantic HTML first: `<nav>`, `<main>`, `<section>`, `<footer>`, `<button>` vs. `<a>`
  used correctly (navigation vs. action).
- Every interactive element is reachable and operable via keyboard; custom components
  (magnetic buttons, custom cursor targets) must not remove native focusability.
- Visible focus states on every focusable element — never `outline-none` without a
  replacement focus ring.
- Meaningful `aria-label`s on icon-only buttons (social icons, mobile menu toggle,
  scroll indicator).
- All animations respect `prefers-reduced-motion` (see `.claude/ANIMATION_GUIDE.md` §1)
  — this is a hard requirement, not a nice-to-have, for every GSAP/Framer Motion/Three.js
  effect.
- Form fields have associated `<label>`s (visually animated is fine, but programmatically
  linked via `htmlFor`/`id`), and errors are announced (`aria-describedby`,
  `aria-invalid`).

---

## SEO

- Use the Next.js Metadata API (`export const metadata` / `generateMetadata`) per route
  — no manual `<head>` manipulation.
- Every page defines: `title`, `description`, canonical `alternates.canonical`, Open
  Graph (`openGraph.title/description/images`), and Twitter Card metadata.
- Centralize shared/default SEO values in `src/data/seo.ts`, per-page overrides compose
  on top of the default.
- Provide `robots.ts` and `sitemap.ts` (or static `robots.txt`/`sitemap.xml` in
  `public/`) covering all three routes.
- Use `next/image` for every image (placeholder or otherwise) for automatic optimization
  and correct `alt` text — never a bare `<img>` for content images.

---

## Performance

- Dynamic-import (`next/dynamic`, `ssr: false`) any Three.js canvas and any
  animation-heavy component not needed for first paint.
- Lazy-load below-the-fold sections' heavy assets; keep the Hero's critical path lean.
- No animation logic runs during SSR — guard with `'use client'` + effects, never
  compute GSAP/Three.js state at module scope.
- Images: correctly sized `next/image` with explicit `width`/`height` or `fill` +
  container, `priority` only on the hero image.
- Re-run `ScrollTrigger.refresh()` once after web fonts/images finish loading, not on a
  timer/poll.

---

## Linting & Formatting

- ESLint + Prettier are the source of truth for style — do not hand-format against them.
  Run lint/format before considering a change complete.
- No disabled lint rules inline (`eslint-disable`) without a one-line comment explaining
  why, scoped to the single line/block, never a whole file.
- Imports ordered: external packages, then `@/` aliases, then relative — enforced via
  ESLint's import ordering rule if configured.

---

## Git / File Hygiene

- No commented-out code committed.
- No `console.log` left in committed code (fine transiently while developing).
- Dummy data changes and component changes are logically separated in commits where
  practical (data additions vs. structural component changes).
