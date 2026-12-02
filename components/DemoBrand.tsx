/* Neutral geometric placeholder emblem for the UI Pattern Library.
   Swap this out for your own brand mark when copying components. */

export function DemoMark({
  className = "h-6 w-6",
  label,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      fill="none"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`block shrink-0 ${className}`}
    >
      <rect
        x="5"
        y="5"
        width="38"
        height="38"
        rx="10"
        stroke="currentColor"
        strokeWidth="3.5"
      />
      <rect x="14" y="14" width="9" height="9" rx="2" fill="currentColor" />
      <rect
        x="25"
        y="25"
        width="9"
        height="9"
        rx="2"
        fill="currentColor"
        opacity="0.45"
      />
      <circle cx="29.5" cy="18.5" r="4.5" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

/**
 * Full-width architectural faded vector wordmark for dark or light footers.
 * Pass any word via `text` (default "AETHER") — automatically scales edge-to-edge
 * via SVG viewBox with a subtle top-to-bottom opacity gradient.
 */
export function DemoFadedWordmark({
  text = "AETHER",
  tone = "dark",
  gradientId = "demo-wordmark-fade",
  className = "h-auto w-full",
}: {
  text?: string;
  tone?: "dark" | "light";
  gradientId?: string;
  className?: string;
}) {
  const toneClass = tone === "dark" ? "text-white" : "text-ink";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1000 175"
      fill="none"
      aria-hidden="true"
      className={`block w-full select-none ${toneClass} ${className}`}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.16" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.025" />
        </linearGradient>
      </defs>
      <text
        x="500"
        y="152"
        textAnchor="middle"
        textLength="988"
        lengthAdjust="spacingAndGlyphs"
        fill={`url(#${gradientId})`}
        className="font-display font-bold uppercase tracking-[-0.04em]"
        style={{ fontSize: "196px" }}
      >
        {text}
      </text>
    </svg>
  );
}
