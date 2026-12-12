"use client";

import { ArrowDownRight, ArrowUpRight, Briefcase, Code2, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/portfolio";

interface HeroBentoProps {
  hoverSurat?: boolean;
  onHoverSuratChange?: (active: boolean) => void;
  showcaseMode?: "portrait" | "globe";
  onShowcaseModeChange?: (mode: "portrait" | "globe") => void;
}

export function HeroBento({
  hoverSurat = false,
  onHoverSuratChange,
  showcaseMode = "portrait",
  onShowcaseModeChange,
}: HeroBentoProps) {
  return (
    <section
      id="top"
      className="pointer-events-none relative mx-auto w-full max-w-6xl px-4 pt-5 pb-6 sm:px-6 sm:pt-6 sm:pb-8 md:pt-28 md:pb-10"
    >
      <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12 lg:gap-6">
        {/* Left Identity Column */}
        <div className="order-2 flex flex-col justify-between lg:order-1 lg:col-span-6">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-widest uppercase sm:text-xs">
              <span className="font-semibold text-[#dc2626]">01</span>
              <span className="text-zinc-500 dark:text-zinc-400">
                SURAT, INDIA · DATJ INFOTECH
              </span>
            </div>

            <h1 className="mt-2.5 text-3xl font-semibold tracking-[-0.035em] text-zinc-950 dark:text-white sm:mt-3 sm:text-5xl lg:text-[52px] lg:leading-[1.06]">
              {PROFILE.name}
              <span className="block text-zinc-500 dark:text-zinc-400">
                Production web apps &amp; commerce.
              </span>
            </h1>

            <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 sm:mt-5 sm:text-[16px]">
              {PROFILE.bio}
            </p>
          </div>

          <div className="mt-5 space-y-4 sm:mt-7">
            <div className="pointer-events-auto flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href="#contact"
                className="clay-pill-accent inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold sm:px-5 sm:py-3 sm:text-sm"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#work"
                className="clay-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-medium text-zinc-900 dark:text-zinc-100 sm:px-5 sm:py-3 sm:text-sm"
              >
                Inspect Work
                <ArrowDownRight className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-zinc-950/10 pt-4 dark:border-white/10">
              <div className="pointer-events-auto flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const next = showcaseMode === "portrait" ? "globe" : "portrait";
                    if (next === "portrait") onHoverSuratChange?.(false);
                    onShowcaseModeChange?.(next);
                  }}
                  className="clay-pill inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[11px] font-medium text-zinc-800 transition-colors hover:border-[#b91c1c]/40 dark:text-zinc-200"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#dc2626]" aria-hidden="true" />
                  <span>{showcaseMode === "portrait" ? "3D Globe" : "3D Portrait"}</span>
                </button>

                {showcaseMode === "globe" && (
                  <button
                    type="button"
                    data-cursor-hot="true"
                    onMouseEnter={() => onHoverSuratChange?.(true)}
                    onMouseLeave={() => onHoverSuratChange?.(false)}
                    onFocus={() => onHoverSuratChange?.(true)}
                    onBlur={() => onHoverSuratChange?.(false)}
                    onClick={() => onHoverSuratChange?.(!hoverSurat)}
                    className="clay-pill inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[11px] font-medium text-zinc-800 transition-colors hover:border-[#b91c1c]/40 dark:text-zinc-200"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#dc2626]" aria-hidden="true" />
                    <span>Hover Surat</span>
                  </button>
                )}

                <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-950/10 bg-white/70 px-2.5 py-1.5 font-mono text-[10px] text-zinc-600 backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/60 dark:text-zinc-400 sm:px-3 sm:text-[11px]">
                  <MapPin className="h-3 w-3 text-[#dc2626]" />
                  {PROFILE.availability}
                </span>
              </div>

              <div className="pointer-events-auto flex items-center gap-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="clay-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-zinc-800 dark:text-zinc-200"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="clay-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-zinc-800 dark:text-zinc-200"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Showcase Airspace Positioned Above the Full-Site Pulsar Particle Globe */}
        <div
          data-globe-target="true"
          className="order-1 h-[270px] w-full sm:h-[360px] lg:order-2 lg:col-span-6 lg:h-[460px]"
        />
      </div>

      {/* Compact Spec Sheet & Audience Routing Bento Row Floating Above Particles */}
      <div
        data-no-drag="true"
        className="pointer-events-auto mt-5 grid grid-cols-1 gap-3.5 sm:mt-6 sm:gap-4 lg:grid-cols-12"
      >
          {/* Architectural Spec Card */}
          <div className="spatial-glass rounded-[24px] p-4 sm:rounded-[26px] sm:p-5 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-zinc-950/10 pb-2 dark:border-white/10">
              <span className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Profile Index
              </span>
              <span className="font-mono text-[11px] text-[#dc2626]">2024–2028</span>
            </div>

            <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-[13px]">
              <div>
                <dt className="text-zinc-500 dark:text-zinc-400">Degree</dt>
                <dd className="font-medium text-zinc-900 dark:text-zinc-100">B.E. Computer Eng.</dd>
              </div>
              <div>
                <dt className="text-zinc-500 dark:text-zinc-400">Status</dt>
                <dd className="font-medium text-zinc-900 dark:text-zinc-100">3rd Yr (SSASIT, GTU)</dd>
              </div>
              <div>
                <dt className="text-zinc-500 dark:text-zinc-400">Studio</dt>
                <dd className="font-medium text-zinc-900 dark:text-zinc-100">{PROFILE.brandName}</dd>
              </div>
              <div>
                <dt className="text-zinc-500 dark:text-zinc-400">Leadership</dt>
                <dd className="font-medium text-zinc-900 dark:text-zinc-100">GDG &amp; Infosys Tech Lead</dd>
              </div>
            </dl>
          </div>

          {/* Dual Audience Switch Tiles */}
          <div className="spatial-glass grid grid-cols-2 gap-2.5 rounded-[24px] p-3 sm:gap-3 sm:rounded-[26px] sm:p-4 lg:col-span-6">
            <a
              href="#services"
              className="clay-tile group flex items-center justify-between gap-2 rounded-2xl p-3 transition-colors hover:border-zinc-950/20 dark:hover:border-white/25 sm:p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-zinc-950/[0.06] text-[#dc2626] dark:bg-white/[0.06] sm:h-9 sm:w-9">
                  <Briefcase className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-zinc-950 dark:text-white sm:text-sm">Clients</p>
                  <p className="hidden text-[11px] text-zinc-500 dark:text-zinc-400 sm:block">Web &amp; stores</p>
                </div>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-950 dark:text-zinc-500 dark:group-hover:text-white" />
            </a>

            <a
              href="#work"
              className="clay-tile group flex items-center justify-between gap-2 rounded-2xl p-3 transition-colors hover:border-zinc-950/20 dark:hover:border-white/25 sm:p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-zinc-950/[0.06] text-zinc-900 dark:bg-white/[0.06] dark:text-zinc-100 sm:h-9 sm:w-9">
                  <Code2 className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-zinc-950 dark:text-white sm:text-sm">Recruiters</p>
                  <p className="hidden text-[11px] text-zinc-500 dark:text-zinc-400 sm:block">Systems &amp; code</p>
                </div>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-950 dark:text-zinc-500 dark:group-hover:text-white" />
            </a>
        </div>
      </div>
    </section>
  );
}
