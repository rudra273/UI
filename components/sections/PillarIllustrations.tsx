import type { ReactElement } from "react";

export type PillarIllustrationKey =
  | "workflow"
  | "security"
  | "delivery"
  | "lifecycle";

export type IllustrationProps = {
  className?: string;
  tone?: "light" | "dark";
};

const SVG_BASE = {
  viewBox: "0 0 240 168",
  fill: "none",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function accentClasses(tone: "light" | "dark") {
  return tone === "dark"
    ? {
        fill: "fill-current transition-colors duration-300 group-hover:fill-primary",
        stroke:
          "stroke-current transition-colors duration-300 group-hover:stroke-primary",
      }
    : {
        fill: "fill-current transition-colors duration-300 group-hover:fill-primary-ink",
        stroke:
          "stroke-current transition-colors duration-300 group-hover:stroke-primary-ink",
      };
}

export function IllustrationWorkflow({
  className,
  tone = "light",
}: IllustrationProps) {
  const accent = accentClasses(tone);

  return (
    <svg {...SVG_BASE} className={className}>
      <g stroke="currentColor" strokeWidth="1" opacity="0.22">
        <line x1="28" y1="138" x2="212" y2="138" />
        <line x1="48" y1="135" x2="48" y2="141" />
        <line x1="112" y1="135" x2="112" y2="141" />
        <line x1="168" y1="135" x2="168" y2="141" />
        <line x1="202" y1="135" x2="202" y2="141" />
      </g>

      <g stroke="currentColor" strokeWidth="1" opacity="0.45">
        <path d="M 68 46 H 80 V 74 H 90" />
        <line x1="68" y1="82" x2="90" y2="82" />
        <path d="M 68 118 H 80 V 90 H 90" />
        <line x1="134" y1="82" x2="154" y2="82" />
        <line x1="182" y1="82" x2="194" y2="82" />
      </g>

      <g stroke="currentColor" strokeWidth="1.15" opacity="0.82">
        <rect
          x="28"
          y="34"
          width="40"
          height="24"
          rx="4"
          fill="currentColor"
          fillOpacity="0.04"
        />
        <line x1="36" y1="43" x2="54" y2="43" opacity="0.55" />
        <line x1="36" y1="49" x2="60" y2="49" opacity="0.35" />

        <rect
          x="28"
          y="70"
          width="40"
          height="24"
          rx="4"
          fill="currentColor"
          fillOpacity="0.04"
        />
        <line x1="36" y1="79" x2="58" y2="79" opacity="0.55" />
        <line x1="36" y1="85" x2="50" y2="85" opacity="0.35" />

        <rect
          x="28"
          y="106"
          width="40"
          height="24"
          rx="4"
          fill="currentColor"
          fillOpacity="0.04"
        />
        <line x1="36" y1="115" x2="52" y2="115" opacity="0.55" />
        <line x1="36" y1="121" x2="58" y2="121" opacity="0.35" />
      </g>

      <g>
        <rect
          x="90"
          y="60"
          width="44"
          height="44"
          rx="8"
          fill="currentColor"
          fillOpacity="0.07"
          stroke="currentColor"
          strokeWidth="1.25"
          opacity="0.92"
        />
        <path
          d="M 112 70 C 113 77 117 81 124 82 C 117 83 113 87 112 94 C 111 87 107 83 100 82 C 107 81 111 77 112 70 Z"
          strokeWidth="1.2"
          fill="currentColor"
          fillOpacity="0.1"
          className={accent.stroke}
        />
        <circle cx="96" cy="66" r="1.2" fill="currentColor" opacity="0.35" />
        <circle cx="128" cy="66" r="1.2" fill="currentColor" opacity="0.35" />
        <circle cx="96" cy="98" r="1.2" fill="currentColor" opacity="0.35" />
        <circle cx="128" cy="98" r="1.2" fill="currentColor" opacity="0.35" />
      </g>

      <g className="transition-transform duration-500 ease-out group-hover:translate-x-0.5">
        <circle
          cx="168"
          cy="82"
          r="14"
          fill="currentColor"
          fillOpacity="0.05"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.9"
        />
        <path
          d="M 162.5 82.5 L 166.2 86.2 L 173.8 78.2"
          strokeWidth="1.4"
          className={accent.stroke}
        />
      </g>

      <g className="transition-transform duration-500 ease-out group-hover:translate-x-1">
        <rect
          x="194"
          y="67"
          width="18"
          height="30"
          rx="4"
          fill="currentColor"
          fillOpacity="0.06"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.88"
        />
        <circle cx="203" cy="76" r="2.2" className={accent.fill} />
        <line
          x1="199"
          y1="84"
          x2="207"
          y2="84"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.5"
        />
        <line
          x1="199"
          y1="89"
          x2="205"
          y2="89"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.35"
        />
      </g>
    </svg>
  );
}

export function IllustrationSecurity({
  className,
  tone = "light",
}: IllustrationProps) {
  const accent = accentClasses(tone);

  return (
    <svg {...SVG_BASE} className={className}>
      <g stroke="currentColor" strokeWidth="1" opacity="0.32">
        <path d="M 46 42 V 32 H 56" />
        <path d="M 194 42 V 32 H 184" />
        <path d="M 46 126 V 136 H 56" />
        <path d="M 194 126 V 136 H 184" />
      </g>

      <g stroke="currentColor" strokeWidth="1" opacity="0.4">
        <line x1="34" y1="68" x2="64" y2="68" strokeDasharray="2 3" />
        <line x1="68" y1="62" x2="68" y2="74" opacity="0.8" />
        <line x1="34" y1="98" x2="76" y2="98" />
        <circle cx="54" cy="98" r="2.2" fill="currentColor" opacity="0.7" />

        <line x1="164" y1="68" x2="206" y2="68" />
        <circle cx="186" cy="68" r="2.2" fill="currentColor" opacity="0.7" />
        <line x1="176" y1="98" x2="206" y2="98" strokeDasharray="2 3" />
        <line x1="172" y1="92" x2="172" y2="104" opacity="0.8" />
      </g>

      <circle
        cx="120"
        cy="84"
        r="52"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 4"
        opacity="0.28"
      />

      <path
        d="M 120 34 L 158 48 V 82 C 158 109 141.5 127.5 120 136 C 98.5 127.5 82 109 82 82 V 48 L 120 34 Z"
        fill="currentColor"
        fillOpacity="0.05"
        stroke="currentColor"
        strokeWidth="1.25"
        opacity="0.92"
      />

      <path
        d="M 120 43 L 149 54 V 81 C 149 102.5 136.5 118 120 125.5 C 103.5 118 91 102.5 91 81 V 54 L 120 43 Z"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.35"
      />

      <g className="transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
        <path
          d="M 112 79 V 72 C 112 67.6 115.6 64 120 64 C 124.4 64 128 67.6 128 72 V 79"
          stroke="currentColor"
          strokeWidth="1.25"
          opacity="0.9"
        />
        <rect
          x="107"
          y="79"
          width="26"
          height="21"
          rx="4"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="1.25"
          opacity="0.92"
        />
        <circle cx="120" cy="87.5" r="2.2" className={accent.fill} />
        <line
          x1="120"
          y1="90"
          x2="120"
          y2="94.5"
          strokeWidth="1.4"
          className={accent.stroke}
        />
      </g>
    </svg>
  );
}

export function IllustrationDelivery({
  className,
  tone = "light",
}: IllustrationProps) {
  const accent = accentClasses(tone);

  return (
    <svg {...SVG_BASE} className={className}>
      <g stroke="currentColor" strokeWidth="1" opacity="0.22">
        <line x1="56" y1="30" x2="56" y2="136" strokeDasharray="2 3.5" />
        <line x1="102" y1="30" x2="102" y2="136" strokeDasharray="2 3.5" />
        <line x1="148" y1="30" x2="148" y2="136" strokeDasharray="2 3.5" />
        <line x1="196" y1="30" x2="196" y2="136" strokeDasharray="2 3.5" />
        <line x1="28" y1="136" x2="212" y2="136" />
      </g>

      <g stroke="currentColor" strokeWidth="1" opacity="0.45">
        <path d="M 88 46 H 102 V 62" />
        <path d="M 134 72 H 148 V 88" />
        <path d="M 178 98 H 196 V 102" />
      </g>

      <g stroke="currentColor" strokeWidth="1.2" opacity="0.88">
        <rect
          x="30"
          y="36"
          width="58"
          height="20"
          rx="4"
          fill="currentColor"
          fillOpacity="0.06"
        />
        <circle cx="42" cy="46" r="3" fill="currentColor" opacity="0.7" />
        <line x1="51" y1="46" x2="78" y2="46" opacity="0.55" />
      </g>

      <g stroke="currentColor" strokeWidth="1.2" opacity="0.88">
        <rect
          x="76"
          y="62"
          width="58"
          height="20"
          rx="4"
          fill="currentColor"
          fillOpacity="0.06"
        />
        <circle cx="88" cy="72" r="3" fill="currentColor" opacity="0.7" />
        <line x1="97" y1="72" x2="124" y2="72" opacity="0.55" />
      </g>

      <g stroke="currentColor" strokeWidth="1.2" opacity="0.9">
        <rect
          x="120"
          y="88"
          width="58"
          height="20"
          rx="4"
          fill="currentColor"
          fillOpacity="0.08"
        />
        <circle cx="132" cy="98" r="3" fill="currentColor" opacity="0.8" />
        <line x1="141" y1="98" x2="168" y2="98" opacity="0.6" />
      </g>

      <g className="transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
        <circle
          cx="196"
          cy="114"
          r="12"
          fill="currentColor"
          fillOpacity="0.08"
          strokeWidth="1.3"
          className={accent.stroke}
        />
        <path
          d="M 190.8 114.2 L 194.2 117.7 L 201.4 110.4"
          strokeWidth="1.45"
          className={accent.stroke}
        />
      </g>

      <g fill="currentColor" opacity="0.5">
        <circle cx="56" cy="136" r="2" />
        <circle cx="102" cy="136" r="2" />
        <circle cx="148" cy="136" r="2" />
      </g>
      <circle cx="196" cy="136" r="2.5" className={accent.fill} />
    </svg>
  );
}

export function IllustrationLifecycle({
  className,
  tone = "light",
}: IllustrationProps) {
  const accent = accentClasses(tone);

  return (
    <svg {...SVG_BASE} className={className}>
      <g stroke="currentColor" strokeWidth="1" opacity="0.22">
        <circle cx="120" cy="84" r="62" strokeDasharray="2 4" />
        <line x1="120" y1="43" x2="120" y2="62" strokeDasharray="2 3" />
        <line x1="120" y1="106" x2="120" y2="125" strokeDasharray="2 3" />
        <line x1="79" y1="84" x2="98" y2="84" strokeDasharray="2 3" />
        <line x1="142" y1="84" x2="161" y2="84" strokeDasharray="2 3" />
      </g>

      <g stroke="currentColor" strokeWidth="1.15" opacity="0.72">
        <path d="M 137.1 37.0 A 50 50 0 0 1 167.0 66.9" />
        <polyline points="168.3,61.1 167.0,66.9 162.3,63.3" />

        <path d="M 167.0 101.1 A 50 50 0 0 1 137.1 131.0" />
        <polyline points="142.9,132.3 137.1,131.0 140.7,126.3" />

        <path d="M 102.9 131.0 A 50 50 0 0 1 73.0 101.1" />
        <polyline points="71.7,106.9 73.0,101.1 77.7,104.7" />

        <path d="M 73.0 66.9 A 50 50 0 0 1 102.9 37.0" />
        <polyline points="97.1,35.7 102.9,37.0 99.3,41.7" />
      </g>

      <g stroke="currentColor" strokeWidth="1.2" opacity="0.9">
        <circle
          cx="120"
          cy="34"
          r="9"
          fill="currentColor"
          fillOpacity="0.06"
        />
        <circle
          cx="120"
          cy="34"
          r="2.2"
          className={accent.fill}
          stroke="none"
        />

        <circle
          cx="170"
          cy="84"
          r="9"
          fill="currentColor"
          fillOpacity="0.06"
        />
        <path
          d="M 170 88 V 80 M 167 83 L 170 80 L 173 83"
          strokeWidth="1.15"
        />

        <circle
          cx="120"
          cy="134"
          r="9"
          fill="currentColor"
          fillOpacity="0.06"
        />
        <path d="M 116.5 134.2 L 119 136.7 L 123.8 131.6" strokeWidth="1.2" />

        <circle
          cx="70"
          cy="84"
          r="9"
          fill="currentColor"
          fillOpacity="0.06"
        />
        <line x1="66" y1="82" x2="74" y2="82" strokeWidth="1.15" />
        <line x1="67.5" y1="86" x2="72.5" y2="86" strokeWidth="1.15" />
      </g>

      <g>
        <rect
          x="98"
          y="62"
          width="44"
          height="44"
          rx="8"
          fill="currentColor"
          fillOpacity="0.07"
          stroke="currentColor"
          strokeWidth="1.25"
          opacity="0.92"
        />
        <path
          d="M 106 84 H 112.5 L 116 75.5 L 121.5 92.5 L 125.5 84 H 134"
          strokeWidth="1.4"
          className={accent.stroke}
        />
        <circle cx="104" cy="68" r="1.2" fill="currentColor" opacity="0.35" />
        <circle cx="136" cy="68" r="1.2" fill="currentColor" opacity="0.35" />
        <circle cx="104" cy="100" r="1.2" fill="currentColor" opacity="0.35" />
        <circle cx="136" cy="100" r="1.2" fill="currentColor" opacity="0.35" />
      </g>
    </svg>
  );
}

export const PILLAR_ILLUSTRATIONS: Record<
  PillarIllustrationKey,
  (props: IllustrationProps) => ReactElement
> = {
  workflow: IllustrationWorkflow,
  security: IllustrationSecurity,
  delivery: IllustrationDelivery,
  lifecycle: IllustrationLifecycle,
};
