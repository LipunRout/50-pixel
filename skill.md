---
description: Build and maintain the 50Pixel photographer portfolio
  website using Next.js, TypeScript, SCSS, Framer Motion, GSAP, and
  Lucide React. Use this skill for UI implementation, page creation,
  styling, animations, responsive behavior, and project architecture.
name: 50pixel-portfolio
---

# 50Pixel Project Skill

## 1. Project Overview

**Project name:** 50Pixel\
**Project ID:** `50pixel`\
**Purpose:** A premium, futuristic photography portfolio for a
photographer/client. The website should showcase photographic work,
establish a strong creative identity, explain services, and make it easy
for visitors to get in touch.

Treat the supplied futuristic robot/visor reference images as visual
inspiration, not as photography portfolio content. They establish a
direction built around glossy reflective surfaces, cinematic lighting,
deep black backgrounds, chrome details, and restrained neon accents.

The photography must remain the main attraction. Do not let decorative
effects, animation, or interface elements compete with the client's
actual work.

## 2. Technology Stack

Use the following stack unless the project owner explicitly changes it:

-   **Next.js App Router** for routing and application structure.
-   **React + TypeScript** for components and type safety.
-   **SCSS / SCSS Modules** for styling.
-   **Framer Motion** for component-level transitions and interaction.
-   **GSAP** for advanced timelines, scroll-driven animation, and
    complex sequences.
-   **@gsap/react** for integrating GSAP safely with React.
-   **Lucide React** for interface icons.
-   **Next/Image** for optimized image rendering where appropriate.

Do not add another animation, styling, or icon library without a clear
requirement.

## 3. Design Direction

### Overall visual language

Create a high-end editorial photography experience with a futuristic
creative-studio atmosphere.

Core characteristics:

-   Dark, cinematic, minimal interface.
-   Strong typography and intentional whitespace.
-   Large photographic compositions.
-   Editorial grids and asymmetric layouts.
-   Subtle chrome, glass, glow, and reflective details.
-   Smooth, purposeful transitions.
-   Clear navigation and readable content.
-   Responsive layouts designed for mobile first and enhanced for larger
    screens.

### Suggested color tokens

Use SCSS variables rather than scattering color literals throughout
components.

``` scss
$color-bg: #050505;
$color-surface: #111111;
$color-surface-elevated: #191919;
$color-text: #f5f5f5;
$color-muted: #929292;
$color-border: rgba(255, 255, 255, 0.14);
$color-accent-red: #ff174f;
$color-accent-cyan: #00d9ff;
```

The palette is a starting point, not a requirement to use every accent
in every section. Keep the interface predominantly dark and neutral. Use
red or cyan sparingly for emphasis and interactive states. Preserve the
natural colors of client photographs.

### Typography

Preferred direction:

-   **Space Grotesk** for display headings, navigation, and prominent
    interface text.
-   **DM Mono** for small labels, metadata, category names, and
    technical details.

Use `next/font/google` when suitable, or locally hosted fonts if
supplied. Establish a consistent type scale and fluid heading sizes.
Avoid using too many font weights or styles.

## 4. Information Architecture

Expected routes:

-   `/` --- Homepage with hero, selected work, introduction, services
    preview, and contact call-to-action.
-   `/portfolio` --- Complete portfolio with category filtering and
    image viewing.
-   `/about` --- Photographer introduction, approach, background, and
    selected details.
-   `/services` --- Photography services and package/inquiry
    information.
-   `/contact` --- Contact information and inquiry form or contact
    links.

Do not invent client biography, achievements, testimonials, pricing,
contact details, or social handles. Use clearly marked temporary content
only when real information has not yet been supplied.

## 5. Project Structure

Follow the existing project structure. The intended organization is:

