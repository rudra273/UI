"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { DemoMark } from "@/components/DemoBrand";
import { ALL_CATALOG_ITEMS, CATALOG_GROUPS } from "@/lib/catalog";

export default function LibraryShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  const activeItem = ALL_CATALOG_ITEMS.find((item) => item.href === pathname);
  const activeLabel = activeItem?.label ?? "Overview";

  const navContent = (
    <div className="flex h-full flex-col">
      {/* Sidebar brand header */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-ink/8 px-5">
        <Link
          href="/"
          onClick={() => setDrawerOpen(false)}
          className="flex items-center gap-2.5"
        >
          <DemoMark className="h-5 w-5 text-ink" />
          <span className="font-display text-sm font-semibold tracking-tight text-ink">
            UI Vault
          </span>
        </Link>
        <span className="rounded-sm bg-paper-2 px-2 py-0.5 font-mono text-[11px] text-ink/55">
          {ALL_CATALOG_ITEMS.length} kits
        </span>
      </div>

      {/* Grouped route navigation */}
      <nav
        aria-label="Component library navigation"
        className="flex-1 space-y-6 overflow-y-auto px-3 py-5"
      >
        <div>
          <p className="px-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/40">
            Library
          </p>
          <ul className="mt-2 space-y-0.5">
            <li>
              <Link
                href="/"
                onClick={() => setDrawerOpen(false)}
                aria-current={pathname === "/" ? "page" : undefined}
                className={`group flex items-center gap-2 rounded-sm px-2.5 py-2 text-sm transition-colors ${
                  pathname === "/"
                    ? "bg-paper-2 font-medium text-ink"
                    : "text-ink/60 hover:bg-paper-2/60 hover:text-ink"
                }`}
              >
                <span
                  aria-hidden
                  className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                    pathname === "/"
                      ? "bg-primary-ink"
                      : "bg-ink/15 group-hover:bg-ink/35"
                  }`}
                />
                <span>Overview</span>
              </Link>
            </li>
          </ul>
        </div>

        {CATALOG_GROUPS.map((group) => (
          <div key={group.group}>
            <p className="px-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/40">
              {group.group}
            </p>
            <ul className="mt-2 space-y-0.5">
              {group.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.slug}>
                    <Link
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`group flex items-center justify-between gap-2 rounded-sm px-2.5 py-2 text-sm transition-colors ${
                        isActive
                          ? "bg-paper-2 font-medium text-ink"
                          : "text-ink/60 hover:bg-paper-2/60 hover:text-ink"
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <span
                          aria-hidden
                          className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                            isActive
                              ? "bg-primary-ink"
                              : "bg-ink/15 group-hover:bg-ink/35"
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.badge && (
                        <span
                          className={`shrink-0 rounded-sm px-1.5 py-0.5 font-mono text-[10px] ${
                            isActive
                              ? "bg-paper text-ink/70"
                              : "bg-paper-2 text-ink/45"
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Sidebar footer */}
      <div className="shrink-0 border-t border-ink/8 px-5 py-3.5">
        <p className="font-mono text-[11px] text-ink/45">
          /Users/rudra/projects/UI
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-paper text-ink lg:flex">
      {/* Desktop persistent sticky sidebar */}
      <aside className="hidden lg:sticky lg:top-0 lg:block lg:h-screen lg:w-64 lg:shrink-0 lg:border-r lg:border-ink/8 lg:bg-paper">
        {navContent}
      </aside>

      {/* Mobile / tablet compact top header */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-ink/8 bg-paper/95 px-4 backdrop-blur-md lg:hidden">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <DemoMark className="h-5 w-5 text-ink" />
            <span className="font-display text-sm font-semibold text-ink">
              UI Vault
            </span>
          </Link>
          <span className="text-ink/25">/</span>
          <span className="truncate text-xs text-ink/60">{activeLabel}</span>
        </div>

        <button
          type="button"
          onClick={() => setDrawerOpen((v) => !v)}
          aria-expanded={drawerOpen}
          aria-label="Toggle component navigation"
          className="rounded-sm border border-ink/12 bg-paper px-3 py-1.5 text-xs font-medium text-ink"
        >
          {drawerOpen ? "Close" : "Components"}
        </button>
      </header>

      {/* Mobile slide-over sidebar drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation backdrop"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-ink/35 backdrop-blur-xs"
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] border-r border-ink/10 bg-paper shadow-xl">
            {navContent}
          </aside>
        </div>
      )}

      {/* Main page viewport */}
      <div className="min-w-0 flex-1 overflow-x-clip">{children}</div>
    </div>
  );
}
