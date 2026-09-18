"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { useInView } from "@/lib/use-in-view";
import { useCoarse } from "@/lib/use-coarse";

/**
 * Muted looping product demo. Pass the file stem, e.g. "/media/vartha-demo-dashboard".
 * Expects <stem>.webm/.mp4, <stem>-720p.webm/.mp4 and <stem>-poster.webp.
 * Plays only while on screen; reduced motion keeps the poster. If autoplay is
 * blocked (iOS Low Power Mode), a play button sits over the poster instead of
 * a dead frame.
 */
export function DemoVideo({ stem, label, className = "" }: { stem: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { threshold: 0.25 });
  const coarse = useCoarse();
  const [needsTap, setNeedsTap] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (inView && !reduce) {
      video
        .play()
        .then(() => setNeedsTap(false))
        .catch(() => setNeedsTap(true));
    } else {
      video.pause();
    }
  }, [inView]);

  const small = "(max-width: 767px)";
  return (
    <div className={`relative h-full w-full ${className}`}>
      <video
        ref={ref}
        poster={`${stem}-poster.webp`}
        muted
        loop
        playsInline
        preload={coarse ? "none" : "metadata"}
        aria-label={label}
        className="block h-full w-full object-cover"
      >
        <source src={`${stem}-720p.webm`} type="video/webm" media={small} />
        <source src={`${stem}-720p.mp4`} type="video/mp4" media={small} />
        <source src={`${stem}.webm`} type="video/webm" />
        <source src={`${stem}.mp4`} type="video/mp4" />
      </video>
      {needsTap && (
        <button
          type="button"
          onClick={() => ref.current?.play().then(() => setNeedsTap(false)).catch(() => {})}
          aria-label={`Play: ${label}`}
          className="absolute inset-0 flex touch-manipulation items-center justify-center bg-black/20"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cream/90 text-ink">
            <Play size={22} fill="currentColor" className="ml-0.5" />
          </span>
        </button>
      )}
    </div>
  );
}
