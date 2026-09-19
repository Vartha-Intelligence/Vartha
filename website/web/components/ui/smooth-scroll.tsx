"use client";

// Slower, eased page scrolling (Lenis). No snap: proximity snap was fighting the
// user's own scroll/momentum near the sticky <Hold> sections and #fix-it (whose edges
// move as the sticky child scrolls into place), which read as the page shaking.
// The scroll-expand hero owns the wheel until it opens, so Lenis waits for it.

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1, // lower = heavier, slower glide
      wheelMultiplier: 0.9, // lower = less distance per wheel notch
      touchMultiplier: 1,
      syncTouch: false, // phones keep native touch scrolling
    });
    lenis.stop(); // hero is still closed

    const opened = () => lenis.start();
    const closed = () => {
      lenis.scrollTo(0, { immediate: true, force: true });
      lenis.stop();
    };
    const goto = (e: Event) => {
      window.dispatchEvent(new Event("scrollexpand:expand")); // opens the hero if needed
      lenis.start();
      // sections carry scroll-margin-top for the fixed nav, which Lenis respects
      lenis.scrollTo((e as CustomEvent<string>).detail, { duration: 1.6 });
    };
    window.addEventListener("scrollexpand:expanded", opened);
    window.addEventListener("scrollexpand:collapsed", closed);
    window.addEventListener("vartha:goto", goto);
    return () => {
      window.removeEventListener("scrollexpand:expanded", opened);
      window.removeEventListener("scrollexpand:collapsed", closed);
      window.removeEventListener("vartha:goto", goto);
      lenis.destroy();
    };
  }, []);

  return null;
}
