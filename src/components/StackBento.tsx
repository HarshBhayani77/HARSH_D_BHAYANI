"use client";

import { useMemo, useState } from "react";
import { TechLogoIcon } from "@/components/TechLogos";

interface HelixTechItem {
  name: string;
  iconKey: string;
}

// 40 technologies: Strand A on even columns (101010...) and Strand B on odd columns (010101...)
const STRAND_A: HelixTechItem[] = [
  { name: "TypeScript", iconKey: "typescript" },
  { name: "Next.js", iconKey: "nextjs" },
  { name: "Tailwind CSS", iconKey: "tailwind" },
  { name: "Node.js", iconKey: "nodejs" },
  { name: "Prisma ORM", iconKey: "prisma" },
  { name: "Razorpay", iconKey: "razorpay" },
  { name: "Docker", iconKey: "docker" },
  { name: "Linux", iconKey: "linux" },
  { name: "Nginx", iconKey: "nginx" },
  { name: "Vercel", iconKey: "vercel" },
  { name: "Cloudflare", iconKey: "cloudflare" },
  { name: "GitHub", iconKey: "github" },
  { name: "PyQt6", iconKey: "pyqt6" },
  { name: "NestJS", iconKey: "nestjs" },
  { name: "Django", iconKey: "django" },
  { name: "Vite", iconKey: "vite" },
  { name: "Google Gemini API", iconKey: "gemini" },
  { name: "MSG91", iconKey: "msg91" },
  { name: "Ollama", iconKey: "ollama" },
  { name: "n8n Automation", iconKey: "n8n" },
];

const STRAND_B: HelixTechItem[] = [
  { name: "JavaScript", iconKey: "javascript" },
  { name: "React.js", iconKey: "react" },
  { name: "HTML5", iconKey: "html5" },
  { name: "CSS3", iconKey: "css3" },
  { name: "PostgreSQL", iconKey: "postgresql" },
  { name: "JWT Auth", iconKey: "jwt" },
  { name: "Cloudinary", iconKey: "cloudinary" },
  { name: "Contabo VPS", iconKey: "contabo" },
  { name: "Ubuntu", iconKey: "ubuntu" },
  { name: "PM2", iconKey: "pm2" },
  { name: "Netlify", iconKey: "netlify" },
  { name: "Git", iconKey: "git" },
  { name: "Python", iconKey: "python" },
  { name: "Express.js", iconKey: "express" },
  { name: "FastAPI", iconKey: "fastapi" },
  { name: "Supabase", iconKey: "supabase" },
  { name: "Framer Motion", iconKey: "framer" },
  { name: "GoKwik", iconKey: "gokwik" },
  { name: "NVIDIA NIM", iconKey: "nvidia" },
  { name: "Blockchain", iconKey: "blockchain" },
];

const TOTAL_COLS = 40;
const ORBIT_DURATION_SEC = 10;
const COLS_PER_WAVE = 10; // Exact divisor of TOTAL_COLS (40) and harmonically locked to 60s marquee
const STEP_DELAY_SEC = ORBIT_DURATION_SEC / COLS_PER_WAVE; // 1.0s

export function StackBento() {
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  const columns = useMemo(() => {
    const singleSet = Array.from({ length: TOTAL_COLS }, (_, idx) => {
      const isStrandA = idx % 2 === 0;
      const item = isStrandA ? STRAND_A[idx / 2] : STRAND_B[(idx - 1) / 2];
      const delay = isStrandA
        ? -(idx * STEP_DELAY_SEC)
        : -(idx * STEP_DELAY_SEC + ORBIT_DURATION_SEC / 2);

      return {
        idx,
        isStrandA,
        item,
        delay,
      };
    });
    return [...singleSet, ...singleSet];
  }, []);

  return (
    <section
      id="stack"
      aria-label="Technical Stack"
      className="relative w-full scroll-mt-24 py-6 sm:py-10"
    >
      {/* Boxless, headingless 3D DNA logo stream full-bleed across the screen */}
      <div className="dna-track relative w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-40 w-8 bg-gradient-to-r from-[var(--bg-obsidian)] to-transparent sm:w-16"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-40 w-8 bg-gradient-to-l from-[var(--bg-obsidian)] to-transparent sm:w-16"
        />

        <div className="animate-dna-marquee flex h-[330px] w-max items-center sm:h-[460px]">
          {columns.map((col, loopIdx) => (
            <div
              key={`${col.idx}-${loopIdx}`}
              className="relative flex h-full w-[76px] shrink-0 items-center justify-center sm:w-[98px]"
            >
              <button
                type="button"
                title={col.item.name}
                aria-label={col.item.name}
                onMouseEnter={() => setHoveredName(col.item.name)}
                onMouseLeave={() => setHoveredName(null)}
                onFocus={() => setHoveredName(col.item.name)}
                onBlur={() => setHoveredName(null)}
                onClick={() => setHoveredName(col.item.name)}
                style={{ animationDelay: `${col.delay}s` }}
                className={`animate-dna-helix-3d absolute top-1/2 left-1/2 -mt-8 -ml-8 flex h-16 w-16 items-center justify-center transition-colors hover:text-[#dc2626] focus:text-[#dc2626] focus:outline-none sm:-mt-10 sm:-ml-10 sm:h-20 sm:w-20 ${
                  col.isStrandA
                    ? "text-zinc-950 dark:text-zinc-100"
                    : "text-zinc-700 dark:text-zinc-300"
                }`}
              >
                <TechLogoIcon iconKey={col.item.iconKey} className="h-12 w-12 sm:h-16 sm:w-16" />
              </button>
            </div>
          ))}
        </div>

        {/* Subtle label appears only when hovering/tapping a logo */}
        <div className="pointer-events-none flex h-5 items-center justify-center">
          {hoveredName && (
            <span className="font-mono text-[11px] tracking-wider text-zinc-600 dark:text-zinc-400">
              {hoveredName}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
