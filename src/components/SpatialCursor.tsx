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
      return Boolean(target.closest("a, button, [role='button'], label, summary"));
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

      isHovering = isInteractiveTarget(event.target);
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
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      dotX += (targetX - dotX) * 0.45;
      dotY += (targetY - dotY) * 0.45;

      velocityBoost *= 0.86;

      const targetRingScale = isPressed
        ? 0.65
        : isHovering
          ? 1.65
          : 1 + velocityBoost;

      const targetDotScale = isPressed ? 0.6 : isHovering ? 0.55 : 1;

      currentRingScale += (targetRingScale - currentRingScale) * 0.2;
      currentDotScale += (targetDotScale - currentDotScale) * 0.28;

      const opacity = isVisible ? "1" : "0";
      ring.style.opacity = opacity;
      dot.style.opacity = opacity;

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${currentRingScale.toFixed(3)})`;
      dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%) scale(${currentDotScale.toFixed(3)})`;

      if (isHovering && !isPressed) {
        ring.style.borderColor = "rgba(232, 85, 39, 0.85)";
        ring.style.backgroundColor = "rgba(232, 85, 39, 0.08)";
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
        className="pointer-events-none fixed top-0 left-0 z-[9998] h-8 w-8 rounded-full border border-white/55 bg-white/[0.04] opacity-0 backdrop-blur-[1px] transition-[border-color,background-color] duration-150 will-change-transform"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-2 w-2 rounded-full bg-[#e85527] opacity-0 will-change-transform"
      />
    </>
  );
}
