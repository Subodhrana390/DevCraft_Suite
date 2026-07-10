# DevCraft — UI Design Document

---

## Design Brief

**Product:** DevCraft — Web, Mobile & AI Agent Development Platform
**Audience:** Startups, technical and non-technical founders, enterprises, SaaS companies
**Page's single job:** Convert qualified visitors into project inquiry submissions and booked consultations
**Aesthetic risk:** Use code-as-texture — monospaced terminal fragments rendered as ambient background elements, blurring the line between the product's tooling and its visual identity

---

## Design Plan

### Philosophy

DevCraft is not an agency portfolio. It's an operating system for software delivery. The design should feel like something engineers built *for* engineers — precise, no wasted motion, technically honest. Every visual decision reinforces that the people behind this platform actually know how to build software.

We avoid: gradients over hero photography, the "startup blue + white" default, scattered icon grids with thin labels, and animated counters that scream "Webflow template."

---

## Token System

### Color Palette

```
--ink:          #1A273A   Background base — deep space navy (matched exactly to ../assets/Logo.png background)
--surface:      #223247   Card and panel background
--border:       #2F4158   Subtle dividers
--muted:        #4B607B   Placeholder, disabled, secondary
--body:         #A0B2C6   Body text — readable but not loud
--primary:      #F1F4FA   Headings, primary text — cool white
--accent:       #1A73E8   Vibrant tech blue (matched to ../assets/Logo.png) — used sparingly for CTAs and active states
--accent-dim:   #163666   Accent at low opacity for hover states and glows
--signal:       #00D4C8   Cyan/Teal (matched to ../assets/Logo.png) — used only for status indicators (milestone complete, live, online)
--warning:      #F5A623   Gold/Flame (matched to ../assets/Logo.png) — invoices pending, deadlines
--code-dim:     #263851   Code block / terminal background
```

**Why this palette:** The ink-and-electric-blue pairing reads as precision tooling, not marketing. The cool bias across all tones (ink leans blue, not warm-black) is coherent and unusual — warm-cream palettes dominate AI/dev agency sites. The teal signal color is reserved for real state changes only, making its appearance meaningful.

---

### Typography

```
Display:   "Geist" (or fallback: "Space Grotesk"), 900 weight
           — Geometric, wide apertures, confident without aggression
           Sizes: 72px / 56px / 40px
           Tracking: -0.03em on large display, -0.01em on section headers

Body:      "Inter", 400 / 500 weight
           — Universal legibility, stays quiet behind the display face
           Sizes: 16px base, 14px captions, 13px labels

Mono:      "JetBrains Mono", 400 weight
           — Terminal fragments, code callouts, service tags
           Sizes: 12px–13px, line-height 1.8
```

**Type scale:**
```
--text-xs:   12px / 1.5
--text-sm:   14px / 1.57
--text-base: 16px / 1.6
--text-lg:   20px / 1.4
--text-xl:   28px / 1.3
--text-2xl:  40px / 1.2
--text-3xl:  56px / 1.1
--text-hero: 72px / 1.0   letter-spacing: -0.03em
```

---

### Layout Concept

12-column grid with 24px gutters. Max content width: 1280px. Section padding: 120px vertical (desktop), 64px (mobile).

Cards use 1px border (`--border`) with no drop shadows — structure through tone, not elevation. Radius: 8px on cards, 6px on buttons, 0px on dividers and rule lines.

---

### Signature Element

**The ambient terminal layer.** Behind the hero section and key CTAs, a subtle full-bleed layer renders slowly scrolling lines of actual relevant code — stack imports, agent config snippets, LangGraph node definitions — in `--code-dim` at 18% opacity. This makes the background itself a proof of work: you can read it, and it's real. No stock code, no lorem ipsum syntax.

---

## Screen-by-Screen Design

---

## 1. Landing Page

### 1.1 Navigation Bar

```
┌──────────────────────────────────────────────────────────────┐
│  ◈ DevCraft          Services  Portfolio  Blog         [Book a Call →] │
└──────────────────────────────────────────────────────────────┘
```

- Background: `--ink` with 1px bottom border `--border`, sticky
- Logo: `◈` monospaced glyph + "DevCraft" in Geist 600, `--primary`
- Nav links: Inter 14px, `--body`, transitions to `--primary` on hover
- CTA: Solid `--accent` button, "Book a Call →", 36px height, 6px radius
- Scrolled state: backdrop-filter blur(12px) + subtle transparency

