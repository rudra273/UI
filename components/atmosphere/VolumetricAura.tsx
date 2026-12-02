import type { ReactNode } from "react";

import {
  EdgeDissolve,
  FilmGrain,
  type AtmosphereTone,
  type SurfaceToken,
} from "./shared";

/* ──────────────────────────────────────────────────────────
   Option 02 · Volumetric Aura
   Inspired by Google DeepMind & Antigravity SDK — deep
   sapphire-to-cobalt optical halos, horizon light arcs, and
   delicate specular rim highlights on calm dark/light stages.
   ────────────────────────────────────────────────────────── */

export function VolumetricAuraBackdrop({
  tone = "dark",
  dissolveTo,
  animated = true,
  className = "",
}: {
  tone?: AtmosphereTone;
  dissolveTo?: SurfaceToken;
  animated?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${
        tone === "dark" ? "atmo-aura-dark-base" : "atmo-aura-light-base"
      } ${className}`}
    >
      {/* Sculpted hollow optical halo ring */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={`aspect-square w-[min(120%,42rem)] rounded-full ${
            tone === "dark" ? "atmo-aura-halo-ring" : "atmo-aura-halo-ring-light"
          } ${animated ? "atmo-breathe" : ""}`}
        />
      </div>
      <FilmGrain tone={tone} />
      {dissolveTo ? <EdgeDissolve position="bottom" to={dissolveTo} /> : null}
    </div>
  );
}

const TRANSITION_HEIGHT = {
  sm: "h-24 sm:h-32",
  md: "h-36 sm:h-48",
  lg: "h-48 sm:h-64",
} as const;

export function VolumetricAuraTransition({
  from,
  to,
  height = "md",
  className = "",
}: {
  from: SurfaceToken;
  to: SurfaceToken;
  height?: keyof typeof TRANSITION_HEIGHT;
  className?: string;
}) {
  const isDarkBand = from === "ink" || to === "ink";

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden ${
        isDarkBand ? "bg-ink" : "bg-paper"
      } ${TRANSITION_HEIGHT[height]} ${className}`}
    >
      {/* Concentrated elliptical sapphire horizon glow */}
      <div className="atmo-breathe atmo-aura-horizon absolute inset-x-[-10%] inset-y-0" />
      {/* Whisper-thin center specular horizon line */}
      <div
        className={`absolute inset-x-0 top-1/2 h-px -translate-y-1/2 ${
          isDarkBand ? "atmo-aura-rim-dark" : "atmo-aura-rim-light"
        }`}
      />
      <FilmGrain tone={isDarkBand ? "dark" : "light"} />
      <EdgeDissolve position="top" to={from} size="half" />
      <EdgeDissolve position="bottom" to={to} size="half" />
    </div>
  );
}

export function VolumetricAuraCardFrame({
  tone = "dark",
  flushBottom = false,
  className = "",
  children,
}: {
  tone?: AtmosphereTone;
  flushBottom?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const pad = flushBottom
    ? "px-4 pt-4 sm:px-6 sm:pt-6"
    : "p-4 sm:p-6";

  return (
    <div
      className={`relative overflow-hidden rounded-lg ${
        tone === "dark"
          ? "border border-white/10 bg-ink"
          : "border border-ink/8 bg-paper-2"
      } ${pad} ${className}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          tone === "dark" ? "atmo-aura-dark-base" : "atmo-aura-light-base"
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div
          className={`atmo-breathe aspect-square w-[92%] max-w-md rounded-full ${
            tone === "dark" ? "atmo-aura-halo-ring" : "atmo-aura-halo-ring-light"
          }`}
        />
      </div>
      {/* Specular top rim light */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-px ${
          tone === "dark" ? "atmo-aura-rim-dark" : "atmo-aura-rim-light"
        }`}
      />
      <FilmGrain tone={tone} />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function VolumetricAuraText({
  tone = "dark",
  className = "",
  children,
}: {
  tone?: AtmosphereTone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`bg-clip-text text-transparent ${
        tone === "dark" ? "atmo-aura-text-dark" : "atmo-aura-text-light"
      } ${className}`}
    >
      {children}
    </span>
  );
}
