/* ──────────────────────────────────────────────────────────
   Shared data shapes for reusable showcase & product card
   components inside components/cards/.
   ────────────────────────────────────────────────────────── */

export type ShowcaseItem = {
  id: string;
  /** Optional display index such as "01", "02", "03" */
  index?: string;
  category: string;
  /** Optional secondary metadata line (e.g. domain or engagement) */
  meta?: string;
  title: string;
  summary: string;
  href: string;
  ctaLabel?: string;
  image: {
    src: string;
    alt: string;
  };
  tags?: string[];
};

export type ProductShowcaseItem = {
  id: string;
  name: string;
  category: string;
  tagline: string;
  href: string;
  ctaLabel?: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  features: { title: string; desc: string }[];
};