``` text
public/
  images/
    hero/
    portfolio/
    portraits/
    fashion/
    events/
    about/
  videos/
  fonts/
  icons/

src/
  app/
    layout.tsx
    page.tsx
    globals.scss
    loading.tsx
    not-found.tsx
    about/page.tsx
    portfolio/page.tsx
    services/page.tsx
    contact/page.tsx

  components/
    layout/
      Navbar/
      Footer/
      Preloader/
    sections/
      Hero/
      Marquee/
      FeaturedWork/
      AboutPreview/
      Services/
      ContactCTA/
    portfolio/
      PortfolioGrid/
      PortfolioCard/
      CategoryFilter/
      ImageLightbox/
    ui/
      CustomCursor/
      MagneticButton/
      ImageReveal/
      SectionHeading/

  animations/
    gsap/
    motion/

  hooks/
  data/
  lib/
  styles/
```

Each reusable visual component should generally have its own folder
containing its TSX file and SCSS Module. Keep route-specific composition
in `app/` and reusable interface elements in `components/`.

## 6. Component and Code Conventions

-   Use functional React components and TypeScript.
-   Prefer named exports for reusable components unless the existing
    project convention differs.
-   Define explicit prop types or interfaces.
-   Keep components focused and reasonably small.
-   Keep content/data separate from presentation when it improves
    maintainability.
-   Use semantic HTML: `header`, `nav`, `main`, `section`, `article`,
    and `footer`.
-   Use descriptive component, variable, and file names.
-   Avoid `any`; use proper types or `unknown` with narrowing.
-   Avoid unnecessary dependencies and abstractions.
-   Do not create a component for a one-line element unless reuse or
    clarity justifies it.
-   Keep server components as the default in the Next.js App Router.
-   Add `"use client"` only to components that need state, effects,
    browser interaction, Framer Motion, or GSAP.
-   Do not convert an entire route to a client component just because
    one child needs animation.

## 7. SCSS Rules

-   Use SCSS Modules for component-specific styles.
-   Keep global resets, CSS variables, base typography, and global
    defaults in `src/app/globals.scss`.
-   Keep shared design tokens and mixins in `src/styles/`.
-   Use meaningful class names.
-   Avoid deeply nested selectors.
-   Avoid `!important` unless there is a documented reason.
-   Prefer `clamp()` for fluid typography and spacing.
-   Include hover, focus-visible, active, and disabled states where
    relevant.
-   Design for small screens first, then enhance at tablet and desktop
    breakpoints.
-   Respect `prefers-reduced-motion`.

Example:

``` scss
@use "@/styles/variables" as *;

.section {
  padding: clamp(4rem, 9vw, 9rem) clamp(1.25rem, 5vw, 5rem);
  background: $color-bg;
  color: $color-text;

  &__title {
    font-size: clamp(2.75rem, 8vw, 8rem);
    line-height: 0.95;
    letter-spacing: -0.06em;
  }
}
```

If the project uses a different SCSS module naming convention, follow
the established convention consistently.

## 8. Animation Rules

Use animation to support storytelling and navigation, not as decoration
for every element.

### Framer Motion

Use Framer Motion for:

-   Small component entrances.
-   Menu open/close transitions.
-   Hover and tap interactions.
-   Modal and lightbox transitions.
-   Page-level transitions when they do not interfere with navigation or
    accessibility.

Keep reusable variants in `src/animations/motion/variants.ts` and
transitions in `src/animations/motion/transitions.ts`.

### GSAP

Use GSAP for:

-   Complex hero timelines.
-   ScrollTrigger-based reveals.
-   Pinned or horizontal portfolio sequences when appropriate.
-   Coordinated image and typography motion.
-   More complex sequencing that is awkward to express with component
    transitions.

Use `useGSAP` from `@gsap/react` where appropriate. Scope animations to
component refs and ensure cleanup/reversion on unmount. Register GSAP
plugins deliberately. Avoid duplicate ScrollTriggers and animations that
continue after a component is removed.

### Motion quality

-   Prefer smooth, restrained easing over excessive bounce.
-   Avoid long delays that make the site feel slow.
-   Avoid animating large numbers of elements simultaneously.
-   Do not animate layout properties unnecessarily when transforms or
    opacity will work.
-   Avoid scroll hijacking.
-   Ensure content remains usable if animation does not run.
-   Respect reduced-motion preferences.
-   Keep mobile animation lighter when performance requires it.

