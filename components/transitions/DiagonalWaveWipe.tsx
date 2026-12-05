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
   Option 04 · Diagonal Silk Wavefront Wipe (2D Canvas)

   Compact 155svh scroll track (~0.55svh pinned finish):
     · Three layered, phase-shifted diagonal silk curves
       sweep upward from bottom-right to top-left across
       the white canvas.
     · Above the crest: pure paper (#ffffff).
     · Along the curved wavefront: luminous ice-sky →
       periwinkle → primary blue → cobalt → deep sapphire.
     · Behind the crest: pure obsidian (#09090b) carrying
       the emerging dark heading and timeline origin node.
   ────────────────────────────────────────────────────────── */

function clamp01(v: number) {
  return v <= 0 ? 0 : v >= 1 ? 1 : v;
}

function easeInOutSine(t: number) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

type WaveLayer = {
  offsetY: number;
  tiltScale: number;
  phaseShift: number;
  ampScale: number;
  bandHeight: number;
  stops: readonly [number, string][];
};

const WAVE_LAYERS: readonly WaveLayer[] = [
  // Leading airy ice-sky & periwinkle refraction ribbon
  {
    offsetY: -0.15,
    tiltScale: 1.08,
    phaseShift: 0.4,
    ampScale: 1.18,
    bandHeight: 0.34,
    stops: [
      [0, "rgba(238, 245, 255, 0)"],
      [0.18, "rgba(219, 233, 255, 0.92)"],
      [0.44, "rgba(124, 154, 255, 0.92)"],
      [0.72, "rgba(41, 151, 255, 0.86)"],
      [1, "rgba(29, 92, 255, 0.92)"],
    ],
  },
  // Mid electric cobalt & deep sapphire plasma wave
  {
    offsetY: -0.075,
    tiltScale: 1.0,
    phaseShift: 1.75,
    ampScale: 0.95,
    bandHeight: 0.28,
    stops: [
      [0, "rgba(41, 151, 255, 0.25)"],
      [0.24, "rgba(41, 151, 255, 0.95)"],
      [0.54, "rgba(29, 92, 255, 0.96)"],
      [0.82, "rgba(13, 43, 107, 0.98)"],
      [1, "rgba(9, 9, 11, 1)"],
    ],
  },
  // Primary obsidian night wavefront sealing into pure bg-ink
  {
    offsetY: 0,
    tiltScale: 0.92,
    phaseShift: 3.1,
    ampScale: 0.72,
    bandHeight: 0.22,
    stops: [
      [0, "rgba(13, 43, 107, 0.65)"],
      [0.35, "rgba(11, 24, 56, 0.96)"],
      [0.75, "rgba(9, 9, 11, 1)"],
      [1, "rgba(9, 9, 11, 1)"],
    ],
  },
];

export default function DiagonalWaveWipe({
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

  const headingOpacity = useTransform(scrollYProgress, [0.46, 0.8], [0, 1]);
  const headingY = useTransform(scrollYProgress, [0.46, 0.84], [26, 0]);
  const headingScale = useTransform(scrollYProgress, [0.46, 0.84], [0.965, 1]);
  const markerOpacity = useTransform(scrollYProgress, [0.56, 0.84], [0, 1]);
  const markerScale = useTransform(scrollYProgress, [0.56, 0.84], [0.4, 1]);
  const spineScaleY = useTransform(scrollYProgress, [0.68, 0.96], [0, 1]);

  const drawFrame = useCallback((p: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    if (w === 0 || h === 0) return;

    const raw = clamp01((p - 0.06) / 0.78);
    const t = easeInOutSine(raw);

    // Clear with pure paper before sweep completes; pure obsidian once cleared
    if (raw >= 0.998) {
      ctx.fillStyle = "#09090b";
      ctx.fillRect(0, 0, w, h);
      return;
    }

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);

    if (raw <= 0.001) return;

    // Envelope swells wave undulation mid-sweep and flattens cleanly at start & end
    const envelope = Math.sin(raw * Math.PI);
    const baseTilt = h * 0.24;
    const baseY = h * (1.28 - t * 1.66);
    const segments = 56;

    for (let l = 0; l < WAVE_LAYERS.length; l++) {
      const layer = WAVE_LAYERS[l];
      const layerY = baseY + layer.offsetY * h;
      const tilt = baseTilt * layer.tiltScale;
      const amp1 = h * 0.065 * layer.ampScale * envelope;
      const amp2 = h * 0.028 * layer.ampScale * envelope;
      const phase = t * Math.PI * 2.2 + layer.phaseShift;

      ctx.beginPath();
      for (let i = 0; i <= segments; i++) {
        const u = i / segments;
        const x = u * w;
        const y =
          layerY +
          (0.5 - u) * tilt +
          Math.sin(u * Math.PI * 1.65 + phase) * amp1 +
          Math.cos(u * Math.PI * 3.1 - phase * 1.25) * amp2;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h + 4);
      ctx.lineTo(0, h + 4);
      ctx.closePath();

      // Gradient oriented roughly perpendicular to the diagonal wavefront
      const gx0 = w * 0.44;
      const gy0 = layerY - h * 0.04;
      const gx1 = w * 0.56;
      const gy1 = layerY + layer.bandHeight * h;
      const grad = ctx.createLinearGradient(gx0, gy0, gx1, gy1);
      for (const [stop, color] of layer.stops) {
        grad.addColorStop(stop, color);
      }

      ctx.fillStyle = grad;
      ctx.fill();
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduceMotion) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      // Capped internal resolution scaled smoothly by GPU keeps scroll scrubbing <0.3ms/frame
      canvas.width = Math.max(360, Math.min(720, Math.round(rect.width * 0.65)));
      canvas.height = Math.max(240, Math.min(480, Math.round(rect.height * 0.65)));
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
    <div ref={trackRef} className="relative h-[155svh] bg-paper">
      <div className="sticky top-0 flex h-svh w-full flex-col items-center justify-center overflow-hidden bg-paper text-white">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        <FilmGrain tone="dark" />

        {/* Emerging dark heading revealed directly behind the passing obsidian wavefront */}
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
