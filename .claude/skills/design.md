# Fantasy

## Mission
Create implementation-ready, token-driven UI guidance for Fantasy that is optimized for consistency, accessibility, and fast delivery across documentation site.

## Brand
- Product/brand: Fantasy
- URL: https://fantasy.co/
- Audience: developers and technical teams
- Product surface: documentation site

## Style Foundations
- Visual style: minimal, utility-first, accessibility-prioritized
- Main font style: `font.family.primary=sans`, `font.family.stack=sans`, `font.size.base=20px`, `font.weight.base=400`, `font.lineHeight.base=28px`
- Typography scale: `font.size.xs=15px`, `font.size.sm=18px`, `font.size.md=20px`, `font.size.lg=50px`, `font.size.xl=140px`
- Color palette: `color.text.primary=#ffffff`, `color.surface.base=#000000`
- Spacing scale: `space.1=3px`, `space.2=5px`, `space.3=32px`, `space.4=54px`, `space.5=68px`, `space.6=454px`, `space.7=911px`, `space.8=1452.31px`
- Radius/shadow/motion tokens: `radius.xs=10px` | `motion.duration.instant=150ms`, `motion.duration.fast=300ms`, `motion.duration.normal=650ms`

## Accessibility
- Target: WCAG 2.2 AA
- Keyboard-first interactions required.
- Focus-visible rules required.
- Contrast constraints required.

## Writing Tone
Concise, confident, implementation-focused.

## Rules: Do
- Use semantic tokens, not raw hex values, in component guidance.
- Every component must define states for default, hover, focus-visible, active, disabled, loading, and error.
- Component behavior should specify responsive and edge-case handling.
- Interactive components must document keyboard, pointer, and touch behavior.
- Accessibility acceptance criteria must be testable in implementation.

## Rules: Don't
- Do not allow low-contrast text or hidden focus indicators.
- Do not introduce one-off spacing or typography exceptions.
- Do not use ambiguous labels or non-descriptive actions.
- Do not ship component guidance without explicit state rules.

## Guideline Authoring Workflow
1. Restate design intent in one sentence.
2. Define foundations and semantic tokens.
3. Define component anatomy, variants, interactions, and state behavior.
4. Add accessibility acceptance criteria with pass/fail checks.
5. Add anti-patterns, migration notes, and edge-case handling.
6. End with a QA checklist.

## Required Output Structure
- Context and goals.
- Design tokens and foundations.
- Component-level rules (anatomy, variants, states, responsive behavior).
- Accessibility requirements and testable acceptance criteria.
- Content and tone standards with examples.
- Anti-patterns and prohibited implementations.
- QA checklist.

## Component Rule Expectations
- Include keyboard, pointer, and touch behavior.
- Include spacing and typography token requirements.
- Include long-content, overflow, and empty-state handling.
- Include known page component density: buttons (10), links (5), cards (2), lists (2), navigation (1).

- Extraction diagnostics: Limited color diversity detected; color token inference confidence is low. Audience and product surface inference confidence is low; verify generated brand context.

## Quality Gates
- Every non-negotiable rule must use "must".
- Every recommendation should use "should".
- Every accessibility rule must be testable in implementation.
- Teams should prefer system consistency over local visual exceptions.
