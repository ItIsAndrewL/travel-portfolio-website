# Architecture Decisions — Andrew's Digital Field Journal

## Overview

This document records all architectural decisions made for the personal portfolio website. The site uses a "Digital Field Journal" metaphor — treating the browser as a premium, tactile field journal that documents Andrew's career as a journey.

---

## 1. Framework: Next.js 15 (App Router)

**Decision**: Next.js with App Router, TypeScript, and the `src/` directory convention.

**Rationale**:
- Best React ecosystem for interactive canvas/map work (richer library selection than Svelte/Angular)
- First-class MDX support for content pages
- Built-in API routes for the contact form (serverless, no separate backend)
- Vercel deployment is zero-config
- Professionally valuable — React/Next.js is the most in-demand meta-framework
- Andrew has prior React experience and wants to stay active on it (primary experience is Vue)

**Alternatives considered**:
- SvelteKit — simpler DX, but smaller ecosystem for interactive map components
- Angular — familiar to Andrew, but heavier ceremony for creative/interactive work, weakest MDX story

---

## 2. Styling: Tailwind CSS 4

**Decision**: Tailwind CSS v4 with custom design tokens defined in `globals.css` via `@theme` blocks.

**Rationale**:
- Mockups were already built with Tailwind utility classes — direct translation
- v4 uses CSS-native theme configuration (no separate `tailwind.config.ts` needed)
- Utility-first approach matches the rapid iteration needed for creative layouts
- Custom token set (40+ colors) maps directly from the mockup's Material Design 3 palette

**Design system enforcement**:
- Full color token hierarchy (surface-container-lowest through -highest)
- "No-Line Rule" — borders are forbidden; use tonal shifts, negative space, organic masks
- Non-standard grids (5-col, 7-col) to avoid "bootstrap template" feel
- Minimal border-radius (2px default — "stamped" aesthetic)
- Custom utilities: `paper-texture`, `coordinate-grid`, `vellum`, `stamp-shadow`, `passport-gradient`

---

## 3. Interactive Map: Custom SVG (No Mapping Library)

**Decision**: The Logbook page map is a stylized topo SVG with percentage-positioned CSS pins. No Leaflet, Mapbox, or other mapping library.

**Rationale**:
- The map is illustrative/artistic, not geographic — it's a background decoration with clickable pins
- Eliminates a heavy dependency (Leaflet ~40KB, Mapbox GL JS ~230KB)
- Full design control — pins styled exactly to the design system
- Pin positions stored as CSS percentages in project data, trivially maintainable

**Implementation**:
- Topo SVG as background image (grayscale, low opacity, blend mode)
- Paper-texture dot overlay on top
- `MapPin` components absolutely positioned via `top`/`left` percentages from `projects.ts`
- Click interaction via React state (`useMapInteraction` hook)
- Right panel animates content swap on pin selection (Framer Motion)

**Mobile**: Stacked layout — map at reduced height, panel slides up from bottom.

---

## 4. Content Management: MDX Files in Repo

**Decision**: Project metadata in `src/data/projects.ts` (typed TypeScript array). Rich case study content in `src/content/projects/*.mdx` with custom component support.

**Rationale**:
- "Easy to add new content" goal met by: add an entry to `projects.ts` → pin appears on map
- MDX allows mixing Markdown prose with custom React components per project page
- Version-controlled — no external CMS dependency
- `next-mdx-remote` enables dynamic slug-based rendering from content directory

**Alternatives considered**:
- Headless CMS (Sanity, Contentful) — too heavy for a personal site; adds external dependency
- JSON/YAML data files — lacks the rich formatting MDX provides for case studies

**Adding a new project**:
1. Add entry to `src/data/projects.ts` (title, slug, map position, tech stack, etc.)
2. Pin automatically appears on Logbook map
3. Optionally create `src/content/projects/[slug].mdx` for a full "Departure Day" case study page

---

## 5. Animations: Framer Motion

**Decision**: Framer Motion as the primary animation library. CSS transitions for simple hover states. GSAP reserved for post-MVP complex scroll sequences.

**Rationale**:
- De facto standard for React page transitions and layout animations
- Supports `AnimatePresence` for route change animations
- `whileInView` for scroll-triggered reveals without scroll event listeners
- `layoutId` for shared element transitions (pin → panel)
- Analog easing curve: `[0.25, 0.1, 0.25, 1.0]` — no bounce, deliberate/weighted feel

