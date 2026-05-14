# Andrew's Digital Field Journal — Project Context

## About the Developer
- Andrew Lockard — Full Stack Software Engineer
- Primary experience: Vue (1 year exclusive), prior Angular experience, some React
- This project is intentionally using Next.js/React to stay active on other frameworks
- Wants architecture that makes it easy to add new content/projects

## Project Overview
A personal portfolio website with the art style and flow of a trip-planning experience. The site treats the browser as a premium, tactile "Digital Field Journal" — passport navy, sandy beige, gold accents, asymmetric layouts, paper textures, analog animations.

### Creative North Star: "The Modern Archivist"
Balances high-precision engineering with the romantic, wandering spirit of a traveler. We are not building a website; we are curating a digital artifact of a journey.

## Tech Stack
- **Framework**: Next.js 15 (App Router, TypeScript)
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion (analog feel — no bounce, deliberate transitions)
- **Calendar**: Cal.com embed (`@calcom/embed-react`) synced with personal Google Calendar
- **Content**: MDX via `next-mdx-remote` (flexible per-project layouts)
- **Contact**: Next.js API route + Resend (Zod validation, honeypot anti-spam)
- **Deploy**: Vercel
- **Fonts**: Space Grotesk (headlines), Manrope (body), Courier Prime (annotations/mono)

## Site Structure (Pages)
| Page | Route | Metaphor | Status |
|------|-------|----------|--------|
| Home | `/` | Field Journal cover | MVP |
| Logbook | `/logbook` | Topo map with pins | MVP |
| Signal | `/signal` | "Establishing Signal" — contact + calendar | MVP |
| Archive | `/archive` | Quick View inventory index | Post-MVP |
| Departure Day | `/projects/[slug]` | Project case study | Post-MVP |
| The Logistics | `/logistics` | Technical Inventory | Post-MVP |
| The Idea Lab | `/idea-lab` | Planning notebook | Post-MVP |

## Design System Rules
- **No traditional borders** — use tonal shifts, negative space, organic edge masks
- **Non-standard grids** — 5 or 7 column (never 12-col bootstrap)
- **Minimal border-radius** — 2px default ("stamped" look)
- **Surface hierarchy**: background → surface → surface-container-low → surface-container → surface-container-high → surface-container-highest
- **Animation easing**: `[0.25, 0.1, 0.25, 1.0]` — analog, weighted, no bounce
- **Colors**: Navy primary (#002446), Beige surface (#faf9f5), Gold secondary (#735c00)
- See `mockups/atlas_ink/DESIGN.md` for full design system specification

## Key Architecture Decisions
- **Map is custom SVG** — no Leaflet/Mapbox. Topo background + percentage-positioned pins
- **No state management library** — React state + URL params suffice
- **No CMS** — MDX files in repo, project metadata in `src/data/projects.ts`
- **Adding a project**: add entry to `projects.ts` → pin appears on map. Optionally create `.mdx` for case study

## Mockups Reference
All mockups live in `docs/mockups/` folder. Each has a `screen.png` (visual) and `code.html` (Tailwind implementation reference with exact color tokens and component structure).

## Commands
```bash
# Dev server (once initialized)
npm run dev

# Build
npm run build
```
