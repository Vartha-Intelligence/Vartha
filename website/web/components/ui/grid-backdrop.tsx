"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { useCoarse } from "@/lib/use-coarse";

/**
 * Page-wide hairline grid that lights up around the cursor, plus two crosshair
 * lines that glide between grid lines. Works everywhere on the page, including
 * empty space outside cards. Mouse/trackpad only; styles in globals.css (.grid-backdrop).
 */
export function GridBackdrop({ cell = 72, radius = 240 }: { cell?: number; radius?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const coarse = useCoarse();

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    const paint = () => {
      raf = 0;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      el.style.setProperty("--sx", `${Math.round(x / cell) * cell}px`);
      el.style.setProperty("--sy", `${Math.round(y / cell) * cell}px`);
      el.style.setProperty("--on", "1");
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const hide = () => el.style.setProperty("--on", "0");
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, [cell]);

  if (coarse) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className="grid-backdrop"
      style={{ "--cell": `${cell}px`, "--r": `${radius}px` } as CSSProperties}
    >
      <i className="gb-h" />
      <i className="gb-v" />
    </div>
  );
}