---

### 1.2 Hero Section

```
┌──────────────────────────────────────────────────────────────┐
│                 [ambient code layer — 18% opacity]           │
│                                                              │
│  ┌─────────────────────────────────┐                         │
│  │ eyebrow: JetBrains Mono 12px   │                         │
│  │ // WEB · MOBILE · AI · RAG     │                         │
│  │                                │                         │
│  │ Build software that            │                         │
│  │ runs your business.            │                         │
│  │                                │                         │
│  │ [body 20px, --body]            │                         │
│  │ We design and deploy web apps, │                         │
│  │ mobile products, and AI agents │                         │
│  │ that are production-ready.     │                         │
│  │                                │                         │
│  │ [Start your project →] [See work] │                      │
│  └─────────────────────────────────┘                         │
│                                                              │
│  ┌── Live stack indicators ──────────────────────────┐       │
│  │ ● Next.js  ● React Native  ● LangGraph  ● Claude │       │
│  └────────────────────────────────────────────────────┘      │
└──────────────────────────────────────────────────────────────┘
```

**Headline:** Geist 900, 72px, `--primary`, two-line max
**Eyebrow:** `// WEB · MOBILE · AI · RAG` in JetBrains Mono 12px, `--accent`
**Body:** Inter 20px, `--body`, max-width 520px
**Primary CTA:** `--accent` filled button, "Start your project →"
**Secondary CTA:** Ghost button, "See work", `--border` outline
**Stack indicators:** Small pill badges with `●` signal dot in `--signal`, tech names in Mono 12px
**Ambient code layer:** Scrolls vertically at 12px/s, JS/Python/YAML fragments, 18% opacity

---

### 1.3 Services Section

```
┌──────────────────────────────────────────────────────────────┐
│  Section eyebrow: // SERVICES                                │
│  What we build                                               │
│                                                              │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌────────────┐ │
│  │ [icon]     │  │ [icon]     │  │ [icon]     │  │ [icon]     │ │
│  │ Web Apps   │  │ Mobile     │  │ AI Agents  │  │ RAG        │ │
│  │            │  │            │  │            │  │ Solutions  │ │
│  │ desc 14px  │  │ desc 14px  │  │ desc 14px  │  │ desc 14px  │ │
│  │            │  │            │  │            │  │            │ │
│  │ Next.js    │  │ React      │  │ LangGraph  │  │ LangChain  │ │
│  │ TypeScript │  │ Native     │  │ CrewAI     │  │ Pinecone   │ │
│  │ PostgreSQL │  │ Flutter    │  │ Claude     │  │ Qdrant     │ │
│  │            │  │            │  │            │  │            │ │
│  │ [Explore →]│  │ [Explore →]│  │ [Explore →]│  │ [Explore →]│ │
│  └────────────┘  └────────────┘  └────────────┘  └────────────┘ │
└──────────────────────────────────────────────────────────────┘
```

- 4-column grid (2-col on tablet, 1-col on mobile)
- Cards: `--surface` bg, 1px `--border`, 8px radius, 32px padding
- Icon: 40×40px, thin-stroke SVG in `--accent`
- Service name: Geist 700 20px, `--primary`
- Description: Inter 14px, `--body`
- Tech tags: JetBrains Mono 11px, `--muted`, comma-separated inline
- Hover: border transitions to `--accent` at 40% opacity, 180ms ease

---

### 1.4 Portfolio Highlights

```
┌──────────────────────────────────────────────────────────────┐
│  // PORTFOLIO                                                │
│  Shipped products                                            │
│                                                              │
│  ┌──────────────────────────┐  ┌──────────────────────────┐  │
│  │ [project screenshot]     │  │ [project screenshot]     │  │
│  │                          │  │                          │  │
│  │ SaaS Platform            │  │ AI Support Agent         │  │
│  │ Fintech · Next.js        │  │ E-Commerce · LangGraph   │  │
│  └──────────────────────────┘  └──────────────────────────┘  │
│                                                              │
│               [View all case studies →]                      │
└──────────────────────────────────────────────────────────────┘
```

