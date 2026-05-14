---
name: Scene liveness CSS animations
overview: Add subtle CSS keyframe animations to specific parallax layers (tree sway, bird bobbing, boat rocking, sun/moon pulse) via layer-id-based CSS classes, requiring no config changes.
todos:
  - id: class-names
    content: Add layer.id-based CSS class to both Layer render branches in parallax-hero.tsx
    status: completed
  - id: inner-wrapper
    content: Add inner wrapper div for ambient animation to avoid transform conflict with framer-motion
    status: completed
  - id: keyframes
    content: Add @keyframes and per-layer animation rules in globals.css (sway, bob, rock, pulse, twinkle)
    status: completed
  - id: reduced-motion
    content: Add prefers-reduced-motion media query to disable ambient animations
    status: completed
  - id: verify
    content: Test in browser to verify animations look subtle and don't conflict with parallax scrolling
    status: completed
isProject: false
---

# Add Ambient CSS Animations to Parallax Scene

## Approach

Apply the layer's `id` as a CSS class on each `motion.div` (e.g. `parallax-layer--birds`), then define `@keyframes` animations in `globals.css` targeting those classes. No config schema changes needed.

## Animations

| Layer | Effect | CSS transform | Duration | Notes |
|---|---|---|---|---|

- **bg-trees-1 through bg-trees-4**: Gentle side-to-side sway. `translateX` oscillation of 1-3px, staggered durations (5-8s) and slight delays so they don't all move in sync. Closer trees sway more. `transform-origin: bottom center` so they pivot at the base.
- **birds**: Subtle vertical bobbing. `translateY` oscillation of 2-3px over ~3s.
- **boat**: Slow rocking rotation. `rotate` oscillation of +/-1.5deg over ~4s, `transform-origin: bottom center`.
- **sun**: Very slow, subtle scale pulse (1.0 to 1.03) over ~6s, simulating a gentle glow throb.
- **moon**: Same as sun but slower (~8s) and smaller amplitude (1.0 to 1.02).
- **stars**: Subtle opacity oscillation (1 to 0.7) over ~4s to simulate twinkling.
- **lake**: Not animated (would conflict with image filters).

All animations use `ease-in-out` and `infinite alternate` for smooth back-and-forth motion. All use `will-change: transform` (already present on `.parallax-layer`).

## File changes

### 1. [components/parallax-hero.tsx](components/parallax-hero.tsx)

In the `Layer` component, add `parallax-layer--${layer.id}` to the `className` on both render branches (image and mask):

```tsx
// image branch (~line 201)
className={`parallax-layer parallax-layer--image parallax-layer--${layer.id}`}

// mask branch (~line 235)
className={`parallax-layer parallax-layer--mask parallax-layer--${layer.id}`}
```

### 2. [app/globals.css](app/globals.css)

Add `@keyframes` and layer-specific animation rules after the existing `.parallax-layer` block:

```css
/* Tree sway — closer trees sway more, staggered timing */
@keyframes scene-sway {
  from { transform: translateX(0); }
  to   { transform: translateX(var(--sway-x)); }
}
.parallax-layer--bg-trees-4 { --sway-x: 1px; animation: scene-sway 8s ease-in-out infinite alternate; transform-origin: bottom center; }
.parallax-layer--bg-trees-3 { --sway-x: 1.5px; animation: scene-sway 7s ease-in-out infinite alternate; animation-delay: -2s; transform-origin: bottom center; }
.parallax-layer--bg-trees-2 { --sway-x: 2px; animation: scene-sway 6s ease-in-out infinite alternate; animation-delay: -4s; transform-origin: bottom center; }
.parallax-layer--bg-trees-1 { --sway-x: 2.5px; animation: scene-sway 5s ease-in-out infinite alternate; animation-delay: -1s; transform-origin: bottom center; }

/* Bird bobbing */
@keyframes scene-bob { ... translateY 2px }
/* Boat rocking */
@keyframes scene-rock { ... rotate +/-1.5deg }
/* Celestial pulse */
@keyframes scene-pulse { ... scale 1 -> 1.03 }
/* Star twinkle */
@keyframes scene-twinkle { ... opacity 1 -> 0.7 }
```

## Important notes

- Since `motion.div` already applies `transform` via inline `style` (for `x`/`y` parallax), CSS `animation` transforms applied to the **same element** would conflict. The fix: the CSS animations should use a **wrapper** approach or target the `<img>` / mask child. Alternatively, since framer-motion uses inline `translate()` and CSS animations would add their own `transform`, we may need to nest an inner element for the ambient animation. I'll verify this during implementation and use whichever approach avoids the conflict (likely wrapping the content in a `<span>` or `<div>` that carries the ambient animation class).

- All amplitudes are intentionally tiny — the goal is "barely perceptible but alive", not distracting.

- `prefers-reduced-motion: reduce` media query will disable all ambient animations for accessibility.
