---
name: Hero centering and Lenis
overview: Refactor the hero logo to be always centered in its own viewport-sized container (removing start/travel positioning), fix the scroll-down arrow, and add Lenis smooth scrolling.
todos:
  - id: config-cleanup
    content: Remove hero.start and hero.travel from ParallaxConfig type and parallaxConfig object in config/parallax.ts
    status: completed
  - id: hero-restructure
    content: Move hero logo + scroll cue outside scene content div, into their own viewport-centered container inside the sticky div
    status: completed
  - id: scroll-arrow-fix
    content: Make scroll cue a clickable button that smooth-scrolls past the parallax section
    status: completed
  - id: install-lenis
    content: Install lenis package
    status: completed
  - id: smooth-scroll-provider
    content: Create SmoothScrollProvider component with Lenis instance and context
    status: completed
  - id: integrate-layout
    content: Add SmoothScrollProvider to app/layout.tsx and Lenis CSS to globals.css
    status: completed
  - id: verify
    content: "Test in browser: hero centered, scroll arrow works, smooth scrolling active"
    status: completed
isProject: false
---

# Refactor Hero Centering, Scroll Arrow, and Add Lenis Smooth Scroll

## 1. Simplify hero positioning — always centered

Currently the hero logo uses `hero.start` and `hero.travel` per-breakpoint maps to offset its vertical position via `useTransform`. This is over-engineered when the goal is simply "centered in the viewport."

**Change:** Remove `hero.start`, `hero.travel` from config type and values. The hero logo container will be a `position: absolute; inset: 0` div inside the sticky viewport (not inside the parallax stage), using `flex items-center justify-center` for centering. The logo still fades out (`heroOpacity`) and rises slightly (`heroRiseY`) on scroll, but no longer needs a parallax Y offset.

### Config changes in [config/parallax.ts](config/parallax.ts)

- Remove `start: Record<BreakpointKey, number>` and `travel: Record<BreakpointKey, number>` from the `hero` type and object.

### Renderer changes in [components/parallax-hero.tsx](components/parallax-hero.tsx)

- Remove `heroScrollY` calculation entirely.
- Move the hero logo `motion.div` **outside** the scene content `motion.div` but still **inside** the sticky viewport container, so it is always centered relative to the visible viewport window (not relative to the stage).
- Move the scroll cue into the same container (next to the hero), positioned `absolute bottom-8 left-1/2 -translate-x-1/2`.

## 2. Fix scroll-down arrow

The current scroll cue is a purely decorative element that doesn't scroll. It also uses `animate-scroll-cue` which references a `pulse` keyframe that only scales/fades a line.

**Change:**
- Wrap the scroll cue in a `<button>` (accessible, clickable).
- On click, smooth-scroll to the element immediately after the parallax section (using `document.getElementById('parallax-section')` to find the section, then `nextElementSibling.scrollIntoView()`). With Lenis active, this will use Lenis' `scrollTo` for smooth behavior.
- Keep the visual style (text "Scroll" + animated line), but ensure it uses the `pointer-events-auto` override since the parent has `pointer-events-none`.

## 3. Add Lenis smooth scrolling

Install `lenis` (the modern package, formerly `@studio-freight/lenis`) and integrate it at the app level.

### Install

```bash
npm install lenis
```

### New file: [components/smooth-scroll.tsx](components/smooth-scroll.tsx)

A `"use client"` component that:
1. Creates a Lenis instance on mount.
2. Hooks it into framer-motion via `lenis.on('scroll', ScrollTrigger.update)` — actually, since we use framer-motion's `useScroll` (not GSAP ScrollTrigger), Lenis will just work natively: framer-motion reads native `scrollY` which Lenis manipulates via `transform`.
3. Runs `lenis.raf()` in a `requestAnimationFrame` loop.
4. Exposes the Lenis instance via React context so the scroll-cue button can call `lenis.scrollTo(target)`.
5. Cleans up on unmount.

### Integration in [app/layout.tsx](app/layout.tsx)

Wrap `{children}` with `<SmoothScrollProvider>`.

### Lenis CSS in [app/globals.css](app/globals.css)

Add the required `html.lenis` styles:

```css
html.lenis, html.lenis body {
  height: auto;
}
.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}
```

## Restructured sticky viewport layout

```
<section>                          // sectionH tall, scrollable
  <div.sticky>                     // vpH tall, overflow hidden
    <AnimatePresence> spinner />    // loading
    <motion.div>                   // scene fade-in wrapper
      <div.parallax-stage>         // stage (stageW x stageH), centered
        <Layer /> ...              // parallax layers
      </div>
      <div.vignette />             // radial gradient overlay
    </motion.div>

    // NEW: hero + scroll cue container — inside sticky, outside stage
    <motion.div.hero-overlay>      // absolute inset-0, flex center, fades
      <motion.div>                 // rises slightly on scroll
        <img logo />
      </motion.div>
    </motion.div>

    <motion.div.scroll-cue>        // absolute bottom-8, center
      <button onClick={scrollDown}>
        Scroll / animated line
      </button>
    </motion.div>
  </div.sticky>
</section>
```
