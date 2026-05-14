# Development Plan — MVP Stories & Requirements

## MVP Scope

The MVP delivers 3 pages: **Home**, **Logbook**, and **Signal**. These represent the core portfolio experience — landing, project exploration, and contact/booking. Post-MVP pages (Archive, Departure Day, Logistics, Idea Lab) are architecturally supported but not built yet.

---

## Epic 1: Foundation & Design System

### Story 1.1: Project Scaffold
**As a** developer  
**I want** the Next.js project initialized with all dependencies and directory structure  
**So that** I can begin building components immediately

**Acceptance Criteria:**
- [x] Next.js 15 with App Router, TypeScript, Tailwind CSS 4
- [x] Directory structure matches architecture plan
- [x] All MVP and post-MVP route directories exist
- [x] Project builds successfully (`npm run build`)
- [x] Fonts configured (Space Grotesk, Manrope, Courier Prime)
- [x] Root layout applies font variables and background color

### Story 1.2: Design Token Integration
**As a** developer  
**I want** the full color palette and design tokens from the mockups available as Tailwind utilities  
**So that** components match the design system exactly

**Acceptance Criteria:**
- [x] All 40+ color tokens from mockup configs defined in `@theme` block
- [x] Custom utilities available: `paper-texture`, `coordinate-grid`, `vellum`, `stamp-shadow`, `passport-gradient`, `ghost-border`, `gold-underline`
- [x] Border-radius defaults set to 2px (stamped look)
- [ ] Font utilities work: `font-headline`, `font-body`, `font-mono`
- [ ] Verified in browser — background is beige (#faf9f5), text is dark (#1b1c1a)

### Story 1.3: Shared Layout Components
**As a** user  
**I want** consistent navigation and footer across all pages  
**So that** I can move between sections easily

**Acceptance Criteria:**
- [ ] `TopNavBar` — fixed, vellum backdrop-blur, site title (left), nav links (center), "Book a Call" CTA (right)
- [ ] Active page indicated by gold underline
- [ ] Mobile: nav links hidden, "Book a Call" remains visible
- [ ] `Footer` — dark navy background, Courier Prime font, copyright, social links
- [ ] `PageTransition` — Framer Motion fade + subtle upward slide between routes
- [ ] Analog easing applied (`[0.25, 0.1, 0.25, 1.0]`)

### Story 1.4: Design System Atoms
**As a** developer  
**I want** reusable design system components  
**So that** all pages share consistent interactive elements

**Acceptance Criteria:**
- [ ] `Button` — 3 variants: primary (navy, stamped), secondary (gold, highest-priority), tertiary (transparent + gold underline)
- [ ] `Card` — no borders, `surface-container-lowest` bg, spacing-based separation
- [ ] `PinnedNote` — slightly rotated card with tape element at top
- [ ] `SectionHeading` — Courier Prime, uppercase, tracking-widest, gold dash prefix
- [ ] `CoordinateLabel` — monospace lat/lng style decorative labels

---

## Epic 2: Home Page

### Story 2.1: Hero Section
**As a** visitor  
**I want** to see a compelling introduction when I land on the site  
**So that** I understand who Andrew is and what this site offers

**Acceptance Criteria:**
- [ ] Large headline: "Andrew Lockard" with name on two lines (first name normal weight, last name italic/script)
- [ ] Subtitle: "Full Stack Software Engineer & Digital Archivist"
- [ ] Tagline below: "crafting resilient systems at the intersection of precision and exploration"
- [ ] Two CTAs: "Begin the Journey" (primary) and "Archives" (secondary/tertiary)
- [ ] Floating metadata aside (taped card with edition/volume info) — rotated, positioned to the right
- [ ] Staggered reveal animation on page load (headline → subtitle → CTAs → aside)
- [ ] Passport gradient background on hero block

### Story 2.2: Navigation Card Grid
**As a** visitor  
**I want** to quickly see all sections of the site  
**So that** I can navigate to what interests me

**Acceptance Criteria:**
- [ ] 4-column grid below hero (responsive: 2-col on tablet, 1-col on mobile)
- [ ] Cards for: Home, Logbook, Archive, Signal
- [ ] Each card has: icon, title, brief description
- [ ] Gold line expands on hover (CSS transition)
- [ ] Cards link to their respective pages

### Story 2.3: Contact Teaser ("Dispatch a Message")
**As a** visitor  
**I want** quick access to contact information without navigating away  
**So that** I can reach Andrew immediately if interested

**Acceptance Criteria:**
- [ ] Full-width dark section (passport-gradient background)
- [ ] Heading: "Dispatch a Message to the Frontier."
- [ ] Social links: Email, LinkedIn, GitHub (icon + text)
- [ ] Decorative workspace photo on the right side
- [ ] Links to Signal page for full contact form

---

## Epic 3: Logbook Page (Interactive Map)

### Story 3.1: Project Data Layer
**As a** developer  
**I want** a typed data structure for projects  
**So that** the map and future pages can consume project information consistently

**Acceptance Criteria:**
- [ ] `src/data/projects.ts` exports typed `Project[]` array
- [ ] Each project has: slug, title, subtitle, description, mapPosition (top/left %), thumbnail, techStack, tags, date, status
- [ ] 3-5 sample projects populated with realistic data
- [ ] TypeScript interface exported for use across components

### Story 3.2: Topo Map Component
**As a** visitor  
**I want** to see a stylized topographic map with project markers  
**So that** I can explore projects visually

**Acceptance Criteria:**
- [ ] Full-height left panel (approximately 60% width on desktop)
- [ ] Topo SVG background (grayscale, low opacity)
- [ ] Paper-texture dot overlay
- [ ] Coordinate labels in corners (decorative)
- [ ] Responsive: full-width on mobile, reduced height

### Story 3.3: Interactive Map Pins
**As a** visitor  
**I want** to click pins on the map to learn about projects  
**So that** I can explore Andrew's work in an engaging way

**Acceptance Criteria:**
- [ ] `MapPin` components positioned via percentage-based CSS from project data
- [ ] Default state: gold fill with subtle pulse animation
- [ ] Hover: tooltip with project title appears
- [ ] Selected state: navy fill, ping animation
- [ ] Click updates `selectedProject` state
- [ ] Accessible: keyboard focusable, ARIA labels

### Story 3.4: Project Detail Panel
**As a** visitor  
**I want** to see project details when I click a pin  
**So that** I can understand each project without leaving the map

**Acceptance Criteria:**
- [ ] Right sidebar panel (~40% width on desktop)
- [ ] Displays: log entry number, project title, description, thumbnail image, tech stack list, "Begin Ideating" CTA
- [ ] Content animates in when project changes (Framer Motion fade/slide)
- [ ] Mobile: panel overlays the map (slides up from bottom or replaces it with back button)
- [ ] Empty state when no pin selected (prompt to explore)

---

## Epic 4: Signal Page (Contact & Scheduling)

### Story 4.1: Calendar Booking Widget
**As a** visitor  
**I want** to book a call with Andrew directly from the site  
**So that** I can schedule time without email back-and-forth

**Acceptance Criteria:**
- [ ] Cal.com embed renders inline within "Coffee Chat Dispatch" section
- [ ] Widget themed with navy brand color
- [ ] Container styled to match field journal aesthetic (section heading, GMT label)
- [ ] Shows available time slots from Andrew's Google Calendar
- [ ] "Secure Slot" button confirms booking
- [ ] Mobile: embed remains functional at narrow widths

### Story 4.2: Direct Channels
**As a** visitor  
**I want** to see all ways to contact Andrew  
**So that** I can choose my preferred communication method

**Acceptance Criteria:**
- [ ] List of channels: Email, Calendar link, social profiles
- [ ] Each channel shows: icon, label, value/link
- [ ] Styled as field journal "correspondence" cards
- [ ] Links open in appropriate context (mailto:, new tab, etc.)

### Story 4.3: Contact Form
**As a** visitor  
**I want** to send Andrew a message directly from the site  
**So that** I don't need to open my email client

**Acceptance Criteria:**
- [ ] Form fields: Name, Email, Subject (optional), Message
- [ ] "Minimal Ledger" input style (bottom-border only, fill on focus)
- [ ] Client-side validation (required fields, email format)
- [ ] Submit calls `POST /api/contact`
- [ ] Loading state on submit button
- [ ] Success confirmation message
- [ ] Error handling with user-friendly message

### Story 4.4: Contact API Route
**As a** system  
**I want** to validate and forward contact form submissions  
**So that** Andrew receives messages securely without spam

**Acceptance Criteria:**
- [ ] `POST /api/contact` endpoint in `src/app/api/contact/route.ts`
- [ ] Zod schema validation (name required, email format, message min 10 chars)
- [ ] Honeypot field check (reject if hidden field is filled)
- [ ] Rate limiting: 5 submissions per IP per hour
- [ ] Sends email via Resend to configured recipient
- [ ] Returns appropriate HTTP status codes (200, 400, 429, 500)

### Story 4.5: Current Coordinates Section
**As a** visitor  
**I want** to see Andrew's current professional status  
**So that** I know if he's open to opportunities

**Acceptance Criteria:**
- [ ] Section with topo/map background and vellum overlay
- [ ] Text about current role/availability
- [ ] Styled with coordinate-grid texture
- [ ] Feels like a "location update" in the field journal

---

## Epic 5: Polish & Deploy

### Story 5.1: Responsive Audit
**As a** user on any device  
**I want** the site to work flawlessly at all screen sizes  
**So that** I have a great experience regardless of device

**Acceptance Criteria:**
- [ ] Tested at: 375px (mobile), 768px (tablet), 1024px (laptop), 1440px (desktop)
- [ ] Navigation adapts (topbar → bottom nav on mobile)
- [ ] Map layout stacks on mobile
- [ ] All text remains readable, no overflow
- [ ] Touch targets minimum 44x44px on mobile

### Story 5.2: Animation Polish
**As a** visitor  
**I want** smooth, intentional animations throughout the site  
**So that** the experience feels premium and "analog"

**Acceptance Criteria:**
- [ ] Page transitions work between all routes (fade + slide)
- [ ] Scroll-triggered reveals on Home page sections
- [ ] Map pin hover/click animations feel responsive
- [ ] Panel content swaps are smooth (no layout jump)
- [ ] No animation on `prefers-reduced-motion` (accessibility)

### Story 5.3: Performance & Accessibility
**As a** visitor  
**I want** the site to load quickly and be accessible  
**So that** everyone can use it regardless of connection speed or ability

**Acceptance Criteria:**
- [ ] Lighthouse score: 90+ on Performance, Accessibility, Best Practices
- [ ] All images optimized via Next.js Image component
- [ ] Fonts preloaded, no CLS
- [ ] Interactive map pins have ARIA labels and keyboard navigation
- [ ] Color contrast meets WCAG AA on all text
- [ ] Skip navigation link for screen readers

### Story 5.4: Vercel Deployment
**As a** developer  
**I want** the site deployed and accessible at a public URL  
**So that** visitors can access the portfolio

**Acceptance Criteria:**
- [ ] Project deployed to Vercel
- [ ] Environment variables configured (RESEND_API_KEY, CONTACT_RECIPIENT_EMAIL, CAL_COM_LINK)
- [ ] Production build passes without errors
- [ ] Contact form works in production
- [ ] Cal.com embed loads correctly in production
- [ ] Custom domain configured (if available)

---

## Dependencies & Libraries to Install

| Package | Purpose | Install Phase |
|---------|---------|---------------|
| `framer-motion` | Animations | Phase 2 (shared components) |
| `@calcom/embed-react` | Calendar widget | Phase 5 (Signal page) |
| `next-mdx-remote` | MDX rendering | Phase 4 (Logbook project data prep for post-MVP) |
| `gray-matter` | MDX frontmatter parsing | Phase 4 |
| `zod` | API validation | Phase 5 (Signal page) |
| `resend` | Email delivery | Phase 5 (Signal page) |
| `clsx` | Conditional classNames | Phase 2 (shared components) |
| `tailwind-merge` | Merge Tailwind classes | Phase 2 (shared components) |

---

## Definition of Done (per story)

1. Component/feature implemented and matches mockup reference
2. Responsive at all breakpoints (375px, 768px, 1024px, 1440px)
3. TypeScript — no `any` types, proper interfaces
4. Accessible — keyboard navigable, proper ARIA attributes where applicable
5. Animations use the analog easing curve
6. Verified in browser (dev server)
