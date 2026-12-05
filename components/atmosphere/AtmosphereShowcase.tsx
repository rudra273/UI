"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, m } from "framer-motion";

import { DemoMark } from "@/components/DemoBrand";
import { DURATION, EASE_OUT } from "@/lib/motion";

import {
  CodexSkyBackdrop,
  CodexSkyCardFrame,
  CodexSkyText,
  CodexSkyTransition,
} from "./CodexSky";
import {
  PastelPrismBackdrop,
  PastelPrismCardFrame,
  PastelPrismText,
  PastelPrismTransition,
} from "./PastelPrism";
import {
  VolumetricAuraBackdrop,
  VolumetricAuraCardFrame,
  VolumetricAuraText,
  VolumetricAuraTransition,
} from "./VolumetricAura";
import type { AtmosphereOptionId, AtmosphereTone } from "./shared";

import { gradientKits } from "./gradientKits";

interface OptionMeta {
  group: "Atmospheric" | "Grainy" | "Animated";
  id: AtmosphereOptionId;
  index: string;
  name: string;
  reference: string;
  summary: string;
  defaultTone: AtmosphereTone;
  bestFor: string;
}

const OPTIONS: readonly OptionMeta[] = [
  {
    id: "codex-sky",
    group: "Atmospheric",
    index: "01",
    name: "Codex Sky",
    reference: "Periwinkle & Cobalt Silk",
    summary:
      "Fluid periwinkle, sky-blue, and cobalt silk meshes that drift slowly and dissolve seamlessly into dark obsidian or pure white.",
    defaultTone: "light",
    bestFor:
      "Hero canvases, dark/light section dissolves, and vibrant UI card backplates.",
  },
  {
    id: "volumetric-aura",
    group: "Atmospheric",
    index: "02",
    name: "Volumetric Aura",
    reference: "Sapphire Halo & Horizon",
    summary:
      "Deep obsidian stages illuminated by a sculpted sapphire optical halo ring, curved horizon arcs, and delicate specular rim lines.",
    defaultTone: "dark",
    bestFor:
      "Dark heroes, dark-to-dark horizon transitions, focal capability cards, and closing CTAs.",
  },
  {
    id: "pastel-prism",
    group: "Atmospheric",
    index: "03",
    name: "Pastel Prism",
    reference: "Gallery Pearl & Spectral Edge",
    summary:
      "Gallery-bright centers wrapped in an airy ice-blue, mint-pearl, and warm-champagne perimeter halo that keeps UI crisp.",
    defaultTone: "light",
    bestFor:
      "Light product frames, calm gallery cards, light transitions, and subtle editorial accents.",
  },
  ...gradientKits,
];

function getOptionPrimitives(id: AtmosphereOptionId) {
  switch (id) {
    case "codex-sky":
      return {
        Backdrop: CodexSkyBackdrop,
        Transition: CodexSkyTransition,
        CardFrame: CodexSkyCardFrame,
        Text: CodexSkyText,
      };
    case "volumetric-aura":
      return {
        Backdrop: VolumetricAuraBackdrop,
        Transition: VolumetricAuraTransition,
        CardFrame: VolumetricAuraCardFrame,
        Text: VolumetricAuraText,
      };
    case "pastel-prism":
      return {
        Backdrop: PastelPrismBackdrop,
        Transition: PastelPrismTransition,
        CardFrame: PastelPrismCardFrame,
        Text: PastelPrismText,
      };
    default: {
      const kit = gradientKits.find((kit) => kit.id === id);
      if (!kit) throw new Error(`Unknown gradient kit ${id}`);
      return kit;
    }
  }
}

