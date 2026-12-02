"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";

import { IconArrowRight, IconCheck } from "@/components/icons";
import type { ProductShowcaseItem } from "@/components/cards/showcase";
import { DURATION, EASE_OUT, SPRING } from "@/lib/motion";

/* ──────────────────────────────────────────────────────────
   TabbedProductCanvas — interactive segmented product canvas.

   Desktop (lg+): gliding pill switcher updating a 5/7 matte
   showcase stage with key capabilities on the left and a clean,
   uncropped UI preview on the right.
   Mobile (< lg): ElevenLabs-style vertical stack with flush-
   bottom matte inset trays.
   ────────────────────────────────────────────────────────── */

export default function TabbedProductCanvas({
  items,
  layoutId = "product-canvas-pill",
}: {
  items: ProductShowcaseItem[];
  layoutId?: string;
}) {
  const [active, setActive] = useState(0);

  if (items.length === 0) return null;

  const current = items[active] ?? items[0];

  return (
    <div>
      {/* Mobile / tablet (< lg): clean ElevenLabs-style stack */}
      <ul className="space-y-10 lg:hidden">
        {items.map((product) => (
          <li key={product.id}>
            <Link href={product.href} className="group block">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                  {product.name}
                </h3>
                <IconArrowRight
                  aria-hidden
                  className="h-4 w-4 shrink-0 text-ink/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-ink"
                />
              </div>
              <p className="mt-1.5 max-w-md text-base leading-relaxed text-ink/60">
                {product.tagline}
              </p>

              <div className="mt-4 overflow-hidden rounded-lg border border-ink/[0.08] bg-paper-2 px-3 pt-3 sm:px-4 sm:pt-4">
                <div className="overflow-hidden rounded-t-md border-x border-t border-ink/10 bg-paper">
                  <Image
                    src={product.image.src}
                    alt={product.image.alt}
                    width={product.image.width}
                    height={product.image.height}
                    sizes="94vw"
                    className="block h-auto w-full"
                  />
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {/* Desktop (lg+): interactive tabbed product canvas */}
      <div className="hidden lg:block">
        <div
          role="tablist"
          aria-label="Product showcase"
          className="inline-flex items-center gap-1 rounded-md bg-paper-2 p-1"
        >
          {items.map((product, i) => {
            const isActive = active === i;
            return (
              <button
                key={product.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(i)}
                className={`relative rounded-sm px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive ? "text-ink" : "text-ink/60 hover:text-ink"
                }`}
              >
                {isActive && (
                  <m.span
                    layoutId={layoutId}
                    transition={SPRING}
                    aria-hidden
                    className="absolute inset-0 rounded-sm bg-paper shadow-sm"
                  />
                )}
                <span className="relative z-10">{product.name}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 overflow-hidden rounded-lg bg-paper-2 p-6 md:p-8 lg:p-10">
          <AnimatePresence mode="wait">
            <m.div
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: DURATION.base, ease: EASE_OUT }}
              className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div className="flex flex-col lg:col-span-5">
                <p className="text-xs font-medium text-primary-ink">
                  {current.category}
                </p>
                <h3 className="mt-2 font-display text-h3 font-semibold text-ink">
                  {current.name}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink/65">
                  {current.tagline}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-ink/10 pt-5">
                  {current.features.slice(0, 3).map((feat) => (
                    <li
                      key={feat.title}
                      className="flex items-start gap-2.5 text-sm text-ink/80"
                    >
                      <IconCheck
                        aria-hidden
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink"
                      />
                      <span>
                        <strong className="font-medium text-ink">
                          {feat.title}:
                        </strong>{" "}
                        <span className="text-ink/65">{feat.desc}</span>
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    href={current.href}
                    className="group inline-flex items-center gap-2 rounded-sm bg-ink px-4 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-ink/90"
                  >
                    <span>{current.ctaLabel ?? `Explore ${current.name}`}</span>
                    <IconArrowRight
                      aria-hidden
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <Link
                  href={current.href}
                  className="block overflow-hidden rounded-md border border-ink/10 bg-paper"
                >
                  <Image
                    src={current.image.src}
                    alt={current.image.alt}
                    width={current.image.width}
                    height={current.image.height}
                    sizes="(min-width: 1280px) 740px, (min-width: 1024px) 56vw, 94vw"
                    className="block h-auto w-full"
                  />
                </Link>
              </div>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
