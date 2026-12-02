"use client";

import { useId, useState } from "react";
import { m } from "framer-motion";

import { DemoFadedWordmark } from "@/components/DemoBrand";
import { DURATION, EASE_OUT } from "@/lib/motion";

/* ──────────────────────────────────────────────────────────
   FadedWordmarkFooter — full-width giant faded architectural
   wordmark band with bottom-safe scroll reveal (`amount: "some"`
   so it always triggers cleanly on mobile bottom-of-page).
   ────────────────────────────────────────────────────────── */

const FOOTER_VIEWPORT = { once: true, amount: "some" } as const;

export default function FadedWordmarkFooter({
  defaultWord = "AETHER",
}: {
  defaultWord?: string;
}) {
  const [word, setWord] = useState(defaultWord);
  const [tone, setTone] = useState<"dark" | "light">("dark");
  const gradId = useId();

  const isDark = tone === "dark";
  const displayWord = word.trim() || defaultWord;

  return (
    <div className="space-y-4">
      {/* Live demo controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <label
            htmlFor="wordmark-input"
            className="text-xs font-medium text-ink/55"
          >
            Preview word:
          </label>
          <input
            id="wordmark-input"
            type="text"
            value={word}
            maxLength={14}
            onChange={(e) => setWord(e.target.value)}
            placeholder="AETHER"
            className="w-36 rounded-sm border border-ink/12 bg-paper px-2.5 py-1 font-mono text-xs uppercase text-ink"
          />
        </div>

        <div
          role="group"
          aria-label="Wordmark surface tone"
          className="inline-flex rounded-md bg-paper-2 p-1"
        >
          {(["dark", "light"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setTone(mode)}
              aria-pressed={tone === mode}
              className={`rounded-sm px-3 py-1 text-xs font-medium capitalize transition-colors ${
                tone === mode
                  ? "bg-paper text-ink shadow-xs"
                  : "text-ink/55 hover:text-ink"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Giant footer wordmark stage */}
      <div
        className={`relative overflow-hidden rounded-lg border ${
          isDark
            ? "border-white/10 bg-ink text-white"
            : "border-ink/10 bg-paper-2 text-ink"
        }`}
      >
        {isDark && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(900px 420px at 50% 100%, rgba(77,162,255,0.11), transparent 70%)",
            }}
          />
        )}

        <div
          className={`relative flex flex-col gap-3 border-b px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-8 ${
            isDark ? "border-white/10" : "border-ink/10"
          }`}
        >
          <p
            className={`font-mono text-label uppercase ${
              isDark ? "text-white/55" : "text-ink/55"
            }`}
          >
            © {new Date().getFullYear()} {displayWord} — Demo Studio
          </p>
          <div
            className={`flex flex-wrap items-center gap-x-6 gap-y-1 text-sm ${
              isDark ? "text-white/55" : "text-ink/55"
            }`}
          >
            <span>Privacy</span>
            <span>hello@aether-demo.io</span>
          </div>
        </div>

        <div className="relative w-full overflow-hidden px-4 pb-4 pt-2 md:px-8 md:pb-6 md:pt-4">
          <m.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={FOOTER_VIEWPORT}
            transition={{ duration: DURATION.reveal, ease: EASE_OUT }}
          >
            <DemoFadedWordmark
              text={displayWord}
              tone={tone}
              gradientId={gradId}
              className="h-auto w-full"
            />
          </m.div>
        </div>
      </div>
    </div>
  );
}
