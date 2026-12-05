import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AtmosphereShowcase } from "@/components/atmosphere";
import {
  AsymmetricMagazineGrid,
  ExpandingPhotoPanels,
  InsetTrayCards,
  InteractiveVisualStage,
  TabbedProductCanvas,
} from "@/components/cards";
import { IconArrowRight } from "@/components/icons";
import {
  FadedWordmarkFooter,
  FaqCard,
  PillarShowcase,
  ScrollTimeline,
  ServiceGraphicsLab,
} from "@/components/sections";
import { TransitionDemoStage } from "@/components/transitions";
import {
  ALL_CATALOG_ITEMS,
  getAdjacentItems,
  getCatalogItem,
  type ComponentSlug,
} from "@/lib/catalog";
import {
  DEMO_CASE_STUDIES,
  DEMO_FAQS,
  DEMO_PILLARS,
  DEMO_PRODUCTS,
  DEMO_STATEMENT,
  DEMO_TIMELINE,
} from "@/lib/sample-data";

export function generateStaticParams() {
  return ALL_CATALOG_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getCatalogItem(slug);
  if (!item) return { title: "Component Not Found — UI Vault" };
  return {
    title: `${item.label} — UI Vault`,
    description: item.description,
  };
}

const FULL_BLEED_SLUGS = new Set<ComponentSlug>([
  "curtain-split",
  "surface-morph",
  "portal-frame",
  "diagonal-wave",
  "glass-louvers",
]);

const WIDE_SLUGS = new Set<ComponentSlug>(["service-graphics"]);

function renderComponentPreview(slug: ComponentSlug) {
  switch (slug) {
    case "atmosphere":
      return <AtmosphereShowcase />;
    case "curtain-split":
    case "surface-morph":
    case "portal-frame":
    case "diagonal-wave":
    case "glass-louvers":
      return <TransitionDemoStage variant={slug} />;
    case "pillar-cards":
      return (
        <PillarShowcase statement={DEMO_STATEMENT} pillars={DEMO_PILLARS} />
      );
    case "scroll-timeline":
      return (
        <div className="space-y-6 pb-32">
          <p className="rounded-md bg-paper-2 px-4 py-3 text-sm text-ink/65">
            Scroll down through the dark canvas below to drive the center
            progress beam, scramble titles, and isometric SVG animations.
          </p>
          <ScrollTimeline
            heading="Capabilities built to move teams forward."
            lead="Scroll through the timeline to watch each node ping, unfold without shifting layout, and draw its isometric blueprint."
            items={DEMO_TIMELINE}
          />
        </div>
      );
    case "service-graphics":
      return <ServiceGraphicsLab />;
    case "tabbed-products":
      return <TabbedProductCanvas items={DEMO_PRODUCTS} />;
    case "inset-tray-cards":
      return <InsetTrayCards items={DEMO_PRODUCTS} columns={2} />;
    case "expanding-panels":
      return <ExpandingPhotoPanels items={DEMO_CASE_STUDIES} />;
    case "magazine-bento":
      return <AsymmetricMagazineGrid items={DEMO_CASE_STUDIES} />;
    case "visual-stage":
      return (
        <InteractiveVisualStage
          items={DEMO_CASE_STUDIES}
          hint="Hover or click an item to preview its visual stage."
          layoutId="ui-vault-stage-bar"
        />
      );
    case "faq-card":
      return <FaqCard items={DEMO_FAQS} />;
    case "faded-wordmark":
      return <FadedWordmarkFooter defaultWord="AETHER" />;
  }
}

export default async function ComponentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getCatalogItem(slug);
  if (!item) notFound();

  const { prev, next } = getAdjacentItems(item.slug);
  const fullBleed = FULL_BLEED_SLUGS.has(item.slug);
  const wide = WIDE_SLUGS.has(item.slug);
  const containerMax = wide ? "max-w-[1400px]" : "max-w-6xl";

  return (
    <main className="flex min-h-screen w-full flex-col">
      {/* Breadcrumb + Header */}
      <div className={`mx-auto w-full ${containerMax} px-6 pt-10 sm:px-10 lg:px-12 lg:pt-14`}>
        <div className={fullBleed ? "pb-8" : "border-b border-ink/8 pb-8"}>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink/45">
            <span>{item.group}</span>
            <span>/</span>
            <span className="text-ink/80">{item.label}</span>
          </div>

          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h1 className="font-display text-display font-semibold tracking-tight text-ink">
                {item.title}
              </h1>
              <p className="mt-2.5 text-lead text-ink/60">{item.description}</p>
            </div>
            <code className="w-fit shrink-0 rounded-sm bg-paper-2 px-3 py-1.5 font-mono text-xs text-ink/65">
              {item.filePath}
            </code>
          </div>
        </div>
      </div>

      {/* Live interactive component stage */}
      <div
        id="preview"
        className={
          fullBleed
            ? "flex-1"
            : `mx-auto w-full ${containerMax} flex-1 px-6 py-10 sm:px-10 lg:px-12 lg:py-12`
        }
      >
        {renderComponentPreview(item.slug)}
      </div>

      {/* Previous / Next navigation */}
      <div className={`mx-auto mt-auto w-full ${containerMax} px-6 pb-10 sm:px-10 lg:px-12 lg:pb-14`}>
        <nav
          aria-label="Adjacent components"
          className="grid grid-cols-1 gap-3 border-t border-ink/8 pt-8 sm:grid-cols-2"
        >
          <div>
            {prev && (
              <Link
                href={prev.href}
                className="group flex flex-col rounded-md border border-ink/10 p-4 transition-colors hover:border-ink/25 hover:bg-paper-2/60"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/45">
                  Previous
                </span>
                <span className="mt-1 font-display text-base font-semibold text-ink">
                  {prev.label}
                </span>
              </Link>
            )}
          </div>

          <div>
            {next && (
              <Link
                href={next.href}
                className="group flex flex-col items-end rounded-md border border-ink/10 p-4 text-right transition-colors hover:border-ink/25 hover:bg-paper-2/60"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/45">
                  Next
                </span>
                <span className="mt-1 inline-flex items-center gap-1.5 font-display text-base font-semibold text-ink">
                  {next.label}
                  <IconArrowRight
                    aria-hidden
                    className="h-4 w-4 text-ink/45 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-ink"
                  />
                </span>
              </Link>
            )}
          </div>
        </nav>
      </div>
    </main>
  );
}
