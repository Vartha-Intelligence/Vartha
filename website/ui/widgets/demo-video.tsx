"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import type { VideoSources } from "@content";
import { useInView } from "@core";

/**
 * Muted looping product demo. Phones get the 720p files.
 * Plays only while on screen; reduced motion keeps the poster. If autoplay is
 * blocked (iOS Low Power Mode), a play button sits over the poster instead of
 * a dead frame.
 */
export function DemoVideo({ src, label, className = "" }: { src: VideoSources; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { threshold: 0.25 });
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
        poster={src.poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        className="block h-full w-full object-cover"
      >
        <source src={src.webmSmall} type="video/webm" media={small} />
        <source src={src.mp4Small} type="video/mp4" media={small} />
        <source src={src.webm} type="video/webm" />
        <source src={src.mp4} type="video/mp4" />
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
