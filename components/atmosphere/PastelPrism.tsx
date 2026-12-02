import type { ReactNode } from "react";

import {
  EdgeDissolve,
  FilmGrain,
  type AtmosphereTone,
  type SurfaceToken,
} from "./shared";

/* ──────────────────────────────────────────────────────────
   Option 03 · Pastel Prism
   Inspired by Google Antigravity & Apple HIG — gallery-bright
   centers framed by a whisper-soft ice-blue, mint-pearl and
   sunlit-champagne perimeter halo (plus a smoked dark twin).
   ────────────────────────────────────────────────────────── */

export function PastelPrismBackdrop({
  tone = "light",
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
        tone === "dark" ? "atmo-prism-dark-base" : "atmo-prism-light-base"
      } ${className}`}
    >
      <div
        className={`absolute -inset-12 ${
          tone === "dark" ? "atmo-prism-dark-veil" : "atmo-prism-light-veil"
        } ${animated ? "atmo-drift-a" : ""}`}
      />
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

export function PastelPrismTransition({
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
  const isDarkBand = from === "ink" && to === "ink";

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden ${TRANSITION_HEIGHT[height]} ${className}`}
    >
      <div
        className={`absolute inset-0 ${
          isDarkBand ? "atmo-prism-dark-base" : "atmo-prism-light-base"
        }`}
      />
      <div
        className={`atmo-drift-b absolute -inset-10 ${
          isDarkBand ? "atmo-prism-dark-veil" : "atmo-prism-light-veil"
        }`}
      />
      <FilmGrain tone={isDarkBand ? "dark" : "light"} />
      <EdgeDissolve position="top" to={from} size="half" />
      <EdgeDissolve position="bottom" to={to} size="half" />
    </div>
  );
}

export function PastelPrismCardFrame({
  tone = "light",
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
          ? "border border-white/10 bg-surface"
          : "border border-ink/6 bg-paper"
      } ${pad} ${className}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          tone === "dark" ? "atmo-prism-dark-base" : "atmo-prism-light-base"
        }`}
      />
      <div
        aria-hidden="true"
        className={`atmo-drift-b pointer-events-none absolute -inset-10 ${
          tone === "dark" ? "atmo-prism-dark-veil" : "atmo-prism-light-veil"
        }`}
      />
      <FilmGrain tone={tone} />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function PastelPrismText({
  tone = "light",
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
        tone === "dark" ? "atmo-prism-text-dark" : "atmo-prism-text-light"
      } ${className}`}
    >
      {children}
    </span>
  );
}
