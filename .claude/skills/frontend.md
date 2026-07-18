---
name: frontend
description: Frontend development skill for the Fantasy.co-inspired premium marketing website — Next.js 15, GSAP, Three.js, Lenis. Use for any work building pages, sections, components, animations, or hooks in this project.
---

# Frontend Skill — Fantasy.co Inspired Website

This skill governs how frontend code is written for this project. It summarizes the
project's intent and points to the detailed reference docs. Read the linked docs before
implementing anything non-trivial.

## Reference Docs

- [PROJECT_STRUCTURE.md](../PROJECT_STRUCTURE.md) — folder layout, where new files go, naming conventions
- [ANIMATION_GUIDE.md](../ANIMATION_GUIDE.md) — GSAP/ScrollTrigger/Three.js/Lenis/cursor patterns and code recipes
- [CODING_STANDARDS.md](../CODING_STANDARDS.md) — TypeScript, component, styling, accessibility, and SEO rules

## What This Project Is

A premium, animation-heavy marketing site inspired by the layout, scroll experience, and
interaction quality of `fantasy.co/services`, built with **dummy content and placeholder
assets only**. There is no backend, no auth, no CMS, no database.

Pages: **Home**, **Services**, **Contact** (frontend-only, dummy success state on submit).

## Core Tech Stack

| Concern | Tool |
|---|---|
| Framework | Next.js 15 (App Router), TypeScript |
| Styling | Tailwind CSS only — no inline styles, no CSS-in-JS |
| Scroll animation | GSAP + ScrollTrigger |
| Smooth scroll | Lenis, synced to GSAP's ticker |
| 3D | Three.js via React Three Fiber + Drei |
| Fallback motion | Framer Motion, only where GSAP genuinely doesn't fit |
| Icons | Lucide React |
| Forms | React Hook Form + Zod |
| Tooling | ESLint, Prettier |

## Explicitly Out of Scope

Never implement: authentication, sign in/up, forgot password, dashboards, admin panels,
user accounts, real API integration, a database, a CMS, payments, a blog, search,
notifications, chat, or user profiles. If a request implies one of these, flag it back to
the user rather than building it — a "premium website" ask does not imply auth.

## Working Principles

1. **GSAP is primary.** Reach for Framer Motion only when GSAP has no clean answer
   (e.g. simple React-state-driven micro UI transitions). Never mix both for the same
   element.
2. **Every section animates on scroll entry.** No section should appear "static" — see
   ANIMATION_GUIDE.md for which animation type fits which section.
3. **Data is never hardcoded in components.** All copy/content lives in `src/data/*.ts`
   and is imported. Swapping dummy content for real content later should never require
   touching a component.
4. **Components are small, typed, and reusable.** Prefer composing small components
   (Card, Button, SectionHeading) over large monolithic section files.
5. **Clean up every GSAP context/ScrollTrigger** on unmount — see the `useGsapContext`
   pattern in ANIMATION_GUIDE.md. Uncleaned ScrollTriggers are the most common source of
   jank and memory leaks in this kind of site.
6. **Respect `prefers-reduced-motion`.** Every animation hook should degrade to an
   instant/simple state when reduced motion is requested.
7. **60fps is the bar.** Prefer `transform`/`opacity` animations, avoid animating layout
   properties, and keep the Three.js scene subtle and cheap (see ANIMATION_GUIDE.md).

## Checklist Before Marking a Section/Page Done

- [ ] Content pulled from `src/data/`, not inlined
- [ ] Responsive at mobile / tablet / laptop / desktop
- [ ] Has at least one meaningful scroll-triggered animation
- [ ] Keyboard-navigable, visible focus states, semantic HTML
- [ ] No inline styles; Tailwind utility classes only
- [ ] GSAP timelines/ScrollTriggers cleaned up in a `useGsapContext`/`useLayoutEffect` return
- [ ] Reduced-motion fallback verified
