"use client";

import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  animate,
  m,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

import IsometricGraphic, {
  type IsometricArtKey,
} from "@/components/sections/IsometricGraphics";
import ServiceGraphicVariant, {
  type ServiceGraphicVariantId,
} from "@/components/sections/ServiceGraphicVariants";
import { EASE_IN_OUT, EASE_OUT } from "@/lib/motion";

/* ──────────────────────────────────────────────────────────
   ScrollTimeline — scroll-driven alternating timeline.

   A dashed center line, glowing progress beam, and traveling
   comet marker track scroll. As the marker reaches each row:
     · the node lights & pings, connector draws out
     · the title decodes via a scramble reveal
     · the card unfolds smoothly via clip-path without layout shift
     · the SVG illustration animates smoothly inside the stage
   ────────────────────────────────────────────────────────── */

export type TimelineItem = {
  id: string;
  n: string;
  title: string;
  desc: string;
  art: IsometricArtKey;
  variant?: ServiceGraphicVariantId;
};

export type TimelineChrome = "upgraded" | "legacy";

const SCRAMBLE = "ABCDEFGHIJKLMNPQRSTUVWXYZ0123456789#%&/<>*+=";
const NODE_OFFSET = 36;

export default function ScrollTimeline({
  heading,
  lead,
  items,
  embedded = false,
  transparent = false,
  chrome = "legacy",
}: {
  heading?: string;
  lead?: string;
  items: TimelineItem[];
  embedded?: boolean;
  transparent?: boolean;
  chrome?: TimelineChrome;
}) {
  const reduceMotion = useReducedMotion() ?? false;
  const listRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const nodeOffsets = useRef<number[]>([]);
  const [openCount, setOpenCount] = useState(0);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.65", "end 0.45"],
  });
  const markerY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const sync = (p: number) => {
    const h = listRef.current?.offsetHeight ?? 0;
    const markerPx = p * h;
    const n = nodeOffsets.current.filter((o) => markerPx >= o).length;
    setOpenCount((c) => (c === n ? c : n));
  };

  useLayoutEffect(() => {
    const measure = () => {
      nodeOffsets.current = rowRefs.current.map(
        (el) => (el?.offsetTop ?? 0) + NODE_OFFSET,
      );
      sync(scrollYProgress.get());
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (listRef.current) ro.observe(listRef.current);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useMotionValueEvent(scrollYProgress, "change", sync);

  const opened = reduceMotion ? items.length : openCount;

  return (
    <div
      className={
        embedded
          ? `${transparent ? "bg-transparent" : "bg-ink"} px-6 pb-28 pt-6 text-white sm:px-10 lg:px-16`
          : "overflow-hidden rounded-lg bg-ink px-6 py-14 text-white sm:px-10 sm:py-20"
      }
    >
      <div className={embedded ? "mx-auto max-w-6xl" : ""}>
        {heading && (
          <div className="max-w-2xl">
            <h3 className="font-display text-h2 font-semibold text-white">
              {heading}
            </h3>
            {lead && <p className="mt-4 text-lead text-white/60">{lead}</p>}
          </div>
        )}

        <div
          ref={listRef}
          className={`relative ${heading ? "mt-14 lg:mt-20" : "mt-4"}`}
        >
        {/* Center dashed line + progress + comet marker */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-[11px] w-px -translate-x-1/2 md:left-1/2"
        >
          <div className="absolute inset-0 [background-image:repeating-linear-gradient(to_bottom,rgba(255,255,255,0.28)_0_2px,transparent_2px_12px)]" />
          {!reduceMotion && (
            <>
              <m.div
                style={{ scaleY: scrollYProgress }}
                className="absolute inset-0 origin-top bg-gradient-to-b from-primary/30 via-primary/80 to-primary"
              />
              <m.div
                style={{ y: markerY }}
                className="absolute inset-x-0 top-0 h-full"
              >
                <span className="absolute -top-16 left-1/2 h-16 w-[3px] -translate-x-1/2 bg-gradient-to-b from-transparent to-glow/70 blur-[1px]" />
                <span className="absolute left-1/2 top-0 h-[9px] w-[9px] -translate-x-1/2 -translate-y-1/2 bg-white shadow-[0_0_18px_rgba(130,190,255,0.95)]" />
              </m.div>
            </>
          )}
        </div>

        <div className="flex flex-col gap-10 md:gap-0">
          {items.map((item, i) => (
            <div
              key={item.id}
              ref={(el) => {
                rowRefs.current[i] = el;
              }}
            >
              <TimelineRow
                item={item}
                side={i % 2 === 0 ? "right" : "left"}
                open={i < opened}
                focused={!reduceMotion && i === opened - 1}
                reduceMotion={reduceMotion}
                chrome={chrome}
              />
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}

function TimelineRow({
  item,
  side,
  open,
  focused,
  reduceMotion,
  chrome,
}: {
  item: TimelineItem;
  side: "left" | "right";
  open: boolean;
  focused: boolean;
  reduceMotion: boolean;
  chrome: TimelineChrome;
}) {
  const rightSide = side === "right";

  return (
    <div className="relative pl-8 md:grid md:grid-cols-2 md:gap-x-16 md:pl-0">
      <span
        aria-hidden
        className={[
          "absolute left-[11px] top-9 h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 transition-[background-color,box-shadow] duration-500 md:left-1/2",
          open
            ? "bg-primary shadow-[0_0_12px_rgba(77,162,255,0.8)]"
            : "bg-white/25",
        ].join(" ")}
      />
      {open && !reduceMotion && (
        <span
          aria-hidden
          className="pointer-events-none absolute left-[11px] top-9 -translate-x-1/2 -translate-y-1/2 md:left-1/2"
        >
          <span className="svc-ping block h-[7px] w-[7px] border border-primary" />
        </span>
      )}
      <span
        aria-hidden
        className={[
          "absolute top-9 hidden h-px w-16 -translate-y-1/2 bg-white/15 md:block",
          rightSide ? "left-1/2" : "right-1/2",
        ].join(" ")}
      >
        <span
          className={[
            "absolute inset-0 bg-primary/70 transition-transform duration-500 ease-out",
            rightSide ? "origin-left" : "origin-right",
            open ? "scale-x-100" : "scale-x-0",
          ].join(" ")}
        />
      </span>

      <div
        className={
          rightSide
            ? "md:col-start-2 md:max-w-lg"
            : "md:col-start-1 md:ml-auto md:max-w-lg"
        }
      >
        <TimelineCard
          item={item}
          open={open}
          focused={focused}
          reduceMotion={reduceMotion}
          chrome={chrome}
        />
      </div>
    </div>
  );
}

function TimelineCard({
  item,
  open,
  focused,
  reduceMotion,
  chrome,
}: {
  item: TimelineItem;
  open: boolean;
  focused: boolean;
  reduceMotion: boolean;
  chrome: TimelineChrome;
}) {
  const { n, title, desc, art, variant } = item;
  const [graphicMounted, setGraphicMounted] = useState(open || reduceMotion);
  useEffect(() => {
    if (open && !graphicMounted) {
      const id = requestAnimationFrame(() => setGraphicMounted(true));
      return () => cancelAnimationFrame(id);
    }
  }, [open, graphicMounted]);

  const progress = useMotionValue(reduceMotion ? 1 : 0);
  useEffect(() => {
    if (reduceMotion) {
      progress.set(1);
      return;
    }
    const controls = animate(progress, open ? 1 : 0, {
      duration: open ? 0.95 : 0.6,
      ease: open ? EASE_OUT : EASE_IN_OUT,
    });
    return () => controls.stop();
  }, [open, reduceMotion, progress]);

  const clipPath = useTransform(
    progress,
    (v) =>
      `inset(-6px -6px calc((100% - var(--hh)) * ${(1 - v).toFixed(4)}) -6px)`,
  );
  const edgeY = useTransform(
    progress,
    (v) => `calc((var(--hh) - 100%) * ${(1 - v).toFixed(4)})`,
  );

  const upgraded = chrome === "upgraded";
  const frame = focused ? "border-primary/40" : "border-white/10";
  const corner = open ? (focused ? "bg-primary" : "bg-glow/60") : "bg-white/20";

  return (
    <div className="relative [--hh:69px] md:[--hh:77px]">
      <span
        aria-hidden
        className={`absolute left-0 top-0 z-10 h-[5px] w-[5px] -translate-x-1/2 -translate-y-1/2 transition-colors duration-500 ${corner}`}
      />
      <span
        aria-hidden
        className={`absolute right-0 top-0 z-10 h-[5px] w-[5px] -translate-y-1/2 translate-x-1/2 transition-colors duration-500 ${corner}`}
      />

      <m.article
        style={{ clipPath }}
        className={`relative border-x border-t bg-elevated/60 transition-colors duration-500 ${frame}`}
      >
        <div
          className={`flex h-[var(--hh)] items-center gap-3.5 border-b px-4 transition-colors duration-500 md:gap-4 md:px-5 ${frame}`}
        >
          <span
            className={`flex shrink-0 items-center justify-center border font-mono tabular-nums transition-colors duration-500 ${
              upgraded ? "h-8 w-8 text-[11px] tracking-[0.06em]" : "h-9 w-9 text-xs"
            } ${
              open
                ? "border-primary/50 text-glow"
                : "border-white/15 text-white/60"
            }`}
          >
            {n}
          </span>
          <h4
            className={`transition-colors duration-500 ${
              upgraded
                ? "font-display text-[1.0625rem] font-medium tracking-[-0.015em] md:text-[1.125rem]"
                : "font-mono text-sm uppercase tracking-[0.12em]"
            } ${open ? "text-white" : "text-white/50"}`}
          >
            <ScrambleTitle
              text={title}
              play={open}
              reduceMotion={reduceMotion}
            />
          </h4>
          {!upgraded && (
            <span
              aria-hidden
              className={`ml-auto h-1.5 w-1.5 rounded-full transition-[background-color,box-shadow] duration-500 ${
                focused
                  ? "bg-glow shadow-[0_0_10px_rgba(130,190,255,0.9)]"
                  : open
                    ? "bg-white/30"
                    : "bg-white/10"
              }`}
            />
          )}
        </div>

        <div
          className="relative h-[200px] md:h-[230px]"
          inert={!open && !reduceMotion}
        >
          <div
            aria-hidden
            className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]"
          />
          <m.div
            initial={false}
            animate={{ opacity: focused || reduceMotion ? 1 : 0.68 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className={variant ? "absolute inset-0 px-3 py-2" : "absolute inset-0 px-4 py-2.5"}
          >
            {(graphicMounted || reduceMotion) &&
              (variant ? (
                <ServiceGraphicVariant
                  variant={variant}
                  live={open && !reduceMotion}
                />
              ) : (
                <IsometricGraphic
                  art={art}
                  open={open}
                  reduceMotion={reduceMotion}
                />
              ))}
          </m.div>
        </div>

        <m.div
          initial={false}
          animate={
            open || reduceMotion
              ? {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: EASE_OUT, delay: 0.35 },
                }
              : { opacity: 0, y: 8, transition: { duration: 0.25 } }
          }
          className="border-t border-white/10 p-4 md:p-5"
          inert={!open && !reduceMotion}
        >
          <p
            className={
              upgraded
                ? "min-h-[2lh] text-[0.9375rem] leading-[1.6] text-white/75"
                : "min-h-[2lh] text-sm leading-relaxed text-white/65 md:text-[0.9375rem]"
            }
          >
            {desc}
          </p>
        </m.div>
      </m.article>

      <m.div
        aria-hidden
        style={{ y: edgeY }}
        className="pointer-events-none absolute inset-0"
      >
        <span
          className={`absolute inset-x-0 bottom-0 h-px transition-colors duration-500 ${
            focused ? "bg-primary/40" : "bg-white/10"
          }`}
        />
        <span
          className={`absolute bottom-0 left-0 h-[5px] w-[5px] -translate-x-1/2 translate-y-1/2 transition-colors duration-500 ${corner}`}
        />
        <span
          className={`absolute bottom-0 right-0 h-[5px] w-[5px] translate-x-1/2 translate-y-1/2 transition-colors duration-500 ${corner}`}
        />
      </m.div>
    </div>
  );
}

function ScrambleTitle({
  text,
  play,
  reduceMotion,
}: {
  text: string;
  play: boolean;
  reduceMotion: boolean;
}) {
  const chars = text.replace(/ /g, "").split("");
  const spanRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!play || reduceMotion) return;
    const n = chars.length;
    const duration = 650;
    const startTime = performance.now();
    let raf = 0;

    const paint = (p: number) => {
      for (let i = 0; i < n; i++) {
        const el = spanRefs.current[i];
        const ch = chars[i];
        if (!el) continue;
        const cp = clamp((p - (i / n) * 0.5) / 0.5, 0, 1);
        el.textContent = cp >= 1 ? ch : randGlyph();
        el.style.opacity = cp >= 1 ? "" : String(0.35 + cp * 0.65);
      }
    };

    const tick = (now: number) => {
      const t = clamp((now - startTime) / duration, 0, 1);
      paint(1 - Math.pow(1 - t, 3));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      paint(1);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [play, reduceMotion]);

  let idx = 0;
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="whitespace-nowrap">
              {word.split("").map((ch) => {
                const i = idx++;
                return (
                  <span
                    key={i}
                    ref={(el) => {
                      spanRefs.current[i] = el;
                    }}
                    className="inline-block"
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
            {w < words.length - 1 && " "}
          </Fragment>
        ))}
      </span>
    </>
  );
}

function clamp(v: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, v));
}

function randGlyph() {
  return SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)];
}
