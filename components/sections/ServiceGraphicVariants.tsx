"use client";

import { useId, type CSSProperties, type ReactElement } from "react";

/* ──────────────────────────────────────────────────────────
   ServiceGraphicVariants — 12 calibrated dark-mode animated
   SVG illustrations (3 distinct visual directions per service
   category), crafted in a unified obsidian-glass + Codex Sky
   architectural visual system.

   Every graphic shares:
     · viewBox="0 0 420 220" (balanced wide card proportions)
     · unique `useId()` SVG <defs> scoping (zero ID collisions)
     · directional specular strokes & smoked-glass depth fills
     · smooth GPU / stroke-dashoffset CSS loops (`sg-*`)
     · graceful static rendering when `live={false}` or under
       `prefers-reduced-motion: reduce`
   ────────────────────────────────────────────────────────── */

export type ServiceCategoryKey = "ai" | "product" | "testing" | "search";

export type ServiceGraphicVariantId =
  | "ai-conduit"
  | "ai-prism"
  | "ai-orbit"
  | "product-stage"
  | "product-system"
  | "product-strata"
  | "testing-scanner"
  | "testing-shield"
  | "testing-graph"
  | "search-citation"
  | "search-ascent"
  | "search-beacon";

export type ServiceGraphicMeta = {
  id: ServiceGraphicVariantId;
  category: ServiceCategoryKey;
  option: "A" | "B" | "C";
  name: string;
  tagline: string;
};

export type ServiceCategoryMeta = {
  key: ServiceCategoryKey;
  n: string;
  title: string;
  desc: string;
  defaultVariant: ServiceGraphicVariantId;
};

export const SERVICE_CATEGORIES: readonly ServiceCategoryMeta[] = [
  {
    key: "ai",
    n: "01",
    title: "Artificial Intelligence",
    desc: "Build intelligent systems that turn your data and workflows into useful tools.",
    defaultVariant: "ai-conduit",
  },
  {
    key: "product",
    n: "02",
    title: "Product & Platform Development",
    desc: "Design and build digital products, from customer experiences to business systems.",
    defaultVariant: "product-stage",
  },
  {
    key: "testing",
    n: "03",
    title: "Software Testing & QA",
    desc: "Improve software reliability with thorough testing and AI-powered automation.",
    defaultVariant: "testing-scanner",
  },
  {
    key: "search",
    n: "04",
    title: "SEO & AI Search Visibility",
    desc: "Improve how your business is discovered across search engines and AI-generated answers.",
    defaultVariant: "search-citation",
  },
];

export const SERVICE_GRAPHIC_VARIANTS: readonly ServiceGraphicMeta[] = [
  // 01 · Artificial Intelligence
  {
    id: "ai-conduit",
    category: "ai",
    option: "A",
    name: "Inference Conduit",
    tagline: "Data streams converge through a beveled silicon core into structured actions.",
  },
  {
    id: "ai-prism",
    category: "ai",
    option: "B",
    name: "Layered Attention Prism",
    tagline: "Elevated smoked-glass isometric stack with an ascending luminance plane.",
  },
  {
    id: "ai-orbit",
    category: "ai",
    option: "C",
    name: "Agentic Orchestration Ring",
    tagline: "Calibrated orbital hub sweeping and routing live signals across connected tools.",
  },

  // 02 · Product & Platform Development
  {
    id: "product-stage",
    category: "product",
    option: "A",
    name: "Synced Multi-Device Stage",
    tagline: "Glass desktop workspace and mobile viewport linked by live state telemetry.",
  },
  {
    id: "product-system",
    category: "product",
    option: "B",
    name: "Modular Design System",
    tagline: "Precision UI blocks snapping onto a 12-column architectural blueprint grid.",
  },
  {
    id: "product-strata",
    category: "product",
    option: "C",
    name: "Full-Stack Platform Strata",
    tagline: "Experience, API gateway, and core business ledger unified by vertical conduits.",
  },

  // 03 · Software Testing & QA
  {
    id: "testing-scanner",
    category: "testing",
    option: "A",
    name: "Optical Verification Scanner",
    tagline: "Precision laser sweep resolving live suite checks and latency budgets.",
  },
  {
    id: "testing-shield",
    category: "testing",
    option: "B",
    name: "Regression Fault Interception",
    tagline: "Verification lens catching and resolving an anomalous edge case before release.",
  },
  {
    id: "testing-graph",
    category: "testing",
    option: "C",
    name: "Autonomous Coverage Matrix",
    tagline: "Explorer reticle traversing and verifying connected application states.",
  },

  // 04 · SEO & AI Search Visibility
  {
    id: "search-citation",
    category: "search",
    option: "A",
    name: "AI Answer & Citation",
    tagline: "Featured authority source feeding directly into a cited AI-generated answer.",
  },
  {
    id: "search-ascent",
    category: "search",
    option: "B",
    name: "Precision Ranking Ascent",
    tagline: "Frosted-glass telemetry pillars climbing along a luminous visibility curve.",
  },
  {
    id: "search-beacon",
    category: "search",
    option: "C",
    name: "Semantic Authority Beacon",
    tagline: "Entity graph converging structured signals upward into top search visibility.",
  },
];

type ArtProps = {
  uid: string;
  live: boolean;
};

function cssVars(vars: Record<string, string>): CSSProperties {
  return vars as CSSProperties;
}

/* ══════════════════════════════════════════════════════════
   01 · ARTIFICIAL INTELLIGENCE
   ══════════════════════════════════════════════════════════ */

/** 01-A · Inference Conduit */
function AiConduit({ uid, live }: ArtProps) {
  const conduits = [
    { d: "M116 58 C148 58 148 96 174 96", delay: "0ms" },
    { d: "M116 110 L174 110", delay: "550ms" },
    { d: "M116 162 C148 162 148 124 174 124", delay: "1100ms" },
  ];

  return (
    <>
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#52acff" stopOpacity="0.34" />
          <stop offset="45%" stopColor="#1d5cff" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1d212c" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#0f1117" stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="50%" stopColor="#7c9aff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id={`${uid}-beam`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7c9aff" stopOpacity="0.2" />
          <stop offset="55%" stopColor="#52acff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
        </linearGradient>
      </defs>

      {/* Ambient core backlight */}
      <circle
        cx="212"
        cy="110"
        r="92"
        fill={`url(#${uid}-glow)`}
        className={live ? "sg-glow-breathe" : undefined}
        style={cssVars({ "--dur": "4.2s" })}
      />

      {/* Left input source capsules */}
      {[
        { y: 44, w1: 38, w2: 24, kind: "db" },
        { y: 96, w1: 42, w2: 30, kind: "doc" },
        { y: 148, w1: 34, w2: 26, kind: "api" },
      ].map((row, idx) => (
        <g key={row.y}>
          <rect
            x="32"
            y={row.y}
            width="84"
            height="28"
            rx="7"
            fill={`url(#${uid}-glass)`}
            stroke="rgba(255,255,255,0.13)"
            strokeWidth="1"
          />
          <line
            x1="40"
            y1={row.y + 0.5}
            x2="108"
            y2={row.y + 0.5}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="0.9"
          />
          {/* Minimal crisp geometric source glyph */}
          {row.kind === "db" && (
            <g stroke="rgba(185,195,255,0.75)" strokeWidth="1.1" fill="none">
              <ellipse cx="46" cy={row.y + 10.5} rx="4.5" ry="2" />
              <path d={`M41.5 ${row.y + 10.5} v7 c0 1.2 2 2 4.5 2 s4.5-.8 4.5-2 v-7`} />
            </g>
          )}
          {row.kind === "doc" && (
            <g stroke="rgba(185,195,255,0.75)" strokeWidth="1.1" fill="none">
              <rect x="42" y={row.y + 8.5} width="8" height="11" rx="1.5" />
              <line x1="44.2" y1={row.y + 12} x2="47.8" y2={row.y + 12} />
              <line x1="44.2" y1={row.y + 15.5} x2="47" y2={row.y + 15.5} />
            </g>
          )}
          {row.kind === "api" && (
            <g stroke="rgba(185,195,255,0.75)" strokeWidth="1.1" fill="none" strokeLinecap="round">
              <path d={`M44.5 ${row.y + 10.5} L41.5 ${row.y + 14} L44.5 ${row.y + 17.5}`} />
              <path d={`M47.5 ${row.y + 10.5} L50.5 ${row.y + 14} L47.5 ${row.y + 17.5}`} />
            </g>
          )}
          {/* Micro skeleton lines */}
          <rect x="58" y={row.y + 9.5} width={row.w1} height="3" rx="1.5" fill="rgba(255,255,255,0.42)" />
          <rect x="58" y={row.y + 16} width={row.w2} height="2.5" rx="1.25" fill="rgba(255,255,255,0.16)" />
          {/* Terminal port pin */}
          <circle
            cx="116"
            cy={row.y + 14}
            r="2.2"
            fill={idx === 1 ? "#52acff" : "rgba(255,255,255,0.45)"}
          />
        </g>
      ))}

      {/* Input optical fiber rails + animated light packets */}
      {conduits.map((c, idx) => (
        <g key={idx}>
          <path d={c.d} stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" fill="none" />
          <path
            d={c.d}
            stroke={`url(#${uid}-beam)`}
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="24 96"
            className={live ? "sg-flow" : undefined}
            style={cssVars({
              "--dur": "3.2s",
              "--d": c.delay,
              "--dash-start": "96",
              "--dash-end": "-42",
            })}
          />
        </g>
      ))}

      {/* Central Neural Core */}
      <g>
        {/* Outer architectural bracket frame */}
        <rect
          x="166"
          y="64"
          width="92"
          height="92"
          rx="20"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        {/* Core beveled silicon die */}
        <rect
          x="174"
          y="72"
          width="76"
          height="76"
          rx="16"
          fill={`url(#${uid}-glass)`}
          stroke="rgba(124,154,255,0.42)"
          strokeWidth="1.2"
        />
        <line
          x1="186"
          y1="72.6"
          x2="238"
          y2="72.6"
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.2"
        />

        {/* Rotating precision aperture ring */}
        <g
          className={live ? "sg-origin sg-spin-slow" : "sg-origin"}
          style={cssVars({ "--dur": "16s" })}
        >
          <circle
            cx="212"
            cy="110"
            r="25"
            stroke="rgba(82,172,255,0.28)"
            strokeWidth="1"
            strokeDasharray="18 8 6 8"
          />
        </g>

        {/* Inner 3x3 precision silicon matrix */}
        {[-12, 0, 12].map((dx) =>
          [-12, 0, 12].map((dy) => {
            const center = dx === 0 && dy === 0;
            return (
              <rect
                key={`${dx}${dy}`}
                x={212 + dx - (center ? 3.5 : 2)}
                y={110 + dy - (center ? 3.5 : 2)}
                width={center ? 7 : 4}
                height={center ? 7 : 4}
                rx={center ? 2 : 1}
                fill={center ? "#52acff" : "rgba(255,255,255,0.22)"}
                className={center && live ? "sg-origin sg-pulse-soft" : undefined}
                style={center ? cssVars({ "--dur": "2.8s" }) : undefined}
              />
            );
          }),
        )}
      </g>

      {/* Focused output beam */}
      <path d="M250 110 L294 110" stroke="rgba(255,255,255,0.16)" strokeWidth="1.4" />
      <path
        d="M250 110 L294 110"
        stroke={`url(#${uid}-beam)`}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="18 52"
        className={live ? "sg-flow" : undefined}
        style={cssVars({
          "--dur": "3.2s",
          "--d": "900ms",
          "--dash-start": "52",
          "--dash-end": "-30",
        })}
      />
      <circle cx="294" cy="110" r="2.6" fill="#52acff" />

      {/* Right structured output card */}
      <g>
        <rect
          x="294"
          y="50"
          width="94"
          height="120"
          rx="11"
          fill={`url(#${uid}-glass)`}
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.1"
        />
        <line
          x1="304"
          y1="50.6"
          x2="378"
          y2="50.6"
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.1"
        />
        {/* Header strip */}
        <rect x="306" y="62" width="38" height="3.5" rx="1.75" fill="rgba(255,255,255,0.55)" />
        <rect x="358" y="61" width="18" height="6" rx="3" fill="rgba(82,172,255,0.24)" stroke="rgba(82,172,255,0.55)" strokeWidth="0.8" />
        <line x1="306" y1="75" x2="376" y2="75" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

        {/* Structured synthesized rows lighting sequentially */}
        {[
          { y: 86, w: 54, d: "650ms" },
          { y: 112, w: 62, d: "1150ms" },
          { y: 138, w: 46, d: "1650ms" },
        ].map((item, idx) => (
          <g
            key={item.y}
            className={live ? "sg-step-light" : undefined}
            style={cssVars({ "--dur": "3.2s", "--d": item.d })}
          >
            <rect
              x="306"
              y={item.y}
              width="70"
              height="18"
              rx="4.5"
              fill={idx === 0 ? "rgba(41,151,255,0.12)" : "rgba(255,255,255,0.035)"}
              stroke={idx === 0 ? "rgba(82,172,255,0.45)" : "rgba(255,255,255,0.1)"}
              strokeWidth="0.9"
            />
            <rect x="313" y={item.y + 7} width={item.w - 14} height="3.2" rx="1.6" fill={idx === 0 ? "#b9c3ff" : "rgba(255,255,255,0.52)"} />
          </g>
        ))}
      </g>
    </>
  );
}

