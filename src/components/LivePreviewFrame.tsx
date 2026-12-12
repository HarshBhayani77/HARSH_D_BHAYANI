"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, Globe } from "lucide-react";

interface LivePreviewFrameProps {
  url: string;
  title: string;
}

const VIRTUAL_WIDTH = 1280;
const VIRTUAL_HEIGHT = 800;

export function LivePreviewFrame({ url, title }: LivePreviewFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.4);
  const [loaded, setLoaded] = useState(false);

  const displayHost = url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / VIRTUAL_WIDTH);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${title} live site`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-950/12 bg-white shadow-[0_14px_32px_-16px_rgba(9,9,11,0.16)] transition-colors duration-200 hover:border-zinc-950/25 dark:border-white/12 dark:bg-zinc-950/90 dark:shadow-[0_16px_36px_-16px_rgba(0,0,0,0.85)] dark:hover:border-white/25"
    >
      {/* Minimal Browser Chrome */}
      <div className="flex items-center justify-between gap-2 border-b border-zinc-950/10 bg-zinc-950/[0.03] px-3 py-2 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="flex min-w-0 items-center gap-2">
          <div className="hidden items-center gap-1 sm:flex" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-zinc-950/20 dark:bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-zinc-950/20 dark:bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-zinc-950/20 dark:bg-white/20" />
          </div>
          <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-zinc-950/10 bg-zinc-950/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-zinc-700 dark:border-white/10 dark:bg-black/45 dark:text-zinc-300">
            <Globe className="h-2.5 w-2.5 shrink-0 text-[#dc2626]" />
            <span className="truncate">{displayHost}</span>
          </span>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-zinc-950/10 bg-zinc-950/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-zinc-700 transition-colors group-hover:border-zinc-950/25 group-hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:group-hover:border-white/25 dark:group-hover:text-white">
          Visit
          <ExternalLink className="h-2.5 w-2.5 text-[#dc2626]" />
        </span>
      </div>

      {/* Scaled 16:10 First-Section Viewport (Non-interactive preview; whole box links to live site) */}
      <div
        ref={containerRef}
        style={{ contain: "strict", clipPath: "inset(0)" }}
        className="relative isolate aspect-[16/10] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-950"
      >
        {!loaded && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-zinc-100/95 text-center dark:bg-zinc-950/90">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-950/15 border-t-[#b91c1c] dark:border-white/20" />
            <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
              Loading live {displayHost}...
            </span>
          </div>
        )}

        <iframe
          src={url}
          title={`${title} live homepage preview`}
          loading="lazy"
          scrolling="no"
          tabIndex={-1}
          sandbox="allow-scripts allow-same-origin"
          onLoad={() => setLoaded(true)}
          style={{
            width: `${VIRTUAL_WIDTH}px`,
            height: `${VIRTUAL_HEIGHT}px`,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
          className={`pointer-events-none absolute top-0 left-0 border-0 bg-white transition-opacity duration-300 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>
    </a>
  );
}
