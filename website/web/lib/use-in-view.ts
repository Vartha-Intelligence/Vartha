"use client";

import { useEffect, useState, type RefObject } from "react";

/** True while (or once, with `once`) the element is on screen. One shared observer helper for reveals and videos. */
export function useInView(
  ref: RefObject<Element | null>,
  { threshold = 0.2, once = false, rootMargin = "0px" } = {},
) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && once) io.disconnect();
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold, once, rootMargin]);

  return inView;
}
