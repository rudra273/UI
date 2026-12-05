"use client";

import { useState } from "react";
import Link from "next/link";

import PillarShowcase from "@/components/sections/PillarShowcase";
import ScrollTimeline from "@/components/sections/ScrollTimeline";
import {
  DEMO_PILLARS,
  DEMO_STATEMENT,
  DEMO_TIMELINE,
} from "@/lib/sample-data";

import ArchitecturalLouvers from "./ArchitecturalLouvers";
import DiagonalWaveWipe from "./DiagonalWaveWipe";
import ExpandingPortalFrame from "./ExpandingPortalFrame";
import ScrollSurfaceMorph from "./ScrollSurfaceMorph";
import VerticalLightCurtain from "./VerticalLightCurtain";

export type TransitionVariant =
  | "curtain-split"
  | "surface-morph"
  | "portal-frame"
  | "diagonal-wave"
  | "glass-louvers";

const OPTIONS: readonly {
  id: TransitionVariant;
  href: string;
  tag: string;
  label: string;
}[] = [
  {
    id: "curtain-split",
    href: "/components/curtain-split",
    tag: "01",
    label: "Vertical Light-Curtain",
  },
  {
    id: "surface-morph",
    href: "/components/surface-morph",
    tag: "02",
    label: "Scroll Surface Morph",
  },
  {
    id: "portal-frame",
    href: "/components/portal-frame",
    tag: "03",
    label: "Expanding Portal Frame",
  },
  {
    id: "diagonal-wave",
    href: "/components/diagonal-wave",
    tag: "04",
    label: "Diagonal Silk Wave",
  },
  {
    id: "glass-louvers",
    href: "/components/glass-louvers",
    tag: "05",
    label: "Architectural Louvers",
  },
];

const DARK_HEADING = "Capabilities built to move teams forward.";
const DARK_LEAD =
  "Scroll seamlessly out of the transition to drive the timeline nodes, scramble titles, and isometric blueprints.";

export default function TransitionDemoStage({
  variant,
}: {
  variant: TransitionVariant;
}) {
  const [progress, setProgress] = useState(0);
  const current = OPTIONS.find((o) => o.id === variant) ?? OPTIONS[0];

  const lightDemo = (
    <div className="mx-auto max-w-6xl px-6 pb-20 pt-10 sm:px-10 lg:px-12 lg:pb-28">
      <PillarShowcase statement={DEMO_STATEMENT} pillars={DEMO_PILLARS} />
      <div className="mt-14 flex items-center justify-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-ink/12 bg-paper/80 px-4 py-1.5 font-mono text-xs text-ink/60 backdrop-blur-xs">
          Scroll down to test {current.label} ↓
        </span>
      </div>
    </div>
  );

  return (
    <div className="relative">
      {/* Compact sticky option switcher + live scroll-progress HUD */}
      <div className="sticky top-14 z-30 border-y border-ink/8 bg-paper/90 backdrop-blur-md lg:top-0">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3 sm:px-10 lg:px-12">
          <div
            role="navigation"
            aria-label="Compare scroll transitions"
            className="flex flex-wrap items-center gap-1.5"
          >
            {OPTIONS.map((opt) => {
              const active = opt.id === variant;
              return (
                <Link
                  key={opt.id}
                  href={opt.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-ink text-white"
                      : "bg-paper-2 text-ink/65 hover:bg-ink/8 hover:text-ink"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] ${
                      active ? "text-white/60" : "text-ink/40"
                    }`}
                  >
                    {opt.tag}
                  </span>
                  <span>{opt.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-ink/55">
            <span className="hidden xl:inline">Scroll phase</span>
            <span className="inline-flex w-11 justify-end rounded-sm bg-paper-2 px-1.5 py-0.5 text-ink">
              {Math.round(progress * 100)}%
            </span>
          </div>
        </div>
      </div>

      {/* Full-bleed live scroll showcase: Light Section -> Transition -> Dark Timeline */}
      {variant === "surface-morph" ? (
        <ScrollSurfaceMorph
          lightSection={lightDemo}
          darkHeading={DARK_HEADING}
          darkLead={DARK_LEAD}
          onProgress={setProgress}
          darkContent={
            <ScrollTimeline
              items={DEMO_TIMELINE}
              embedded
              transparent
            />
          }
        />
      ) : (
        <>
          <div className="bg-paper text-ink">{lightDemo}</div>

          {variant === "portal-frame" ? (
            <ExpandingPortalFrame
              heading={DARK_HEADING}
              lead={DARK_LEAD}
              onProgress={setProgress}
            >
              <ScrollTimeline items={DEMO_TIMELINE} embedded transparent />
            </ExpandingPortalFrame>
          ) : (
            <>
              {variant === "curtain-split" && (
                <VerticalLightCurtain
                  heading={DARK_HEADING}
                  lead={DARK_LEAD}
                  onProgress={setProgress}
                />
              )}
              {variant === "diagonal-wave" && (
                <DiagonalWaveWipe
                  heading={DARK_HEADING}
                  lead={DARK_LEAD}
                  onProgress={setProgress}
                />
              )}
              {variant === "glass-louvers" && (
                <ArchitecturalLouvers
                  heading={DARK_HEADING}
                  lead={DARK_LEAD}
                  onProgress={setProgress}
                />
              )}
              <ScrollTimeline items={DEMO_TIMELINE} embedded />
            </>
          )}
        </>
      )}
    </div>
  );
}