- 2-column masonry grid
- Screenshots use 4:3 aspect ratio, object-fit cover, 8px radius
- Tag line: Mono 12px industry + tech, `--muted`
- Hover: scale(1.02) transform, 200ms ease — no overlay, no text reveal
- "View all" link: Inter 14px, `--accent`, underline on hover

---

### 1.5 Consultation CTA Band

```
┌──────────────────────────────────────────────────────────────┐
│  ┌──────────────────────────────────────────────────────┐    │
│  │                                                      │    │
│  │  Have a project in mind?                             │    │
│  │  Let's scope it in 30 minutes.                       │    │
│  │                                                      │    │
│  │  [Book a free consultation →]                        │    │
│  │                                                      │    │
│  └──────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────┘
```

- Full-width band, `--surface` bg, 1px top/bottom `--border`
- Headline: Geist 700 40px `--primary`, left-aligned
- Subtext: Inter 18px `--body`
- CTA: Large `--accent` filled button, height 48px
- No illustrations, no gradient wash — the whitespace is the emphasis

---

### 1.6 Testimonials

```
┌──────────────────────────────────────────────────────────────┐
│  // CLIENT VOICE                                             │
│  Results from the field                                      │
│                                                              │
│  ┌────────────────────┐  ┌────────────────────┐              │
│  │ "They delivered a  │  │ "The AI agent cut  │              │
│  │  production app    │  │  our support load  │              │
│  │  in 8 weeks."      │  │  by 60%."          │              │
│  │                    │  │                    │              │
│  │  ── Founder, SaaS  │  │  ── Head of Ops,   │              │
│  │     Company        │  │     E-Commerce     │              │
│  └────────────────────┘  └────────────────────┘              │
└──────────────────────────────────────────────────────────────┘
```

- Quote text: Geist 400 italic 22px, `--primary`
- Attribution: Inter 13px `--muted`, em-dash prefix
- No star ratings, no avatars — quotes stand alone

---

## 2. Client Dashboard

### 2.1 Dashboard Shell

```
┌───────────────┬─────────────────────────────────────────────┐
│               │  Top bar: page title + user avatar          │
│  Sidebar      ├─────────────────────────────────────────────┤
│               │                                             │
│  ◈ DevCraft   │  [Main content area]                        │
│               │                                             │
│  Overview     │                                             │
│  Projects     │                                             │
│  Proposals    │                                             │
│  Messages     │                                             │
│  Invoices     │                                             │
│  Settings     │                                             │
│               │                                             │
│  [Profile]    │                                             │
└───────────────┴─────────────────────────────────────────────┘
```

- Sidebar: `--surface` bg, 240px wide, 1px right border `--border`
- Nav items: Inter 14px `--body`, 8px radius hover, `--accent` active left indicator (2px)
- Top bar: 64px height, `--ink` bg, 1px bottom border
- Content bg: `--ink`

---

### 2.2 Overview Page (Home)

```
┌─────────────────────────────────────────────────────────────┐
│  Good morning, Arjun                                        │
│  Here's where things stand.                                 │
│                                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ Active   │  │ Pending  │  │ Next     │  │ Invoices │   │
│  │ Projects │  │ Proposals│  │ Milestone│  │ Due      │   │
│  │    3     │  │    1     │  │ Jun 28   │  │  ₹0      │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Active Projects                                     │   │
│  │  ──────────────────────────────────────────────     │   │
│  │  SaaS Platform     ████████░░░░  68%   On track     │   │
│  │  Mobile App        ████░░░░░░░░  32%   In review    │   │
│  │  AI Support Agent  ██████████░░  85%   Finishing    │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

- Greeting: Geist 700 28px `--primary`
- Stat cards: `--surface`, 1px `--border`, 24px padding, number in Geist 700 36px `--primary`
- Progress bars: `--border` track, `--accent` fill, 4px height, 4px radius
- Status label: Mono 11px — "On track" `--signal`, "In review" `--warning`

---

### 2.3 Project Detail Page

```
┌─────────────────────────────────────────────────────────────┐
│  SaaS Platform                    ● Active                  │
│  Started: Mar 15, 2025 · Est. Delivery: Aug 30, 2025        │
│                                                             │
│  ┌──────────────────────┐  ┌────────────────────────────┐  │
│  │ Milestone Timeline   │  │ Latest Update              │  │
│  │                      │  │                            │  │
│  │ ✓ Discovery          │  │ Jun 14 — Backend API       │  │
│  │ ✓ Design             │  │ routes completed. Auth     │  │
│  │ ✓ Backend            │  │ layer integrated.          │  │
│  │ ● Frontend  [68%]    │  │                            │  │
│  │ ○ QA                 │  │ [View all updates]         │  │
│  │ ○ Deployment         │  └────────────────────────────┘  │
│  └──────────────────────┘                                   │
│                                                             │
│  ┌────────────────────────────────────────────────────┐     │
│  │ Deliverables                            [Download] │     │
│  │ ─────────────────────────────────────────────────  │     │
│  │ design-specs-v2.figma        Jun 10  ↓             │     │
│  │ api-docs.pdf                 Jun 12  ↓             │     │
│  └────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

