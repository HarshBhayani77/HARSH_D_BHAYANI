"use client";

import { ArrowUpRight, Command, Cpu, FolderKanban, Layers, Mail, Moon, Sun, User } from "lucide-react";
import { HBLogo } from "@/components/HBLogo";
import { PROFILE } from "@/data/portfolio";
import { toggleTheme, useTheme } from "@/lib/theme";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

interface SpatialNavProps {
  onOpenCommand: () => void;
}

export function SpatialNav({ onOpenCommand }: SpatialNavProps) {
  const theme = useTheme();
  const isLight = theme === "light";

  return (
    <>
      {/* Desktop & Tablet Top Floating Capsule Navbar */}
      <header className="fixed inset-x-0 top-4 z-50 hidden px-4 sm:px-6 md:block">
        <div className="mx-auto max-w-6xl">
          <nav
            aria-label="Primary navigation"
            className="spatial-nav-glass flex items-center justify-between rounded-full px-4 py-2"
          >
            <a
              href="#top"
              className="flex items-center gap-2.5 rounded-full pr-2 transition-opacity hover:opacity-90"
            >
              <span className="clay-tile flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full">
                <HBLogo className="h-full w-full" />
              </span>
              <div className="flex flex-col leading-none">
                <span className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-white">
                  {PROFILE.name}
                </span>
                <span className="font-mono text-[10px] tracking-wide text-zinc-500 dark:text-zinc-400">
                  DATJ INFOTECH
                </span>
              </div>
            </a>

            <div className="flex items-center gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-950/[0.06] hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.08] dark:hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenCommand}
                aria-label="Open command menu (Cmd+K or Ctrl+K)"
                title="Quick Command Menu (Ctrl+K / ⌘K)"
                className="clay-pill inline-flex h-9 items-center gap-1.5 rounded-full px-3 font-mono text-xs font-medium text-zinc-700 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white"
              >
                <Command className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
                <span>K</span>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isLight ? "Switch to dark theme" : "Switch to white theme"}
                title={isLight ? "Switch to Dark Theme" : "Switch to White Theme"}
                className="clay-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-[#dc2626] transition-colors hover:text-[#b91c1c]"
              >
                {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              </button>

              <a
                href="#contact"
                className="clay-pill-accent inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-tight"
              >
                Start a Project
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Icon-Only Floating Bottom Navigation Bar */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-2 md:hidden"
      >
        <div className="spatial-nav-glass flex items-center gap-1 rounded-full px-2 py-1.5 sm:gap-1.5 sm:px-2.5 sm:py-2">
          <a
            href="#top"
            aria-label="Home"
            title="Home"
            className="clay-tile flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full sm:h-10 sm:w-10"
          >
            <HBLogo className="h-full w-full" />
          </a>

          <a
            href="#work"
            aria-label="Selected Work"
            title="Selected Work"
            className="clay-pill flex h-9 w-9 items-center justify-center rounded-full text-zinc-700 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white sm:h-10 sm:w-10"
          >
            <FolderKanban className="h-4 w-4" />
          </a>

          <a
            href="#stack"
            aria-label="Tech Stack"
            title="Tech Stack"
            className="clay-pill flex h-9 w-9 items-center justify-center rounded-full text-zinc-700 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white sm:h-10 sm:w-10"
          >
            <Cpu className="h-4 w-4" />
          </a>

          <a
            href="#services"
            aria-label="Services"
            title="Services"
            className="clay-pill flex h-9 w-9 items-center justify-center rounded-full text-zinc-700 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white sm:h-10 sm:w-10"
          >
            <Layers className="h-4 w-4" />
          </a>

          <a
            href="#about"
            aria-label="About"
            title="About"
            className="clay-pill flex h-9 w-9 items-center justify-center rounded-full text-zinc-700 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white sm:h-10 sm:w-10"
          >
            <User className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open Quick Menu"
            title="Quick Menu"
            className="clay-pill flex h-9 w-9 items-center justify-center rounded-full text-zinc-700 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white sm:h-10 sm:w-10"
          >
            <Command className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? "Switch to dark theme" : "Switch to white theme"}
            title={isLight ? "Switch to Dark Theme" : "Switch to White Theme"}
            className="clay-pill flex h-9 w-9 items-center justify-center rounded-full text-[#dc2626] transition-colors hover:text-[#b91c1c] sm:h-10 sm:w-10"
          >
            {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <a
            href="#contact"
            aria-label="Contact"
            title="Contact"
            className="clay-pill-accent flex h-9 w-9 items-center justify-center rounded-full text-white sm:h-10 sm:w-10"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </nav>
    </>
  );
}
