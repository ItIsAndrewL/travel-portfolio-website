```markdown
# Design System: The Digital Field Journal

## 1. Overview & Creative North Star
**Creative North Star: "The Modern Archivist"**
This design system moves beyond the "portfolio template" by treating the browser as a premium, tactile field journal. It balances the high-precision engineering of a frontend developer with the romantic, wandering spirit of a traveler. We achieve this by layering high-fidelity technical components over organic, "lived-in" foundations. 

The aesthetic breaks the rigid digital grid through **intentional asymmetry**: overlapping "paper" layers, hand-drawn annotations (`secondary` gold), and "taped-on" elements that disrupt the standard flow. We are not building a website; we are curating a digital artifact of a journey.

---

## 2. Colors & Surface Philosophy
The palette is rooted in a sophisticated "Passport" aesthetic—Deep Navy (`primary`), Sandy Beige (`surface`), and a metallic, sun-drenched Gold (`secondary`).

### The "No-Line" Rule
Traditional 1px solid borders are strictly prohibited for sectioning. Structural definition must be achieved through:
- **Tonal Shifts:** Placing a `surface-container-low` section against a `surface` background.
- **Organic Edge Masks:** Using subtle paper-texture SVGs or "torn edge" masks to define container boundaries.
- **Negative Space:** Relying on the Spacing Scale (specifically `8` to `16` increments) to create breathing room between conceptual blocks.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers.
- **The Base:** `background` (#faf9f5) or `surface`.
- **The Pages:** Use `surface-container-low` for large content blocks.
- **The Focus:** Use `surface-container-lowest` (#ffffff) for card-level components to create a soft, natural lift that mimics high-grade cardstock.
- **The Accents:** Use `tertiary` (#2a2316) for high-contrast moments where a "leather-bound" feel is needed.

### Signature Textures & Glass
- **The "Vellum" Effect:** For floating navigation or modal overlays, use `surface` with 80% opacity and a `backdrop-blur` of 12px. This creates a "frosted glass" look that allows the sketchbook elements below to bleed through.
- **The "Passport" Gradient:** Main CTAs or Hero backgrounds should use a subtle linear gradient from `primary` (#002446) to `primary_container` (#1a3a5f) at a 135-degree angle to provide depth and a premium "ink" feel.

---

## 3. Typography: The Editorial Mix
Our typography creates a dialogue between the "Technical Engineer" and the "World Traveler."

- **The Technical Precision:** `spaceGrotesk` is used for `display` and `headline` tiers. Its wide stance and geometric apertures feel engineered and modern. 
    - *Usage:* Keep `letter-spacing` at -0.02em for large headlines to maintain high-end editorial density.
- **The Human Touch:** `manrope` handles the `body` and `title` levels. It is crisp, legible, and professional.
- **The Annotator (Variable):** Use a characteristic typewriter or script font (e.g., *Courier Prime* or *Special Elite*) for "Notes" or "Asides." This font is not in the primary scale but should be used sparingly for `label-sm` or as floating annotations to mimic a hand-written travel log.

---

## 4. Elevation & Depth
Depth in this system is tactile, not digital.

- **The Layering Principle:** Rather than shadows, stack `surface-container` tiers. A `surface-container-highest` element sitting on a `surface` background provides enough contrast to signify importance without the "UI kit" look.
- **Ambient Shadows:** When a float is required (e.g., a "Floating Action Button" or "Pinned Note"), use a highly diffused shadow: `0 24px 48px -12px`. The color must be a tinted version of `on_surface` at 6% opacity.
- **The Ghost Border:** For input fields or cards where definition is critical for accessibility, use `outline-variant` at 15% opacity. Never use a 100% opaque border.

---

## 5. Components

### Buttons: The "Wax Seal" & "Stamp"
- **Primary:** `primary` background with `on_primary` text. Use `rounded-sm` (0.125rem) to maintain a crisp, stamped look.
- **Secondary (The Gold):** `secondary` background with `on_secondary` text. Reserve this for "Book a Call" or "View Project"—the most critical actions.
- **Tertiary (The Sketch):** Transparent background with a `secondary` gold underline that looks like a hand-drawn stroke.

### Cards & Lists: No Dividers
- **Cards:** Forbid the use of divider lines inside cards. Use `spacing-6` to separate header from body.
- **Lists:** Instead of horizontal rules, use a background shift on hover (`surface-container-high`) or a small hand-drawn "bullet" icon in `secondary`.

### Input Fields
- **Style:** Use a "Minimal Ledger" style. Only a bottom border using `outline-variant` at 30% opacity. When focused, the border becomes `primary` and a subtle `surface-container-highest` background fill appears.

### Interactive "Artifacts"
- **The "Pinned Note":** A component for testimonials or tech stacks. A `surface-container-lowest` card rotated slightly (-1 to 2 degrees) with a small `secondary_fixed` square at the top to mimic a piece of tape.

---

## 6. Do's and Don'ts

### Do:
- **Embrace Asymmetry:** Offset images and text blocks. Let a headline hang over the edge of a container.
- **Use "Paper" Whites:** Stick to `surface` (#faf9f5). Pure `#ffffff` should only be used for the most elevated highlights (`surface-container-lowest`).
- **Mix Weights:** Pair a `display-lg` (Bold) with a `label-md` (Typewriter font) for a high-contrast, curated feel.

### Don't:
- **Don't use "Standard" Grids:** Avoid 12-column layouts that feel like a bootstrap template. Use a 5 or 7 column grid to force more creative alignment.
- **Don't use High-Contrast Dividers:** Never use a solid dark line to separate sections. If you need a separator, use a `spacing-20` gap or a subtle color shift.
- **Don't Over-Animate:** Animations should be "analog"—slow fades, subtle slides, or a "pen-drawing" path animation for icons. Avoid bouncy, "techy" easings.

---

## 7. Spacing Strategy
Use the **1.5x Multiplier** for vertical rhythm. If a heading has a `spacing-4` bottom margin, the following section should have a `spacing-12` or `spacing-16` top margin to create "chapters" rather than a continuous scroll. Use `spacing-px` only for the most delicate internal alignments.```