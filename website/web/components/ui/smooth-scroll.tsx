"use client";

// Slower, eased page scrolling (Lenis) plus gentle "stop points":
// when you stop scrolling near the top of any <section id>, the page settles onto it.
// The scroll-expand hero owns the wheel until it opens, so Lenis waits for it.

import { useEffect } from "react";
import Lenis from "lenis";
import Snap from "lenis/snap";
import "lenis/dist/lenis.css";

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.07, // lower = heavier, slower glide
      wheelMultiplier: 0.65, // lower = less distance per wheel notch
      touchMultiplier: 1,
    });
    lenis.stop(); // hero is still closed

    const snap = new Snap(lenis, {
      type: "proximity",
      distanceThreshold: "25%", // settle when within a quarter screen of a section top
      debounce: 400,
      duration: 1.2,
    });
    // Snap to each anchored section. Sections inside <Hold> snap via the Hold wrapper,
    // so Lenis never has to measure through a sticky parent.
    const offs = Array.from(document.querySelectorAll<HTMLElement>("main section[id]")).map((el) =>
      snap.addElement(el.closest<HTMLElement>("[data-hold]") ?? el, { align: ["start"] }),
    );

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
      offs.forEach((off) => off());
      snap.destroy();
      lenis.destroy();
    };
  }, []);

  return null;
}
