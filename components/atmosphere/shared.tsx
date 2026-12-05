import type { GradientKitId } from "./gradientKits";

export type AtmosphereTone = "dark" | "light";

export type AtmosphereOptionId =
  | "codex-sky"
  | "volumetric-aura"
  | "pastel-prism"
  | GradientKitId;

export type SurfaceToken = "ink" | "paper" | "paper-2";

const SURFACE_CSS: Record<SurfaceToken, string> = {
  ink: "var(--color-ink)",
  paper: "var(--color-paper)",
  "paper-2": "var(--color-paper-2)",
};

/**
 * Ultra-fine monochrome film grain overlay to prevent 8-bit gradient banding
 * and give meshes a photographic, matte finish.
 */
export function FilmGrain({
  tone = "dark",
  className = "",
}: {
  tone?: AtmosphereTone;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`atmo-grain pointer-events-none absolute inset-0 ${
        tone === "dark"
          ? "opacity-[0.045] mix-blend-overlay"
          : "opacity-[0.03] mix-blend-multiply"
      } ${className}`}
    />
  );
}

/**
 * Seamless edge dissolve that melts a gradient backdrop directly into an
 * adjacent surface (`ink`, `paper`, or `paper-2`) with zero hard seam.
 */
export function EdgeDissolve({
  position = "bottom",
  to,
  size = "default",
  className = "",
}: {
  position?: "top" | "bottom";
  to: SurfaceToken;
  size?: "default" | "half";
  className?: string;
}) {
  const color = SURFACE_CSS[to];
  const direction = position === "bottom" ? "to bottom" : "to top";
  const heightClass = size === "half" ? "h-1/2" : "h-28 sm:h-36";

  return (
    <span
      aria-hidden="true"
      style={{
        backgroundImage: `linear-gradient(${direction}, transparent 0%, color-mix(in srgb, ${color} 42%, transparent) 48%, ${color} 100%)`,
      }}
      className={`pointer-events-none absolute inset-x-0 ${
        position === "bottom" ? "bottom-0" : "top-0"
      } ${heightClass} ${className}`}
    />
  );
}

/**
 * Four-layer progressive backdrop blur feather (the masked blur technique
 * used by OpenAI Codex and DeepMind along headers and section edges).
 */
export function ProgressiveBlurEdge({
  direction = "bottom",
  className = "",
}: {
  direction?: "bottom" | "top";
  className?: string;
}) {
  const flip = direction === "top" ? "rotate-180" : "";

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 overflow-hidden ${
        direction === "bottom" ? "bottom-0" : "top-0"
      } h-16 sm:h-20 ${flip} ${className}`}
    >
      <span className="atmo-blur-1 absolute inset-0" />
      <span className="atmo-blur-2 absolute inset-0" />
      <span className="atmo-blur-3 absolute inset-0" />
      <span className="atmo-blur-4 absolute inset-0" />
    </span>
  );
}
