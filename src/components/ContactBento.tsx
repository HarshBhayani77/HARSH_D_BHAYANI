"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/portfolio";

interface ContactBentoProps {
  subject: string;
  onSubjectChange: (value: string) => void;
  inquiryType: string;
  onInquiryTypeChange: (value: string) => void;
}

export function ContactBento({
  subject,
  onSubjectChange,
  inquiryType,
  onInquiryTypeChange,
}: ContactBentoProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "fallback" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();

    if (!accessKey) {
      const resolvedType = inquiryType.trim() || "General Inquiry";
      const mailtoSubject = encodeURIComponent(`[${resolvedType}] ${subject || "Portfolio Inquiry"}`);
      const mailtoBody = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nInquiry Type: ${resolvedType}\n\n${message}`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
      setStatus("fallback");
      setStatusMessage(
        `Opened your email app to send directly to ${PROFILE.email}.`
      );
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    try {
      const resolvedType = inquiryType.trim() || "General Inquiry";
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          subject: `[Portfolio · ${resolvedType}] ${subject || "New Inquiry"}`,
          inquiry_type: resolvedType,
          message,
          from_name: "Harsh Bhayani Portfolio",
        }),
      });

      const data = (await response.json()) as { success?: boolean; message?: string };

      if (response.ok && data.success) {
        setStatus("success");
        setStatusMessage("Inquiry sent directly to Harsh. Expect a reply soon.");
        setName("");
        setEmail("");
        onInquiryTypeChange("");
        onSubjectChange("");
        setMessage("");
      } else {
        setStatus("error");
        setStatusMessage(data.message || "Could not send message. Please use direct email.");
      }
    } catch {
      setStatus("error");
      setStatusMessage(`Network error. Please email ${PROFILE.email} directly.`);
    }
  }

  return (
    <section id="contact" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 pt-7 pb-12 sm:px-6 sm:pt-12 sm:pb-16">
      <div className="mb-4 sm:mb-6">
        <p className="font-mono text-xs tracking-widest text-[#dc2626] uppercase">
          Contact
        </p>
        <h2 className="mt-1 text-2xl font-semibold tracking-[-0.025em] text-zinc-950 dark:text-white sm:text-3xl">
          Start a Project or Role Conversation
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:gap-4 lg:grid-cols-12">
        {/* Direct Channels Card */}
        <div className="spatial-glass flex flex-col justify-between rounded-[26px] p-5 sm:rounded-[28px] sm:p-7 lg:col-span-5">
          <div>
            <h3 className="text-base font-semibold text-zinc-950 dark:text-white sm:text-lg">Direct Channels</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 sm:mt-2 sm:text-sm">
              Available for freelance web &amp; e-commerce builds (via DATJ Infotech), remote collaborations, and software engineering internships.
            </p>

            <div className="mt-4 space-y-2.5 sm:mt-6 sm:space-y-3">
              <div className="clay-tile flex items-center justify-between gap-2 rounded-2xl p-3 sm:p-3.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 items-center gap-2.5 text-xs text-zinc-800 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white sm:gap-3 sm:text-sm"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#dc2626]" />
                  <span className="truncate font-mono text-xs sm:text-sm">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="clay-pill inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] text-zinc-700 dark:text-zinc-300"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#dc2626]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-1">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="clay-tile flex items-center justify-between rounded-2xl p-3 text-xs text-zinc-800 transition-colors hover:border-zinc-950/20 hover:text-zinc-950 dark:text-zinc-200 dark:hover:border-white/25 dark:hover:text-white sm:p-3.5 sm:text-sm"
                >
                  <span className="flex items-center gap-2 sm:gap-3">
                    <LinkedInIcon className="h-4 w-4 shrink-0 text-zinc-700 dark:text-zinc-300" />
                    <span className="truncate">LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 dark:text-zinc-500" />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="clay-tile flex items-center justify-between rounded-2xl p-3 text-xs text-zinc-800 transition-colors hover:border-zinc-950/20 hover:text-zinc-950 dark:text-zinc-200 dark:hover:border-white/25 dark:hover:text-white sm:p-3.5 sm:text-sm"
                >
                  <span className="flex items-center gap-2 sm:gap-3">
                    <GitHubIcon className="h-4 w-4 shrink-0 text-zinc-700 dark:text-zinc-300" />
                    <span className="truncate">GitHub</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 dark:text-zinc-500" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 border-t border-zinc-950/10 pt-3.5 text-xs text-zinc-600 dark:border-white/10 dark:text-zinc-400 sm:mt-6 sm:pt-4">
            <MapPin className="h-3.5 w-3.5 text-[#dc2626]" />
            <span>{PROFILE.location} · Remote &amp; Worldwide</span>
          </div>
        </div>

        {/* Web3Forms Inquiry Card */}
        <div className="spatial-glass rounded-[26px] p-5 sm:rounded-[28px] sm:p-7 lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block font-mono text-[11px] text-zinc-600 uppercase dark:text-zinc-400">
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Patel"
                  className="w-full rounded-2xl border border-zinc-950/12 bg-white/80 px-4 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#b91c1c] focus:outline-none dark:border-white/10 dark:bg-black/45 dark:text-white dark:placeholder:text-zinc-600"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block font-mono text-[11px] text-zinc-600 uppercase dark:text-zinc-400">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-2xl border border-zinc-950/12 bg-white/80 px-4 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#b91c1c] focus:outline-none dark:border-white/10 dark:bg-black/45 dark:text-white dark:placeholder:text-zinc-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="inquiryType" className="mb-1.5 block font-mono text-[11px] text-zinc-600 uppercase dark:text-zinc-400">
                  Inquiry Type
                </label>
                <input
                  id="inquiryType"
                  name="inquiryType"
                  type="text"
                  value={inquiryType}
                  onChange={(e) => onInquiryTypeChange(e.target.value)}
                  placeholder="Freelance / Internship / Collaboration"
                  className="w-full rounded-2xl border border-zinc-950/12 bg-white/80 px-4 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#b91c1c] focus:outline-none dark:border-white/10 dark:bg-black/45 dark:text-white dark:placeholder:text-zinc-600"
                />
              </div>

              <div>
                <label htmlFor="subject" className="mb-1.5 block font-mono text-[11px] text-zinc-600 uppercase dark:text-zinc-400">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => onSubjectChange(e.target.value)}
                  placeholder="E-commerce build / Role inquiry"
                  className="w-full rounded-2xl border border-zinc-950/12 bg-white/80 px-4 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#b91c1c] focus:outline-none dark:border-white/10 dark:bg-black/45 dark:text-white dark:placeholder:text-zinc-600"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="mb-1.5 block font-mono text-[11px] text-zinc-600 uppercase dark:text-zinc-400">
                Project or Role Details
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your timeline, scope, or role details..."
                className="w-full resize-none rounded-2xl border border-zinc-950/12 bg-white/80 px-4 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#b91c1c] focus:outline-none dark:border-white/10 dark:bg-black/45 dark:text-white dark:placeholder:text-zinc-600"
              />
            </div>

            {statusMessage && (
              <p
                className={`rounded-2xl border px-4 py-2.5 text-xs ${
                  status === "error"
                    ? "border-red-500/35 bg-red-500/10 text-red-700 dark:border-red-500/30 dark:text-red-200"
                    : "border-[#b91c1c]/30 bg-[#b91c1c]/10 text-zinc-900 dark:text-zinc-100"
                }`}
              >
                {statusMessage}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="font-mono text-[11px] text-zinc-500">
                Delivered to {PROFILE.email}
              </span>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="clay-pill-accent inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold disabled:opacity-60"
              >
                {status === "submitting" ? "Sending..." : "Send Message"}
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Minimal Architectural Footer */}
      <footer className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-zinc-950/10 pt-6 text-xs text-zinc-500 dark:border-white/10 sm:flex-row">
        <p>
          © 2026 {PROFILE.name} · {PROFILE.brandName}
        </p>
        <p className="font-mono text-[11px]">
          Built with Next.js, TypeScript &amp; Tailwind CSS
        </p>
      </footer>
    </section>
  );
}
