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
   Option 03 · Scroll Surface Morph (Zero Curtain)

   No divider box and no pinned scroll pause: a sticky
   full-viewport atmospheric backdrop sits behind both the
   light section and the dark section, crossfading smoothly
   through pure paper → Codex Sky periwinkle → deep cobalt
   sapphire → pure obsidian ink as the scroll crossover
   moves through the viewport.

   100% GPU-composited (`opacity` & `transform` only).
   ────────────────────────────────────────────────────────── */

export default function ScrollSurfaceMorph({
  lightSection,
  darkHeading,
  darkLead,
  darkContent,
  onProgress,
}: {
  lightSection: ReactNode;
  darkHeading: string;
  darkLead?: string;
  darkContent: ReactNode;
  onProgress?: (progress: number) => void;
}) {
  const reduceMotion = useReducedMotion() ?? false;
  const triggerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: triggerRef,
    offset: ["start 0.92", "end 0.15"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    onProgress?.(latest);
  });

  // 3-stage GPU opacity morph across the entire sticky viewport backdrop
  const skyMistOpacity = useTransform(
    scrollYProgress,
    [0.05, 0.36, 0.72],
    [0, 0.92, 0],
  );
  const twilightOpacity = useTransform(
    scrollYProgress,
    [0.28, 0.62, 0.92],
    [0, 0.95, 0.18],
  );
  const obsidianOpacity = useTransform(scrollYProgress, [0.52, 0.88], [0, 1]);

  // Light content gently recedes as the surface deepens into night
  const lightOpacity = useTransform(scrollYProgress, [0.35, 0.85], [1, 0.25]);
  const lightY = useTransform(scrollYProgress, [0.35, 0.9], [0, -18]);

  // Dark heading awakens smoothly in lockstep with the obsidian lock-in
  const darkHeadingOpacity = useTransform(scrollYProgress, [0.34, 0.74], [0.1, 1]);
  const darkHeadingY = useTransform(scrollYProgress, [0.34, 0.76], [28, 0]);
  const rimOpacity = useTransform(scrollYProgress, [0.3, 0.58, 0.88], [0, 0.85, 0.2]);
  const rimScaleX = useTransform(scrollYProgress, [0.3, 0.65], [0.3, 1]);

  if (reduceMotion) {
    return (
      <div>
        <div className="bg-paper text-ink">{lightSection}</div>
        <div className="bg-ink text-white">
          <div className="mx-auto max-w-4xl px-6 pb-8 pt-20 text-center sm:px-10 lg:pt-28">
            <h2 className="font-display text-display font-semibold tracking-tight text-white">
              {darkHeading}
            </h2>
            {darkLead && (
              <p className="mx-auto mt-4 max-w-xl text-lead text-white/60">
                {darkLead}
              </p>
            )}
          </div>
          {darkContent}
        </div>
      </div>
    );
  }

  return (
    <div className="relative bg-paper">
      {/* Sticky full-viewport backdrop that morphs behind both real sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none sticky top-0 z-0 h-svh w-full overflow-hidden bg-paper"
      >
        {/* Stage 1: Luminous Codex Sky mist */}
        <m.div
          style={{ opacity: skyMistOpacity }}
          className="atmo-codex-light-base absolute inset-0"
        >
          <div className="atmo-codex-light-veil atmo-drift-a absolute -inset-12" />
        </m.div>

        {/* Stage 2: Deep cobalt-sapphire twilight */}
        <m.div
          style={{ opacity: twilightOpacity }}
          className="atmo-codex-dark-base absolute inset-0"
        >
          <div className="atmo-codex-dark-veil atmo-drift-b absolute -inset-12" />
        </m.div>

        {/* Stage 3: Pure obsidian ink settle */}
        <m.div
          style={{ opacity: obsidianOpacity }}
          className="absolute inset-0 bg-ink"
        />

        <FilmGrain tone="dark" />
      </div>

      {/* Real scrolling page content lifted smoothly over the morphing backdrop */}
      <div className="relative z-10 -mt-[100svh]">
        <m.div style={{ opacity: lightOpacity, y: lightY }}>
          {lightSection}
        </m.div>

        {/* Scroll-crossover sensor zone containing the emerging dark heading */}
        <div
          ref={triggerRef}
          className="relative mx-auto flex min-h-[58svh] max-w-4xl flex-col items-center justify-center px-6 py-20 text-center sm:px-10 lg:min-h-[68svh]"
        >
          <m.div
            aria-hidden="true"
            style={{ opacity: rimOpacity, scaleX: rimScaleX }}
            className="atmo-aura-rim-dark mb-10 h-px w-full max-w-lg origin-center"
          />

          <m.div style={{ opacity: darkHeadingOpacity, y: darkHeadingY }}>
            <h2 className="font-display text-hero font-semibold tracking-tight text-balance text-white">
              {darkHeading}
            </h2>
            {darkLead && (
              <p className="mx-auto mt-5 max-w-xl text-lead text-white/65">
                {darkLead}
              </p>
            )}
          </m.div>
        </div>

        {/* Dark section rides straight on top of the now-obsidian surface */}
        <div>{darkContent}</div>
      </div>
    </div>
  );
}
