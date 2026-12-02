import Link from "next/link";

import { IconArrowRight } from "@/components/icons";
import { CATALOG_GROUPS } from "@/lib/catalog";

export default function UIVaultOverview() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10 sm:px-10 lg:px-12 lg:py-14">
      {/* Header */}
      <div className="border-b border-ink/8 pb-10">
        <p className="font-mono text-label uppercase text-ink/45">
          Personal Design Vault · Overview
        </p>
        <h1 className="mt-2.5 max-w-3xl font-display text-display font-semibold tracking-tight text-ink">
          Reusable UI components &amp; motion patterns.
        </h1>
        <p className="mt-3 max-w-2xl text-lead text-ink/60">
          Pick any component from the sidebar or below to inspect it on its own
          dedicated page with clean demo content.
        </p>
      </div>

      {/* Grouped component directory */}
      <div className="mt-10 space-y-12">
        {CATALOG_GROUPS.map((group) => (
          <section key={group.group} aria-label={group.group}>
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-mono text-label uppercase text-ink/45">
                {group.group}
              </h2>
              <span className="font-mono text-xs text-ink/40">
                {group.items.length}{" "}
                {group.items.length === 1 ? "component" : "components"}
              </span>
            </div>

            <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {group.items.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={item.href}
                    className="group flex h-full flex-col rounded-lg bg-paper-2 p-6 transition-colors duration-200 hover:bg-ink/[0.06]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                        {item.label}
                      </h3>
                      <IconArrowRight
                        aria-hidden
                        className="mt-1 h-4 w-4 shrink-0 text-ink/35 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-ink"
                      />
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-ink/60">
                      {item.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-2 pt-5">
                      <code className="truncate rounded-sm bg-paper px-2 py-0.5 font-mono text-[11px] text-ink/55">
                        {item.filePath}
                      </code>
                      {item.badge && (
                        <span className="shrink-0 rounded-sm bg-paper px-2 py-0.5 font-mono text-[11px] font-medium text-primary-ink">
                          {item.badge}
                        </span>
                      )}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
