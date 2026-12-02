"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";

import { IconArrowRight } from "@/components/icons";
import type { ShowcaseItem } from "@/components/cards/showcase";
import { DURATION, EASE_OUT, SPRING } from "@/lib/motion";

/* ──────────────────────────────────────────────────────────
   InteractiveVisualStage — split light showcase pairing an
   interactive story selector rail (5 cols) with a large matte
   photo stage (7 cols) (Stripe / Palantir / Scale AI pattern).
   Ready to reuse across any page.
   ────────────────────────────────────────────────────────── */

export default function InteractiveVisualStage({
  items,
  defaultCta = "Read case study",
  hint,
  layoutId = "visual-stage-bar",
}: {
  items: ShowcaseItem[];
  defaultCta?: string;
  hint?: string;
  layoutId?: string;
}) {
  const [active, setActive] = useState(0);

  if (items.length === 0) return null;

  const current = items[active] ?? items[0];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
      {/* Left: Interactive Selector Rail (5 cols) */}
      <div className="flex flex-col justify-between lg:col-span-5">
        <ul className="divide-y divide-ink/10 border-y border-ink/10">
          {items.map((item, i) => {
            const isActive = active === i;
            return (
              <li key={item.id} className="relative">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  aria-pressed={isActive}
                  className={`relative block w-full py-6 pl-5 pr-4 text-left transition-colors duration-200 ${
                    isActive ? "bg-paper-2/70" : "hover:bg-paper-2/40"
                  }`}
                >
                  {isActive && (
                    <m.span
                      layoutId={layoutId}
                      transition={SPRING}
                      aria-hidden
                      className="absolute inset-y-0 left-0 w-0.5 bg-primary-ink"
                    />
                  )}

                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-xs font-medium transition-colors duration-200 ${
                        isActive ? "text-primary-ink" : "text-ink/45"
                      }`}
                    >
                      {item.category}
                    </span>
                    {item.index && (
                      <span className="font-mono text-xs text-ink/40">
                        {item.index}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`mt-2 font-display text-base font-semibold leading-snug tracking-tight transition-colors duration-200 lg:text-lg ${
                      isActive ? "text-ink" : "text-ink/55"
                    }`}
                  >
                    {item.title}
                  </h3>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isActive
                        ? "mt-3 grid-rows-[1fr] opacity-100"
                        : "mt-0 grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm leading-relaxed text-ink/65">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>

        {hint && <p className="mt-5 text-xs text-ink/45">{hint}</p>}
      </div>

      {/* Right: Large Matte Visual Showcase Stage (7 cols) */}
      <div className="flex flex-col rounded-lg bg-paper-2 p-3 lg:col-span-7 lg:p-4">
        <AnimatePresence mode="wait">
          <m.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: DURATION.base, ease: EASE_OUT }}
            className="flex flex-1 flex-col"
          >
            <Link
              href={current.href}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-md bg-ink/5"
            >
              <Image
                src={current.image.src}
                alt={current.image.alt}
                fill
                sizes="(min-width: 1280px) 740px, (min-width: 1024px) 55vw, 94vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </Link>

            <div className="mt-auto flex flex-col gap-4 px-2 pb-2 pt-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                {current.meta && (
                  <p className="text-xs font-medium text-ink/50">
                    {current.meta}
                  </p>
                )}
                {current.tags && current.tags.length > 0 && (
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {current.tags.slice(0, 3).map((tag) => (
                      <li
                        key={tag}
                        className="rounded-sm bg-paper px-2.5 py-1 text-xs font-medium text-ink/75"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <Link
                href={current.href}
                className="group/cta inline-flex shrink-0 items-center justify-center gap-1.5 rounded-sm bg-ink px-4 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-ink/90"
              >
                <span>{current.ctaLabel ?? defaultCta}</span>
                <IconArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-0.5"
                />
              </Link>
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
