"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { IconArrowRight } from "@/components/icons";
import type { ShowcaseItem } from "@/components/cards/showcase";

/* ──────────────────────────────────────────────────────────
   ExpandingPhotoPanels — full-bleed horizontal photo panels
   that expand on hover/focus to reveal summary and CTA
   (Accenture / Cognizant / EPAM editorial pattern).

   Designed for 3 items on desktop (lg:h-136); stacks with full
   content visible on mobile and tablet viewports.
   ────────────────────────────────────────────────────────── */

const EXPAND_COLUMNS = [
  "lg:grid-cols-[2.1fr_1fr_1fr]",
  "lg:grid-cols-[1fr_2.1fr_1fr]",
  "lg:grid-cols-[1fr_1fr_2.1fr]",
] as const;

export default function ExpandingPhotoPanels({
  items,
  defaultCta = "Read case study",
}: {
  items: ShowcaseItem[];
  defaultCta?: string;
}) {
  const [active, setActive] = useState(0);

  if (items.length === 0) return null;

  const gridColsClass =
    items.length === 3
      ? EXPAND_COLUMNS[active] ?? EXPAND_COLUMNS[0]
      : "lg:grid-cols-3";

  return (
    <div
      className={`grid gap-4 transition-[grid-template-columns] duration-500 [transition-timing-function:var(--ease-out-expo)] lg:h-136 ${gridColsClass}`}
    >
      {items.map((item, i) => {
        const isActive = active === i;
        return (
          <Link
            key={item.id}
            href={item.href}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className="group relative flex min-h-96 flex-col justify-between overflow-hidden rounded-lg bg-paper-2 ring-1 ring-ink/10 lg:min-h-0"
          >
            {/* Full-bleed photograph */}
            <Image
              src={item.image.src}
              alt={item.image.alt}
              fill
              sizes="(min-width: 1280px) 720px, (min-width: 1024px) 52vw, 94vw"
              className={`object-cover transition-transform duration-700 ease-out ${
                isActive ? "scale-[1.03]" : "scale-100"
              }`}
            />

            {/* Bottom contrast scrim — keeps upper photography bright */}
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-0 bg-gradient-to-t transition-opacity duration-500 ${
                isActive
                  ? "from-ink/90 via-ink/35 to-ink/5 opacity-100"
                  : "from-ink/85 via-ink/30 to-ink/10 opacity-90"
              }`}
            />

            {/* Top frosted light-theme category badge */}
            <div className="relative z-10 flex items-center justify-between p-5 lg:p-6">
              <span className="rounded-sm bg-paper/90 px-2.5 py-1 text-xs font-medium text-ink backdrop-blur-md">
                {item.category}
              </span>
              {item.index && (
                <span className="font-mono text-xs text-white/75">
                  {item.index}
                </span>
              )}
            </div>

            {/* Bottom progressive-disclosure story content */}
            <div className="relative z-10 p-5 text-white lg:p-7">
              <h3
                className={`font-display font-semibold leading-snug tracking-tight transition-all duration-300 ${
                  isActive
                    ? "max-w-lg text-xl lg:text-2xl"
                    : "text-lg"
                }`}
              >
                {item.title}
              </h3>

              {/* Always visible on touch/mobile; expands cleanly on active desktop panel */}
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-500 [transition-timing-function:var(--ease-out-expo)] ${
                  isActive
                    ? "mt-3 grid-rows-[1fr] opacity-100"
                    : "mt-3 grid-rows-[1fr] opacity-100 lg:mt-0 lg:grid-rows-[0fr] lg:opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="max-w-md text-sm leading-relaxed text-white/80">
                    {item.summary}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-1.5 rounded-sm bg-paper px-3.5 py-2 text-sm font-medium text-ink transition-colors duration-200 group-hover:bg-paper-2">
                    <span>{item.ctaLabel ?? defaultCta}</span>
                    <IconArrowRight
                      aria-hidden
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
