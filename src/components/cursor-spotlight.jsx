"use client";

import { useEffect, useRef } from "react";

export default function CursorSpotlight({ children, className = "" }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || prefersReduced) return;

    let rafId = null;
    let targetX = 50;
    let targetY = 35;

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width) * 100;
      targetY = ((e.clientY - rect.top) / rect.height) * 100;

      if (rafId === null) {
        rafId = window.requestAnimationFrame(() => {
          el.style.setProperty("--spot-x", `${targetX.toFixed(2)}%`);
          el.style.setProperty("--spot-y", `${targetY.toFixed(2)}%`);
          rafId = null;
        });
      }
    };

    el.addEventListener("pointermove", handleMove, { passive: true });
    return () => {
      el.removeEventListener("pointermove", handleMove);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      style={{ "--spot-x": "65%", "--spot-y": "35%" }}
    >
      {/* Subtle architectural dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.32] dark:opacity-[0.22]"
        style={{
          backgroundImage:
            "radial-gradient(circle, currentColor 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 35%, transparent 100%)",
        }}
      />

      {/* Pointer-reactive spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(520px circle at var(--spot-x) var(--spot-y), color-mix(in srgb, var(--volt) 12%, transparent), transparent 70%)",
        }}
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
}
