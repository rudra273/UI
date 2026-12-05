import type { CSSProperties, ReactNode } from "react";
import { EdgeDissolve, FilmGrain, type AtmosphereTone, type SurfaceToken } from "./shared";
import styles from "./gradientKits.module.css";

const designs = [
  ["desert-glass", "Desert Glass", "Atmospheric", "light", "Apricot & Clay", "A sunlit sandstone shelf rises through dusty rose haze.", "Travel stories and warm editorial covers.", "#f69669", "#bf596e", "#f8ddac"],
  ["ultraviolet", "Ultraviolet", "Atmospheric", "dark", "Iris & Indigo", "A narrow lilac crescent catches light along the edge of a violet eclipse.", "Launch pages and dramatic title cards.", "#9f6af4", "#5140af", "#f1aff3"],
  ["opal-tide", "Opal Tide", "Atmospheric", "light", "Pearl & Lagoon", "Translucent turquoise folds break into peach along a pearlescent seam.", "Portfolio covers and product photography.", "#69c6c3", "#8495d0", "#ffcaac"],
  ["burnt-apricot", "Burnt Apricot", "Grainy", "light", "Apricot & Oxblood", "Apricot light spills across a bank of oxblood with the fine tooth of uncoated paper.", "Editorial covers and warm product stories.", "#fa915c", "#802d4b", "#ffe4ad"],
  ["blue-hour", "Blue Hour", "Grainy", "dark", "Ultramarine & Ice", "A band of icy light crosses a deep ultramarine field under a dusting of silver grain.", "Record sleeves and night-time launch pages.", "#4d68e9", "#22214e", "#b5dfff"],
  ["violet-ash", "Violet Ash", "Grainy", "light", "Lilac & Charcoal", "A lilac cloud meets a charcoal plume over warm ivory, softened by a fine speckle.", "Photography portfolios and gallery cards.", "#aa8cdd", "#514652", "#ffebd3"],
  ["solar-flare", "Solar Flare", "Animated", "dark", "Ember & Saffron", "An incandescent amber limb slowly climbs through a copper atmosphere.", "Launch announcements and opening titles.", "#ff762f", "#ac3260", "#ffe29b"],
  ["silk-current", "Silk Current", "Animated", "light", "Cornflower & Lilac", "Parallel folds of blue silk slide diagonally across a lavender field.", "Creative portfolios and studio pages.", "#729bff", "#9275d3", "#dfbcfc"],
  ["polar-lights", "Polar Lights", "Animated", "dark", "Mint & Amethyst", "A mint auroral curtain sways above a low violet glow.", "Night-themed heroes and event graphics.", "#58e4b5", "#7250bb", "#b9f7db"],
  ["rose-orbit", "Rose Orbit", "Animated", "dark", "Rose & Garnet", "An off-center rose halo rocks around a garnet core.", "Music releases and campaign covers.", "#ef5794", "#7a294d", "#ffd1ac"],
  ["tidal-pulse", "Tidal Pulse", "Animated", "light", "Azure & Ice", "Concentric blue ripples expand from the edge of an icy field.", "Audio interfaces and research presentations.", "#43add2", "#426aba", "#bbf4ed"],
  ["molten-chrome", "Molten Chrome", "Animated", "dark", "Steel & Champagne", "A champagne reflection sweeps through alternating ribbons of silver and graphite.", "Industrial design and hardware showcases.", "#a1abbc", "#526078", "#ffdfa6"],
] as const;

export type GradientKitId = typeof designs[number][0];

type SurfaceProps = { tone?: AtmosphereTone; className?: string };
type ContentProps = SurfaceProps & { children: ReactNode };
const heights = { sm: "h-24 sm:h-32", md: "h-36 sm:h-48", lg: "h-48 sm:h-64" };

export const gradientKits = designs.map(([id, name, group, defaultTone, reference, summary, bestFor, a, b, c], i) => {
  const palette = { "--a": a, "--b": b, "--c": c } as CSSProperties;

  function Backdrop({ tone = defaultTone, dissolveTo, animated = true, className = "" }: SurfaceProps & { dissolveTo?: SurfaceToken; animated?: boolean }) {
    return (
      <div aria-hidden="true" data-tone={tone} data-design={id} data-animated={animated}
        style={palette} className={`${styles.field} pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
        <div className={styles.art} />
        <div className={styles.scrim} />
        <FilmGrain tone={tone} className={group === "Grainy" ? styles.printGrain : undefined} />
        {dissolveTo && <EdgeDissolve to={dissolveTo} />}
      </div>
    );
  }

  function Transition({ from, to, height = "md", className = "" }: { from: SurfaceToken; to: SurfaceToken; height?: keyof typeof heights; className?: string }) {
    return <div aria-hidden="true" className={`relative overflow-hidden ${heights[height]} ${className}`}>
      <Backdrop tone={to === "ink" ? "dark" : "light"} />
      <EdgeDissolve position="top" to={from} size="half" />
      <EdgeDissolve to={to} size="half" />
    </div>;
  }

  function CardFrame({ tone, children, flushBottom, className = "" }: ContentProps & { flushBottom?: boolean }) {
    return <div className={`relative isolate overflow-hidden rounded-lg ${flushBottom ? "px-4 pt-4 sm:px-6 sm:pt-6" : "p-4 sm:p-6"} ${className}`}>
      <Backdrop tone={tone} className="-z-10" />
      {children}
    </div>;
  }

  function Text({ tone = defaultTone, children, className = "" }: ContentProps) {
    return <span data-tone={tone} style={palette} className={`${styles.accent} ${className}`}>{children}</span>;
  }

  return { id, index: String(i + 4).padStart(2, "0"), name, group, defaultTone, reference, summary, bestFor, Backdrop, Transition, CardFrame, Text };
});
