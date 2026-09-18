"use client";

import { useEffect, useState } from "react";

/**
 * True on phones and tablets: no hover, or a narrow screen.
 * Returns false during SSR and the first paint, so markup matches on the server.
 */
export function useCoarse(maxWidth = 767) {
  const [coarse, setCoarse] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(`(hover: none), (max-width: ${maxWidth}px)`);
    const update = () => setCoarse(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [maxWidth]);
  return coarse;
}
