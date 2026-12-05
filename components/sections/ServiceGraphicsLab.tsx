"use client";

import { useMemo, useState } from "react";

import ScrollTimeline, {
  type TimelineChrome,
  type TimelineItem,
} from "@/components/sections/ScrollTimeline";
import ServiceGraphicVariant, {
  SERVICE_CATEGORIES,
  SERVICE_GRAPHIC_VARIANTS,
  type ServiceCategoryKey,
  type ServiceGraphicMeta,
  type ServiceGraphicVariantId,
} from "@/components/sections/ServiceGraphicVariants";

type SelectionMap = Record<ServiceCategoryKey, ServiceGraphicVariantId>;

const INITIAL_SELECTION: SelectionMap = {
  ai: "ai-conduit",
  product: "product-stage",
  testing: "testing-scanner",
  search: "search-citation",
};

export default function ServiceGraphicsLab() {
  const [selected, setSelected] = useState<SelectionMap>(INITIAL_SELECTION);
  const [chrome, setChrome] = useState<TimelineChrome>("upgraded");
  const [live, setLive] = useState(true);
  const [layout, setLayout] = useState<"three" | "large">("three");

  const variantById = useMemo(() => {
    const map = new Map<ServiceGraphicVariantId, ServiceGraphicMeta>();
    for (const v of SERVICE_GRAPHIC_VARIANTS) map.set(v.id, v);
    return map;
  }, []);

  const timelineItems: TimelineItem[] = useMemo(
    () =>
      SERVICE_CATEGORIES.map((cat) => ({
        id: cat.key,
        n: cat.n,
        title: cat.title,
        desc: cat.desc,
        art: cat.key,
        variant: selected[cat.key],
      })),
    [selected],
  );

  const pick = (category: ServiceCategoryKey, id: ServiceGraphicVariantId) => {
    setSelected((prev) => ({ ...prev, [category]: id }));
  };

  return (
    <div className="space-y-10 pb-20">
      {/* Control Toolbar + Current 4 Picks Summary */}
      <div className="rounded-lg border border-ink/10 bg-paper-2/75 p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/45">
              Compare 3 directions per card · Click any option to lock your final 4
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {SERVICE_CATEGORIES.map((cat) => {
                const chosen = variantById.get(selected[cat.key]);
                return (
                  <a
                    key={cat.key}
                    href={`#cat-${cat.key}`}
                    className="inline-flex items-center gap-2 rounded-sm border border-ink/10 bg-paper px-2.5 py-1.5 text-xs transition-colors hover:border-ink/30"
                  >
                    <span className="font-mono text-[11px] font-medium text-primary-ink">
                      {cat.n}
                    </span>
                    <span className="font-medium text-ink">
                      {chosen ? `${chosen.option} · ${chosen.name}` : ""}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Interactive controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Card typography and chrome style"
              className="inline-flex rounded-sm border border-ink/10 bg-paper p-0.5 text-xs"
            >
              <button
                type="button"
                onClick={() => setChrome("upgraded")}
                className={`rounded-[4px] px-2.5 py-1 font-medium transition-colors ${
                  chrome === "upgraded"
                    ? "bg-ink text-white"
                    : "text-ink/60 hover:text-ink"
                }`}
              >
                Upgraded Chrome
              </button>
              <button
                type="button"
                onClick={() => setChrome("legacy")}
                className={`rounded-[4px] px-2.5 py-1 font-medium transition-colors ${
                  chrome === "legacy"
                    ? "bg-ink text-white"
                    : "text-ink/60 hover:text-ink"
                }`}
              >
                Legacy Mono + Dot
              </button>
            </div>

            <div
              role="group"
              aria-label="Card preview grid layout"
              className="inline-flex rounded-sm border border-ink/10 bg-paper p-0.5 text-xs"
            >
              <button
                type="button"
                onClick={() => setLayout("three")}
                className={`rounded-[4px] px-2.5 py-1 font-medium transition-colors ${
                  layout === "three"
                    ? "bg-ink text-white"
                    : "text-ink/60 hover:text-ink"
                }`}
              >
                3-Up
              </button>
              <button
                type="button"
                onClick={() => setLayout("large")}
                className={`rounded-[4px] px-2.5 py-1 font-medium transition-colors ${
                  layout === "large"
                    ? "bg-ink text-white"
                    : "text-ink/60 hover:text-ink"
                }`}
              >
                Large
              </button>
            </div>

            <button
              type="button"
              onClick={() => setLive((v) => !v)}
              className="rounded-sm border border-ink/10 bg-paper px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink/30"
            >
              {live ? "Pause motion" : "Play motion"}
            </button>

            <a
              href="#live-timeline-preview"
              className="rounded-sm bg-ink px-3 py-1.5 text-xs font-medium text-white transition-opacity hover:opacity-85"
            >
              Preview in Timeline ↓
            </a>
          </div>
        </div>
      </div>

      {/* Four Category Showcases (3 graphic options each) */}
      <div className="space-y-8">
        {SERVICE_CATEGORIES.map((category) => {
          const options = SERVICE_GRAPHIC_VARIANTS.filter(
            (v) => v.category === category.key,
          );
          const activeId = selected[category.key];

          return (
            <section
              key={category.key}
              id={`cat-${category.key}`}
              className="scroll-mt-6 overflow-hidden rounded-lg bg-ink px-5 py-7 text-white sm:px-7 sm:py-8"
            >
              {/* Category heading */}
              <div className="flex flex-col gap-2 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs tabular-nums text-glow">
                      CARD {category.n}
                    </span>
                    <span className="h-px w-5 bg-white/15" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
                      3 Graphic Options
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-display text-h3 font-semibold text-white">
                    {category.title}
                  </h2>
                </div>
                <p className="max-w-md text-sm text-white/55">{category.desc}</p>
              </div>

              {/* 3 Options Grid */}
              <div
                className={
                  layout === "three"
                    ? "mt-7 grid grid-cols-1 gap-6 xl:grid-cols-3"
                    : "mt-7 grid grid-cols-1 gap-8 lg:grid-cols-2"
                }
              >
                {options.map((opt) => {
                  const isPicked = activeId === opt.id;
                  const upgraded = chrome === "upgraded";
                  const frame = isPicked
                    ? "border-primary/50"
                    : "border-white/12 group-hover:border-white/25";
                  const corner = isPicked ? "bg-primary" : "bg-white/25";

                  return (
                    <div key={opt.id} className="flex flex-col gap-3">
                      {/* Quiet option bar above the card so card chrome stays pure */}
                      <div className="flex items-end justify-between gap-3 px-0.5">
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-glow">
                            Option {opt.option}
                          </p>
                          <p className="mt-0.5 truncate text-sm font-medium text-white/90">
                            {opt.name}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => pick(category.key, opt.id)}
                          className={`shrink-0 rounded-sm px-2.5 py-1 font-mono text-[11px] transition-colors ${
                            isPicked
                              ? "bg-primary/20 text-glow ring-1 ring-inset ring-primary/50"
                              : "bg-white/[0.06] text-white/60 hover:bg-white/[0.12] hover:text-white"
                          }`}
                        >
                          {isPicked ? "Selected ✓" : "Select"}
                        </button>
                      </div>

                      {/* Authentic Dark Service Card Frame */}
                      <div
                        role="button"
                        tabIndex={0}
                        aria-pressed={isPicked}
                        onClick={() => pick(category.key, opt.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            pick(category.key, opt.id);
                          }
                        }}
                        className="group relative cursor-pointer text-left focus-visible:outline-none"
                      >
                        {/* 4 corner registration squares matching ScrollTimeline */}
                        <span
                          aria-hidden
                          className={`absolute left-0 top-0 z-10 h-[5px] w-[5px] -translate-x-1/2 -translate-y-1/2 transition-colors duration-300 ${corner}`}
                        />
                        <span
                          aria-hidden
                          className={`absolute right-0 top-0 z-10 h-[5px] w-[5px] -translate-y-1/2 translate-x-1/2 transition-colors duration-300 ${corner}`}
                        />
                        <span
                          aria-hidden
                          className={`absolute bottom-0 left-0 z-10 h-[5px] w-[5px] -translate-x-1/2 translate-y-1/2 transition-colors duration-300 ${corner}`}
                        />
                        <span
                          aria-hidden
                          className={`absolute bottom-0 right-0 z-10 h-[5px] w-[5px] translate-x-1/2 translate-y-1/2 transition-colors duration-300 ${corner}`}
                        />

                        <article
                          className={`relative border bg-elevated/60 transition-colors duration-300 ${frame}`}
                        >
                          {/* Card Header — Upgraded (clean Geist, zero dot) vs Legacy */}
                          <div
                            className={`flex h-[68px] items-center gap-3.5 border-b px-4 transition-colors duration-300 ${frame}`}
                          >
                            <span
                              className={`flex shrink-0 items-center justify-center border font-mono tabular-nums transition-colors duration-300 ${
                                upgraded
                                  ? "h-8 w-8 text-[11px] tracking-[0.06em]"
                                  : "h-9 w-9 text-xs"
                              } ${
                                isPicked
                                  ? "border-primary/50 text-glow"
                                  : "border-white/15 text-white/65"
                              }`}
                            >
                              {category.n}
                            </span>

                            <h3
                              className={
                                upgraded
                                  ? "font-display text-[1.03125rem] font-medium tracking-[-0.015em] text-white"
                                  : "font-mono text-[13px] uppercase tracking-[0.12em] text-white"
                              }
                            >
                              {category.title}
                            </h3>

                            {!upgraded && (
                              <span
                                aria-hidden
                                className={`ml-auto h-1.5 w-1.5 shrink-0 rounded-full ${
                                  isPicked
                                    ? "bg-glow shadow-[0_0_10px_rgba(130,190,255,0.9)]"
                                    : "bg-white/30"
                                }`}
                              />
                            )}
                          </div>

                          {/* Graphic Stage */}
                          <div className="relative h-[215px]">
                            <div
                              aria-hidden
                              className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.055)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]"
                            />
                            <div className="absolute inset-0 px-2.5 py-2">
                              <ServiceGraphicVariant
                                variant={opt.id}
                                live={live}
                              />
                            </div>
                          </div>

                          {/* Card Description Footer */}
                          <div className="border-t border-white/10 px-4 py-4">
                            <p
                              className={
                                upgraded
                                  ? "min-h-[2lh] text-[0.9375rem] leading-[1.58] text-white/75"
                                  : "min-h-[2lh] text-sm leading-relaxed text-white/65"
                              }
                            >
                              {category.desc}
                            </p>
                          </div>
                        </article>
                      </div>

                      {/* Quiet design rationale caption */}
                      <p className="px-0.5 text-xs leading-relaxed text-white/45">
                        {opt.tagline}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Live Scroll Timeline Preview powered by the user's selected 4 */}
      <section id="live-timeline-preview" className="scroll-mt-6 space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/45">
              Live Integration Preview
            </p>
            <h2 className="mt-1 font-display text-h3 font-semibold text-ink">
              Your selected 4 inside the Scroll Timeline
            </h2>
          </div>
          <p className="text-xs text-ink/55">
            Scroll down to feel how all 4 graphics unfold together · Chrome:{" "}
            <strong className="font-medium text-ink">
              {chrome === "upgraded" ? "Upgraded (Geist, No Dot)" : "Legacy (Mono + Dot)"}
            </strong>
          </p>
        </div>

        <ScrollTimeline
          heading="Capabilities built to move teams forward."
          lead="Scroll through the timeline to preview your 4 selected SVG animations inside the upgraded dark cards."
          items={timelineItems}
          chrome={chrome}
        />
      </section>
    </div>
  );
}
