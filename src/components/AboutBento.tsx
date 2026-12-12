"use client";

import { useState } from "react";
import { ArrowUpRight, Award, Building2, Compass, GraduationCap } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

type AboutTab = "education" | "leadership" | "practice";

export function AboutBento() {
  const [mobileTab, setMobileTab] = useState<AboutTab>("education");

  return (
    <section id="about" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-7 sm:px-6 sm:py-12">
      <div className="mb-4 sm:mb-6">
        <p className="font-mono text-xs tracking-widest text-[#dc2626] uppercase">
          Background &amp; Credentials
        </p>
        <h2 className="mt-1 text-2xl font-semibold tracking-[-0.025em] text-zinc-950 dark:text-white sm:text-3xl">
          Education, Practice &amp; Leadership
        </h2>
      </div>

      {/* Mobile Compact Tabbed Credentials */}
      <div className="lg:hidden">
        <div className="no-scrollbar mb-3 flex gap-1.5 overflow-x-auto pb-1">
          {[
            { id: "education" as const, label: "Education" },
            { id: "leadership" as const, label: "Club Leadership" },
            { id: "practice" as const, label: "DATJ & Direction" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMobileTab(tab.id)}
              className={`shrink-0 rounded-full px-3 py-1.5 font-mono text-[11px] font-medium transition-all ${
                mobileTab === tab.id ? "clay-pill-accent" : "clay-pill text-zinc-700 dark:text-zinc-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {mobileTab === "education" && (
          <div className="spatial-glass rounded-[24px] p-5">
            <div className="flex items-center justify-between">
              <span className="clay-tile flex h-9 w-9 items-center justify-center rounded-xl">
                <GraduationCap className="h-4 w-4 text-[#dc2626]" />
              </span>
              <span className="rounded-full border border-zinc-950/10 bg-zinc-950/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                {PROFILE.education.timeline}
              </span>
            </div>
            <h3 className="mt-3.5 text-base font-semibold text-zinc-950 dark:text-white">
              {PROFILE.education.degree}
            </h3>
            <p className="mt-1 text-xs text-zinc-700 dark:text-zinc-300">{PROFILE.education.institute}</p>
            <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">{PROFILE.education.university}</p>
            <p className="mt-3 border-t border-zinc-950/10 pt-3 text-xs text-zinc-600 dark:border-white/10 dark:text-zinc-400">
              Started hands-on software engineering and client builds in Semester 3 (2nd year).
            </p>
          </div>
        )}

        {mobileTab === "leadership" && (
          <div className="spatial-glass space-y-2.5 rounded-[24px] p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">Volunteering · SSASIT</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-pill inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] text-zinc-800 dark:text-zinc-200"
              >
                Verify <ArrowUpRight className="h-3 w-3 text-[#dc2626]" />
              </a>
            </div>
            {PROFILE.leadership.map((item) => (
              <div key={item.organization} className="clay-tile rounded-2xl p-3.5">
                <span className="font-mono text-[10px] text-[#dc2626] uppercase">{item.period}</span>
                <h4 className="mt-0.5 text-sm font-semibold text-zinc-950 dark:text-white">{item.role}</h4>
                <p className="text-xs text-zinc-700 dark:text-zinc-300">{item.organization}</p>
              </div>
            ))}
          </div>
        )}

        {mobileTab === "practice" && (
          <div className="spatial-glass space-y-3 rounded-[24px] p-5">
            <div>
              <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">{PROFILE.brandName}</h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                {PROFILE.brandNote} Operated independently alongside engineering studies and open to SWE internships.
              </p>
            </div>
            <div className="border-t border-zinc-950/10 pt-3 dark:border-white/10">
              <h4 className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">Engineering Direction</h4>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{PROFILE.vision}</p>
            </div>
          </div>
        )}
      </div>

      {/* Desktop Full Bento Layout */}
      <div className="hidden gap-4 lg:grid lg:grid-cols-12">
        <div className="spatial-glass flex flex-col justify-between rounded-[28px] p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="clay-tile flex h-10 w-10 items-center justify-center rounded-2xl">
                <GraduationCap className="h-5 w-5 text-[#dc2626]" />
              </span>
              <span className="rounded-full border border-zinc-950/10 bg-zinc-950/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                {PROFILE.education.timeline}
              </span>
            </div>

            <h3 className="mt-5 text-lg font-semibold text-zinc-950 dark:text-white">
              {PROFILE.education.degree}
            </h3>
            <p className="mt-1.5 text-sm text-zinc-700 dark:text-zinc-300">{PROFILE.education.institute}</p>
            <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">{PROFILE.education.university}</p>
          </div>

          <p className="mt-6 border-t border-zinc-950/10 pt-4 text-xs leading-relaxed text-zinc-600 dark:border-white/10 dark:text-zinc-400">
            Started hands-on software engineering and client builds in Semester 3 (2nd year), balancing academic fundamentals with production deployments.
          </p>
        </div>

        <div className="spatial-glass flex flex-col justify-between rounded-[28px] p-6 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="clay-tile flex h-10 w-10 items-center justify-center rounded-2xl">
                  <Award className="h-5 w-5 text-zinc-900 dark:text-white" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
                    Campus Technical Leadership
                  </h3>
                  <p className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
                    Volunteering Roles · Verified on LinkedIn
                  </p>
                </div>
              </div>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-pill inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-medium text-zinc-800 dark:text-zinc-200"
              >
                Verify on LinkedIn
                <ArrowUpRight className="h-3 w-3 text-[#dc2626]" />
              </a>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PROFILE.leadership.map((item) => (
                <div key={item.organization} className="clay-tile rounded-2xl p-4">
                  <span className="font-mono text-[10px] tracking-wide text-[#dc2626] uppercase">
                    {item.period}
                  </span>
                  <h4 className="mt-1 text-sm font-semibold text-zinc-950 dark:text-white">{item.role}</h4>
                  <p className="mt-0.5 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {item.organization}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="spatial-glass flex flex-col justify-between rounded-[28px] p-6 lg:col-span-6">
          <div className="flex items-center gap-3">
            <span className="clay-tile flex h-10 w-10 items-center justify-center rounded-2xl">
              <Building2 className="h-5 w-5 text-[#dc2626]" />
            </span>
            <div>
              <h3 className="text-base font-semibold text-zinc-950 dark:text-white">{PROFILE.brandName}</h3>
              <p className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
                Independent Freelance Practice
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            {PROFILE.brandNote} Operated directly by Harsh Bhayani for local and remote client engagements while remaining open to software engineering internships and full-time roles.
          </p>
        </div>

        <div className="spatial-glass flex flex-col justify-between rounded-[28px] p-6 lg:col-span-6">
          <div className="flex items-center gap-3">
            <span className="clay-tile flex h-10 w-10 items-center justify-center rounded-2xl">
              <Compass className="h-5 w-5 text-zinc-900 dark:text-white" />
            </span>
            <div>
              <h3 className="text-base font-semibold text-zinc-950 dark:text-white">Engineering Direction</h3>
              <p className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
                Long-Term Focus
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            {PROFILE.vision}
          </p>
        </div>
      </div>
    </section>
  );
}
