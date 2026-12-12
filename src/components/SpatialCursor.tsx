"use client";

import { useEffect, useRef } from "react";

export function SpatialCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    document.documentElement.classList.add("has-spatial-cursor");

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let dotX = -100;
    let dotY = -100;
    let lastX = -100;
    let lastY = -100;
    let velocityBoost = 0;
    let currentRingScale = 1;
    let currentDotScale = 1;
    let isVisible = false;
    let isHovering = false;
    let isPressed = false;
    let rafId = 0;

    const isInteractiveTarget = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest(
          "a, button, [role='button'], label, summary, [data-cursor-hot='true']"
        )
      );
    };

    const isDraggingCanvas = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return Boolean(target.closest("[data-cursor-drag='true']"));
    };

    const handleMouseMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;

      if (!isVisible) {
        ringX = targetX;
        ringY = targetY;
        dotX = targetX;
        dotY = targetY;
        lastX = targetX;
        lastY = targetY;
        isVisible = true;
      }

      const dx = targetX - lastX;
      const dy = targetY - lastY;
      const speed = Math.hypot(dx, dy);
      velocityBoost = Math.min(0.45, Math.max(velocityBoost, speed * 0.014));
      lastX = targetX;
      lastY = targetY;

      isHovering = isInteractiveTarget(event.target) || isDraggingCanvas(event.target);
    };

    const handleMouseDown = () => {
      isPressed = true;
    };

    const handleMouseUp = () => {
      isPressed = false;
    };

    const handleMouseLeave = () => {
      isVisible = false;
      isPressed = false;
      isHovering = false;
    };

    const render = () => {
      ringX += (targetX - ringX) * 0.42;
      ringY += (targetY - ringY) * 0.42;
      dotX = targetX;
      dotY = targetY;

      velocityBoost *= 0.82;

      const targetRingScale = isPressed
        ? 0.65
        : isHovering
          ? 1.65
          : 1 + velocityBoost;

      const targetDotScale = isPressed ? 0.6 : isHovering ? 0.55 : 1;

      currentRingScale += (targetRingScale - currentRingScale) * 0.35;
      currentDotScale += (targetDotScale - currentDotScale) * 0.45;

      const opacity = isVisible ? "1" : "0";
      ring.style.opacity = opacity;
      dot.style.opacity = opacity;

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${currentRingScale.toFixed(3)})`;
      dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%) scale(${currentDotScale.toFixed(3)})`;

      if (isHovering && !isPressed) {
        ring.style.borderColor = "rgba(185, 28, 28, 0.85)";
        ring.style.backgroundColor = "rgba(185, 28, 28, 0.08)";
      } else if (document.documentElement.classList.contains("light")) {
        ring.style.borderColor = "rgba(24, 24, 27, 0.45)";
        ring.style.backgroundColor = "rgba(24, 24, 27, 0.04)";
      } else {
        ring.style.borderColor = "rgba(255, 255, 255, 0.55)";
        ring.style.backgroundColor = "rgba(255, 255, 255, 0.04)";
      }

      rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    rafId = window.requestAnimationFrame(render);

    return () => {
      document.documentElement.classList.remove("has-spatial-cursor");
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9998] h-8 w-8 rounded-full border border-zinc-900/45 bg-zinc-900/[0.04] opacity-0 will-change-transform dark:border-white/55 dark:bg-white/[0.04]"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-2 w-2 rounded-full bg-[#b91c1c] opacity-0 will-change-transform"
      />
    </>
  );
}
