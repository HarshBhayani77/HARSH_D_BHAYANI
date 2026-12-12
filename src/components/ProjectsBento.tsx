"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Cpu,
  Database,
  ExternalLink,
  Globe,
  Layers,
  Lock,
  Server,
  ShieldCheck,
  X,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { LivePreviewFrame } from "@/components/LivePreviewFrame";
import { PROJECTS, type ProjectCategory, type ProjectItem } from "@/data/portfolio";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Client Production",
  "Full-Stack Demo",
  "Systems & AI",
];

function ProjectSchematic({
  project,
  compact = false,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  const nodes =
    project.id === "dygon-alley"
      ? [
          { tag: "01 / Edge", title: "Next.js · Vinext", sub: "Decoupled UI", highlight: false },
          { tag: "02 / Core", title: "Prisma + Postgres", sub: "Linux VPS · API", highlight: true },
          { tag: "03 / Ops", title: "Razorpay + Media", sub: "Cloudinary · SSL", highlight: false },
        ]
      : project.id === "exora"
        ? [
            { tag: "01 / Store", title: "Next.js 16 · SWR", sub: "Zustand Cart", highlight: false },
            { tag: "02 / Admin", title: "REST API + JWT", sub: "Cloudflare R2", highlight: true },
            { tag: "03 / Data", title: "PostgreSQL 16", sub: "Prisma · Docker", highlight: false },
          ]
        : project.id === "kitty"
          ? [
              { tag: "01 / UI", title: "PyQt6 Vectors", sub: "QPainter Loop", highlight: false },
              { tag: "02 / System", title: "Live Telemetry", sub: "CPU · RAM · GPU", highlight: true },
              { tag: "03 / AI", title: "Multi-LLM", sub: "Gemini · Local", highlight: false },
            ]
          : [
              { tag: "01 / Pricing", title: "Bullion Engine", sub: "Wt × Rate + GST", highlight: false },
              { tag: "02 / Trust", title: "BIS 916 · HUID", sub: "Hallmark Verify", highlight: true },
              { tag: "03 / UI", title: "React 19 · Vite", sub: "Multi-Angle View", highlight: false },
            ];

  return (
    <div
      className={`mt-4 grid gap-2 ${
        compact ? "grid-cols-1 xl:grid-cols-3" : "grid-cols-3"
      }`}
    >
      {nodes.map((node, idx) => (
        <div
          key={node.tag}
          className={`rounded-2xl p-2.5 sm:p-3 ${
            node.highlight
              ? "border border-[#b91c1c]/30 bg-[#b91c1c]/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:border-[#b91c1c]/35 dark:bg-[#b91c1c]/[0.08] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
              : "clay-tile"
          }`}
        >
          <div className="flex items-center justify-between gap-1">
            <span
              className={`font-mono text-[9px] uppercase sm:text-[10px] ${
                node.highlight ? "text-[#b91c1c] dark:text-[#ef4444]" : "text-zinc-500 dark:text-zinc-400"
              }`}
            >
              {node.tag}
            </span>
            {idx === 0 ? (
              <Globe className="h-3 w-3 shrink-0 text-zinc-500 dark:text-zinc-400" />
            ) : idx === 1 ? (
              <Server className="h-3 w-3 shrink-0 text-[#dc2626]" />
            ) : (
              <Database className="h-3 w-3 shrink-0 text-zinc-500 dark:text-zinc-400" />
            )}
          </div>
          <p className="mt-1 truncate text-[11px] font-semibold text-zinc-950 dark:text-white sm:text-xs">
            {node.title}
          </p>
          <p className="truncate font-mono text-[9px] text-zinc-500 dark:text-zinc-400 sm:text-[10px]">
            {node.sub}
          </p>
        </div>
      ))}
    </div>
  );
}

function MobileProjectCard({
  project,
  onMoreDetails,
}: {
  project: ProjectItem;
  onMoreDetails: (project: ProjectItem) => void;
}) {
  return (
    <article className="spatial-glass rounded-[24px] p-4">
      <LivePreviewFrame url={project.liveUrl} title={project.title} />

      <div className="mt-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
            {project.title}
          </h3>
          <span
            className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[10px] ${
              project.isFlagship
                ? "border border-[#b91c1c]/35 bg-[#b91c1c]/10 text-[#b91c1c] dark:border-[#b91c1c]/40 dark:bg-[#b91c1c]/15 dark:text-[#ef4444]"
                : "border border-zinc-950/10 bg-zinc-950/[0.04] text-zinc-700 dark:border-white/12 dark:bg-white/[0.04] dark:text-zinc-300"
            }`}
          >
            {project.isFlagship ? "Client Live" : project.category}
          </span>
        </div>

        <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
          {project.summary}
        </p>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="clay-pill-accent inline-flex items-center justify-center gap-1 rounded-full px-2.5 py-2 text-[11px] font-semibold"
          >
            Live
            <ExternalLink className="h-3 w-3 shrink-0" />
          </a>

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="clay-pill inline-flex items-center justify-center gap-1 rounded-full px-2.5 py-2 text-[11px] font-medium text-zinc-800 dark:text-zinc-200"
            >
              <GitHubIcon className="h-3 w-3 shrink-0" />
              Source
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onMoreDetails(project)}
              title="Private client repository"
              className="clay-pill inline-flex items-center justify-center gap-1 rounded-full px-2.5 py-2 text-[11px] font-medium text-zinc-600 dark:text-zinc-400"
            >
              <Lock className="h-3 w-3 shrink-0" />
              Private
            </button>
          )}

          <button
            type="button"
            onClick={() => onMoreDetails(project)}
            className="clay-pill inline-flex items-center justify-center gap-1 rounded-full px-2.5 py-2 text-[11px] font-medium text-zinc-950 dark:text-white"
          >
            More Details
          </button>
        </div>
      </div>
    </article>
  );
}

function DesktopBentoCard({
  project,
  index,
  layout,
  spanClass,
  onInspect,
}: {
  project: ProjectItem;
  index: number;
  layout: "horizontal" | "vertical";
  spanClass: string;
  onInspect: (project: ProjectItem) => void;
}) {
  const [showAllNotes, setShowAllNotes] = useState(false);
  const extraStackCount = Math.max(0, project.stack.length - 5);
  const isHorizontal = layout === "horizontal";

  return (
    <article
      className={`spatial-glass spatial-glass-interactive flex flex-col justify-between rounded-[28px] p-5 lg:p-6 ${spanClass}`}
    >
      <div
        className={
          isHorizontal
            ? "grid grid-cols-1 items-start gap-6 md:grid-cols-12"
            : "flex h-full flex-col justify-between gap-5"
        }
      >
        {/* Live First-Section Homepage Box (Always First) */}
        <div className={isHorizontal ? "md:col-span-6 lg:col-span-7" : ""}>
          <LivePreviewFrame url={project.liveUrl} title={project.title} />
        </div>

        {/* Structured Bento Description Panel */}
        <div
          className={`flex flex-col justify-between ${
            isHorizontal ? "md:col-span-6 lg:col-span-5" : "flex-1"
          }`}
        >
          <div>
            {/* Top Status & Index Row */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-medium ${
                    project.isFlagship
                      ? "border border-[#b91c1c]/35 bg-[#b91c1c]/10 text-[#b91c1c] dark:border-[#b91c1c]/40 dark:bg-[#b91c1c]/15 dark:text-[#ef4444]"
                      : "clay-pill text-zinc-800 dark:text-zinc-200"
                  }`}
                >
                  {project.badge}
                </span>
                {project.isPrivateRepo && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-zinc-950/10 bg-zinc-950/[0.04] px-2.5 py-1 font-mono text-[10px] text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                    <Lock className="h-2.5 w-2.5 text-zinc-500 dark:text-zinc-400" />
                    Private Repo
                  </span>
                )}
              </div>

              <span className="clay-tile flex h-7 min-w-7 items-center justify-center rounded-lg px-2 font-mono text-[11px] font-semibold text-zinc-700 dark:text-zinc-300">
                0{index + 1}
              </span>
            </div>

            {/* Title & Summary */}
            <h3 className="mt-3.5 text-2xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-white">
              {project.title}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 sm:text-sm">
              {project.subtitle}
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-sm">
              {project.summary}
            </p>

            {/* Role & Classification Spec Strip */}
            <div className="mt-4 grid grid-cols-1 gap-2 xl:grid-cols-2">
              <div className="rounded-2xl border border-zinc-950/10 bg-zinc-950/[0.03] px-3 py-2 dark:border-white/10 dark:bg-black/35">
                <span className="block font-mono text-[9px] tracking-wider text-zinc-500 uppercase">
                  Role &amp; Ownership
                </span>
                <span className="mt-0.5 block truncate text-xs font-medium text-zinc-900 dark:text-zinc-100">
                  {project.role}
                </span>
              </div>
              <div className="rounded-2xl border border-zinc-950/10 bg-zinc-950/[0.03] px-3 py-2 dark:border-white/10 dark:bg-black/35">
                <span className="block font-mono text-[9px] tracking-wider text-zinc-500 uppercase">
                  Classification
                </span>
                <span className="mt-0.5 block truncate text-xs font-medium text-zinc-900 dark:text-zinc-100">
                  {project.category} · {project.isPrivateRepo ? "Client Prod" : "Public Code"}
                </span>
              </div>
            </div>

            {/* 3-Node Architecture Strip */}
            <ProjectSchematic project={project} compact={!isHorizontal} />

            {/* Tactile Highlight Cards */}
            <div className="mt-4 space-y-2">
              {(showAllNotes ? project.highlights : project.highlights.slice(0, 2)).map(
                (point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2.5 rounded-2xl border border-zinc-950/[0.08] bg-zinc-950/[0.025] px-3 py-2 text-xs leading-relaxed text-zinc-700 dark:border-white/[0.08] dark:bg-white/[0.025] dark:text-zinc-300"
                  >
                    <span className="shrink-0 font-mono text-[#b91c1c]" aria-hidden="true">-&gt;</span>
                    <span>{point}</span>
                  </div>
                )
              )}

              {project.highlights.length > 2 && (
                <button
                  type="button"
                  onClick={() => setShowAllNotes((prev) => !prev)}
                  className="clay-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] text-zinc-700 dark:text-zinc-300"
                >
                  {showAllNotes
                    ? "Show fewer notes"
                    : `+${project.highlights.length - 2} more notes`}
                  {showAllNotes ? (
                    <ChevronUp className="h-3 w-3" />
                  ) : (
                    <ChevronDown className="h-3 w-3 text-[#dc2626]" />
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Stack Chips & Action Dock */}
          <div className="mt-5 space-y-3 border-t border-zinc-950/10 pt-4 dark:border-white/10">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className="clay-pill rounded-full px-2.5 py-1 font-mono text-[10px] text-zinc-800 dark:text-zinc-200"
                >
                  {tech}
                </span>
              ))}
              {extraStackCount > 0 && (
                <span className="rounded-full border border-zinc-950/10 bg-zinc-950/[0.04] px-2.5 py-1 font-mono text-[10px] text-zinc-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400">
                  +{extraStackCount}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onInspect(project)}
                className="clay-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-zinc-950 dark:text-white"
              >
                <Layers className="h-3.5 w-3.5 text-[#dc2626]" />
                {project.architecture ? "Architecture" : "More Details"}
              </button>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="clay-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  Source
                </a>
              )}

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-pill-accent ml-auto inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
              >
                Live Site
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsBento() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="work" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-7 sm:px-6 sm:py-12">
      <div className="mb-5 flex flex-col justify-between gap-3 sm:mb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs tracking-widest text-[#dc2626] uppercase">
            Selected Work
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-[-0.025em] text-zinc-950 dark:text-white sm:text-3xl">
            Live Showcase &amp; Engineering Builds
          </h2>
          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 sm:text-sm">
            Click any live preview box to open the site, or inspect full engineering details below.
          </p>
        </div>

        {/* Desktop Filter Pills */}
        <div className="hidden flex-wrap gap-2 md:flex">
          {CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  isActive
                    ? "clay-pill-accent"
                    : "clay-pill text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Vertical Stack of All Projects (No Upper Switcher Buttons) */}
      <div className="space-y-4 md:hidden">
        {PROJECTS.map((project) => (
          <MobileProjectCard
            key={project.id}
            project={project}
            onMoreDetails={setSelectedProject}
          />
        ))}
      </div>

      {/* Desktop & Tablet Apple Bento Grid (7+5 -> 5+7, vertical cards) */}
      <div className="hidden md:grid md:grid-cols-12 md:gap-4 lg:gap-5">
        {visibleProjects.map((project, index) => {
          const isAll = activeCategory === "All";
          const layout: "horizontal" | "vertical" =
            !isAll && visibleProjects.length === 1 ? "horizontal" : "vertical";

          const spanClass = !isAll
            ? visibleProjects.length === 1
              ? "md:col-span-12"
              : "md:col-span-6"
            : index === 0
              ? "md:col-span-7"
              : index === 1
                ? "md:col-span-5"
                : index === 2
                  ? "md:col-span-5"
                  : "md:col-span-7";

          return (
            <DesktopBentoCard
              key={project.id}
              project={project}
              index={index}
              layout={layout}
              spanClass={spanClass}
              onInspect={setSelectedProject}
            />
          );
        })}
      </div>

      {/* Project Details & Architecture Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} Details`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/35 p-4 backdrop-blur-md dark:bg-black/75"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="spatial-glass max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[28px] p-5 sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-950/10 pb-4 dark:border-white/10">
              <div>
                <span className="font-mono text-[11px] text-[#dc2626] uppercase">
                  {selectedProject.architecture
                    ? "System Architecture & Details"
                    : "Project Details"}
                </span>
                <h3 className="mt-1 text-2xl font-semibold text-zinc-950 dark:text-white">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{selectedProject.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="clay-pill inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-zinc-700 dark:text-zinc-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-sm">
              {selectedProject.summary}
            </p>

            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div className="rounded-2xl border border-zinc-950/10 bg-zinc-950/[0.03] px-3.5 py-2.5 dark:border-white/10 dark:bg-black/35">
                <span className="block font-mono text-[9px] tracking-wider text-zinc-500 uppercase">
                  Role &amp; Ownership
                </span>
                <span className="mt-0.5 block text-xs font-medium text-zinc-900 dark:text-zinc-100">
                  {selectedProject.role}
                </span>
              </div>
              <div className="rounded-2xl border border-zinc-950/10 bg-zinc-950/[0.03] px-3.5 py-2.5 dark:border-white/10 dark:bg-black/35">
                <span className="block font-mono text-[9px] tracking-wider text-zinc-500 uppercase">
                  Classification
                </span>
                <span className="mt-0.5 block text-xs font-medium text-zinc-900 dark:text-zinc-100">
                  {selectedProject.badge}
                </span>
              </div>
            </div>

            <ProjectSchematic project={selectedProject} />

            {selectedProject.architecture && (
              <div className="mt-5 space-y-2.5">
                <p className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                  Architecture Layers
                </p>
                {selectedProject.architecture.map((layer, idx) => (
                  <div
                    key={layer.layer}
                    className="clay-tile flex items-start gap-3.5 rounded-2xl p-3.5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-zinc-950/[0.06] font-mono text-xs text-[#dc2626] dark:bg-white/[0.06]">
                      {idx === 0 ? (
                        <Cpu className="h-4 w-4" />
                      ) : idx === 1 ? (
                        <ShieldCheck className="h-4 w-4" />
                      ) : (
                        <Server className="h-4 w-4" />
                      )}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-zinc-950 dark:text-white">{layer.layer}</p>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                        {layer.details}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-5">
              <p className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Verified Engineering Controls
              </p>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-sm">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="shrink-0 font-mono text-[#b91c1c]" aria-hidden="true">-&gt;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {selectedProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="clay-pill rounded-full px-2.5 py-1 font-mono text-[10px] text-zinc-800 dark:text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-950/10 pt-4 dark:border-white/10">
              {selectedProject.githubUrl ? (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="clay-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  View Source
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  <Lock className="h-3.5 w-3.5" />
                  Private client repository
                </span>
              )}

              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-pill-accent inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
              >
                Visit Live Site
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