export default function AtmosphereShowcase() {
  const [selectedId, setSelectedId] = useState<AtmosphereOptionId>("codex-sky");
  const [tone, setTone] = useState<AtmosphereTone>("light");

  const activeIndex = OPTIONS.findIndex((o) => o.id === selectedId);
  const active = OPTIONS[activeIndex] ?? OPTIONS[0];
  const { Backdrop, Transition, CardFrame, Text } = getOptionPrimitives(
    active.id,
  );

  function selectOption(option: OptionMeta) {
    setSelectedId(option.id);
    setTone(option.defaultTone);
  }

  function stepOption(delta: number) {
    const next =
      OPTIONS[(activeIndex + delta + OPTIONS.length) % OPTIONS.length];
    selectOption(next);
  }

  const isDark = tone === "dark";

  return (
    <div className="space-y-8">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Preview surface tone"
          className="inline-flex rounded-md bg-paper-2 p-1"
        >
          {(["light", "dark"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setTone(mode)}
              aria-pressed={tone === mode}
              className={`rounded-sm px-3.5 py-1.5 text-sm font-medium capitalize transition-colors ${
                tone === mode
                  ? "bg-paper text-ink shadow-xs"
                  : "text-ink/55 hover:text-ink"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>

        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => stepOption(-1)}
            aria-label="Previous option"
            className="rounded-sm border border-ink/12 px-3 py-1.5 text-sm font-medium text-ink/75 transition-colors hover:border-ink/25 hover:text-ink"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={() => stepOption(1)}
            aria-label="Next option"
            className="rounded-sm bg-ink px-3 py-1.5 text-sm font-medium text-paper transition-opacity hover:opacity-90"
          >
            Next
          </button>
        </div>
      </div>

      <div role="group" aria-label="Gradient collection" className="flex flex-wrap gap-2">
        {(["Atmospheric", "Grainy", "Animated"] as const).map((group) => (
          <button key={group} type="button" aria-pressed={active.group === group}
            onClick={() => selectOption(OPTIONS.find((option) => option.group === group)!)}
            className={`rounded-md border px-4 py-2 text-sm font-medium ${active.group === group ? "border-ink bg-ink text-paper" : "border-ink/15 hover:border-ink/40"}`}>
            {group}
          </button>
        ))}
      </div>
      {/* Option tabs */}
      <div
        role="tablist"
        aria-label="Atmospheric gradient design options"
        className="grid grid-cols-2 gap-2 sm:grid-cols-3"
      >
        {OPTIONS.filter((option) => option.group === active.group).map((option) => {
          const Swatch = getOptionPrimitives(option.id).Backdrop;
          const isSelected = option.id === active.id;
          return (
            <button
              key={option.id}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => selectOption(option)}
              className={`group overflow-hidden rounded-md border p-2 text-left transition-colors ${
                isSelected
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/10 bg-paper-2 text-ink hover:border-ink/25"
              }`}
            >
              <div aria-hidden="true" className="relative mb-2 h-14 overflow-hidden rounded-sm">
                <Swatch tone={option.defaultTone} animated={false} />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span
                  className={`font-mono text-label uppercase ${
                    isSelected ? "text-paper/65" : "text-ink/45"
                  }`}
                >
                  Option {option.index}
                </span>
                <span
                  className={`text-xs ${
                    isSelected ? "text-paper/65" : "text-ink/50"
                  }`}
                >
                  {option.reference}
                </span>
              </div>
              <p className="mt-1 font-display text-lg font-medium">
                {option.name}
              </p>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <m.div
          key={`${active.id}-${tone}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: DURATION.base, ease: EASE_OUT }}
          className="space-y-10"
        >
          <div className="flex flex-col gap-2 rounded-md bg-paper-2 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <p className="text-sm leading-relaxed text-ink/75 sm:max-w-2xl">
              <span className="font-medium text-ink">
                Option {active.index} — {active.name}:
              </span>{" "}
              {active.summary}
            </p>
            <p className="shrink-0 text-xs text-ink/55 sm:max-w-xs sm:text-right">
              <span className="font-medium text-ink/80">Best for:</span>{" "}
              {active.bestFor}
            </p>
          </div>

          {/* 1. Hero Canvas */}
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <h4 className="font-display text-lg font-semibold text-ink">
                1. Hero Canvas
              </h4>
              <span className="font-mono text-label uppercase text-ink/45">
                {tone} mode · bottom dissolve
              </span>
            </div>

            <div
              className={`relative overflow-hidden rounded-lg border ${
                isDark
                  ? "border-white/10 bg-ink text-paper"
                  : "border-ink/10 bg-paper text-ink"
              }`}
            >
              <Backdrop tone={tone} dissolveTo={isDark ? "ink" : "paper"} />

              <div className="relative z-10 flex min-h-80 flex-col items-center justify-center px-6 py-16 text-center sm:min-h-96 sm:px-12 sm:py-20">
                <DemoMark
                  className={`h-8 w-8 ${
                    isDark ? "text-paper/90" : "text-ink/85"
                  }`}
                />
                <h5 className="mt-5 max-w-3xl font-display text-display font-medium tracking-tight text-balance">
                  Modular software that{" "}
                  <Text tone={tone}>scales with modern teams.</Text>
                </h5>
                <p
                  className={`mt-4 max-w-xl text-lead text-pretty ${
                    isDark ? "text-paper/70" : "text-ink/65"
                  }`}
                >
                  A calm studio platform pairing intelligent workflows, clear
                  interfaces, and dependable engineering.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <span
                    className={`inline-flex items-center rounded-sm px-5 py-2.5 text-sm font-medium ${
                      isDark ? "bg-paper text-ink" : "bg-ink text-paper"
                    }`}
                  >
                    Get started
                  </span>
                  <span
                    className={`inline-flex items-center rounded-sm border px-5 py-2.5 text-sm font-medium ${
                      isDark
                        ? "border-white/20 bg-white/6 text-paper"
                        : "border-ink/15 bg-paper/70 text-ink"
                    }`}
                  >
                    View showcase
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Section Transitions */}
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <h4 className="font-display text-lg font-semibold text-ink">
                2. Section Transitions
              </h4>
              <span className="font-mono text-label uppercase text-ink/45">
                between components
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="overflow-hidden rounded-lg border border-ink/10">
                <div className="bg-ink px-6 py-5 text-paper">
                  <p className="font-mono text-label uppercase text-paper/50">
                    Dark Section Above
                  </p>
                </div>
                <Transition from="ink" to="paper" height="md" />
                <div className="bg-paper px-6 py-5 text-ink">
                  <p className="font-mono text-label uppercase text-ink/50">
                    Light Section Below
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-lg border border-ink/10">
                <div className="bg-ink px-6 py-5 text-paper">
                  <p className="font-mono text-label uppercase text-paper/50">
                    Dark Section Above
                  </p>
                </div>
                <Transition from="ink" to="ink" height="md" />
                <div className="bg-ink px-6 py-5 text-paper">
                  <p className="font-mono text-label uppercase text-paper/50">
                    Dark Section Below
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Card Stages */}
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <h4 className="font-display text-lg font-semibold text-ink">
                3. Card Stages
              </h4>
              <span className="font-mono text-label uppercase text-ink/45">
                ui &amp; focal frames
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
              <div className="xl:col-span-7">
                <div className="mb-3">
                  <p className="font-display text-lg font-semibold text-ink">
                    Pulse Workspace
                  </p>
                  <p className="mt-1 text-sm text-ink/60">
                    Automated checks that map interfaces and verify regressions
                    before every deploy.
                  </p>
                </div>
                <CardFrame tone={tone} flushBottom>
                  <div className="overflow-hidden rounded-t-md border border-b-0 border-ink/12 bg-ink shadow-sm">
                    <Image
                      src="/products/breaksmith-overview.webp"
                      alt="Demo application dashboard framed inside atmospheric backplate"
                      width={2940}
                      height={1604}
                      sizes="(max-width: 1280px) 100vw, 45vw"
                      className="block h-auto w-full"
                    />
                  </div>
                </CardFrame>
              </div>

              <div className="flex flex-col xl:col-span-5">
                <div className="mb-3">
                  <p className="font-display text-lg font-semibold text-ink">
                    Focal Capability Card
                  </p>
                  <p className="mt-1 text-sm text-ink/60">
                    Clean display typography seated on an atmospheric backplate.
                  </p>
                </div>
                <CardFrame
                  tone={tone}
                  className="flex min-h-72 flex-1 flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <DemoMark
                      className={`h-7 w-7 ${
                        isDark ? "text-paper" : "text-ink"
                      }`}
                    />
                    <span
                      className={`font-mono text-label uppercase ${
                        isDark ? "text-paper/65" : "text-ink/55"
                      }`}
                    >
                      AETHER
                    </span>
                  </div>

                  <div className="mt-12">
                    <h5
                      className={`font-display text-h2 font-medium tracking-tight ${
                        isDark ? "text-paper" : "text-ink"
                      }`}
                    >
                      Applied AI Systems
                    </h5>
                    <p
                      className={`mt-2.5 max-w-sm text-sm leading-relaxed ${
                        isDark ? "text-paper/75" : "text-ink/70"
                      }`}
                    >
                      Composable pipelines, live evaluation suites, and
                      production software tailored for daily operations.
                    </p>
                  </div>
                </CardFrame>
              </div>
            </div>
          </div>

          {/* 4. Typography Accents */}
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <h4 className="font-display text-lg font-semibold text-ink">
                4. Typography Accents
              </h4>
              <span className="font-mono text-label uppercase text-ink/45">
                dark &amp; light ink pairing
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-lg bg-ink p-6 text-paper sm:p-8">
                <p className="font-mono text-label uppercase text-paper/45">
                  On Dark Surface
                </p>
                <p className="mt-4 font-display text-statement font-medium tracking-tight text-balance">
                  Aether brings{" "}
                  <Text tone="dark">design and engineering together</Text> to
                  shape tools teams rely on every day.
                </p>
              </div>

              <div className="rounded-lg bg-paper-2 p-6 text-ink sm:p-8">
                <p className="font-mono text-label uppercase text-ink/45">
                  On Light Surface
                </p>
                <p className="mt-4 font-display text-statement font-medium tracking-tight text-balance">
                  Aether brings{" "}
                  <Text tone="light">design and engineering together</Text> to
                  shape tools teams rely on every day.
                </p>
              </div>
            </div>
          </div>
        </m.div>
      </AnimatePresence>
    </div>
  );
}