/** 01-B · Layered Attention Prism */
function AiPrism({ uid, live }: ArtProps) {
  const plate = (cy: number) =>
    `M210 ${cy - 40} L316 ${cy} L210 ${cy + 40} L104 ${cy} Z`;
  const sideLeft = (cy: number) =>
    `M104 ${cy} L210 ${cy + 40} L210 ${cy + 46} L104 ${cy + 6} Z`;
  const sideRight = (cy: number) =>
    `M316 ${cy} L210 ${cy + 40} L210 ${cy + 46} L316 ${cy + 6} Z`;

  const layers = [
    { cy: 150, accent: false, delay: "0ms" },
    { cy: 112, accent: false, delay: "650ms" },
    { cy: 74, accent: true, delay: "1300ms" },
  ];

  // Precision 3x3 isometric grid projected onto mid plate (cy=112)
  const midPts: [number, number][] = [];
  for (let gx = -1; gx <= 1; gx++) {
    for (let gy = -1; gy <= 1; gy++) {
      midPts.push([210 + (gx - gy) * 26, 112 + (gx + gy) * 10]);
    }
  }

  return (
    <>
      <defs>
        <radialGradient id={`${uid}-amb`} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#2997ff" stopOpacity="0.28" />
          <stop offset="52%" stopColor="#1d5cff" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-plate`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e2433" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#0e1118" stopOpacity="0.94" />
        </linearGradient>
        <linearGradient id={`${uid}-plate-top`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#273a66" stopOpacity="0.88" />
          <stop offset="55%" stopColor="#16213c" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0e121c" stopOpacity="0.94" />
        </linearGradient>
        <linearGradient id={`${uid}-edge`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7c9aff" stopOpacity="0.25" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#52acff" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id={`${uid}-vbeam`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#1d5cff" stopOpacity="0" />
          <stop offset="50%" stopColor="#52acff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Soft ambient aura */}
      <ellipse cx="210" cy="112" rx="140" ry="76" fill={`url(#${uid}-amb)`} />

      {/* Precision left/right architectural layer elevation ticks */}
      {[150, 112, 74].map((cy, idx) => (
        <g key={cy} opacity={idx === 2 ? 0.72 : 0.32}>
          <line x1="68" y1={cy} x2="90" y2={cy} stroke="rgba(255,255,255,0.45)" strokeWidth="0.9" />
          <rect x="54" y={cy - 2} width="8" height="4" rx="1" fill={idx === 2 ? "#52acff" : "rgba(255,255,255,0.35)"} />
          <line x1="330" y1={cy} x2="352" y2={cy} stroke="rgba(255,255,255,0.45)" strokeWidth="0.9" />
          <circle cx="358" cy={cy} r="2" fill={idx === 2 ? "#7c9aff" : "rgba(255,255,255,0.28)"} />
        </g>
      ))}

      {/* Back corner vertical guide rails */}
      <line x1="210" y1="34" x2="210" y2="110" stroke="rgba(255,255,255,0.09)" strokeDasharray="2 4" />
      <line x1="104" y1="74" x2="104" y2="156" stroke="rgba(255,255,255,0.09)" strokeDasharray="2 4" />
      <line x1="316" y1="74" x2="316" y2="156" stroke="rgba(255,255,255,0.09)" strokeDasharray="2 4" />

      {/* Three smoked-glass isometric plates */}
      {layers.map((layer, idx) => (
        <g key={layer.cy}>
          {/* Plate side depth bevels */}
          <path d={sideLeft(layer.cy)} fill="#0c0e14" stroke="rgba(255,255,255,0.09)" strokeWidth="0.8" />
          <path d={sideRight(layer.cy)} fill="#111520" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />

          {/* Main glass plate surface */}
          <path
            d={plate(layer.cy)}
            fill={layer.accent ? `url(#${uid}-plate-top)` : `url(#${uid}-plate)`}
            stroke={layer.accent ? "rgba(82,172,255,0.62)" : "rgba(255,255,255,0.18)"}
            strokeWidth={layer.accent ? "1.25" : "1"}
          />

          {/* Ascending illumination pulse per layer */}
          <path
            d={plate(layer.cy)}
            fill="rgba(82,172,255,0.14)"
            stroke={`url(#${uid}-edge)`}
            strokeWidth="1.2"
            className={live ? "sg-step-light" : undefined}
            style={cssVars({ "--dur": "3.8s", "--d": layer.delay })}
          />

          {/* Layer-specific subtle inner precision detail */}
          {idx === 0 && (
            <path
              d="M156 150 L210 130 L264 150 L210 170 Z"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeDasharray="3 4"
            />
          )}

          {idx === 1 &&
            midPts.map(([px, py], k) => (
              <circle
                key={k}
                cx={px}
                cy={py}
                r={k === 4 ? 3 : 1.9}
                fill={k === 4 ? "#52acff" : "rgba(185,195,255,0.55)"}
              />
            ))}

          {idx === 2 && (
            <>
              <path
                d="M168 74 L210 58 L252 74 L210 90 Z"
                fill="rgba(82,172,255,0.1)"
                stroke="rgba(185,195,255,0.5)"
                strokeWidth="0.9"
              />
              <circle cx="210" cy="74" r="4" fill="#ffffff" />
            </>
          )}
        </g>
      ))}

      {/* Vertical optical signal columns ascending through layers */}
      {[178, 210, 242].map((x, idx) => (
        <g key={x}>
          <line
            x1={x}
            y1={idx === 1 ? 150 : 142}
            x2={x}
            y2={idx === 1 ? 34 : 74}
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />
          <line
            x1={x}
            y1={idx === 1 ? 150 : 142}
            x2={x}
            y2={idx === 1 ? 34 : 74}
            stroke={`url(#${uid}-vbeam)`}
            strokeWidth={idx === 1 ? "2" : "1.4"}
            strokeLinecap="round"
            strokeDasharray="22 100"
            className={live ? "sg-flow" : undefined}
            style={cssVars({
              "--dur": "3.4s",
              "--d": `${idx * 350}ms`,
              "--dash-start": "100",
              "--dash-end": "-40",
            })}
          />
        </g>
      ))}

      {/* Clean geometric optical focus ring at top apex */}
      <g
        className={live ? "sg-origin sg-pulse-soft" : "sg-origin"}
        style={cssVars({ "--dur": "3.4s" })}
      >
        <ellipse
          cx="210"
          cy="34"
          rx="18"
          ry="7"
          fill="rgba(82,172,255,0.12)"
          stroke="rgba(185,195,255,0.75)"
          strokeWidth="1.1"
        />
        <circle cx="210" cy="34" r="2.6" fill="#ffffff" />
      </g>
    </>
  );
}

/** 01-C · Agentic Orchestration Ring */
function AiOrbit({ uid, live }: ArtProps) {
  const satellites = [
    { x: 64, y: 50, side: "left", d: "M82 50 C128 50 144 82 178 96", delay: "0ms" },
    { x: 46, y: 110, side: "left", d: "M64 110 L172 110", delay: "450ms" },
    { x: 64, y: 170, side: "left", d: "M82 170 C128 170 144 138 178 124", delay: "900ms" },
    { x: 356, y: 50, side: "right", d: "M242 96 C276 82 292 50 338 50", delay: "600ms" },
    { x: 374, y: 110, side: "right", d: "M248 110 L356 110", delay: "1050ms" },
    { x: 356, y: 170, side: "right", d: "M242 124 C276 138 292 170 338 170", delay: "1500ms" },
  ];

  // Precision chronograph tick marks around r=78
  const ticks = Array.from({ length: 24 }, (_, i) => {
    const a = (i * 15 * Math.PI) / 180;
    const inner = i % 3 === 0 ? 73 : 76;
    const outer = 80;
    return {
      x1: 210 + Math.cos(a) * inner,
      y1: 110 + Math.sin(a) * inner,
      x2: 210 + Math.cos(a) * outer,
      y2: 110 + Math.sin(a) * outer,
      major: i % 3 === 0,
    };
  });

  return (
    <>
      <defs>
        <radialGradient id={`${uid}-hubglow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#52acff" stopOpacity="0.34" />
          <stop offset="52%" stopColor="#1d5cff" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-sweep`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#52acff" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#52acff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-chip`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1f232e" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#101218" stopOpacity="0.98" />
        </linearGradient>
      </defs>

      {/* Ambient hub light */}
      <circle cx="210" cy="110" r="88" fill={`url(#${uid}-hubglow)`} />

      {/* Concentric architectural orbital tracks */}
      <circle cx="210" cy="110" r="80" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <circle cx="210" cy="110" r="56" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="3 5" />
      <circle cx="210" cy="110" r="38" stroke="rgba(124,154,255,0.32)" strokeWidth="1.1" />

      {/* Calibrated radial ticks */}
      {ticks.map((t, i) => (
        <line
          key={i}
          x1={t.x1.toFixed(1)}
          y1={t.y1.toFixed(1)}
          x2={t.x2.toFixed(1)}
          y2={t.y2.toFixed(1)}
          stroke={t.major ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.12)"}
          strokeWidth={t.major ? "1.1" : "0.8"}
        />
      ))}

      {/* Rotating optical sweep arc */}
      <g
        className={live ? "sg-origin sg-spin-slow" : "sg-origin"}
        style={cssVars({ "--dur": "11s" })}
      >
        <path
          d="M210 110 L210 34 A76 76 0 0 1 276 72 Z"
          fill={`url(#${uid}-sweep)`}
        />
        <line x1="210" y1="110" x2="210" y2="34" stroke="rgba(185,195,255,0.65)" strokeWidth="1.2" />
      </g>

      {/* Satellite bridges + traveling optical packets */}
      {satellites.map((s, idx) => (
        <g key={idx}>
          <path d={s.d} stroke="rgba(255,255,255,0.12)" strokeWidth="1.1" fill="none" />
          <path
            d={s.d}
            stroke={s.side === "left" ? "#7c9aff" : "#52acff"}
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="20 116"
            className={live ? "sg-flow" : undefined}
            style={cssVars({
              "--dur": "3.6s",
              "--d": s.delay,
              "--dash-start": "116",
              "--dash-end": "-36",
            })}
          />
        </g>
      ))}

      {/* 6 crisp satellite tool tiles */}
      {satellites.map((s, idx) => (
        <g key={`sat-${idx}`}>
          <rect
            x={s.x - 16}
            y={s.y - 16}
            width="32"
            height="32"
            rx="8"
            fill={`url(#${uid}-chip)`}
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1"
          />
          <rect
            x={s.x - 16}
            y={s.y - 16}
            width="32"
            height="32"
            rx="8"
            fill="none"
            stroke="rgba(82,172,255,0.55)"
            strokeWidth="1.1"
            className={live ? "sg-step-light" : undefined}
            style={cssVars({ "--dur": "3.6s", "--d": s.delay })}
          />
          {/* Minimal crisp geometric symbol inside each satellite */}
          {idx === 0 && (
            <rect x={s.x - 5} y={s.y - 5} width="10" height="10" rx="2" stroke="rgba(255,255,255,0.65)" strokeWidth="1.2" />
          )}
          {idx === 1 && (
            <g stroke="rgba(255,255,255,0.65)" strokeWidth="1.2">
              <line x1={s.x - 6} y1={s.y - 3} x2={s.x + 6} y2={s.y - 3} />
              <line x1={s.x - 6} y1={s.y + 3} x2={s.x + 3} y2={s.y + 3} />
            </g>
          )}
          {idx === 2 && (
            <circle cx={s.x} cy={s.y} r="4.5" stroke="rgba(255,255,255,0.65)" strokeWidth="1.2" />
          )}
          {idx === 3 && (
            <path d={`M${s.x - 5} ${s.y} L${s.x} ${s.y - 5} L${s.x + 5} ${s.y} L${s.x} ${s.y + 5} Z`} stroke="rgba(185,195,255,0.85)" strokeWidth="1.2" />
          )}
          {idx === 4 && (
            <path d={`M${s.x - 5} ${s.y + 1} L${s.x - 1.5} ${s.y + 4.5} L${s.x + 5.5} ${s.y - 3.5}`} stroke="#52acff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          )}
          {idx === 5 && (
            <g stroke="rgba(185,195,255,0.8)" strokeWidth="1.2" strokeLinecap="round">
              <line x1={s.x - 4} y1={s.y + 4} x2={s.x + 4} y2={s.y - 4} />
              <path d={`M${s.x - 1} ${s.y - 4} H${s.x + 4} V${s.y + 1}`} />
            </g>
          )}
        </g>
      ))}

      {/* Central Reasoning Core */}
      <circle
        cx="210"
        cy="110"
        r="24"
        fill={`url(#${uid}-chip)`}
        stroke="rgba(82,172,255,0.68)"
        strokeWidth="1.3"
      />
      <circle
        cx="210"
        cy="110"
        r="14"
        fill="rgba(41,151,255,0.14)"
        stroke="rgba(185,195,255,0.45)"
        strokeWidth="1"
      />
      <path
        d="M210 102 L217 110 L210 118 L203 110 Z"
        fill="#ffffff"
        className={live ? "sg-origin sg-pulse-soft" : "sg-origin"}
        style={cssVars({ "--dur": "3s" })}
      />
    </>
  );
}

/* ══════════════════════════════════════════════════════════
   02 · PRODUCT & PLATFORM DEVELOPMENT
   ══════════════════════════════════════════════════════════ */

/** 02-A · Synced Multi-Device Stage */
function ProductStage({ uid, live }: ArtProps) {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-glow`} cx="58%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#2997ff" stopOpacity="0.24" />
          <stop offset="60%" stopColor="#1d5cff" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-win`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b1f29" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#0e1016" stopOpacity="0.98" />
        </linearGradient>
        <linearGradient id={`${uid}-area`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#52acff" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#52acff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-phone`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#202533" stopOpacity="0.98" />
          <stop offset="100%" stopColor="#0d0f15" stopOpacity="0.99" />
        </linearGradient>
        <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      <ellipse cx="224" cy="112" rx="164" ry="86" fill={`url(#${uid}-glow)`} />

      {/* Desktop workspace window */}
      <g>
        <rect
          x="36"
          y="26"
          width="264"
          height="158"
          rx="11"
          fill={`url(#${uid}-win)`}
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.1"
        />
        <line x1="48" y1="26.6" x2="288" y2="26.6" stroke={`url(#${uid}-rim)`} strokeWidth="1" />

        {/* Minimal window chrome */}
        <line x1="36" y1="48" x2="300" y2="48" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        {[48, 56, 64].map((cx) => (
          <circle key={cx} cx={cx} cy="37" r="2.2" fill="rgba(255,255,255,0.22)" />
        ))}
        <rect x="116" y="33" width="84" height="8" rx="4" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.7" />

        {/* Left sidebar rail */}
        <line x1="94" y1="48" x2="94" y2="184" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <rect x="46" y="59" width="38" height="12" rx="3.5" fill="rgba(82,172,255,0.16)" stroke="rgba(82,172,255,0.45)" strokeWidth="0.8" />
        {[80, 94, 108, 122, 136].map((y, idx) => (
          <rect
            key={y}
            x="48"
            y={y}
            width={idx % 2 === 0 ? 32 : 24}
            height="3.5"
            rx="1.75"
            fill="rgba(255,255,255,0.18)"
          />
        ))}

        {/* Top KPI metric cards */}
        <rect
          x="106"
          y="58"
          width="84"
          height="36"
          rx="6"
          fill="rgba(255,255,255,0.03)"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="0.9"
        />
        <rect x="114" y="67" width="26" height="3" rx="1.5" fill="rgba(255,255,255,0.24)" />
        <rect x="114" y="76" width="46" height="6" rx="2" fill="rgba(255,255,255,0.68)" />

        {/* Highlighted active KPI synced to mobile */}
        <rect
          x="198"
          y="58"
          width="88"
          height="36"
          rx="6"
          fill="rgba(41,151,255,0.1)"
          stroke="rgba(82,172,255,0.52)"
          strokeWidth="1"
          className={live ? "sg-glow-breathe" : undefined}
          style={cssVars({ "--dur": "3.6s" })}
        />
        <rect x="206" y="67" width="32" height="3" rx="1.5" fill="#7c9aff" />
        <rect x="206" y="76" width="52" height="6" rx="2" fill="#ffffff" />

        {/* Main analytics chart surface */}
        <rect
          x="106"
          y="102"
          width="180"
          height="70"
          rx="7"
          fill="rgba(255,255,255,0.025)"
          stroke="rgba(255,255,255,0.09)"
          strokeWidth="0.9"
        />
        <line x1="114" y1="126" x2="278" y2="126" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 4" />
        <line x1="114" y1="148" x2="278" y2="148" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 4" />
        <path
          d="M114 162 C136 156 152 134 176 138 C202 142 222 114 252 118 C264 120 272 112 278 109 L278 166 L114 166 Z"
          fill={`url(#${uid}-area)`}
        />
        <path
          d="M114 162 C136 156 152 134 176 138 C202 142 222 114 252 118 C264 120 272 112 278 109"
          stroke="#52acff"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
        />
      </g>

      {/* Overlapping sculpted Mobile Viewport (front-right) */}
      <g
        className={live ? "sg-float-slow" : undefined}
        style={cssVars({ "--dur": "5.2s" })}
      >
        {/* Soft cast occlusion shadow */}
        <rect x="268" y="54" width="110" height="148" rx="18" fill="#06070a" opacity="0.72" />
        <rect
          x="276"
          y="46"
          width="104"
          height="148"
          rx="16"
          fill={`url(#${uid}-phone)`}
          stroke="rgba(185,195,255,0.34)"
          strokeWidth="1.2"
        />
        <line x1="292" y1="46.6" x2="364" y2="46.6" stroke="rgba(255,255,255,0.52)" strokeWidth="1" />
        {/* Dynamic island pill */}
        <rect x="314" y="54" width="28" height="4.5" rx="2.25" fill="rgba(255,255,255,0.22)" />

        {/* Synced top mobile hero module */}
        <rect
          x="286"
          y="68"
          width="84"
          height="42"
          rx="8"
          fill="rgba(41,151,255,0.14)"
          stroke="rgba(82,172,255,0.55)"
          strokeWidth="1"
          className={live ? "sg-glow-breathe" : undefined}
          style={cssVars({ "--dur": "3.6s", "--d": "300ms" })}
        />
        <rect x="294" y="77" width="30" height="3" rx="1.5" fill="#b9c3ff" />
        <rect x="294" y="86" width="54" height="5.5" rx="2" fill="#ffffff" />
        <rect x="294" y="96" width="38" height="3" rx="1.5" fill="rgba(255,255,255,0.3)" />

        {/* Mobile mini live curve card */}
        <rect
          x="286"
          y="118"
          width="84"
          height="44"
          rx="8"
          fill="rgba(255,255,255,0.035)"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="0.9"
        />
        <path
          d="M294 150 C306 148 314 134 328 136 C342 138 350 124 362 126"
          stroke="#7c9aff"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="362" cy="126" r="2.6" fill="#ffffff" />

        {/* Bottom mobile navigation pills */}
        <rect x="292" y="172" width="18" height="4" rx="2" fill="#52acff" />
        <rect x="319" y="172" width="18" height="4" rx="2" fill="rgba(255,255,255,0.2)" />
        <rect x="346" y="172" width="18" height="4" rx="2" fill="rgba(255,255,255,0.2)" />
      </g>

      {/* Optical sync arc connecting desktop card to mobile card */}
      <path
        d="M244 58 C264 38 296 38 312 68"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1"
        strokeDasharray="3 4"
        fill="none"
      />
      <path
        d="M244 58 C264 38 296 38 312 68"
        stroke="#52acff"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="18 90"
        className={live ? "sg-flow" : undefined}
        style={cssVars({
          "--dur": "3.6s",
          "--dash-start": "90",
          "--dash-end": "-30",
        })}
      />
    </>
  );
}

/** 02-B · Modular Design System */
function ProductSystem({ uid, live }: ArtProps) {
  const cols = [56, 84, 112, 140, 168, 196, 224, 252, 280, 308, 336, 364];

  return (
    <>
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="52%">
          <stop offset="0%" stopColor="#1d5cff" stopOpacity="0.24" />
          <stop offset="60%" stopColor="#0d2b6b" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-card`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1d222e" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#101218" stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id={`${uid}-hero`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e315c" stopOpacity="0.94" />
          <stop offset="100%" stopColor="#101420" stopOpacity="0.96" />
        </linearGradient>
      </defs>

      <ellipse cx="210" cy="110" rx="158" ry="82" fill={`url(#${uid}-glow)`} />

      {/* Precision 12-column architectural blueprint grid */}
      {cols.map((x) => (
        <line
          key={x}
          x1={x}
          y1="22"
          x2={x}
          y2="198"
          stroke="rgba(255,255,255,0.055)"
          strokeWidth="1"
        />
      ))}
      {[34, 70, 142, 186].map((y) => (
        <line
          key={y}
          x1="46"
          y1={y}
          x2="374"
          y2={y}
          stroke="rgba(255,255,255,0.055)"
          strokeWidth="1"
        />
      ))}

      {/* Corner registration crosses */}
      {[
        [46, 22],
        [374, 22],
        [46, 198],
        [374, 198],
      ].map(([cx, cy], idx) => (
        <g key={idx} stroke="rgba(255,255,255,0.24)" strokeWidth="1">
          <line x1={cx - 4} y1={cy} x2={cx + 4} y2={cy} />
          <line x1={cx} y1={cy - 4} x2={cx} y2={cy + 4} />
        </g>
      ))}

      {/* Snap guide flashes when modules lock into grid */}
      <g
        className={live ? "sg-guide-flash" : undefined}
        style={cssVars({ "--dur": "5.2s" })}
      >
        <line x1="146" y1="30" x2="146" y2="192" stroke="#52acff" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="278" y1="30" x2="278" y2="192" stroke="#52acff" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="56" y1="142" x2="364" y2="142" stroke="#7c9aff" strokeWidth="1" strokeDasharray="3 3" />
      </g>

      {/* Module 1 · Top Navigation Bar (anchored) */}
      <g>
        <rect
          x="64"
          y="34"
          width="292"
          height="26"
          rx="6"
          fill={`url(#${uid}-card)`}
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />
        <rect x="74" y="43" width="16" height="8" rx="2.5" fill="#52acff" />
        <rect x="164" y="45" width="24" height="3.5" rx="1.75" fill="rgba(255,255,255,0.34)" />
        <rect x="198" y="45" width="24" height="3.5" rx="1.75" fill="rgba(255,255,255,0.22)" />
        <rect x="232" y="45" width="24" height="3.5" rx="1.75" fill="rgba(255,255,255,0.22)" />
        <rect x="316" y="42" width="30" height="10" rx="5" fill="rgba(255,255,255,0.14)" />
      </g>

      {/* Module 2 · Left Sidebar Rail (glides into alignment) */}
      <g
        className={live ? "sg-snap-x" : undefined}
        style={cssVars({ "--dur": "5.2s", "--dx": "-14px", "--dy": "0px" })}
      >
        <rect
          x="64"
          y="70"
          width="74"
          height="116"
          rx="7"
          fill={`url(#${uid}-card)`}
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />
        <rect x="74" y="82" width="54" height="12" rx="3.5" fill="rgba(82,172,255,0.18)" stroke="rgba(82,172,255,0.45)" strokeWidth="0.8" />
        {[104, 118, 132, 146, 160].map((y, idx) => (
          <rect
            key={y}
            x="76"
            y={y}
            width={idx === 2 ? 46 : 36}
            height="3.5"
            rx="1.75"
            fill="rgba(255,255,255,0.22)"
          />
        ))}
      </g>

      {/* Module 3 · Primary Focus Card (center anchor) */}
      <g>
        <rect
          x="148"
          y="70"
          width="124"
          height="64"
          rx="7"
          fill={`url(#${uid}-hero)`}
          stroke="rgba(82,172,255,0.52)"
          strokeWidth="1.15"
        />
        <line x1="158" y1="70.6" x2="262" y2="70.6" stroke="rgba(255,255,255,0.55)" strokeWidth="1" />
        <rect x="160" y="84" width="44" height="4" rx="2" fill="#7c9aff" />
        <rect x="160" y="95" width="92" height="6" rx="2" fill="#ffffff" />
        <rect x="160" y="107" width="68" height="3.5" rx="1.75" fill="rgba(255,255,255,0.34)" />
        <rect x="160" y="116" width="38" height="9" rx="4.5" fill="#2997ff" />
      </g>

      {/* Module 4 · Bottom Telemetry Strip (glides upward into snap) */}
      <g
        className={live ? "sg-snap-x" : undefined}
        style={cssVars({ "--dur": "5.2s", "--d": "180ms", "--dx": "0px", "--dy": "12px" })}
      >
        <rect
          x="148"
          y="144"
          width="124"
          height="42"
          rx="7"
          fill={`url(#${uid}-card)`}
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />
        {[160, 198, 236].map((x, idx) => (
          <g key={x}>
            <rect x={x} y="154" width="24" height="3" rx="1.5" fill="rgba(255,255,255,0.22)" />
            <rect
              x={x}
              y="163"
              width={idx === 1 ? 26 : 20}
              height="12"
              rx="2.5"
              fill={idx === 1 ? "rgba(82,172,255,0.28)" : "rgba(255,255,255,0.08)"}
            />
          </g>
        ))}
      </g>

      {/* Module 5 · Right Inspector Panel (glides left into snap) */}
      <g
        className={live ? "sg-snap-x" : undefined}
        style={cssVars({ "--dur": "5.2s", "--d": "120ms", "--dx": "14px", "--dy": "0px" })}
      >
        <rect
          x="282"
          y="70"
          width="74"
          height="116"
          rx="7"
          fill={`url(#${uid}-card)`}
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />
        <rect x="292" y="82" width="34" height="3.5" rx="1.75" fill="rgba(255,255,255,0.52)" />
        {/* Token swatches */}
        <rect x="292" y="94" width="16" height="16" rx="4" fill="#2997ff" />
        <rect x="312" y="94" width="16" height="16" rx="4" fill="#7c9aff" />
        <rect x="332" y="94" width="14" height="16" rx="4" fill="rgba(255,255,255,0.16)" />
        {/* Slider controls */}
        <line x1="292" y1="128" x2="346" y2="128" stroke="rgba(255,255,255,0.14)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="292" y1="128" x2="326" y2="128" stroke="#52acff" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="326" cy="128" r="3.5" fill="#ffffff" />

        <line x1="292" y1="148" x2="346" y2="148" stroke="rgba(255,255,255,0.14)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="292" y1="148" x2="314" y2="148" stroke="#7c9aff" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="314" cy="148" r="3.5" fill="#ffffff" />

        <rect x="292" y="164" width="54" height="10" rx="5" fill="rgba(255,255,255,0.08)" />
      </g>
    </>
  );
}

/** 02-C · Full-Stack Platform Strata */
function ProductStrata({ uid, live }: ArtProps) {
  // Wide orthographic perspective slabs (trapezoid top + thin front bezel)
  const slabTop = (y: number) => `M92 ${y} L328 ${y} L356 ${y + 22} L64 ${y + 22} Z`;
  const slabFront = (y: number) => `M64 ${y + 22} L356 ${y + 22} L356 ${y + 30} L64 ${y + 30} Z`;

  return (
    <>
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#2997ff" stopOpacity="0.26" />
          <stop offset="60%" stopColor="#0d2b6b" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e2536" stopOpacity="0.94" />
          <stop offset="100%" stopColor="#10131b" stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id={`${uid}-top-hi`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#243866" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#111622" stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id={`${uid}-rail`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="50%" stopColor="#52acff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#7c9aff" stopOpacity="0.15" />
        </linearGradient>
      </defs>

      <ellipse cx="210" cy="112" rx="154" ry="82" fill={`url(#${uid}-glow)`} />

      {/* Bottom Tier · Core Business Data & ERP/CRM Ledger */}
      <g>
        <path d={slabFront(156)} fill="#0b0d13" stroke="rgba(255,255,255,0.1)" strokeWidth="0.9" />
        <path d={slabTop(156)} fill={`url(#${uid}-top)`} stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
        {/* Data rows embedded on bottom tier */}
        {[114, 174, 234, 294].map((x) => (
          <rect key={x} x={x} y="164" width="38" height="6" rx="2" fill="rgba(255,255,255,0.14)" />
        ))}
        <path
          d={slabTop(156)}
          fill="rgba(124,154,255,0.08)"
          stroke="rgba(124,154,255,0.45)"
          strokeWidth="1"
          className={live ? "sg-step-light" : undefined}
          style={cssVars({ "--dur": "4s", "--d": "1300ms" })}
        />
      </g>

      {/* Vertical optical conduits between Middle & Bottom */}
      {[138, 210, 282].map((x, idx) => (
        <g key={`mb-${x}`}>
          <line x1={x} y1="126" x2={x} y2="164" stroke="rgba(255,255,255,0.14)" strokeWidth="1.1" />
          <line
            x1={x}
            y1="126"
            x2={x}
            y2="164"
            stroke={`url(#${uid}-rail)`}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="12 46"
            className={live ? "sg-flow" : undefined}
            style={cssVars({
              "--dur": "3.2s",
              "--d": `${450 + idx * 260}ms`,
              "--dash-start": "46",
              "--dash-end": "-22",
            })}
          />
        </g>
      ))}

      {/* Middle Tier · API & Business Workflow Engine */}
      <g>
        <path d={slabFront(96)} fill="#0d1018" stroke="rgba(255,255,255,0.12)" strokeWidth="0.9" />
        <path d={slabTop(96)} fill={`url(#${uid}-top)`} stroke="rgba(255,255,255,0.2)" strokeWidth="1.05" />
        {/* Horizontal API bus connecting 3 service blocks */}
        <line x1="122" y1="107" x2="298" y2="107" stroke="rgba(82,172,255,0.36)" strokeWidth="1.2" />
        {[138, 210, 282].map((cx, idx) => (
          <g key={cx}>
            <rect
              x={cx - 18}
              y="101"
              width="36"
              height="12"
              rx="3"
              fill={idx === 1 ? "rgba(82,172,255,0.24)" : "rgba(255,255,255,0.08)"}
              stroke={idx === 1 ? "rgba(82,172,255,0.65)" : "rgba(255,255,255,0.2)"}
              strokeWidth="0.9"
            />
          </g>
        ))}
        <path
          d={slabTop(96)}
          fill="rgba(82,172,255,0.09)"
          stroke="rgba(82,172,255,0.52)"
          strokeWidth="1.1"
          className={live ? "sg-step-light" : undefined}
          style={cssVars({ "--dur": "4s", "--d": "650ms" })}
        />
      </g>

      {/* Vertical optical conduits between Top & Middle */}
      {[138, 210, 282].map((x, idx) => (
        <g key={`tm-${x}`}>
          <line x1={x} y1="66" x2={x} y2="104" stroke="rgba(255,255,255,0.16)" strokeWidth="1.1" />
          <line
            x1={x}
            y1="66"
            x2={x}
            y2="104"
            stroke={`url(#${uid}-rail)`}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="12 46"
            className={live ? "sg-flow" : undefined}
            style={cssVars({
              "--dur": "3.2s",
              "--d": `${idx * 260}ms`,
              "--dash-start": "46",
              "--dash-end": "-22",
            })}
          />
        </g>
      ))}

      {/* Top Tier · Customer-Facing Product Experience */}
      <g>
        <path d={slabFront(36)} fill="#111726" stroke="rgba(82,172,255,0.34)" strokeWidth="0.9" />
        <path d={slabTop(36)} fill={`url(#${uid}-top-hi)`} stroke="rgba(82,172,255,0.62)" strokeWidth="1.2" />
        <line x1="94" y1="36.6" x2="326" y2="36.6" stroke="rgba(255,255,255,0.55)" strokeWidth="1" />
        {/* Crisp UI interface surface blocks */}
        <rect x="108" y="42" width="66" height="10" rx="2.5" fill="rgba(255,255,255,0.16)" />
        <rect x="184" y="42" width="64" height="10" rx="2.5" fill="rgba(82,172,255,0.34)" stroke="rgba(185,195,255,0.6)" strokeWidth="0.8" />
        <rect x="258" y="42" width="54" height="10" rx="2.5" fill="rgba(255,255,255,0.12)" />
        <path
          d={slabTop(36)}
          fill="rgba(82,172,255,0.12)"
          stroke="rgba(255,255,255,0.62)"
          strokeWidth="1.1"
          className={live ? "sg-step-light" : undefined}
          style={cssVars({ "--dur": "4s", "--d": "0ms" })}
        />
      </g>
    </>
  );
}

/* ══════════════════════════════════════════════════════════
   03 · SOFTWARE TESTING & QA
   ══════════════════════════════════════════════════════════ */

/** 03-A · Optical Verification Scanner */
function TestingScanner({ uid, live }: ArtProps) {
  const rows = [
    { y: 70, barW: 132, spark: [12, 18, 14, 22], delay: "250ms" },
    { y: 100, barW: 158, spark: [18, 14, 24, 16], delay: "550ms" },
    { y: 130, barW: 118, spark: [10, 16, 20, 18], delay: "850ms" },
    { y: 160, barW: 146, spark: [16, 22, 18, 24], delay: "1150ms" },
  ];

  return (
    <>
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#2997ff" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-panel`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#191d27" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#0d0f15" stopOpacity="0.98" />
        </linearGradient>
        <linearGradient id={`${uid}-laser`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2997ff" stopOpacity="0" />
          <stop offset="78%" stopColor="#52acff" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.65" />
        </linearGradient>
        <clipPath id={`${uid}-clip`}>
          <rect x="42" y="54" width="336" height="136" rx="0" />
        </clipPath>
      </defs>

      <ellipse cx="210" cy="112" rx="168" ry="86" fill={`url(#${uid}-glow)`} />

      {/* Verification Suite Frame */}
      <rect
        x="42"
        y="26"
        width="336"
        height="168"
        rx="12"
        fill={`url(#${uid}-panel)`}
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.1"
      />
      <line x1="56" y1="26.6" x2="364" y2="26.6" stroke="rgba(255,255,255,0.34)" strokeWidth="1" />

      {/* Console top bar */}
      <line x1="42" y1="54" x2="378" y2="54" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <rect x="58" y="37" width="66" height="5" rx="2.5" fill="rgba(255,255,255,0.52)" />
      <rect x="132" y="38" width="34" height="3.5" rx="1.75" fill="rgba(255,255,255,0.2)" />
      {/* Clean verified shield pill */}
      <rect
        x="306"
        y="33"
        width="56"
        height="14"
        rx="7"
        fill="rgba(41,151,255,0.14)"
        stroke="rgba(82,172,255,0.52)"
        strokeWidth="0.9"
      />
      <path
        d="M316 40 L318.8 42.6 L324 37.6"
        stroke="#52acff"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="329" y="38.5" width="24" height="3" rx="1.5" fill="rgba(255,255,255,0.72)" />

      {/* Test suite rows */}
      {rows.map((row, idx) => (
        <g key={row.y}>
          {/* Subtle row divider */}
          {idx > 0 && (
            <line x1="58" y1={row.y - 6} x2="362" y2={row.y - 6} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          )}

          {/* Checkbox square */}
          <rect
            x="58"
            y={row.y}
            width="18"
            height="18"
            rx="4.5"
            fill="rgba(41,151,255,0.12)"
            stroke="rgba(82,172,255,0.48)"
            strokeWidth="1"
          />
          <path
            d={`M63 ${row.y + 9.2} L66 12.2 L71.5 6.4`.replace("12.2", String(row.y + 12.2)).replace("6.4", String(row.y + 6.4))}
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={live ? "sg-check-pop" : undefined}
            style={cssVars({ "--dur": "4.8s", "--d": row.delay })}
          />

          {/* Test progress bar track */}
          <rect x="88" y={row.y + 4} width="192" height="4" rx="2" fill="rgba(255,255,255,0.08)" />
          <rect
            x="88"
            y={row.y + 4}
            width={row.barW}
            height="4"
            rx="2"
            fill={idx === 1 ? "#52acff" : "rgba(185,195,255,0.58)"}
            className={live ? "sg-origin-left sg-bar-reveal" : "sg-origin-left"}
            style={cssVars({ "--dur": "4.8s", "--d": row.delay })}
          />
          <rect x="88" y={row.y + 12} width={Math.round(row.barW * 0.56)} height="2.5" rx="1.25" fill="rgba(255,255,255,0.18)" />

          {/* Right latency spark micro-bars */}
          {row.spark.map((h, k) => (
            <rect
              key={k}
              x={312 + k * 12}
              y={row.y + 18 - Math.round(h * 0.6)}
              width="6"
              height={Math.round(h * 0.6)}
              rx="1.5"
              fill={k === 3 ? "rgba(82,172,255,0.65)" : "rgba(255,255,255,0.18)"}
            />
          ))}
        </g>
      ))}

      {/* Vertical optical laser sweep clipped neatly inside the suite body */}
      {live && (
        <g clipPath={`url(#${uid}-clip)`}>
          <g className="sg-scan-x" style={cssVars({ "--dur": "4.8s" })}>
            <rect x="34" y="54" width="46" height="136" fill={`url(#${uid}-laser)`} />
            <line x1="80" y1="54" x2="80" y2="190" stroke="#7c9aff" strokeWidth="1.4" opacity="0.9" />
          </g>
        </g>
      )}
    </>
  );
}

/** 03-B · Regression Fault Interception */
function TestingShield({ uid, live }: ArtProps) {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-lens`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#52acff" stopOpacity="0.32" />
          <stop offset="55%" stopColor="#1d5cff" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-gate`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e273d" stopOpacity="0.94" />
          <stop offset="100%" stopColor="#0f131d" stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id={`${uid}-release`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b2231" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#0e1118" stopOpacity="0.98" />
        </linearGradient>
      </defs>

      <ellipse cx="206" cy="110" rx="116" ry="82" fill={`url(#${uid}-lens)`} />

      {/* Three horizontal journey tracks entering left -> gate -> release */}
      {[64, 110, 156].map((y, idx) => (
        <g key={y}>
          {/* Left entry rail */}
          <line x1="40" y1={y} x2="174" y2={y} stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
          <rect
            x="32"
            y={y - 6}
            width="12"
            height="12"
            rx="3.5"
            fill="#141720"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1"
          />
          {/* Right converging rail to release node */}
          <path
            d={
              idx === 0
                ? "M238 64 C276 64 282 102 320 102"
                : idx === 1
                  ? "M238 110 L320 110"
                  : "M238 156 C276 156 282 118 320 118"
            }
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1.2"
            fill="none"
          />
        </g>
      ))}

      {/* Clean verified packets flowing along upper & middle lanes */}
      {[
        { d: "M44 64 L238 64 C276 64 282 102 320 102", delay: "0ms" },
        { d: "M44 110 L320 110", delay: "800ms" },
        { d: "M238 156 C276 156 282 118 320 118", delay: "1600ms" },
      ].map((lane, idx) => (
        <path
          key={idx}
          d={lane.d}
          stroke={idx === 1 ? "#ffffff" : "#52acff"}
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="24 220"
          className={live ? "sg-flow" : undefined}
          style={cssVars({
            "--dur": "3.6s",
            "--d": lane.delay,
            "--dash-start": "220",
            "--dash-end": "-40",
          })}
        />
      ))}

      {/* Central Verification Lens Gate */}
      <g>
        <rect
          x="174"
          y="40"
          width="64"
          height="140"
          rx="14"
          fill={`url(#${uid}-gate)`}
          stroke="rgba(82,172,255,0.52)"
          strokeWidth="1.2"
        />
        <line x1="186" y1="40.6" x2="226" y2="40.6" stroke="rgba(255,255,255,0.58)" strokeWidth="1.1" />
        {/* Precision vertical optical calibration rails inside gate */}
        <line x1="194" y1="54" x2="194" y2="166" stroke="rgba(255,255,255,0.08)" strokeDasharray="2 5" />
        <line x1="206" y1="50" x2="206" y2="170" stroke="rgba(82,172,255,0.28)" strokeWidth="1" />
        <line x1="218" y1="54" x2="218" y2="166" stroke="rgba(255,255,255,0.08)" strokeDasharray="2 5" />

        {/* Pass checkpoints on top & mid lanes */}
        {[64, 110].map((y) => (
          <g key={`chk-${y}`}>
            <circle cx="206" cy={y} r="7.5" fill="rgba(41,151,255,0.18)" stroke="rgba(82,172,255,0.65)" strokeWidth="1" />
            <path
              d={`M202.8 ${y + 0.4} L205.2 ${y + 2.6} L209.4 ${y - 2.2}`}
              stroke="#ffffff"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ))}

        {/* Intercept diagnostic lock ring on bottom lane */}
        <circle
          cx="206"
          cy="156"
          r="11"
          fill="rgba(245,158,11,0.08)"
          stroke="rgba(245,158,11,0.52)"
          strokeWidth="1"
          strokeDasharray="4 3"
          className={live ? "sg-origin sg-pulse-soft" : "sg-origin"}
          style={cssVars({ "--dur": "4.4s" })}
        />
      </g>

      {/* Edge-case fault packet caught and resolved right inside the Verification Gate */}
      <g
        className={live ? "sg-origin sg-fault-catch" : "sg-origin"}
        style={cssVars({ "--dur": "4.4s" })}
      >
        <path
          d="M82 150 L88 156 L82 162 L76 156 Z"
          fill="#f59e0b"
          stroke="#fde68a"
          strokeWidth="1"
        />
      </g>

      {/* Release Verified Destination Tile */}
      <g>
        <rect
          x="320"
          y="76"
          width="68"
          height="68"
          rx="16"
          fill={`url(#${uid}-release)`}
          stroke="rgba(185,195,255,0.36)"
          strokeWidth="1.2"
        />
        <line x1="332" y1="76.6" x2="376" y2="76.6" stroke="rgba(255,255,255,0.48)" strokeWidth="1" />
        <circle
          cx="354"
          cy="110"
          r="17"
          fill="rgba(41,151,255,0.14)"
          stroke="rgba(82,172,255,0.58)"
          strokeWidth="1.1"
          className={live ? "sg-origin sg-pulse-soft" : "sg-origin"}
          style={cssVars({ "--dur": "3.6s" })}
        />
        <path
          d="M346 110.5 L351.8 116 L362.5 104.5"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </>
  );
}

/** 03-C · Autonomous Coverage Matrix */
function TestingGraph({ uid, live }: ArtProps) {
  const nodes = [
    { id: "entry", cx: 74, cy: 110, delay: "0ms" },
    { id: "auth", cx: 160, cy: 74, delay: "950ms" },
    { id: "flow", cx: 160, cy: 146, delay: "2200ms" },
    { id: "api", cx: 246, cy: 110, delay: "1600ms" },
    { id: "done", cx: 330, cy: 110, delay: "3200ms" },
  ];

  const edges = [
    { d: "M102 104 C122 104 122 74 132 74", delay: "200ms" },
    { d: "M102 116 C122 116 122 146 132 146", delay: "1400ms" },
    { d: "M188 74 C206 74 206 104 218 104", delay: "1100ms" },
    { d: "M188 146 C206 146 206 116 218 116", delay: "2400ms" },
    { d: "M274 110 L302 110", delay: "2800ms" },
  ];

  return (
    <>
      <defs>
        <radialGradient id={`${uid}-glow`} cx="52%" cy="50%" r="54%">
          <stop offset="0%" stopColor="#2997ff" stopOpacity="0.22" />
          <stop offset="65%" stopColor="#0d2b6b" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-node`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1d222e" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#0f1219" stopOpacity="0.98" />
        </linearGradient>
      </defs>

      <ellipse cx="208" cy="110" rx="166" ry="78" fill={`url(#${uid}-glow)`} />

      {/* Subtle blueprint horizontal reference tracks */}
      <line x1="36" y1="74" x2="384" y2="74" stroke="rgba(255,255,255,0.045)" />
      <line x1="36" y1="110" x2="384" y2="110" stroke="rgba(255,255,255,0.055)" />
      <line x1="36" y1="146" x2="384" y2="146" stroke="rgba(255,255,255,0.045)" />

      {/* DAG connector edges + luminous exploration trails */}
      {edges.map((e, idx) => (
        <g key={idx}>
          <path d={e.d} stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" fill="none" />
          <path
            d={e.d}
            stroke="#52acff"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="16 74"
            className={live ? "sg-flow" : undefined}
            style={cssVars({
              "--dur": "4.2s",
              "--d": e.delay,
              "--dash-start": "74",
              "--dash-end": "-28",
            })}
          />
        </g>
      ))}

      {/* Application state nodes */}
      {nodes.map((n, idx) => {
        const final = idx === nodes.length - 1;
        return (
          <g key={n.id}>
            <rect
              x={n.cx - 28}
              y={n.cy - 18}
              width="56"
              height="36"
              rx="8"
              fill={`url(#${uid}-node)`}
              stroke={final ? "rgba(82,172,255,0.58)" : "rgba(255,255,255,0.16)"}
              strokeWidth={final ? "1.2" : "1"}
            />
            {/* Crisp UI skeleton inside each route tile */}
            <rect x={n.cx - 19} y={n.cy - 8} width="22" height="3.5" rx="1.75" fill="rgba(255,255,255,0.48)" />
            <rect x={n.cx - 19} y={n.cy} width="16" height="2.8" rx="1.4" fill="rgba(255,255,255,0.18)" />
            {/* Verified check mark on right side of tile */}
            <circle cx={n.cx + 14} cy={n.cy} r="6.5" fill="rgba(41,151,255,0.14)" stroke="rgba(82,172,255,0.42)" strokeWidth="0.9" />
            <path
              d={`M${n.cx + 11.2} ${n.cy + 0.3} L${n.cx + 13.3} ${n.cy + 2.4} L${n.cx + 17.2} ${n.cy - 2}`}
              stroke="#ffffff"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={live ? "sg-check-pop" : undefined}
              style={cssVars({ "--dur": "6.4s", "--d": n.delay })}
            />
          </g>
        );
      })}

      {/* Autonomous viewfinder reticle gliding across states */}
      <g
        className={live ? "sg-reticle" : undefined}
        style={cssVars({ "--dur": "6.4s" })}
      >
        <g stroke="#52acff" strokeWidth="1.6" strokeLinecap="round" fill="none">
          {/* Top-left bracket */}
          <path d="M40 96 V87 H49" />
          {/* Top-right bracket */}
          <path d="M99 87 H108 V96" />
          {/* Bottom-left bracket */}
          <path d="M40 124 V133 H49" />
          {/* Bottom-right bracket */}
          <path d="M99 133 H108 V124" />
        </g>
        <rect
          x="42"
          y="89"
          width="64"
          height="42"
          rx="9"
          fill="rgba(82,172,255,0.07)"
        />
      </g>
    </>
  );
}

/* ══════════════════════════════════════════════════════════
   04 · SEO & AI SEARCH VISIBILITY
   ══════════════════════════════════════════════════════════ */

/** 04-A · AI Answer & Citation */
function SearchCitation({ uid, live }: ArtProps) {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="48%" r="54%">
          <stop offset="0%" stopColor="#2997ff" stopOpacity="0.28" />
          <stop offset="56%" stopColor="#1d5cff" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-card`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1d2230" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#0f1219" stopOpacity="0.98" />
        </linearGradient>
        <linearGradient id={`${uid}-featured`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1f3466" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#101522" stopOpacity="0.98" />
        </linearGradient>
        <linearGradient id={`${uid}-accentbar`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b9c3ff" />
          <stop offset="50%" stopColor="#52acff" />
          <stop offset="100%" stopColor="#1d5cff" />
        </linearGradient>
        <linearGradient id={`${uid}-beam`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#2997ff" stopOpacity="0.1" />
          <stop offset="55%" stopColor="#52acff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
        </linearGradient>
      </defs>

      <ellipse cx="210" cy="112" rx="158" ry="86" fill={`url(#${uid}-glow)`} />

      {/* Top Search / AI Query capsule */}
      <g>
        <rect
          x="86"
          y="20"
          width="248"
          height="30"
          rx="15"
          fill={`url(#${uid}-card)`}
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.05"
        />
        {/* Clean magnifier lens */}
        <circle cx="105" cy="34.5" r="4.8" stroke="#7c9aff" strokeWidth="1.35" />
        <line x1="108.5" y1="38" x2="112" y2="41.5" stroke="#7c9aff" strokeWidth="1.35" strokeLinecap="round" />
        {/* Query text bars */}
        <rect x="122" y="33" width="84" height="3.8" rx="1.9" fill="rgba(255,255,255,0.68)" />
        <rect x="212" y="33" width="46" height="3.8" rx="1.9" fill="rgba(255,255,255,0.24)" />
        {/* Enter pill */}
        <rect x="306" y="27" width="20" height="16" rx="8" fill="rgba(82,172,255,0.2)" stroke="rgba(82,172,255,0.45)" strokeWidth="0.8" />
        <path d="M313 35 H319 M316.5 32.5 L319 35 L316.5 37.5" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* AI Generated Answer Card */}
      <g>
        <rect
          x="74"
          y="60"
          width="272"
          height="68"
          rx="10"
          fill={`url(#${uid}-card)`}
          stroke="rgba(82,172,255,0.42)"
          strokeWidth="1.15"
        />
        <line x1="88" y1="60.6" x2="332" y2="60.6" stroke="rgba(255,255,255,0.42)" strokeWidth="1" />
        {/* Left Codex Sky accent bar */}
        <rect x="85" y="72" width="3" height="44" rx="1.5" fill={`url(#${uid}-accentbar)`} />

        {/* Synthesized answer lines */}
        <rect
          x="98"
          y="75"
          width="184"
          height="4.5"
          rx="2.25"
          fill="rgba(255,255,255,0.82)"
          className={live ? "sg-origin-left sg-bar-reveal" : "sg-origin-left"}
          style={cssVars({ "--dur": "4.2s", "--d": "0ms" })}
        />
        <rect
          x="98"
          y="88"
          width="214"
          height="4"
          rx="2"
          fill="rgba(255,255,255,0.45)"
          className={live ? "sg-origin-left sg-bar-reveal" : "sg-origin-left"}
          style={cssVars({ "--dur": "4.2s", "--d": "250ms" })}
        />
        <rect
          x="98"
          y="101"
          width="142"
          height="4"
          rx="2"
          fill="rgba(255,255,255,0.34)"
          className={live ? "sg-origin-left sg-bar-reveal" : "sg-origin-left"}
          style={cssVars({ "--dur": "4.2s", "--d": "500ms" })}
        />

        {/* Inline [1] Cited Authority Pill */}
        <g
          className={live ? "sg-origin sg-pulse-soft" : "sg-origin"}
          style={cssVars({ "--dur": "3.6s" })}
        >
          <rect
            x="252"
            y="96"
            width="28"
            height="15"
            rx="7.5"
            fill="rgba(41,151,255,0.28)"
            stroke="#52acff"
            strokeWidth="1"
          />
          <text
            x="266"
            y="107"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="8.5"
            fontFamily="var(--font-mono), monospace"
            fontWeight="600"
          >
            01
          </text>
        </g>
      </g>

      {/* Upward citation fiber connecting featured authority source -> [01] badge */}
      <path d="M210 156 C210 138 266 142 266 112" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" fill="none" />
      <path
        d="M210 156 C210 138 266 142 266 112"
        stroke={`url(#${uid}-beam)`}
        strokeWidth="2.1"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="18 76"
        className={live ? "sg-flow" : undefined}
        style={cssVars({
          "--dur": "3.2s",
          "--dash-start": "76",
          "--dash-end": "-30",
        })}
      />

      {/* Three source result cards below (center = #1 cited authority) */}
      {/* Left muted source */}
      <g opacity="0.56">
        <rect x="46" y="160" width="96" height="38" rx="8" fill={`url(#${uid}-card)`} stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <rect x="56" y="171" width="44" height="3.5" rx="1.75" fill="rgba(255,255,255,0.4)" />
        <rect x="56" y="180" width="66" height="3" rx="1.5" fill="rgba(255,255,255,0.16)" />
      </g>

      {/* Center elevated #1 Cited Source */}
      <g
        className={live ? "sg-float-slow" : undefined}
        style={cssVars({ "--dur": "4.6s" })}
      >
        <rect
          x="156"
          y="152"
          width="108"
          height="44"
          rx="9"
          fill={`url(#${uid}-featured)`}
          stroke="rgba(82,172,255,0.68)"
          strokeWidth="1.2"
        />
        <line x1="168" y1="152.6" x2="252" y2="152.6" stroke="rgba(255,255,255,0.65)" strokeWidth="1" />
        <rect x="168" y="164" width="16" height="12" rx="3.5" fill="#2997ff" />
        <text
          x="176"
          y="173"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="7.5"
          fontFamily="var(--font-mono), monospace"
          fontWeight="600"
        >
          #1
        </text>
        <rect x="191" y="165" width="56" height="3.8" rx="1.9" fill="#ffffff" />
        <rect x="191" y="173" width="42" height="3" rx="1.5" fill="rgba(185,195,255,0.55)" />
        <rect x="168" y="184" width="80" height="2.8" rx="1.4" fill="rgba(255,255,255,0.22)" />
      </g>

      {/* Right muted source */}
      <g opacity="0.56">
        <rect x="278" y="160" width="96" height="38" rx="8" fill={`url(#${uid}-card)`} stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <rect x="288" y="171" width="50" height="3.5" rx="1.75" fill="rgba(255,255,255,0.4)" />
        <rect x="288" y="180" width="60" height="3" rx="1.5" fill="rgba(255,255,255,0.16)" />
      </g>
    </>
  );
}

/** 04-B · Precision Ranking Ascent */
function SearchAscent({ uid, live }: ArtProps) {
  const pillars = [
    { x: 64, h: 38, delay: "0ms" },
    { x: 122, h: 58, delay: "260ms" },
    { x: 180, h: 82, delay: "520ms" },
    { x: 238, h: 108, delay: "780ms" },
    { x: 296, h: 140, delay: "1040ms", top: true },
  ];
  const base = 188;

  return (
    <>
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#52acff" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#1d5cff" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-col`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#232836" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#101218" stopOpacity="0.32" />
        </linearGradient>
        <linearGradient id={`${uid}-col-top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#52acff" stopOpacity="0.46" />
          <stop offset="48%" stopColor="#1d5cff" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#0d2b6b" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id={`${uid}-curve`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7c9aff" stopOpacity="0.2" />
          <stop offset="65%" stopColor="#52acff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
        </linearGradient>
      </defs>

      <ellipse cx="304" cy="92" rx="108" ry="82" fill={`url(#${uid}-glow)`} />

      {/* Horizontal telemetry grid lines */}
      {[56, 100, 144].map((y) => (
        <line key={y} x1="46" y1={y} x2="374" y2={y} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 5" />
      ))}
      <line x1="46" y1={base} x2="374" y2={base} stroke="rgba(255,255,255,0.16)" strokeWidth="1" />

      {/* Minimal Search Context Pill at top-left */}
      <g>
        <rect
          x="56"
          y="30"
          width="136"
          height="26"
          rx="13"
          fill="#141822"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />
        <circle cx="72" cy="42.5" r="4.2" stroke="#7c9aff" strokeWidth="1.25" />
        <line x1="75" y1="45.6" x2="78" y2="48.5" stroke="#7c9aff" strokeWidth="1.25" strokeLinecap="round" />
        <rect x="86" y="41" width="58" height="3.5" rx="1.75" fill="rgba(255,255,255,0.52)" />
        <rect x="150" y="41" width="26" height="3.5" rx="1.75" fill="rgba(255,255,255,0.18)" />
      </g>

      {/* Five sculpted frosted-glass ranking columns */}
      {pillars.map((col) => {
        const y = base - col.h;
        return (
          <g
            key={col.x}
            className={col.top && live ? "sg-float-slow" : undefined}
            style={col.top ? cssVars({ "--dur": "4.6s" }) : undefined}
          >
            <rect
              x={col.x}
              y={y}
              width="42"
              height={col.h}
              rx="6"
              fill={col.top ? `url(#${uid}-col-top)` : `url(#${uid}-col)`}
              stroke={col.top ? "rgba(82,172,255,0.68)" : "rgba(255,255,255,0.14)"}
              strokeWidth={col.top ? "1.2" : "1"}
            />
            {/* Specular top rim cap */}
            <line
              x1={col.x + 6}
              y1={y + 0.8}
              x2={col.x + 36}
              y2={y + 0.8}
              stroke={col.top ? "#ffffff" : "rgba(255,255,255,0.34)"}
              strokeWidth={col.top ? "1.6" : "1"}
              strokeLinecap="round"
            />
            {col.top && (
              <>
                <text
                  x={col.x + 21}
                  y={y + 22}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="10"
                  fontFamily="var(--font-mono), monospace"
                  fontWeight="600"
                >
                  01
                </text>
                {/* Clean geometric beacon above #1 pillar */}
                <circle
                  cx={col.x + 21}
                  cy={y - 16}
                  r="7"
                  fill="rgba(82,172,255,0.18)"
                  stroke="rgba(185,195,255,0.7)"
                  strokeWidth="1"
                  className={live ? "sg-origin sg-pulse-soft" : "sg-origin"}
                  style={cssVars({ "--dur": "3.2s" })}
                />
                <circle cx={col.x + 21} cy={y - 16} r="2.5" fill="#ffffff" />
              </>
            )}
          </g>
        );
      })}

      {/* Exponential visibility spline sweeping cleanly across column tops */}
      <path
        d="M85 138 C142 128 214 96 317 34"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.2"
        strokeDasharray="3 5"
        fill="none"
      />
      <path
        d="M85 138 C142 128 214 96 317 34"
        stroke={`url(#${uid}-curve)`}
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="48 240"
        className={live ? "sg-flow" : undefined}
        style={cssVars({
          "--dur": "3.8s",
          "--dash-start": "240",
          "--dash-end": "-64",
        })}
      />
    </>
  );
}

/** 04-C · Semantic Authority Beacon */
function SearchBeacon({ uid, live }: ArtProps) {
  const nodes = [
    { x: 84, y: 92, d: "M100 92 C142 92 162 120 190 128", delay: "0ms" },
    { x: 64, y: 132, d: "M80 132 L188 132", delay: "420ms" },
    { x: 102, y: 172, d: "M118 172 C152 172 168 148 190 138", delay: "840ms" },
    { x: 336, y: 92, d: "M320 92 C278 92 258 120 230 128", delay: "220ms" },
    { x: 356, y: 132, d: "M340 132 L232 132", delay: "640ms" },
    { x: 318, y: 172, d: "M302 172 C268 172 252 148 230 138", delay: "1060ms" },
  ];

  return (
    <>
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="58%" r="48%">
          <stop offset="0%" stopColor="#52acff" stopOpacity="0.34" />
          <stop offset="50%" stopColor="#1d5cff" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-chip`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e2432" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#0f1218" stopOpacity="0.98" />
        </linearGradient>
        <linearGradient id={`${uid}-upbeam`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#1d5cff" stopOpacity="0.15" />
          <stop offset="55%" stopColor="#52acff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
        </linearGradient>
      </defs>

      <circle cx="210" cy="132" r="88" fill={`url(#${uid}-glow)`} />

      {/* Top #1 Discovery Search Capsule */}
      <g>
        <rect
          x="114"
          y="20"
          width="192"
          height="30"
          rx="15"
          fill={`url(#${uid}-chip)`}
          stroke="rgba(82,172,255,0.52)"
          strokeWidth="1.15"
        />
        <line x1="132" y1="20.6" x2="288" y2="20.6" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
        <circle cx="132" cy="34.5" r="4.4" stroke="#52acff" strokeWidth="1.3" />
        <line x1="135.2" y1="37.7" x2="138.4" y2="40.8" stroke="#52acff" strokeWidth="1.3" strokeLinecap="round" />
        <rect x="148" y="33" width="92" height="3.8" rx="1.9" fill="#ffffff" />
        <rect x="264" y="27.5" width="30" height="15" rx="7.5" fill="rgba(41,151,255,0.24)" stroke="#52acff" strokeWidth="0.9" />
        <text
          x="279"
          y="38"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="8"
          fontFamily="var(--font-mono), monospace"
          fontWeight="600"
        >
          #1
        </text>
      </g>

      {/* Concentric authority field rings */}
      <circle cx="210" cy="132" r="68" stroke="rgba(255,255,255,0.07)" strokeWidth="1" strokeDasharray="3 5" />
      <circle cx="210" cy="132" r="44" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

      {/* Expanding soft authority ripples */}
      {live &&
        [0, 2100].map((d) => (
          <circle
            key={d}
            cx="210"
            cy="132"
            r="34"
            fill="none"
            stroke="rgba(82,172,255,0.45)"
            strokeWidth="1.1"
            className="sg-origin sg-ripple"
            style={cssVars({ "--dur": "4.2s", "--d": `${d}ms` })}
          />
        ))}

      {/* Converging semantic signal paths */}
      {nodes.map((n, idx) => (
        <g key={idx}>
          <path d={n.d} stroke="rgba(255,255,255,0.12)" strokeWidth="1.1" fill="none" />
          <path
            d={n.d}
            stroke="#7c9aff"
            strokeWidth="1.7"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="16 94"
            className={live ? "sg-flow" : undefined}
            style={cssVars({
              "--dur": "3.6s",
              "--d": n.delay,
              "--dash-start": "94",
              "--dash-end": "-28",
            })}
          />
        </g>
      ))}

      {/* Upward concentrated authority beam -> #1 Search Result */}
      <line x1="210" y1="112" x2="210" y2="50" stroke="rgba(255,255,255,0.16)" strokeWidth="1.4" />
      <line
        x1="210"
        y1="112"
        x2="210"
        y2="50"
        stroke={`url(#${uid}-upbeam)`}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="18 58"
        className={live ? "sg-flow" : undefined}
        style={cssVars({
          "--dur": "2.8s",
          "--dash-start": "58",
          "--dash-end": "-28",
        })}
      />

      {/* Surrounding semantic authority nodes */}
      {nodes.map((n, idx) => (
        <g key={`sn-${idx}`}>
          <rect
            x={n.x - 16}
            y={n.y - 12}
            width="32"
            height="24"
            rx="6"
            fill={`url(#${uid}-chip)`}
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
          />
          <rect
            x={n.x - 9}
            y={n.y - 2}
            width="18"
            height="3.5"
            rx="1.75"
            fill={idx % 2 === 0 ? "rgba(185,195,255,0.68)" : "rgba(255,255,255,0.36)"}
          />
        </g>
      ))}

      {/* Central Brand Entity Core */}
      <rect
        x="190"
        y="112"
        width="40"
        height="40"
        rx="11"
        fill={`url(#${uid}-chip)`}
        stroke="rgba(82,172,255,0.72)"
        strokeWidth="1.3"
      />
      <line x1="198" y1="112.6" x2="222" y2="112.6" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
      <path
        d="M210 123 L219 132 L210 141 L201 132 Z"
        fill="rgba(82,172,255,0.28)"
        stroke="#ffffff"
        strokeWidth="1.3"
        className={live ? "sg-origin sg-pulse-soft" : "sg-origin"}
        style={cssVars({ "--dur": "3.2s" })}
      />
    </>
  );
}

/* ── Registry & Public Component ── */

const RENDERERS: Record<ServiceGraphicVariantId, (p: ArtProps) => ReactElement> = {
  "ai-conduit": AiConduit,
  "ai-prism": AiPrism,
  "ai-orbit": AiOrbit,
  "product-stage": ProductStage,
  "product-system": ProductSystem,
  "product-strata": ProductStrata,
  "testing-scanner": TestingScanner,
  "testing-shield": TestingShield,
  "testing-graph": TestingGraph,
  "search-citation": SearchCitation,
  "search-ascent": SearchAscent,
  "search-beacon": SearchBeacon,
};

export default function ServiceGraphicVariant({
  variant,
  live = true,
  className = "h-full w-full",
}: {
  variant: ServiceGraphicVariantId;
  live?: boolean;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const Art = RENDERERS[variant];

  return (
    <svg
      viewBox="0 0 420 220"
      className={className}
      fill="none"
      aria-hidden
    >
      <Art uid={uid} live={live} />
    </svg>
  );
}
