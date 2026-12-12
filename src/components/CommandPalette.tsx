"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Check, Copy, FolderGit2, Mail, Moon, Search, Sun, X } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { toggleTheme, useTheme } from "@/lib/theme";

interface CommandPaletteProps {
  onClose: () => void;
}

interface PaletteItem {
  id: string;
  label: string;
  meta: string;
  keywords: string;
  icon: ReactNode;
  run: () => void;
}

export function CommandPalette({ onClose }: CommandPaletteProps) {
  const theme = useTheme();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const jumpToSection = useCallback(
    (id: string) => {
      onClose();
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      } else if (id === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [onClose]
  );

  const openExternal = useCallback(
    (url: string) => {
      onClose();
      window.open(url, "_blank", "noopener,noreferrer");
    },
    [onClose]
  );

  const items: PaletteItem[] = useMemo(() => {
    const navActions: PaletteItem[] = [
      {
        id: "nav-top",
        label: "Go to Home Overview",
        meta: "/#top",
        keywords: "home hero top overview harsh",
        icon: <ArrowRight className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />,
        run: () => jumpToSection("top"),
      },
      {
        id: "nav-work",
        label: "Browse Selected Work",
        meta: "/#work",
        keywords: "projects work portfolio showcase live",
        icon: <ArrowRight className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />,
        run: () => jumpToSection("work"),
      },
      {
        id: "nav-stack",
        label: "Jump to DNA Tech Stack",
        meta: "/#stack",
        keywords: "skills stack technologies dna logos",
        icon: <ArrowRight className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />,
        run: () => jumpToSection("stack"),
      },
      {
        id: "nav-services",
        label: "Jump to How I Work (Services)",
        meta: "/#services",
        keywords: "services freelance clients capabilities",
        icon: <ArrowRight className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />,
        run: () => jumpToSection("services"),
      },
      {
        id: "nav-about",
        label: "Jump to Background & Credentials",
        meta: "/#about",
        keywords: "about education leadership gdg infosys",
        icon: <ArrowRight className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />,
        run: () => jumpToSection("about"),
      },
      {
        id: "nav-contact",
        label: "Contact / Send Inquiry",
        meta: "/#contact",
        keywords: "contact email message hire inquiry",
        icon: <Mail className="h-4 w-4 text-[#dc2626]" />,
        run: () => jumpToSection("contact"),
      },
    ];

    const projectActions: PaletteItem[] = PROJECTS.map((project, idx) => ({
      id: `project-${project.id}`,
      label: `0${idx + 1} / ${project.title} — ${project.badge}`,
      meta: project.stack.slice(0, 3).join(" · "),
      keywords: `${project.title} ${project.subtitle} ${project.category} ${project.stack.join(" ")}`,
      icon: <FolderGit2 className="h-4 w-4 text-[#dc2626]" />,
      run: () => openExternal(project.liveUrl),
    }));

    const quickLinks: PaletteItem[] = [
      {
        id: "action-toggle-theme",
        label:
          theme === "light"
            ? "Switch to Obsidian Dark Theme"
            : "Switch to Crisp White Theme",
        meta: theme === "light" ? "white -> dark" : "dark -> white",
        keywords: "theme white light dark mode toggle appearance",
        icon:
          theme === "light" ? (
            <Moon className="h-4 w-4 text-[#dc2626]" />
          ) : (
            <Sun className="h-4 w-4 text-[#dc2626]" />
          ),
        run: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: "action-copy-email",
        label: copiedEmail ? `Copied ${PROFILE.email}` : `Copy Email (${PROFILE.email})`,
        meta: "clipboard",
        keywords: "copy email mail gmail",
        icon: copiedEmail ? (
          <Check className="h-4 w-4 text-[#dc2626]" />
        ) : (
          <Copy className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
        ),
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          setCopiedEmail(true);
          setTimeout(() => {
            setCopiedEmail(false);
            onClose();
          }, 700);
        },
      },
      {
        id: "action-github",
        label: "Open GitHub Profile (HarshBhayani77)",
        meta: "github.com",
        keywords: "github source code repos",
        icon: <GitHubIcon className="h-4 w-4 text-zinc-700 dark:text-zinc-300" />,
        run: () => openExternal(PROFILE.github),
      },
      {
        id: "action-linkedin",
        label: "Open LinkedIn Profile",
        meta: "linkedin.com",
        keywords: "linkedin profile connect",
        icon: <LinkedInIcon className="h-4 w-4 text-zinc-700 dark:text-zinc-300" />,
        run: () => openExternal(PROFILE.linkedin),
      },
    ];

    return [...navActions, ...projectActions, ...quickLinks];
  }, [copiedEmail, jumpToSection, onClose, openExternal, theme]);

  const filteredItems = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(trimmed) ||
        item.meta.toLowerCase().includes(trimmed) ||
        item.keywords.toLowerCase().includes(trimmed)
    );
  }, [items, query]);

  const safeActiveIndex =
    filteredItems.length > 0 ? Math.min(activeIndex, filteredItems.length - 1) : 0;

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const container = listRef.current;
    const activeEl = container?.querySelector<HTMLElement>(
      `[data-palette-index="${safeActiveIndex}"]`
    );
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [safeActiveIndex]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (filteredItems.length === 0) return;

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((prev) => (prev + 1) % filteredItems.length);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      } else if (event.key === "Enter") {
        event.preventDefault();
        filteredItems[safeActiveIndex]?.run();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [filteredItems, safeActiveIndex, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      className="fixed inset-0 z-[70] flex items-start justify-center bg-zinc-950/35 px-4 pt-16 backdrop-blur-md dark:bg-black/75 sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-950/12 bg-white/95 shadow-[0_24px_60px_-14px_rgba(9,9,11,0.22)] backdrop-blur-2xl dark:border-white/15 dark:bg-[#0f1014]/95 dark:shadow-[0_28px_70px_-14px_rgba(0,0,0,0.92)]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top Search Input */}
        <div className="flex items-center gap-2.5 border-b border-zinc-950/10 px-3.5 py-3 dark:border-white/10">
          <Search className="h-4 w-4 shrink-0 text-zinc-500 dark:text-zinc-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search projects, sections, theme, or quick actions..."
            className="w-full rounded-lg border border-[#b91c1c] bg-zinc-100/80 px-3 py-1.5 text-sm text-zinc-950 placeholder:text-zinc-500 focus:border-[#dc2626] focus:outline-none dark:bg-black/40 dark:text-white dark:placeholder:text-zinc-500"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-950/[0.06] hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.08] dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Command Items List */}
        <div ref={listRef} className="max-h-[340px] space-y-1 overflow-y-auto p-2.5">
          {filteredItems.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-xs text-zinc-500">
              No matching command or project found.
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const isSelected = idx === safeActiveIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-palette-index={idx}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.run}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                    isSelected
                      ? "bg-zinc-950/[0.08] text-zinc-950 dark:bg-white/[0.09] dark:text-white"
                      : "text-zinc-700 hover:bg-zinc-950/[0.04] hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.05] dark:hover:text-white"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="shrink-0">{item.icon}</span>
                    <span className="truncate text-sm font-medium">{item.label}</span>
                  </span>
                  <span className="hidden shrink-0 font-mono text-[11px] text-zinc-500 dark:text-zinc-400 sm:inline">
                    {item.meta}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Keyboard Shortcut Footer */}
        <div className="flex items-center justify-between border-t border-zinc-950/10 bg-zinc-100/80 px-4 py-2.5 font-mono text-[11px] text-zinc-600 dark:border-white/10 dark:bg-black/30 dark:text-zinc-400">
          <span>Arrows to move · Enter to run</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
