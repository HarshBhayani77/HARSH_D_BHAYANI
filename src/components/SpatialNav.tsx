"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function SpatialNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Primary navigation"
          className="spatial-glass flex items-center justify-between rounded-full px-3 py-2 sm:px-4"
        >
          <a
            href="#top"
            className="flex items-center gap-2.5 rounded-full pr-2 transition-opacity hover:opacity-90"
          >
            <span className="clay-tile flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-semibold tracking-wider text-white">
              {PROFILE.monogram}
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-semibold tracking-tight text-white">
                {PROFILE.name}
              </span>
              <span className="font-mono text-[10px] tracking-wide text-zinc-400">
                DATJ INFOTECH
              </span>
            </div>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/[0.08] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="clay-pill-accent hidden items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-tight sm:inline-flex"
            >
              Start a Project
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              className="clay-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-zinc-200 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {mobileOpen && (
          <div className="spatial-glass mt-2 flex flex-col gap-1 rounded-3xl p-3 md:hidden">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.08] hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="clay-pill-accent mt-1 inline-flex items-center justify-center gap-1.5 rounded-2xl px-4 py-2.5 text-sm font-semibold"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
