# Andrew's Digital Field Journal

A personal portfolio website built as a premium, tactile "Digital Field Journal" — treating the browser as a curated artifact of a journey through software engineering.

## The Concept

This isn't a standard portfolio template. The site uses the metaphor of trip planning and field exploration to present projects, skills, and contact information. Visitors navigate a topographic map, flip through logbook entries, and "establish signal" to get in touch.

**Creative North Star**: *The Modern Archivist* — balancing high-precision engineering with the romantic, wandering spirit of a traveler.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Animations | Framer Motion |
| Calendar | Cal.com (Google Calendar sync) |
| Content | MDX |
| Email | Resend |
| Deployment | Vercel |

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

The dev server runs at `http://localhost:3000`.

### Environment Variables

Create a `.env.local` file at the project root:

```env
RESEND_API_KEY=re_xxx
CONTACT_RECIPIENT_EMAIL=your@email.com
NEXT_PUBLIC_CAL_LINK=your-cal-username/event-type
```

## Project Structure

```
src/
├── app/                    # Pages and API routes (App Router)
│   ├── page.tsx           # Home
│   ├── logbook/           # Interactive project map
│   ├── signal/            # Contact + calendar booking
│   └── api/contact/       # Contact form endpoint
├── components/
│   ├── layout/            # Nav, footer, page transitions
│   ├── design-system/     # Reusable atoms (Button, Card, PinnedNote)
│   ├── home/              # Home page components
│   ├── logbook/           # Map, pins, project panel
│   └── signal/            # Calendar embed, contact form
├── data/                  # Typed static data (projects, nav config)
├── content/projects/      # MDX case study files
├── hooks/                 # Custom React hooks
└── lib/                   # Utilities (fonts, MDX helpers)
```

## Documentation

| Document | Description |
|----------|-------------|
| [Architecture Decisions](docs/architecture.md) | All technical decisions with rationale and alternatives considered |
| [Development Plan](docs/dev.md) | MVP stories, acceptance criteria, and implementation phases |
| [Design System](docs/mockups/atlas_ink/DESIGN.md) | Colors, typography, spacing, component rules |
| [Mockups](docs/mockups/) | Visual references and Tailwind HTML implementations for each page |

## Adding a New Project

1. Add an entry to `src/data/projects.ts` with title, slug, map position, tech stack, etc.
2. A pin automatically appears on the Logbook map.
3. Optionally create `src/content/projects/[slug].mdx` for a full case study page.

## Design Principles

- **No traditional borders** — structure through tonal shifts and spacing
- **Analog animations** — deliberate, weighted transitions; no bounce
- **Asymmetric layouts** — 5 and 7 column grids, intentional offsets
- **Paper textures** — dot patterns, torn edges, vellum overlays
- **Minimal radius** — 2px default for a "stamped" look

## License

Private — all rights reserved.
