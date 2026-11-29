"use client";

import { ArrowDownRight, ArrowUpRight, Briefcase, Code2, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/portfolio";

export function HeroBento() {
  return (
    <section id="top" className="mx-auto w-full max-w-6xl px-4 pt-20 pb-5 sm:px-6 sm:pt-32 sm:pb-8">
      <div className="grid grid-cols-1 gap-3.5 sm:gap-4 lg:grid-cols-12">
        {/* Primary Spatial Glass Identity Card */}
        <div className="spatial-glass relative flex flex-col justify-between rounded-[26px] p-5 sm:rounded-[28px] sm:p-9 lg:col-span-8">
          <div>
            <p className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase sm:text-xs">
              {PROFILE.subHeadline}
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.035em] text-white sm:mt-2.5 sm:text-5xl lg:text-[52px] lg:leading-[1.06]">
              {PROFILE.name}
              <span className="block text-zinc-400">
                Building production web apps &amp; commerce systems.
              </span>
            </h1>

            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:mt-5 sm:text-[17px]">
              {PROFILE.bio}
            </p>
          </div>

          <div className="mt-6 space-y-5 sm:mt-8">
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href="#contact"
                className="clay-pill-accent inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold sm:px-5 sm:py-3 sm:text-sm"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#work"
                className="clay-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-medium text-zinc-100 sm:px-5 sm:py-3 sm:text-sm"
              >
                Inspect Work
                <ArrowDownRight className="h-4 w-4 text-zinc-400" />
              </a>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-3 border-t border-white/10 pt-4">
              <div className="flex flex-col items-start gap-2">
                <span className="clay-pill inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium text-zinc-200 sm:px-3.5 sm:py-1.5 sm:text-xs">
                  <span className="font-mono text-[#b91c1c]" aria-hidden="true">-</span>
                  {PROFILE.availability}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-400 sm:px-3 sm:py-1.5 sm:text-[11px]">
                  <MapPin className="h-3 w-3 text-zinc-400" />
                  Surat, India
                </span>
              </div>

              <div className="ml-auto flex items-center gap-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="clay-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-zinc-200 sm:h-11 sm:w-11"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="clay-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-zinc-200 sm:h-11 sm:w-11"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Bento Column: Spec Sheet + Audience Routing */}
        <div className="flex flex-col gap-3.5 sm:gap-4 lg:col-span-4">
          {/* Architectural Spec Card */}
          <div className="spatial-glass flex-1 rounded-[26px] p-5 sm:rounded-[28px] sm:p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5 sm:pb-3.5">
              <span className="font-mono text-[11px] tracking-wider text-zinc-400 uppercase">
                Profile Index
              </span>
              <span className="font-mono text-[11px] text-[#dc2626]">2024â€“2028</span>
            </div>

            <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs sm:mt-4 sm:grid-cols-1 sm:space-y-1 sm:text-sm">
              <div className="sm:flex sm:items-baseline sm:justify-between sm:gap-3">
                <dt className="text-zinc-400">Degree</dt>
                <dd className="font-medium text-zinc-100 sm:text-right">B.E. Computer Eng.</dd>
              </div>
              <div className="sm:flex sm:items-baseline sm:justify-between sm:gap-3">
                <dt className="text-zinc-400">Status</dt>
                <dd className="font-medium text-zinc-100 sm:text-right">3rd Yr (SSASIT, GTU)</dd>
              </div>
              <div className="sm:flex sm:items-baseline sm:justify-between sm:gap-3">
                <dt className="text-zinc-400">Studio</dt>
                <dd className="font-medium text-zinc-100 sm:text-right">{PROFILE.brandName}</dd>
              </div>
              <div className="sm:flex sm:items-baseline sm:justify-between sm:gap-3">
                <dt className="text-zinc-400">Client Live</dt>
                <dd className="font-mono text-[11px] text-zinc-200 sm:text-right sm:text-xs">
                  <a
                    href="https://thedygonalley.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#dc2626]"
                  >
                    thedygonalley.com
                  </a>
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1 sm:flex sm:items-baseline sm:justify-between sm:gap-3">
                <dt className="text-zinc-400">Leadership</dt>
                <dd className="font-medium text-zinc-100 sm:text-right">GDG &amp; Infosys Tech Lead</dd>
              </div>
            </dl>
          </div>

          {/* Dual Audience Switch Tiles (Side-by-side compact on mobile) */}
          <div className="spatial-glass grid grid-cols-2 gap-2 rounded-[26px] p-3 sm:rounded-[28px] sm:p-4 lg:grid-cols-1">
            <a
              href="#services"
              className="clay-tile group flex items-center justify-between gap-2 rounded-2xl p-3 transition-colors hover:border-white/25 sm:p-3.5"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[#dc2626] sm:h-9 sm:w-9">
                  <Briefcase className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">Clients</p>
                  <p className="hidden text-[11px] text-zinc-400 sm:block">Stores, web apps &amp; VPS</p>
                </div>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>

            <a
              href="#work"
              className="clay-tile group flex items-center justify-between gap-2 rounded-2xl p-3 transition-colors hover:border-white/25 sm:p-3.5"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-zinc-100 sm:h-9 sm:w-9">
                  <Code2 className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">Recruiters</p>
                  <p className="hidden text-[11px] text-zinc-400 sm:block">Architecture, APIs &amp; code</p>
                </div>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
