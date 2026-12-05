"use client";

import { useRef, type ReactNode } from "react";
import {
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

import { FilmGrain } from "@/components/atmosphere/shared";

/* ──────────────────────────────────────────────────────────
   Option 03 · Expanding Dark Portal Frame (Apple / Linear)

   Zero-pause 1:1 natural scroll (no sticky freeze):
     · Enters from the bottom as a sleek, inset rounded
       obsidian portal floating inside `bg-paper`, haloed
       by a soft Codex Sky periwinkle-cobalt aura.
     · Smooth GPU `clip-path: inset(... round ...)` widens
       edge-to-edge continuously on scroll without warping
       typography, dropping `clip-path` to `none` once full
       width so the dark section below flows uninterrupted.
   ────────────────────────────────────────────────────────── */

export default function ExpandingPortalFrame({
  heading,
  lead,
  children,
  onProgress,
}: {
  heading: string;
  lead?: string;
  children?: ReactNode;
  onProgress?: (progress: number) => void;
}) {
  const reduceMotion = useReducedMotion() ?? false;
  const triggerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: triggerRef,
    offset: ["start 0.96", "start 0.14"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    onProgress?.(latest);
  });

  const portalClip = useTransform(scrollYProgress, (p) => {
    const t = Math.min(1, Math.max(0, p));
    if (t >= 0.995) return "none";
    const e = 1 - Math.pow(1 - t, 3);
    const inv = 1 - e;
    const radius = inv * 32;
    return `inset(0px calc(min(7vw, 88px) * ${inv.toFixed(4)}) 0px calc(min(7vw, 88px) * ${inv.toFixed(4)}) round ${radius.toFixed(1)}px ${radius.toFixed(1)}px 0px 0px)`;
  });

  const haloOpacity = useTransform(scrollYProgress, [0, 0.45, 0.95], [0.25, 0.9, 0]);
  const haloScale = useTransform(scrollYProgress, [0, 0.95], [0.92, 1.06]);
  const crownOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 0.65, 0.3]);
  const rimOpacity = useTransform(scrollYProgress, [0.05, 0.55, 1], [0.35, 0.9, 0.3]);

  const contentOpacity = useTransform(scrollYProgress, [0.1, 0.72], [0.45, 1]);
  const contentScale = useTransform(scrollYProgress, [0.08, 0.78], [0.96, 1]);
  const contentY = useTransform(scrollYProgress, [0.08, 0.78], [22, 0]);

  if (reduceMotion) {
    return (
      <div className="bg-ink text-white">
        <div className="mx-auto max-w-4xl px-6 pb-14 pt-20 text-center sm:px-10 lg:pb-20 lg:pt-28">
          <h2 className="font-display text-display font-semibold tracking-tight text-white">
            {heading}
          </h2>
          {lead && (
            <p className="mx-auto mt-4 max-w-xl text-lead text-white/60">
              {lead}
            </p>
          )}
        </div>
        {children}
      </div>
    );
  }

  return (
    <div ref={triggerRef} className="relative bg-paper">
      {/* Soft luminous Codex Sky aura behind the top rounded shoulders */}
      <m.div
        aria-hidden="true"
        style={{ opacity: haloOpacity, scale: haloScale }}
        className="pointer-events-none absolute inset-x-4 -top-10 h-64 sm:inset-x-10 sm:h-72"
      >
        <div
          className="h-full w-full rounded-lg blur-3xl"
          style={{
            backgroundImage:
              "radial-gradient(66% 72% at 50% 62%, color-mix(in srgb, var(--color-atmo-periwinkle) 72%, transparent) 0%, color-mix(in srgb, var(--color-atmo-cobalt) 36%, transparent) 44%, transparent 78%)",
          }}
        />
      </m.div>

      {/* Zero-pause expanding obsidian portal stage */}
      <m.div
        style={{ clipPath: portalClip }}
        className="relative isolate overflow-x-clip bg-ink text-white"
      >
        <m.div
          aria-hidden="true"
          style={{ opacity: crownOpacity }}
          className="atmo-codex-dark-base pointer-events-none absolute inset-x-0 top-0 -z-10 h-[440px]"
        >
          <div className="atmo-codex-dark-veil atmo-drift-a absolute -inset-12" />
          <div
            className="absolute inset-x-0 bottom-0 h-48"
            style={{
              backgroundImage:
                "linear-gradient(to top, var(--color-ink) 0%, color-mix(in srgb, var(--color-ink) 55%, transparent) 52%, transparent 100%)",
            }}
          />
        </m.div>

        <m.div
          aria-hidden="true"
          style={{ opacity: rimOpacity }}
          className="atmo-aura-rim-dark pointer-events-none absolute inset-x-0 top-0 h-px"
        />

        <FilmGrain tone="dark" className="-z-10" />

        <m.div
          style={{
            opacity: contentOpacity,
            scale: contentScale,
            y: contentY,
          }}
          className="mx-auto max-w-4xl px-6 pb-14 pt-20 text-center sm:px-10 lg:pb-20 lg:pt-28"
        >
          <h2 className="font-display text-hero font-semibold tracking-tight text-balance text-white">
            {heading}
          </h2>
          {lead && (
            <p className="mx-auto mt-5 max-w-xl text-lead text-white/65">
              {lead}
            </p>
          )}
        </m.div>

        {children}
      </m.div>
    </div>
  );
}
