"use client";

import { useMemo, useState } from "react";
import { TechLogoIcon } from "@/components/TechLogos";

interface HelixTechItem {
  name: string;
  iconKey: string;
}

// 40 technologies arranged as 20 paired columns (period = 10 -> seamless 3D helix loop)
const HELIX_ITEMS: HelixTechItem[] = [
  // Strand A (20)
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

  // Strand B (20)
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

const PAIR_COUNT = 20;
const ORBIT_DURATION_SEC = 9.6;
const ITEMS_PER_WAVE = 10; // Exact divisor of PAIR_COUNT for seamless loop
const STEP_DELAY_SEC = ORBIT_DURATION_SEC / ITEMS_PER_WAVE; // 0.96s

export function StackBento() {
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  const columns = useMemo(() => {
    const singleSet = Array.from({ length: PAIR_COUNT }, (_, idx) => ({
      idx,
      a: HELIX_ITEMS[idx],
      b: HELIX_ITEMS[idx + PAIR_COUNT],
      delayA: -(idx * STEP_DELAY_SEC),
      delayB: -((idx + 0.5) * STEP_DELAY_SEC + ORBIT_DURATION_SEC / 2),
    }));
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
          className="pointer-events-none absolute inset-y-0 left-0 z-40 w-8 bg-gradient-to-r from-[#09090b] to-transparent sm:w-16"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-40 w-8 bg-gradient-to-l from-[#09090b] to-transparent sm:w-16"
        />

        <div className="animate-dna-marquee flex h-[300px] w-max items-center sm:h-[410px]">
          {columns.map((col, loopIdx) => (
            <div
              key={`${col.idx}-${loopIdx}`}
              className="relative flex h-full w-[144px] shrink-0 items-center sm:w-[184px]"
            >
              {/* Strand A Bare 3D Logo (Shared center -> crosses Strand B in true DNA helix) */}
              <button
                type="button"
                title={col.a.name}
                aria-label={col.a.name}
                onMouseEnter={() => setHoveredName(col.a.name)}
                onMouseLeave={() => setHoveredName(null)}
                onFocus={() => setHoveredName(col.a.name)}
                onBlur={() => setHoveredName(null)}
                onClick={() => setHoveredName(col.a.name)}
                style={{ animationDelay: `${col.delayA}s` }}
                className="animate-dna-helix-3d absolute top-1/2 left-[25%] -mt-8 -ml-8 flex h-16 w-16 items-center justify-center text-zinc-100 transition-colors hover:text-[#dc2626] focus:text-[#dc2626] focus:outline-none sm:-mt-10 sm:-ml-10 sm:h-20 sm:w-20"
              >
                <TechLogoIcon iconKey={col.a.iconKey} className="h-12 w-12 sm:h-16 sm:w-16" />
              </button>

              {/* Strand B Bare 3D Logo (180° Counter-Phase crossing Strand A) */}
              <button
                type="button"
                title={col.b.name}
                aria-label={col.b.name}
                onMouseEnter={() => setHoveredName(col.b.name)}
                onMouseLeave={() => setHoveredName(null)}
                onFocus={() => setHoveredName(col.b.name)}
                onBlur={() => setHoveredName(null)}
                onClick={() => setHoveredName(col.b.name)}
                style={{ animationDelay: `${col.delayB}s` }}
                className="animate-dna-helix-3d absolute top-1/2 left-[75%] -mt-8 -ml-8 flex h-16 w-16 items-center justify-center text-zinc-300 transition-colors hover:text-[#dc2626] focus:text-[#dc2626] focus:outline-none sm:-mt-10 sm:-ml-10 sm:h-20 sm:w-20"
              >
                <TechLogoIcon iconKey={col.b.iconKey} className="h-12 w-12 sm:h-16 sm:w-16" />
              </button>
            </div>
          ))}
        </div>

        {/* Subtle label appears only when hovering/tapping a logo */}
        <div className="pointer-events-none flex h-5 items-center justify-center">
          {hoveredName && (
            <span className="font-mono text-[11px] tracking-wider text-zinc-400">
              {hoveredName}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
