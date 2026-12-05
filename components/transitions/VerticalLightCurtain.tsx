"use client";

import { useCallback, useEffect, useRef } from "react";
import {
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

import { FilmGrain } from "@/components/atmosphere/shared";

/* ──────────────────────────────────────────────────────────
   Option 01 · Vertical Light-Curtain Split (Sui-inspired)

   A full-viewport sticky 2D canvas renders layered vertical
   anamorphic light ribbons (obsidian, sapphire, cobalt,
   primary blue, and ice-sky highlights).

   Scroll choreography over a 250svh track:
     0.00 → 0.40 : Full-bleed vertical light curtain rises
                   upward from the bottom edge over the
                   preceding white section.
     0.40 → 0.45 : Pinned full-screen lock with subtle
                   optical lateral drift.
     0.45 → 0.88 : Light ribbons physically part outward
                   left & right from the center, revealing
                   the dark section heading and timeline
                   origin marker in pure obsidian.
     0.88 → 1.00 : Clean settle before unpinning straight
                   into the dark section content below.
   ────────────────────────────────────────────────────────── */

type StreakBand = {
  /** Normalized center x in [0, 1] at rest */
  x: number;
  /** Normalized width in [0, 1] */
  w: number;
  /** RGB triplet string */
  rgb: string;
  /** Peak opacity */
  alpha: number;
  /** Individual outward speed multiplier during split */
  speed: number;
  /** Subtle lateral shimmer phase while rising */
  drift: number;
};

const PALETTE = {
  ink: "9, 9, 11",
  sapphire: "13, 43, 107",
  cobalt: "29, 92, 255",
  primary: "41, 151, 255",
  sky: "124, 185, 255",
  ice: "219, 238, 255",
  white: "242, 248, 255",
} as const;

function createRng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildBands(): StreakBand[] {
  const rng = createRng(20261203);
  const bands: StreakBand[] = [
    // Macro luminous columns (asymmetric Sui-like composition:
    // vibrant left edge, deep obsidian valley left-of-center, bright wide right sweep)
    { x: 0.04, w: 0.14, rgb: PALETTE.primary, alpha: 0.92, speed: 1.0, drift: 0.014 },
    { x: 0.09, w: 0.055, rgb: PALETTE.ice, alpha: 0.72, speed: 1.08, drift: -0.01 },
    { x: 0.16, w: 0.11, rgb: PALETTE.cobalt, alpha: 0.88, speed: 1.05, drift: 0.012 },
    { x: 0.23, w: 0.08, rgb: PALETTE.sapphire, alpha: 0.85, speed: 1.12, drift: -0.008 },

    // Dramatic dark obsidian valley left-of-center
    { x: 0.34, w: 0.16, rgb: PALETTE.ink, alpha: 0.95, speed: 1.16, drift: 0.006 },
    { x: 0.45, w: 0.09, rgb: PALETTE.sapphire, alpha: 0.85, speed: 1.18, drift: -0.01 },

    // Broad luminous cobalt → sky → ice sweep on center-right & right
    { x: 0.56, w: 0.18, rgb: PALETTE.cobalt, alpha: 0.9, speed: 1.18, drift: 0.012 },
    { x: 0.66, w: 0.22, rgb: PALETTE.primary, alpha: 0.95, speed: 1.12, drift: -0.014 },
    { x: 0.74, w: 0.11, rgb: PALETTE.sky, alpha: 0.82, speed: 1.08, drift: 0.01 },
    { x: 0.79, w: 0.042, rgb: PALETTE.white, alpha: 0.68, speed: 1.06, drift: -0.012 },
    { x: 0.86, w: 0.16, rgb: PALETTE.primary, alpha: 0.9, speed: 1.02, drift: 0.01 },
    { x: 0.94, w: 0.13, rgb: PALETTE.cobalt, alpha: 0.9, speed: 0.98, drift: -0.008 },
  ];

  // Layered fine optical light streaks for authentic lens-refraction texture
  const colors = [
    PALETTE.sapphire,
    PALETTE.cobalt,
    PALETTE.primary,
    PALETTE.sky,
    PALETTE.ice,
    PALETTE.ink,
  ] as const;

  for (let i = 0; i < 48; i++) {
    const x = rng();
    // Keep the obsidian valley (0.28..0.44) darker and deeper
    const inValley = x > 0.27 && x < 0.44;
    const cPick = rng();
    const rgb = inValley
      ? cPick < 0.58
        ? PALETTE.ink
        : cPick < 0.86
          ? PALETTE.sapphire
          : PALETTE.cobalt
      : colors[Math.floor(rng() * colors.length)];

    const isFilament = rng() < 0.28;
    bands.push({
      x,
      w: isFilament ? 0.006 + rng() * 0.014 : 0.02 + rng() * 0.065,
      rgb,
      alpha: isFilament ? 0.35 + rng() * 0.55 : 0.28 + rng() * 0.52,
      speed: 0.94 + rng() * 0.32,
      drift: (rng() - 0.5) * 0.036,
    });
  }

  return bands;
}

const BANDS = buildBands();

function clamp01(v: number) {
  return v <= 0 ? 0 : v >= 1 ? 1 : v;
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutQuart(t: number) {
  return 1 - Math.pow(1 - t, 4);
}

export default function VerticalLightCurtain({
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
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start end", "end end"],
  });

  // Heading & origin marker emerge smoothly as the black center widens
  const headingOpacity = useTransform(scrollYProgress, [0.46, 0.78], [0.06, 1]);
  const headingY = useTransform(scrollYProgress, [0.46, 0.82], [28, 0]);
  const headingScale = useTransform(scrollYProgress, [0.46, 0.82], [0.965, 1]);
  const markerOpacity = useTransform(scrollYProgress, [0.54, 0.84], [0, 1]);
  const markerScale = useTransform(scrollYProgress, [0.54, 0.84], [0.4, 1]);
  const spineScaleY = useTransform(scrollYProgress, [0.68, 0.96], [0, 1]);

  const drawFrame = useCallback((p: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    if (w === 0 || h === 0) return;

    // 0.00 -> 0.44: curtain rising & alive shimmer; 0.44 -> 0.88: center split outward
    const risePhase = clamp01(p / 0.44);
    const splitRaw = clamp01((p - 0.44) / 0.44);
    const split = easeInOutCubic(splitRaw);
    const aperture = easeOutQuart(splitRaw);

    // Clear to obsidian ink (transparent once fully parted so nothing flashes)
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = `rgb(${PALETTE.ink})`;
    ctx.fillRect(0, 0, w, h);

    if (splitRaw >= 0.998) return;

    // Draw layered vertical ribbons parting left & right around x = 0.5
    for (let i = 0; i < BANDS.length; i++) {
      const b = BANDS[i];
      const side = b.x < 0.5 ? -1 : 1;
      const distFromCenter = Math.abs(b.x - 0.5);
      // Inner ribbons accelerate first; outer ones trail smoothly behind
      const localShift = split * (0.64 + (0.5 - distFromCenter) * 0.22) * b.speed;
      const shimmer = Math.sin(risePhase * Math.PI * 1.15 + i * 0.4) * b.drift;
      const cxNorm = b.x + shimmer + side * localShift;
      const wNorm = b.w * (1 + split * 0.38);

      const x0 = (cxNorm - wNorm * 0.5) * w;
      const x1 = (cxNorm + wNorm * 0.5) * w;
      if (x1 < -w * 0.05 || x0 > w * 1.05) continue;

      const grad = ctx.createLinearGradient(x0, 0, x1, 0);
      const fadeOut = 1 - Math.pow(splitRaw, 2.4);
      const peak = b.alpha * fadeOut;
      grad.addColorStop(0, `rgba(${b.rgb}, 0)`);
      grad.addColorStop(0.24, `rgba(${b.rgb}, ${(peak * 0.72).toFixed(3)})`);
      grad.addColorStop(0.5, `rgba(${b.rgb}, ${peak.toFixed(3)})`);
      grad.addColorStop(0.76, `rgba(${b.rgb}, ${(peak * 0.72).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${b.rgb}, 0)`);

      ctx.fillStyle = grad;
      ctx.fillRect(x0, 0, x1 - x0, h);
    }

    // Soft feathered black aperture opening cleanly from the horizontal center
    if (aperture > 0.001) {
      const halfClear = aperture * 0.56 * w;
      const feather = (0.14 + aperture * 0.1) * w;
      const center = w * 0.5;
      const leftEdge = Math.max(0, center - halfClear - feather);
      const rightEdge = Math.min(w, center + halfClear + feather);

      const maskGrad = ctx.createLinearGradient(leftEdge, 0, rightEdge, 0);
      const span = Math.max(1, rightEdge - leftEdge);
      const innerLeft = clamp01((center - halfClear - leftEdge) / span);
      const innerRight = clamp01((center + halfClear - leftEdge) / span);

      maskGrad.addColorStop(0, `rgba(${PALETTE.ink}, 0)`);
      maskGrad.addColorStop(innerLeft, `rgba(${PALETTE.ink}, 1)`);
      maskGrad.addColorStop(innerRight, `rgba(${PALETTE.ink}, 1)`);
      maskGrad.addColorStop(1, `rgba(${PALETTE.ink}, 0)`);

      ctx.fillStyle = maskGrad;
      ctx.fillRect(leftEdge, 0, rightEdge - leftEdge, h);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduceMotion) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      // 1D horizontal resolution up to 960px, tiny vertical height stretched by GPU → <0.1ms/frame
      canvas.width = Math.max(320, Math.min(960, Math.round(rect.width)));
      canvas.height = 16;
      drawFrame(scrollYProgress.get());
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [drawFrame, reduceMotion, scrollYProgress]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!reduceMotion) drawFrame(latest);
    onProgress?.(latest);
  });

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
    <div ref={trackRef} className="relative h-[250svh] bg-ink">
      <div className="sticky top-0 flex h-svh w-full flex-col items-center justify-center overflow-hidden bg-ink text-white">
        {/* Procedural vertical optical light-curtain */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Subtle photographic film grain prevents gradient banding */}
        <FilmGrain tone="dark" />

        {/* Emerging dark section heading directly inside the opening center */}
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

        {/* Origin square marker & dashed spine connecting into the timeline below */}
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
