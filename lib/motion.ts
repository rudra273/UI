import type { CSSProperties } from "react";

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

export const DURATION = {
  fast: 0.15,
  base: 0.25,
  slow: 0.45,
  reveal: 0.7,
  emphasis: 0.9,
} as const;

export const SPRING = {
  type: "spring",
  stiffness: 400,
  damping: 34,
  mass: 0.8,
} as const;

export const VIEWPORT = { once: true, margin: "0px 0px -60px 0px" } as const;

export const STAGGER = 0.06;

export const cssDelay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;
