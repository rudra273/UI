import Image from "next/image";
import Link from "next/link";

import { IconArrowRight } from "@/components/icons";
import Reveal from "@/components/cards/Reveal";
import type { ShowcaseItem } from "@/components/cards/showcase";
import { STAGGER } from "@/lib/motion";

/* ──────────────────────────────────────────────────────────
   AsymmetricMagazineGrid — 12-column light editorial bento
   pairing 1 large spotlight card (7 cols) with 2 stacked
   horizontal split cards (5 cols) (Apple Newsroom / Accenture
   360° pattern). Ready to reuse across any page.
   ────────────────────────────────────────────────────────── */

export default function AsymmetricMagazineGrid({
  items,
  defaultCta = "Read case study",
}: {
  items: ShowcaseItem[];
  defaultCta?: string;
}) {
  if (items.length === 0) return null;

  const [featured, ...secondary] = items;

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* Left: Large Spotlight Card (7 cols) */}
      <Reveal className="lg:col-span-7">
        <Link
          href={featured.href}
          className="group flex h-full flex-col overflow-hidden rounded-lg bg-paper-2 transition-colors duration-300 hover:bg-paper-2/80"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink/5">
            <Image
              src={featured.image.src}
              alt={featured.image.alt}
              fill
              sizes="(min-width: 1280px) 760px, (min-width: 1024px) 56vw, 94vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>

          <div className="flex flex-1 flex-col p-7 lg:p-9">
            <div className="flex items-center justify-between gap-4 text-xs font-medium text-ink/55">
              <span className="text-primary-ink">{featured.category}</span>
              {featured.meta && <span>{featured.meta}</span>}
            </div>

            <h3 className="mt-3 max-w-xl font-display text-xl font-semibold leading-snug tracking-tight text-ink lg:text-2xl">
              {featured.title}
            </h3>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/65 lg:text-base">
              {featured.summary}
            </p>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
              {featured.tags && featured.tags.length > 0 && (
                <ul className="flex flex-wrap gap-1.5">
                  {featured.tags.slice(0, 3).map((tag) => (
                    <li
                      key={tag}
                      className="rounded-sm bg-paper px-2.5 py-1 text-xs font-medium text-ink/70"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}

              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors duration-200 group-hover:text-primary-ink">
                <span>{featured.ctaLabel ?? defaultCta}</span>
                <IconArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </span>
            </div>
          </div>
        </Link>
      </Reveal>

      {/* Right: Stacked Editorial Split Cards (5 cols) */}
      <div className="flex flex-col gap-5 lg:col-span-5">
        {secondary.map((item, i) => (
          <Reveal
            key={item.id}
            delay={(i + 1) * STAGGER}
            className="flex flex-1"
          >
            <Link
              href={item.href}
              className="group grid w-full overflow-hidden rounded-lg bg-paper-2 transition-colors duration-300 hover:bg-paper-2/80 sm:grid-cols-12"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-ink/5 sm:col-span-5 sm:aspect-auto sm:h-full">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(min-width: 1280px) 260px, (min-width: 640px) 38vw, 94vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:col-span-7">
                <div>
                  <p className="text-xs font-medium text-primary-ink">
                    {item.category}
                  </p>
                  <h3 className="mt-2 font-display text-base font-semibold leading-snug tracking-tight text-ink lg:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/65">
                    {item.summary}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors duration-200 group-hover:text-primary-ink">
                  <span>{item.ctaLabel ?? defaultCta}</span>
                  <IconArrowRight
                    aria-hidden
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
