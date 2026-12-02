import Image from "next/image";
import Link from "next/link";

import { IconArrowRight } from "@/components/icons";
import type { ProductShowcaseItem } from "@/components/cards/showcase";

/* ──────────────────────────────────────────────────────────
   InsetTrayCards — ElevenLabs-inspired product cards pairing
   a crisp title + 2-line description above a matte top/side-
   padded inset tray with a flush bottom edge (no browser chrome
   or window dots).
   ────────────────────────────────────────────────────────── */

export default function InsetTrayCards({
  items,
  columns = 2,
}: {
  items: ProductShowcaseItem[];
  columns?: 1 | 2;
}) {
  if (items.length === 0) return null;

  return (
    <ul
      className={`grid gap-10 ${
        columns === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
      }`}
    >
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

            <div className="mt-4 overflow-hidden rounded-lg border border-ink/[0.08] bg-paper-2 px-3 pt-3 sm:px-5 sm:pt-5">
              <div className="overflow-hidden rounded-t-md border-x border-t border-ink/10 bg-paper">
                <Image
                  src={product.image.src}
                  alt={product.image.alt}
                  width={product.image.width}
                  height={product.image.height}
                  sizes={
                    columns === 2
                      ? "(min-width: 768px) 46vw, 94vw"
                      : "94vw"
                  }
                  className="block h-auto w-full"
                />
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
