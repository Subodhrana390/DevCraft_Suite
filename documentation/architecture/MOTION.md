# Motion Design System Token Reference (MOTION.md)

This document defines the animation guidelines for DevCraft. Animations are structured to communicate responsiveness, orient the user, and maintain a precision tool feel.

---

## 1. Motion Tokens

| Token Name | Property Animated | Trigger | Duration | Easing Curve (CSS / Cubic-Bezier) |
| :--- | :--- | :--- | :--- | :--- |
| **page-load-stagger** | `opacity`, `transform` | Page Mount | Stagger: 150ms | `cubic-bezier(0.25, 0.1, 0.25, 1)` |
| **hero-reveal** | `opacity`, `translateY` | Page Mount | 350ms | `cubic-bezier(0.25, 0.1, 0.25, 1)` |
| **ambient-fade** | `opacity` | Hero Load Completion | 1200ms | `linear` |
| **scroll-card-reveal**| `opacity`, `translateY` | Viewport Intersection | 320ms | `cubic-bezier(0.25, 0.1, 0.25, 1)` |
| **scroll-scale-reveal**| `opacity`, `scale` | Viewport Intersection | 280ms | `cubic-bezier(0.25, 0.1, 0.25, 1)` |
| **scroll-slide-reveal**| `opacity`, `translateX` | Viewport Intersection | 300ms | `cubic-bezier(0.25, 0.1, 0.25, 1)` |
| **nav-link-hover** | `color` | Hover | 120ms | `ease` |
| **card-border-hover** | `border-color`, `color` | Hover | 180ms | `ease` |
| **cta-hover** | `background-color` | Hover | 150ms | `ease` |
| **cta-active** | `scale` | Press | 80ms (in) / 120ms (out) | `ease-in-out` |
| **card-scale-hover** | `scale` | Hover | 200ms | `cubic-bezier(0.25, 0.1, 0.25, 1)` |
| **form-pill-select** | `border-color`, `bg` | Click | 120ms | `ease` |
| **button-press** | `scale` | Click | 100ms | `ease-in-out` |
| **progress-bar-fill** | `transform` (scaleX) | Mount | 600ms | `cubic-bezier(0.22, 1, 0.36, 1)` |
| **milestone-line** | `height` | Mount | 400ms | `cubic-bezier(0.25, 0.1, 0.25, 1)` |
| **sonar-pulse** | `box-shadow` | Continuous | 1200ms | `cubic-bezier(0.16, 1, 0.3, 1)` |
| **counter-count** | `innerText` | Mount | 800ms | `cubic-bezier(0.25, 0.1, 0.25, 1)` |
| **badge-pulse** | `scale` | Appearance | 160ms | `cubic-bezier(0.175, 0.885, 0.32, 1.275)` |
| **terminal-scroll-a** | `transform` (translateY)| Continuous | 35000ms | `linear` |
| **terminal-scroll-b** | `transform` (translateY)| Continuous | 50000ms | `linear` |
| **ambient-hover** | `opacity` | Hover (Desktop) | 400ms | `ease` |

---

## 2. Animation Guidelines

1. **No Spring Easings**: Bounces degrade technical credibility. Use smooth, mathematical deceleration curves.
2. **One-Shot Viewport Reveals**: Intersection animations must run once on scroll down; do not re-trigger them when the user scrolls back up.
3. **Reduced Motion**: All viewport transformations and looping translations must scale back to basic opacity fades or complete freeze-states when `prefers-reduced-motion` is active.
4. **Instant Errors**: Error, validation, and warning states must load in 0ms (instant render) without transitions.
5. **GPU Acceleration**: Always translate or scale elements rather than resizing height/width dimensions directly, utilizing `will-change` properties.