**Animation rules (from design system)**:
- Animations must feel "analog" — slow fades, subtle slides
- No bouncy or "techy" easings
- Path-drawing animations reserved for post-MVP (would use GSAP)

---

## 6. Calendar Booking: Cal.com Embed

**Decision**: Cal.com with `@calcom/embed-react` inline embed, synced with Andrew's personal Google Calendar.

**Rationale**:
- Open-source and self-hostable if needed later
- React embed component that can be themed (brand color → navy)
- Free tier is generous for personal use
- Direct Google Calendar sync — shows real availability
- More customizable styling than Calendly
- Less complex than building custom Google Calendar API integration (OAuth, free/busy queries, event creation)

**Fallback**: If inline embed styling clashes with the field journal aesthetic, switch to Cal.com popup/modal mode triggered by the "Secure Slot" button.

---

## 7. Contact Form: Next.js API Route + Resend

**Decision**: `POST /api/contact` serverless function with Zod validation and Resend for email delivery.

**Rationale**:
- No separate backend needed — Next.js API routes are serverless functions on Vercel
- Resend has a generous free tier (100 emails/day) and simple API
- Zod provides runtime type safety for form input
- Anti-spam via honeypot field + IP-based rate limiting (5/hour) — no CAPTCHA to preserve premium UX

**Environment variables**: `RESEND_API_KEY`, `CONTACT_RECIPIENT_EMAIL`

---

## 8. Deployment: Vercel

**Decision**: Deploy on Vercel.

**Rationale**:
- Zero-config for Next.js projects
- Serverless functions automatically deployed for API routes
- Generous free tier for personal projects
- Automatic preview deployments on PR branches
- Edge network for fast global delivery
- Built-in analytics available

---

## 9. Fonts: Self-Hosted via next/font

**Decision**: Three font families loaded via `next/font/google` for automatic optimization.

| Font | Role | Usage |
|------|------|-------|
| Space Grotesk | Headlines, labels | `font-headline`, `font-label` |
| Manrope | Body text, titles | `font-body` |
| Courier Prime | Annotations, mono | `font-mono` — typewriter/field notes feel |

**Rationale**:
- `next/font` eliminates CLS (Cumulative Layout Shift) by inlining font declarations
- Self-hosted at build time — no external requests to Google Fonts at runtime
- CSS variables (`--font-space-grotesk`, etc.) allow Tailwind integration

---

## 10. State Management: React State Only

**Decision**: No state management library (Zustand, Redux, Jotai, etc.). Use React `useState`/`useReducer` and URL parameters.

**Rationale**:
- The app has minimal shared state — primary interactive state is "which map pin is selected"
- URL parameters can encode selected project for shareable deep links
- Custom hooks (`useMapInteraction`, `useContactForm`) encapsulate component-level state
- Adding a library adds bundle weight and complexity for no benefit at this scale

---

## 11. Project Structure

```
personal-website/
├── docs/                       # Architecture docs, mockups, dev stories
├── public/
│   ├── textures/              # SVG textures (paper-grain, torn-edge, grid)
│   ├── map/                   # Topo background SVG
│   └── images/projects/       # Project thumbnails
├── src/
│   ├── app/                   # Next.js App Router pages + API routes
│   ├── components/
│   │   ├── layout/            # TopNavBar, Footer, PageTransition
│   │   ├── design-system/     # Button, Card, PinnedNote, SectionHeading
│   │   ├── home/              # Page-specific components
│   │   ├── logbook/
│   │   ├── signal/
│   │   └── mdx/              # Custom MDX rendering components
│   ├── content/projects/      # MDX case study files
│   ├── data/                  # Static typed data (projects, nav, social links)
│   ├── hooks/                 # Custom React hooks
│   ├── lib/                   # Utilities (fonts, mdx helpers, contact logic)
│   └── styles/               # (globals.css lives in app/ per Next.js convention)
└── CLAUDE.md                  # Persistent AI context
```

---

## 12. Post-MVP Architecture Accommodation

The architecture supports future pages without refactoring:

| Future Page | How it's supported |
|-------------|-------------------|
| Archive | Filters/sorts same `projects.ts` data |
| Departure Day (case studies) | `projects/[slug]/page.tsx` + MDX in `content/` |
| The Logistics | New route, composes from existing design-system components |
| The Idea Lab | New route, same pattern |

MDX infrastructure, custom components, and the content pipeline are built into the foundation even though MVP only uses `projects.ts` for map pin data.
