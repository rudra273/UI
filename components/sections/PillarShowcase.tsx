"use client";

import { useRef } from "react";
import Link from "next/link";
import { m, useInView, useReducedMotion } from "framer-motion";

import { IconArrowRight } from "@/components/icons";
import {
  PILLAR_ILLUSTRATIONS,
  type PillarIllustrationKey,
} from "@/components/sections/PillarIllustrations";
import { DURATION, EASE_OUT, STAGGER, VIEWPORT } from "@/lib/motion";

/* ──────────────────────────────────────────────────────────
   PillarShowcase — blur-to-crisp word reveal statement above
   four matte architectural tiles.

   Mobile (< sm): horizontal scroll-snap rail with next-card peek.
   Desktop (sm+): expands cleanly into a 2×2 / 4-column grid.
   ────────────────────────────────────────────────────────── */

export type PillarItem = {
  id: string;
  title: string;
  desc: string;
  ctaLabel: string;
  href: string;
  illustration: PillarIllustrationKey;
};

export default function PillarShowcase({
  statement,
  pillars,
}: {
  statement: string;
  pillars: PillarItem[];
}) {
  const reduced = useReducedMotion() ?? false;
  const statementRef = useRef<HTMLHeadingElement>(null);
  const statementInView = useInView(statementRef, VIEWPORT);

  const railRef = useRef<HTMLUListElement>(null);
  const cardsInView = useInView(railRef, VIEWPORT);

  const words = statement.trim().split(/\s+/);

  return (
    <div className="space-y-12 lg:space-y-16">
      <h3
        ref={statementRef}
        className="max-w-4xl font-display text-statement font-semibold text-ink"
      >
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="mr-[0.26em] inline-block">
            <m.span
              initial={
                reduced ? false : { opacity: 0.08, y: 8, filter: "blur(8px)" }
              }
              animate={
                reduced || statementInView
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0.08, y: 8, filter: "blur(8px)" }
              }
              transition={{
                duration: reduced ? 0 : DURATION.emphasis,
                delay: reduced ? 0 : i * 0.055,
                ease: EASE_OUT,
              }}
              className="inline-block"
            >
              {word}
            </m.span>
          </span>
        ))}
      </h3>

      <ul
        ref={railRef}
        className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 scroll-px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 xl:grid-cols-4 xl:gap-5"
      >
        {pillars.map((p, i) => {
          const Illustration = PILLAR_ILLUSTRATIONS[p.illustration];
          return (
            <m.li
              key={p.id}
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={
                reduced || cardsInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 18 }
              }
              transition={{
                duration: reduced ? 0 : DURATION.reveal,
                delay: reduced ? 0 : i * STAGGER,
                ease: EASE_OUT,
              }}
              className="w-[82vw] max-w-80 shrink-0 snap-start sm:w-auto sm:max-w-none"
            >
              <Link
                href={p.href}
                className="group flex h-full flex-col rounded-lg bg-paper-2 p-6 transition-colors duration-300 hover:bg-ink/[0.06] lg:p-7"
              >
                <div className="flex aspect-[4/3] items-center justify-center py-4 text-ink">
                  <Illustration className="h-full w-full max-w-56" />
                </div>

                <div className="mt-6 flex flex-1 flex-col">
                  <h4 className="font-display text-lg font-semibold tracking-tight text-ink">
                    {p.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">
                    {p.desc}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-ink transition-colors duration-200 group-hover:text-primary-ink">
                    {p.ctaLabel}
                    <IconArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </m.li>
          );
        })}
      </ul>
    </div>
  );
}