- Milestone list: vertical timeline with connecting line `--border`, 2px
  - `✓` done: `--signal` filled circle
  - `●` active: `--accent` filled circle
  - `○` upcoming: `--border` open circle
- File list: Inter 14px, `--body`, hover row: `--surface`

---

### 2.4 Messaging Panel

```
┌───────────────────┬─────────────────────────────────────────┐
│ Conversations     │  SaaS Platform — Dev Team              │
│ ─────────────     │  ───────────────────────────────────    │
│ SaaS Platform  ●  │                                         │
│ Mobile App        │  [Jun 18, 2:41 PM]                      │
│                   │  Ramesh (Dev): Backend routes done.      │
│                   │  Auth middleware tested on staging.      │
│                   │                                         │
│                   │  [Jun 18, 3:10 PM]                      │
│                   │  You: When can we see the frontend?     │
│                   │                                         │
│                   │  ─────────────────────────────────────  │
│                   │  [Attach] [Message…            ] [Send] │
└───────────────────┴─────────────────────────────────────────┘
```

- Conversation list: 240px, `--surface`, 1px right border
- Active conversation: `--accent` left indicator
- Message bubbles: none — flat chat log, left-aligned, sender name in Mono 12px `--muted`
- Input: `--surface` bg, 1px `--border`, 8px radius, 48px height

---

### 2.5 Invoices Page

```
┌─────────────────────────────────────────────────────────────┐
│  Invoices                                                   │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ #  │ Date      │ Description          │ Amount │ Status│  │
│  │────┼───────────┼──────────────────────┼────────┼───────│  │
│  │ 01 │ Jun 01    │ Phase 1 — Backend     │ ₹80,000│ Paid  │  │
│  │ 02 │ Jun 15    │ Phase 2 — Frontend    │ ₹60,000│ Due   │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                             │
│  [Pay ₹60,000 →]   [Download PDF]                           │
└─────────────────────────────────────────────────────────────┘
```

- Table: `--surface` bg, 1px `--border` rows, no hover highlight
- Status badges: "Paid" `--signal` text, `--signal` at 10% bg; "Due" `--warning` text
- Pay CTA: `--accent` filled, prominent, only visible on unpaid rows

---

## 3. Admin Panel

### 3.1 Admin Overview

```
┌─────────────────────────────────────────────────────────────┐
│  Admin · Overview                   Last updated: just now  │
│                                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ Leads    │  │ Active   │  │ Revenue  │  │ Proposals│   │
│  │ This Mo  │  │ Projects │  │ (MTD)    │  │ Pending  │   │
│  │    24    │  │   11     │  │ ₹8.4L    │  │    5     │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│                                                             │
│  [AI Metrics tab]  [Project Metrics tab]  [Revenue tab]    │
│                                                             │
│  // AI METRICS                                              │
│  Agent requests today:  1,240                               │
│  Avg RAG latency:        1.8s                               │
│  Est. AI cost (month):  $92                                 │
└─────────────────────────────────────────────────────────────┘
```

- AI metrics section: `--code-dim` bg panel, Mono 13px for key-value pairs
- Tab underline indicator: `--accent`, 2px

---

## 4. Inquiry Form (Modal / Dedicated Page)

