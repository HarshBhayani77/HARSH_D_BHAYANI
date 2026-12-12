export function HBLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-zinc-950 dark:text-[#FAFAFA] ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hb-red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </linearGradient>
      </defs>

      {/* H Left Pillar */}
      <rect x="8" y="13" width="7.5" height="38" rx="1.8" fill="currentColor" />

      {/* H Dark Red Crossbar Bridge */}
      <rect x="15.5" y="28.5" width="10" height="7" fill="url(#hb-red)" />

      {/* Shared Central Spine (H right pillar / B stem) */}
      <rect x="25.5" y="13" width="7.5" height="38" rx="1.8" fill="currentColor" />

      {/* B Upper Loop (outer bounds y=13..35.5, x=31..53.5) */}
      <path
        d="M31 16.5H41.5C46.8 16.5 50 19.6 50 24.25C50 28.9 46.8 32 41.5 32H31"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinejoin="round"
      />

      {/* B Lower Loop (outer bounds y=28.5..51, x=31..56) */}
      <path
        d="M31 32H43C48.8 32 52.5 35.4 52.5 39.75C52.5 44.1 48.8 47.5 43 47.5H31"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinejoin="round"
      />
    </svg>
  );
}
