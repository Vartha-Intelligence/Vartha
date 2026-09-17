"use client";

import { useEffect, useRef } from "react";
import { useInView } from "@/lib/use-in-view";

/**
 * Muted looping product demo. Pass the file stem, e.g. "/media/vartha-demo-dashboard".
 * Expects <stem>.webm/.mp4, <stem>-720p.webm/.mp4 and <stem>-poster.webp.
 * Plays only while on screen; reduced motion keeps the poster.
 */
export function DemoVideo({ stem, label, className = "" }: { stem: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { threshold: 0.25 });

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (inView && !reduce) video.play().catch(() => {});
    else video.pause();
  }, [inView]);

  const small = "(max-width: 767px)";
  return (
    <video
      ref={ref}
      poster={`${stem}-poster.webp`}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      className={`block h-full w-full object-cover ${className}`}
    >
      <source src={`${stem}-720p.webm`} type="video/webm" media={small} />
      <source src={`${stem}-720p.mp4`} type="video/mp4" media={small} />
      <source src={`${stem}.webm`} type="video/webm" />
      <source src={`${stem}.mp4`} type="video/mp4" />
    </video>
  );
}