```
┌─────────────────────────────────────────────────────────────┐
│  Tell us about your project                                 │
│  ─────────────────────────────────────────────────────────  │
│                                                             │
│  Service type                                               │
│  [Web App]  [Mobile App]  [AI Agent]  [RAG Solution]        │
│                                                             │
│  Project description                                        │
│  [                                                    ]     │
│  [                                                    ]     │
│                                                             │
│  Budget range                                               │
│  [< ₹2L]  [₹2L–5L]  [₹5L–15L]  [₹15L+]                   │
│                                                             │
│  Timeline                                                   │
│  [< 1 month]  [1–3 months]  [3–6 months]  [6+ months]      │
│                                                             │
│  Attach files (optional)  [Browse files]                    │
│                                                             │
│  [Submit inquiry →]                                         │
└─────────────────────────────────────────────────────────────┘
```

- Option pills: `--surface` bg, 1px `--border`, selected: `--accent` border + `--accent-dim` bg
- Text area: `--surface` bg, 1px `--border`, 8px radius, 4-row min
- Labels: Inter 12px 500 `--muted` uppercase, 4px letter-spacing
- Submit: Full-width `--accent` button on mobile, fixed-width on desktop

---

## 5. Consultation Booking Page

```
┌─────────────────────────────────────────────────────────────┐
│  Book a 30-minute call                                      │
│  We'll scope your project, answer questions, and define     │
│  a clear next step. No sales pitch.                         │
│                                                             │
│  ┌────────────────────────┐  ┌──────────────────────────┐  │
│  │ [Calendar widget]      │  │ Jun 20, 2025             │  │
│  │                        │  │ ─────────────────────    │  │
│  │  June 2025             │  │ 10:00 AM IST             │  │
│  │  Mo Tu We Th Fr        │  │ 11:00 AM IST             │  │
│  │  16 17 18 19 [20]      │  │ 2:00 PM  IST  ←selected  │  │
│  │  23 24 25 26 27        │  │ 4:00 PM  IST             │  │
│  │                        │  │                          │  │
│  └────────────────────────┘  └──────────────────────────┘  │
│                                                             │
│  [Confirm booking →]                                        │
└─────────────────────────────────────────────────────────────┘
```

- Calendar: flat table, selected date: `--accent` filled circle
- Time slots: `--surface` pills, selected: `--accent` border, `--accent-dim` bg
- Confirm CTA: Large `--accent` button, full-width on mobile

---

## Motion Guidelines

| Element | Interaction | Easing | Duration |
|---|---|---|---|
| Nav links | hover color | ease | 120ms |
| Cards | hover border color | ease | 180ms |
| Service cards | hover border glow | ease-out | 200ms |
| Portfolio cards | hover scale(1.02) | ease-out | 200ms |
| Page transitions | fade + slide 8px up | ease-out | 240ms |
| Ambient code bg | auto-scroll | linear | continuous |
| Modal open | fade + scale 0.97→1 | ease-out | 180ms |
| Progress bars | fill on mount | ease-out | 600ms |

**Reduced motion:** All transforms and ambient animations are disabled. Color transitions remain.

---

## Responsive Behavior

| Breakpoint | Layout change |
|---|---|
| < 640px (mobile) | Single column, sidebar becomes bottom nav |
| 640–1024px (tablet) | 2-column service grid, sidebar collapses to icon rail |
| 1024–1280px (desktop) | Full layout, sidebar expanded |
| > 1280px | Max-width 1280px centered, ambient code layer full-bleed |

---

## Accessibility Baseline

- All interactive elements keyboard-focusable with visible 2px `--accent` focus ring
- Color contrast: all text on `--ink` or `--surface` meets WCAG AA (4.5:1+)
- `--signal` and `--warning` status indicators always paired with text label, never color-only
- ARIA roles on sidebar nav, project milestone list, file tables
- Input fields always have associated `<label>` elements

---

## Design Decisions Log

| Decision | Rationale |
|---|---|
| Near-black with blue cast instead of pure black | Avoids harsh contrast, more screen-friendly across OLED/LCD |
| No card drop shadows | Keeps the interface technical and flat — shadows read as "marketing site" |
| No numbered section markers (01/02) | Content is not a sequence; arbitrary ordering would mislead |
| Code fragments as ambient texture | Demonstrates real capability passively; unusual in this category |
| Teal (`--signal`) reserved only for status | Makes its appearance carry meaning; avoids decorative dilution |
| Flat chat log instead of bubble UI | Mirrors developer tooling (GitHub, Linear) — feels at home for technical buyers |
| "No sales pitch" copy on booking page | Addresses founder anxiety directly; builds trust through restraint |