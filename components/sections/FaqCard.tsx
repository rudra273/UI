"use client";

import { useId, useState } from "react";

import { DemoMark } from "@/components/DemoBrand";
import { IconArrowUpRight } from "@/components/icons";

/* ──────────────────────────────────────────────────────────
   FaqCard — borderless matte rounded FAQ panel with a subtle
   debossed bottom-left emblem watermark and smooth grid-rows
   0fr → 1fr accordion items.
   ────────────────────────────────────────────────────────── */

export type FaqItem = {
  q: string;
  a: string;
};

export default function FaqCard({
  heading = "Common questions",
  lead = "How this system is structured, how to customize it, and what to expect.",
  contactPrompt = "Something else on your mind?",
  contactEmail = "hello@aether-demo.io",
  items,
}: {
  heading?: string;
  lead?: string;
  contactPrompt?: string;
  contactEmail?: string;
  items: FaqItem[];
}) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="relative overflow-hidden rounded-lg bg-paper-2 p-6 md:p-8 lg:p-12">
      <DemoMark className="pointer-events-none absolute -bottom-14 -left-14 h-64 w-64 select-none text-ink/[0.045] lg:-bottom-16 lg:-left-16 lg:h-84 lg:w-84" />

      <div className="relative z-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col">
          <h3 className="max-w-xl font-display text-h2 font-semibold text-ink">
            {heading}
          </h3>
          <p className="mt-5 max-w-md text-lead text-ink/65">{lead}</p>

          <div className="mt-10 lg:mt-auto lg:pt-16">
            <p className="text-sm text-ink/60">{contactPrompt}</p>
            <a
              href={`mailto:${contactEmail}`}
              className="group mt-1 inline-flex items-center gap-2 font-display text-xl font-medium text-ink transition-colors duration-200 hover:text-primary-ink"
            >
              {contactEmail}
              <IconArrowUpRight className="h-4 w-4 text-primary-ink transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px" />
            </a>
          </div>
        </div>

        <ul className="flex list-none flex-col gap-2.5">
          {items.map((f, i) => {
            const isOpen = open === i;
            const btnId = `${baseId}-q${i}`;
            const panelId = `${baseId}-a${i}`;
            return (
              <li
                key={f.q}
                className={`rounded-md bg-paper transition-colors duration-200 ${
                  isOpen ? "bg-paper" : "hover:bg-paper/80"
                }`}
              >
                <h4>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen((o) => (o === i ? null : i))}
                    className="group flex w-full items-center gap-4 rounded-md px-5 py-4 text-left"
                  >
                    <span className="flex-1 font-display text-sm font-semibold tracking-tight text-ink md:text-base">
                      {f.q}
                    </span>
                    <span
                      aria-hidden
                      className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                        isOpen
                          ? "bg-primary-ink text-white"
                          : "bg-ink/[0.05] text-ink/70 group-hover:bg-ink/[0.09]"
                      }`}
                    >
                      <span className="absolute h-[1.5px] w-3 rounded-full bg-current" />
                      <span
                        className={`absolute h-3 w-[1.5px] rounded-full bg-current transition-transform duration-300 ease-out ${
                          isOpen ? "scale-y-0" : "scale-y-100"
                        }`}
                      />
                    </span>
                  </button>
                </h4>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <p
                      className={`px-5 pb-5 text-[0.9375rem] leading-relaxed text-ink/70 transition-[opacity,transform] duration-500 ease-out ${
                        isOpen
                          ? "translate-y-0 opacity-100"
                          : "-translate-y-1 opacity-0"
                      }`}
                    >
                      {f.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
