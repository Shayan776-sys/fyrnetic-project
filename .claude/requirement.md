# REQUIREMENTS.md

# Fantasy.co Services Inspired Website

## Project Overview

Build a premium, animation-heavy website inspired by the design, layout, scrolling experience, and interactions of:

https://fantasy.co

The objective is to recreate the same overall user experience, animation quality, responsiveness, and visual feel while using **dummy content and placeholder assets**. No authentication, backend, or CMS is required.

---

# Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- GSAP
- GSAP ScrollTrigger
- Three.js
- React Three Fiber
- Drei
- Lenis Smooth Scroll
- Framer Motion (only where GSAP is not suitable)
- Lucide React
- React Hook Form
- Zod
- ESLint
- Prettier

---

# Project Goal

Develop a premium frontend website that closely matches the reference site's:

- Layout structure
- Visual hierarchy
- Section spacing
- Typography scale
- Responsive behavior
- Scroll experience
- Hover interactions
- Motion design
- Loading animations
- Cursor interactions
- Transition quality
- Performance

The website should feel as polished and smooth as the reference while using placeholder content.

---

# Pages

## Home

Contains all homepage sections inspired by the reference website.

---

## Services

Dedicated Services page matching the same visual style and interaction quality.

---

## Contact

Single Contact page similar in structure and experience to the reference.

Frontend only.

No backend integration.

Display a dummy success message after form submission.

---

# Features NOT Included

The following features should NOT be implemented:

- Authentication
- Sign In
- Sign Up
- Forgot Password
- Dashboard
- Admin Panel
- User Accounts
- API Integration
- Database
- CMS
- Payment Gateway
- Blog
- Search
- Notifications
- Chat
- User Profile

---

# Navigation

Responsive navigation.

Requirements:

- Transparent on page load
- Blur background while scrolling
- Animated navigation links
- Smooth hover effects
- Active page indicator
- Mobile navigation
- Animated mobile menu
- Smooth open/close transitions

---

# Hero Section

Fullscreen hero.

Include:

- Large animated heading
- Animated subtitle
- CTA button
- Scroll indicator
- Background animation
- GSAP reveal animations
- Character stagger animation
- Three.js interactive background

---

# Sections

Create reusable sections inspired by the reference.

Examples:

- Hero
- Services
- Featured Work
- Process
- Why Choose Us
- Statistics
- CTA
- Contact Preview
- Footer

All sections should be reusable.

---

# Cards

Cards should include:

- Hover animation
- Scale animation
- Image reveal
- Text reveal
- Border animation
- Glow effect
- Mouse interaction
- GSAP timeline

---

# Contact Page

Fields:

- Full Name
- Email Address
- Company
- Message

Features:

- Validation
- Animated labels
- Animated button
- Success state
- Responsive layout
- GSAP reveal animations

No backend required.

---

# Footer

Include:

- Logo placeholder
- Navigation links
- Contact information
- Social icons
- Copyright
- Reveal animation

---

# Animations

Use GSAP as the primary animation library.

Implement:

- ScrollTrigger
- Fade In
- Fade Up
- Fade Down
- Scale
- Rotation
- Blur Reveal
- Clip Path Reveal
- Mask Reveal
- Split Text Animation
- Character Animation
- Word Animation
- Stagger Animation
- Image Reveal
- Pin Sections
- Horizontal Scroll (where appropriate)
- Timeline Animations
- Hover Animations
- Magnetic Buttons
- Smooth Page Entrance
- Section Exit Animations

Every section should have meaningful animations.

---

# Three.js

Use React Three Fiber.

Include subtle premium effects such as:

- Floating geometry
- Mouse interaction
- Lighting
- Camera movement
- Smooth animation loop
- Performance optimization

Avoid heavy scenes that reduce FPS.

---

# Smooth Scrolling

Use Lenis.

Requirements:

- Smooth scrolling
- Scroll synchronization with GSAP
- High performance
- Desktop and mobile support

---

# Cursor

Custom animated cursor.

Features:

- Smooth follow
- Hover expansion
- Cursor text
- Blend mode
- Magnetic interaction
- Interactive scaling

---

# Typography

Responsive typography.

Requirements:

- Large headings
- Smooth scaling
- Animated line reveals
- Character animations
- Consistent spacing

---

# Background Effects

Use subtle premium effects.

Examples:

- Animated gradients
- Noise texture
- Blur overlays
- Floating lights
- Soft shadows

---

# Responsive Design

Support:

- Desktop
- Laptop
- Tablet
- Mobile

Every animation should work correctly on all screen sizes.

---

# Performance

Requirements:

- 60 FPS animations
- Lazy loading
- Dynamic imports
- Code splitting
- Optimized images
- Minimal re-renders
- Clean GSAP cleanup
- Fast Lighthouse score

---

# Folder Structure

src/

├── app/

├── components/

│   ├── common/

│   ├── layout/

│   ├── sections/

│   ├── animations/

│   ├── three/

│   └── ui/

├── hooks/

├── lib/

├── providers/

├── styles/

├── types/

├── utils/

├── data/

└── public/

---

# Custom Hooks

Create reusable hooks.

Examples:

- useSmoothScroll
- useCursor
- useMousePosition
- useParallax
- useScrollDirection
- useScrollProgress
- useMagnetic
- useRevealAnimation
- useGsapContext
- useWindowSize

---

# Data

Use dummy JSON data.

Store inside:

src/data/

Example:

- services.ts
- testimonials.ts
- navigation.ts
- footer.ts
- statistics.ts

No hardcoded data inside components.

---

# Component Rules

- Fully reusable
- Strict TypeScript
- No duplicated code
- Small reusable components
- Proper props typing
- Clean architecture
- Easy to maintain
- Easy to replace dummy data

---

# Styling Rules

- Tailwind CSS only
- No inline styles
- Responsive utility classes
- Consistent spacing
- Clean design system
- Reusable utility classes

---

# Accessibility

- Semantic HTML
- Keyboard navigation
- Focus states
- ARIA labels
- Reduced motion support

---

# SEO

- Metadata API
- Open Graph
- Twitter Cards
- robots.txt
- sitemap.xml

---

# Deliverables

The final website should provide:

- Premium modern UI
- Smooth scrolling
- Premium animations
- Three.js interactive elements
- Fully responsive layout
- Reusable components
- Reusable hooks
- Clean TypeScript architecture
- Dummy content
- Contact page
- Production-ready code
- Optimized performance
- Easy future scalability

---

# Final Notes

- Use placeholder text, images, icons, and branding throughout the project.
- Do not implement authentication, backend, database, or CMS.
- Focus entirely on delivering a polished frontend experience with smooth interactions, high-quality animations, and a maintainable codebase.