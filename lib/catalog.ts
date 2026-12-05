export type ComponentSlug =
  | "atmosphere"
  | "curtain-split"
  | "surface-morph"
  | "portal-frame"
  | "diagonal-wave"
  | "glass-louvers"
  | "pillar-cards"
  | "scroll-timeline"
  | "service-graphics"
  | "tabbed-products"
  | "inset-tray-cards"
  | "expanding-panels"
  | "magazine-bento"
  | "visual-stage"
  | "faq-card"
  | "faded-wordmark";

export type CatalogItem = {
  slug: ComponentSlug;
  href: string;
  group: string;
  label: string;
  title: string;
  description: string;
  filePath: string;
  badge?: string;
};

export type CatalogGroup = {
  group: string;
  items: CatalogItem[];
};

export const CATALOG_GROUPS: readonly CatalogGroup[] = [
  {
    group: "Atmosphere",
    items: [
      {
        slug: "atmosphere",
        href: "/components/atmosphere",
        group: "Atmosphere",
        label: "Atmospheric Gradients",
        title: "Atmospheric gradient kits",
        description:
          "Explore six atmospheric palettes, three grainy gradients, and six animated gradients across hero canvases, section dissolves, card stages, and typography accents.",
        filePath: "components/atmosphere/",
        badge: "15 kits",
      },
    ],
  },
  {
    group: "Scroll Transitions",
    items: [
      {
        slug: "curtain-split",
        href: "/components/curtain-split",
        group: "Scroll Transitions",
        label: "Vertical Light-Curtain",
        title: "Vertical light-curtain split",
        description:
          "Sui-inspired scroll-scrubbed 2D canvas of layered vertical optical ribbons that rise smoothly over a light section and part left/right from the center to unveil the dark timeline.",
        filePath: "components/transitions/VerticalLightCurtain.tsx",
        badge: "Opt 01",
      },
      {
        slug: "surface-morph",
        href: "/components/surface-morph",
        group: "Scroll Transitions",
        label: "Scroll Surface Morph",
        title: "Continuous scroll surface morph",
        description:
          "Zero divider and zero pinned scroll pause — a sticky full-viewport atmospheric backdrop morphs behind both sections from pure paper through Codex Sky and deep sapphire into obsidian.",
        filePath: "components/transitions/ScrollSurfaceMorph.tsx",
        badge: "Opt 02",
      },
      {
        slug: "portal-frame",
        href: "/components/portal-frame",
        group: "Scroll Transitions",
        label: "Expanding Portal Frame",
        title: "Expanding dark portal frame",
        description:
          "Apple Keynote / Linear style inset rounded obsidian frame haloed by Codex Sky glow that expands smoothly edge-to-edge via GPU clip-path into the dark timeline.",
        filePath: "components/transitions/ExpandingPortalFrame.tsx",
        badge: "Opt 03",
      },
      {
        slug: "diagonal-wave",
        href: "/components/diagonal-wave",
        group: "Scroll Transitions",
        label: "Diagonal Silk Wave",
        title: "Diagonal silk wavefront wipe",
        description:
          "Three phase-shifted luminous silk curves on a 2D canvas sweep diagonally across white paper (ice-sky → periwinkle → cobalt → obsidian) to unveil the dark timeline.",
        filePath: "components/transitions/DiagonalWaveWipe.tsx",
        badge: "Opt 04",
      },
      {
        slug: "glass-louvers",
        href: "/components/glass-louvers",
        group: "Scroll Transitions",
        label: "Architectural Louvers",
        title: "Architectural glass louvers",
        description:
          "Nine precision vertical glass shutters close in a center-out stagger — leading with luminous Codex Sky & cobalt glass before sealing seamlessly into pure obsidian.",
        filePath: "components/transitions/ArchitecturalLouvers.tsx",
        badge: "Opt 05",
      },
    ],
  },
  {
    group: "Sections & Motion",
    items: [
      {
        slug: "pillar-cards",
        href: "/components/pillar-cards",
        group: "Sections & Motion",
        label: "Statement & Pillar Cards",
        title: "Statement & matte pillar cards",
        description:
          "Blur-to-crisp word reveal statement above four matte architectural cards with custom linework SVGs. Scrolls horizontally with snap on mobile and expands to a grid on desktop.",
        filePath: "components/sections/PillarShowcase.tsx",
      },
      {
        slug: "scroll-timeline",
        href: "/components/scroll-timeline",
        group: "Sections & Motion",
        label: "Scroll Timeline Animation",
        title: "Scroll-driven timeline & isometric graphics",
        description:
          "Alternating dark timeline with a scroll-linked progress beam, traveling comet marker, title scramble decoding, clip-path card unfolding, and live isometric SVG animations.",
        filePath: "components/sections/ScrollTimeline.tsx",
      },
      {
        slug: "service-graphics",
        href: "/components/service-graphics",
        group: "Sections & Motion",
        label: "Service Card Graphics",
        title: "Service card SVG graphics & typography",
        description:
          "12 dark-mode animated SVG graphics (3 directions per category) inside upgraded timeline card chrome — crisp display typography, zero status-dot clutter, and live timeline preview.",
        filePath: "components/sections/ServiceGraphicVariants.tsx",
        badge: "12 SVGs",
      },
    ],
  },
  {
    group: "Product Cards",
    items: [
      {
        slug: "tabbed-products",
        href: "/components/tabbed-products",
        group: "Product Cards",
        label: "Tabbed Product Canvas",
        title: "Interactive tabbed product canvas",
        description:
          "Desktop segmented pill switcher paired with a 5/7 matte stage and uncropped UI screenshot; automatically collapses into a clean vertical inset stack on mobile.",
        filePath: "components/cards/TabbedProductCanvas.tsx",
      },
      {
        slug: "inset-tray-cards",
        href: "/components/inset-tray-cards",
        group: "Product Cards",
        label: "Inset Tray Cards",
        title: "Flush-bottom matte inset tray cards",
        description:
          "Clean product cards pairing a crisp heading and 2-line summary with a top/side-padded matte tray and zero browser chrome.",
        filePath: "components/cards/InsetTrayCards.tsx",
      },
    ],
  },
  {
    group: "Case Study Cards",
    items: [
      {
        slug: "expanding-panels",
        href: "/components/expanding-panels",
        group: "Case Study Cards",
        label: "Expanding Photo Panels",
        title: "Expanding photo panels",
        description:
          "Full-bleed horizontal photo trio that smoothly expands on hover or keyboard focus to reveal the summary and call to action.",
        filePath: "components/cards/ExpandingPhotoPanels.tsx",
      },
      {
        slug: "magazine-bento",
        href: "/components/magazine-bento",
        group: "Case Study Cards",
        label: "Asymmetric Magazine Bento",
        title: "Asymmetric magazine bento",
        description:
          "12-column light editorial grid pairing one 7-column featured spotlight card with two 5-column stacked horizontal split cards.",
        filePath: "components/cards/AsymmetricMagazineGrid.tsx",
      },
      {
        slug: "visual-stage",
        href: "/components/visual-stage",
        group: "Case Study Cards",
        label: "Interactive Visual Stage",
        title: "Interactive visual stage",
        description:
          "Split 5/7 editorial layout combining a hover/click selector rail with an animated matte photography stage and metadata footer.",
        filePath: "components/cards/InteractiveVisualStage.tsx",
      },
    ],
  },
  {
    group: "Support & Branding",
    items: [
      {
        slug: "faq-card",
        href: "/components/faq-card",
        group: "Support & Branding",
        label: "Borderless FAQ Card",
        title: "Borderless FAQ card",
        description:
          "Matte rounded container with a subtle debossed bottom-left emblem watermark and smooth height-animated grid-row accordion items.",
        filePath: "components/sections/FaqCard.tsx",
      },
      {
        slug: "faded-wordmark",
        href: "/components/faded-wordmark",
        group: "Support & Branding",
        label: "Giant Faded Wordmark",
        title: "Giant faded footer wordmark",
        description:
          "Edge-to-edge architectural SVG wordmark with a top-to-bottom opacity gradient and bottom-safe mobile scroll reveal. Type any brand name to test.",
        filePath: "components/sections/FadedWordmarkFooter.tsx",
      },
    ],
  },
];

export const ALL_CATALOG_ITEMS: readonly CatalogItem[] = CATALOG_GROUPS.flatMap(
  (g) => g.items,
);

export function getCatalogItem(slug: string): CatalogItem | undefined {
  return ALL_CATALOG_ITEMS.find((item) => item.slug === slug);
}

export function getAdjacentItems(slug: ComponentSlug) {
  const idx = ALL_CATALOG_ITEMS.findIndex((item) => item.slug === slug);
  return {
    prev: idx > 0 ? ALL_CATALOG_ITEMS[idx - 1] : null,
    next:
      idx >= 0 && idx < ALL_CATALOG_ITEMS.length - 1
        ? ALL_CATALOG_ITEMS[idx + 1]
        : null,
  };
}