## 9. Photography and Media Rules

Photography is the primary content.

-   Use the actual client-provided images whenever available.
-   Do not replace client work with generated or stock images without
    approval.
-   Do not stretch images or distort their aspect ratios.
-   Choose `object-fit` and focal positioning intentionally.
-   Use descriptive alt text for meaningful images; use empty alt text
    for purely decorative images.
-   Use Next.js image optimization and sensible responsive sizes.
-   Avoid loading every portfolio image at once.
-   Lazy-load below-the-fold media where appropriate.
-   Use high-quality hero imagery without causing avoidable layout
    shifts.
-   Keep image captions, titles, dates, and categories accurate.
-   Build the gallery so categories and image data can be updated
    without rewriting layout components.

Suggested portfolio categories may include Portraits, Fashion, Events,
Editorial, and Commercial, but confirm the photographer's actual
specialties before presenting them as final categories.

## 10. Interaction and Accessibility

-   Navigation must work with keyboard and touch.
-   Use visible focus states.
-   Provide accessible labels for icon-only buttons.
-   Use buttons for actions and links for navigation.
-   Ensure text/background contrast is readable.
-   Do not rely on color alone to communicate state.
-   Make galleries and lightboxes keyboard accessible, including Escape
    to close and sensible focus behavior.
-   Prevent background scrolling when a modal is open, and restore it
    when closed.
-   Avoid custom cursors on touch devices; never make the cursor effect
    necessary for understanding an interaction.
-   Forms must have labels, validation feedback, and clear success/error
    states.
-   Keep tap targets comfortable on mobile.

## 11. Performance and SEO

-   Use Next.js metadata for page titles and descriptions.
-   Add meaningful Open Graph metadata when content is available.
-   Use semantic headings in a logical order.
-   Avoid unnecessary client-side JavaScript.
-   Optimize image dimensions and formats.
-   Avoid loading heavy video backgrounds on mobile unless there is a
    clear benefit.
-   Prevent layout shifts by reserving image/video space.
-   Dynamically load heavy interactive modules when appropriate.
-   Avoid unnecessary re-renders and expensive scroll handlers.
-   Test on a real mobile viewport and a slower network profile.
-   Keep the website usable when animations are disabled.

## 12. Development Workflow

Before implementing a feature:

1.  Inspect the existing files and understand the current conventions.
2.  Confirm which route or component owns the requested behavior.
3.  Reuse existing components, tokens, hooks, and animation utilities.
4.  Check whether the required photography and content are available.
5.  Implement the smallest complete solution.
6.  Test the desktop and mobile layouts.
7.  Check keyboard behavior and reduced-motion behavior for interactive
    features.
8.  Run lint and production build checks when practical.
9.  Summarize files changed and any missing client content.

Do not overwrite working project files blindly. Preserve existing
content and conventions unless the task explicitly asks for a refactor.

## 13. Useful Commands

``` bash
# Start development server
npm run dev

# Run ESLint
npm run lint

# Create production build
npm run build

# Start production server
npm run start

# Install dependencies
npm install

# Install project animation/styling dependencies
npm install sass framer-motion gsap @gsap/react lucide-react
```

Use only scripts that exist in `package.json`. If a script is missing,
inspect the package configuration before suggesting it.

## 14. Definition of Done

A feature is ready when:

-   It matches the 50Pixel visual direction.
-   It uses the established project architecture and TypeScript
    conventions.
-   It works at mobile, tablet, and desktop widths.
-   It does not introduce console errors or broken navigation.
-   Animations clean up correctly and do not block interaction.
-   Images have appropriate sizing, loading behavior, and alt text.
-   Interactive elements are keyboard accessible.
-   Reduced-motion preferences are respected.
-   Lint/build checks pass, or any existing unrelated failures are
    clearly identified.
-   No unverified client facts or placeholder content are presented as
    real.

## 15. Product Principle

**The work is the hero.**

50Pixel should feel like a premium creative portfolio, not a technology
demo. Use futuristic visual details to create a memorable identity, but
keep the photographer's images, story, and services at the center of the
experience.
