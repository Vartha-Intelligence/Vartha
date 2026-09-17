"use client";

import { useRef, type ComponentPropsWithoutRef } from "react";
import { useInView } from "@/lib/use-in-view";

/** Fades and lifts its children in once they scroll into view. Styles live in globals.css ([data-reveal]). */
export function Reveal({
  children,
  className = "",
  delay = 0,
  ...rest
}: ComponentPropsWithoutRef<"div"> & { delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, threshold: 0.15 });
  return (
    <div
      ref={ref}
      data-reveal
      data-inview={inView}
      className={className}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </div>
  );
}
