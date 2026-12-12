"use client";

import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/portfolio";

interface ServicesBentoProps {
  onSelectService: (subject: string) => void;
}

const CARD_SURFACES = [
  "bg-white dark:bg-[#111115]",
  "bg-[#f3f3f6] dark:bg-[#16161c]",
  "bg-[#fafafc] dark:bg-[#0d0d11]",
];

const SERVICE_CATEGORIES = [
  "Web Presence",
  "End-to-End Engineering",
  "Commerce & Payments",
  "Internal Operations",
  "Cloud & Server Ops",
  "Integrations & AI",
];

export function ServicesBento({ onSelectService }: ServicesBentoProps) {
  return (
    <section
      id="services"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-10 sm:px-6 sm:py-16"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
        {/* Sticky Left Anchor Panel (Modeled on DATJ Standard Panel) */}
        <div className="space-y-5 lg:sticky lg:top-28">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-[#b91c1c]" />
            <span className="font-mono text-[11px] font-semibold tracking-[0.24em] text-[#dc2626] uppercase">
              Services · DATJ Infotech
            </span>
          </div>

          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-4xl lg:text-5xl lg:leading-[1.02]">
            How I Work
            <span className="block font-normal text-zinc-500 dark:text-zinc-400">With Clients.</span>
          </h2>

          <p className="max-w-md text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            Independent end-to-end delivery under DATJ Infotech — taking your product from planning and clean UI through backend APIs, payment gateways, and live VPS deployment.
          </p>

          {/* Trust & Ownership Commitments */}
          <div className="space-y-2.5 pt-1">
            <div className="flex items-center gap-2.5 text-xs font-medium text-zinc-800 dark:text-zinc-200">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#b91c1c]" />
              <span>Full Ownership from UI Design to VPS &amp; DNS</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-zinc-800 dark:text-zinc-200">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#b91c1c]" />
              <span>Server-Validated Checkout &amp; Razorpay Integration</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-zinc-800 dark:text-zinc-200">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#b91c1c]" />
              <span>Direct Engineer Communication, Zero Middlemen</span>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onSelectService("General Project Inquiry")}
              className="clay-pill-accent inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold sm:text-sm"
            >
              Start a Project Conversation
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right Stacking Cards: Parallel Cards Coming in on Scroll */}
        <div className="space-y-6 pb-8">
          {SERVICES.map((service, idx) => {
            const surface = CARD_SURFACES[idx % CARD_SURFACES.length];
            const category = SERVICE_CATEGORIES[idx % SERVICE_CATEGORIES.length];
            const num = `0${idx + 1}`;

            return (
              <div
                key={service.id}
                style={{
                  top: `calc(5.75rem + ${idx * 0.75}rem)`,
                }}
                className={`sticky rounded-[28px] border border-zinc-950/10 p-6 text-zinc-950 shadow-[0_20px_48px_-14px_rgba(9,9,11,0.14),inset_0_1px_0_rgba(255,255,255,0.95)] transition-all duration-300 dark:border-white/15 dark:text-white dark:shadow-[0_24px_56px_-14px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.14)] sm:p-8 lg:p-10 ${surface}`}
              >
                {/* Header Row: Category + Large Index Number */}
                <div className="mb-5 flex items-center justify-between border-b border-zinc-950/10 pb-4 dark:border-white/12">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.22em] text-[#dc2626] uppercase sm:text-[11px]">
                    {category}
                  </span>
                  <span className="font-mono text-2xl font-bold tracking-tight text-zinc-950/20 dark:text-white/35 sm:text-3xl">
                    {num}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-2xl">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {service.tagline}
                </p>

                {/* Deliverables */}
                <ul className="mt-4 space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300 sm:text-sm">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="h-1 w-1 shrink-0 rounded-full bg-zinc-500 dark:bg-zinc-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Footer Row: Dash Marker + Inquire Action */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-950/10 pt-4 dark:border-white/12">
                  <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-wider text-zinc-600 uppercase dark:text-zinc-400 sm:text-[11px]">
                    <span className="font-mono text-[#b91c1c]" aria-hidden="true">-</span>
                    <span>{service.deliverables[0]}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.inquirySubject)}
                    className="clay-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-zinc-950 dark:text-white"
                  >
                    Inquire
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#dc2626]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
