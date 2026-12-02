# UI Vault — Reusable Component Library

Brand-neutral vault of reusable Next.js 16 + Tailwind CSS v4 + Framer Motion components for rapid reuse across future websites.

## Running Locally

```bash
npm run dev
# Opens on http://localhost:3002
```

## Included Kits

### Atmosphere (`components/atmosphere/`)
Copy `components/atmosphere/` + the `@theme` atmospheric tokens and `.atmo-*` utilities from `app/globals.css`:
- **`CodexSky.tsx`** — Fluid periwinkle, sky-blue, and cobalt silk meshes.
- **`VolumetricAura.tsx`** — Deep obsidian stages with sculpted sapphire optical halos & horizon arcs.
- **`PastelPrism.tsx`** — Gallery-bright centers with ice-blue, mint-pearl, and warm-champagne perimeter halos.
- **`shared.tsx`** — `FilmGrain`, `EdgeDissolve`, and 4-layer `ProgressiveBlurEdge`.

### Sections & Motion (`components/sections/`)
- **`PillarShowcase.tsx` + `PillarIllustrations.tsx`** — Blur-to-crisp word reveal statement + 4 matte architectural pillar cards (horizontal scroll-snap on mobile, 2×2 / 4-col grid on desktop).
- **`ScrollTimeline.tsx` + `IsometricGraphics.tsx`** — Scroll-driven alternating dark timeline with glowing comet marker, scramble titles, clip-path card unfolding, and isometric SVG animations.
- **`FaqCard.tsx`** — Borderless matte rounded FAQ card with debossed corner emblem watermark and grid-row accordion items.
- **`FadedWordmarkFooter.tsx`** — Edge-to-edge faded architectural SVG footer wordmark with live word/theme preview.

### Product & Case Study Cards (`components/cards/`)
- **`TabbedProductCanvas.tsx`** — Desktop segmented pill switcher + 5/7 matte stage, mobile ElevenLabs-style stack.
- **`InsetTrayCards.tsx`** — Flush-bottom matte inset tray product grid.
- **`ExpandingPhotoPanels.tsx`** — Hover/focus-expanding full-bleed photo trio.
- **`AsymmetricMagazineGrid.tsx`** — 12-column editorial magazine bento.
- **`InteractiveVisualStage.tsx`** — Interactive selector rail + animated matte photo stage.
