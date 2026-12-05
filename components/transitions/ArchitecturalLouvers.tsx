"use client";

import { useRef } from "react";
import {
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

import { FilmGrain } from "@/components/atmosphere/shared";

/* ──────────────────────────────────────────────────────────
   Option 05 · Architectural Glass Louvers

   Compact 160svh scroll track (~0.60svh pinned finish):
     · Nine precision vertical architectural columns sweep
       closed from the center outward in a crisp stagger.
     · Each louver leads with a luminous Codex Sky → Cobalt
       glass blade, immediately followed by a matte obsidian
       blade sealing seamlessly into pure bg-ink.
     · 100% GPU-composited (`scaleX`, `scaleY`, `y`, `opacity`).
   ────────────────────────────────────────────────────────── */

const LOUVER_COUNT = 9;
const CENTER_INDEX = Math.floor(LOUVER_COUNT / 2);

function LouverBlade({
  index,
  progress,
}: {
  index: number;
  progress: MotionValue<number>;
}) {
  const dist = Math.abs(index - CENTER_INDEX);
  const start = 0.12 + dist * 0.068;

  const glassScaleX = useTransform(progress, [start, start + 0.24], [0, 1]);
  const inkScaleX = useTransform(progress, [start + 0.13, start + 0.39], [0, 1]);
  const glintOpacity = useTransform(
    progress,
    [start, start + 0.16, start + 0.38],
    [0, 0.85, 0],
  );

  const originClass =
    index < CENTER_INDEX
      ? "origin-right"
      : index > CENTER_INDEX
        ? "origin-left"
        : "origin-center";

  const gradientDir = index % 2 === 0 ? "180deg" : "0deg";

  return (
    <div className="relative h-full overflow-hidden">
      {/* Subtle architectural hairline track visible on white before blade closes */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-px bg-ink/[0.04]"
      />

      {/* Leading luminous Codex Sky -> Cobalt glass shutter */}
      <m.div
        aria-hidden="true"
        style={{
          scaleX: glassScaleX,
          backgroundImage: `linear-gradient(${gradientDir}, var(--color-atmo-sky) 0%, var(--color-atmo-periwinkle) 28%, var(--color-primary) 58%, var(--color-atmo-cobalt) 82%, var(--color-atmo-sapphire) 100%)`,
        }}
        className={`pointer-events-none absolute -inset-x-px inset-y-0 ${originClass}`}
      />

      {/* Whisper-thin ice-blue specular edge glint during shutter motion */}
      <m.div
        aria-hidden="true"
        style={{ opacity: glintOpacity }}
        className="pointer-events-none absolute inset-y-0 right-0 w-px bg-white/60"
      />

      {/* Trailing obsidian shutter sealing seamlessly to pure bg-ink */}
      <m.div
        aria-hidden="true"
        style={{ scaleX: inkScaleX }}
        className={`pointer-events-none absolute -inset-x-px inset-y-0 bg-ink ${originClass}`}
      />
    </div>
  );
}

export default function ArchitecturalLouvers({
  heading,
  lead,
  showOriginMarker = true,
  onProgress,
}: {
  heading: string;
  lead?: string;
  showOriginMarker?: boolean;
  onProgress?: (progress: number) => void;
}) {
  const reduceMotion = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start end", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    onProgress?.(latest);
  });

  // Final full-bleed obsidian lock prevents any subpixel hairlines at high DPR
  const finalSealOpacity = useTransform(scrollYProgress, [0.76, 0.88], [0, 1]);

  // Emerging dark section heading & timeline origin marker along center axis
  const headingOpacity = useTransform(scrollYProgress, [0.44, 0.8], [0, 1]);
  const headingY = useTransform(scrollYProgress, [0.44, 0.82], [24, 0]);
  const headingScale = useTransform(scrollYProgress, [0.44, 0.82], [0.97, 1]);
  const markerOpacity = useTransform(scrollYProgress, [0.54, 0.84], [0, 1]);
  const markerScale = useTransform(scrollYProgress, [0.54, 0.84], [0.4, 1]);
  const spineScaleY = useTransform(scrollYProgress, [0.66, 0.96], [0, 1]);

  if (reduceMotion) {
    return (
      <div className="bg-ink px-6 py-20 text-center text-white sm:px-10 lg:py-28">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-display font-semibold tracking-tight text-white">
            {heading}
          </h2>
          {lead && (
            <p className="mx-auto mt-4 max-w-xl text-lead text-white/60">
              {lead}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div ref={trackRef} className="relative h-[160svh] bg-paper">
      <div className="sticky top-0 flex h-svh w-full flex-col items-center justify-center overflow-hidden bg-paper text-white">
        {/* 9 precision vertical architectural glass louvers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid grid-cols-9"
        >
          {Array.from({ length: LOUVER_COUNT }, (_, i) => (
            <LouverBlade key={i} index={i} progress={scrollYProgress} />
          ))}
        </div>

        {/* Seamless obsidian final seal */}
        <m.div
          aria-hidden="true"
          style={{ opacity: finalSealOpacity }}
          className="pointer-events-none absolute inset-0 bg-ink"
        />

        <FilmGrain tone="dark" />

        {/* Dark section heading emerging along the center architectural column */}
        <m.div
          style={{
            opacity: headingOpacity,
            y: headingY,
            scale: headingScale,
          }}
          className="relative z-10 mx-auto max-w-4xl px-6 text-center"
        >
          <h2 className="font-display text-hero font-semibold tracking-tight text-balance text-white">
            {heading}
          </h2>
          {lead && (
            <p className="mx-auto mt-5 max-w-xl text-lead text-white/60">
              {lead}
            </p>
          )}
        </m.div>

        {showOriginMarker && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 top-[62%] z-10 flex flex-col items-center"
          >
            <m.span
              style={{ opacity: markerOpacity, scale: markerScale }}
              className="h-[9px] w-[9px] shrink-0 bg-white shadow-[0_0_18px_rgba(130,190,255,0.95)]"
            />
            <m.div
              style={{ scaleY: spineScaleY }}
              className="mt-2 w-px flex-1 origin-top [background-image:repeating-linear-gradient(to_bottom,rgba(255,255,255,0.32)_0_2px,transparent_2px_12px)]"
            />
          </div>
        )}
      </div>
    </div>
  );
}
