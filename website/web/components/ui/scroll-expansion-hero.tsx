"use client";

// ScrollExpandMedia (from 21st.dev), adapted for Vartha.
// Changes from the original, all backwards compatible:
//   1. `media` slot: pass any ReactNode (e.g. the live dashboard preview) instead of
//      a video/image. `mediaSrc` is optional when `media` is given.
//   2. `titleLead` / `titleTail`: ReactNode overrides for the two sliding title
//      halves, so an italic brass accent word is possible.
//   3. Text colour is a prop (`textClassName`), no more hardcoded text-blue-200.
//   4. Keyboard support: ArrowDown / PageDown / Space expand, ArrowUp / PageUp
//      collapse. The original trapped keyboard users at the top of the page.
//   5. prefers-reduced-motion: starts fully expanded, no scroll hijack.
//   6. Optional `skipLabel` button that jumps straight to the expanded state.
//   7. `scrollProgress` is mirrored in a ref so listeners are not re-bound every tick.
//   8. Listens for window events: "scrollexpand:expand" (jump to expanded, use it
//      before following a nav anchor) and "resetSection" (the original demo fired
//      this but nothing listened).

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export interface ScrollExpandMediaProps {
  mediaType?: "video" | "image";
  mediaSrc?: string;
  posterSrc?: string;
  media?: ReactNode;
  bgImageSrc: string;
  title?: string;
  titleLead?: ReactNode;
  titleTail?: ReactNode;
  date?: string;
  scrollToExpand?: string;
  skipLabel?: string;
  textBlend?: boolean;
  textClassName?: string;
  children?: ReactNode;
}

const ScrollExpandMedia = ({
  mediaType = "video",
  mediaSrc = "",
  posterSrc,
  media,
  bgImageSrc,
  title,
  titleLead,
  titleTail,
  date,
  scrollToExpand,
  skipLabel,
  textBlend,
  textClassName = "text-[#F3F1EC]",
  children,
}: ScrollExpandMediaProps) => {
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showContent, setShowContent] = useState<boolean>(false);
  const [mediaFullyExpanded, setMediaFullyExpanded] = useState<boolean>(false);
  const [isMobileState, setIsMobileState] = useState<boolean>(false);

  const progressRef = useRef(0);
  const expandedRef = useRef(false);
  const touchStartRef = useRef(0);

  const applyProgress = (next: number) => {
    const clamped = Math.min(Math.max(next, 0), 1);
    progressRef.current = clamped;
    setScrollProgress(clamped);
    if (clamped >= 1) {
      expandedRef.current = true;
      setMediaFullyExpanded(true);
      setShowContent(true);
    } else if (clamped < 0.75) {
      setShowContent(false);
    }
  };

  const collapse = () => {
    expandedRef.current = false;
    setMediaFullyExpanded(false);
  };

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      applyProgress(1);
    } else {
      progressRef.current = 0;
      expandedRef.current = false;
      setScrollProgress(0);
      setShowContent(false);
      setMediaFullyExpanded(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mediaType]);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (expandedRef.current && e.deltaY < 0 && window.scrollY <= 5) {
        collapse();
        e.preventDefault();
      } else if (!expandedRef.current) {
        e.preventDefault();
        applyProgress(progressRef.current + e.deltaY * 0.0009);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartRef.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!touchStartRef.current) return;
      const touchY = e.touches[0].clientY;
      const deltaY = touchStartRef.current - touchY;

      if (expandedRef.current && deltaY < -20 && window.scrollY <= 5) {
        collapse();
        e.preventDefault();
      } else if (!expandedRef.current) {
        e.preventDefault();
        const factor = deltaY < 0 ? 0.008 : 0.005;
        applyProgress(progressRef.current + deltaY * factor);
        touchStartRef.current = touchY;
      }
    };

    const handleTouchEnd = () => {
      touchStartRef.current = 0;
    };

    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      const forward = ["ArrowDown", "PageDown", " ", "Spacebar"].includes(e.key);
      const back = ["ArrowUp", "PageUp"].includes(e.key);
      if (!expandedRef.current && (forward || back)) {
        e.preventDefault();
        applyProgress(progressRef.current + (forward ? 0.2 : -0.2));
      } else if (expandedRef.current && back && window.scrollY <= 5) {
        e.preventDefault();
        collapse();
        applyProgress(0.8);
      }
    };

    const handleScroll = () => {
      if (!expandedRef.current) window.scrollTo(0, 0);
    };

    // Nav links can't scroll while the hero is locked. Dispatch
    // window.dispatchEvent(new Event("scrollexpand:expand")) before scrolling to an anchor.
    const handleExpandRequest = () => applyProgress(1);
    const handleReset = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      collapse();
      applyProgress(0);
    };

    window.addEventListener("scrollexpand:expand", handleExpandRequest);
    window.addEventListener("resetSection", handleReset);
    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("touchstart", handleTouchStart, { passive: false });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("touchend", handleTouchEnd);
    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("scrollexpand:expand", handleExpandRequest);
      window.removeEventListener("resetSection", handleReset);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("keydown", handleKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const checkIfMobile = () => setIsMobileState(window.innerWidth < 768);
    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);
    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  const mediaWidth = 300 + scrollProgress * (isMobileState ? 650 : 1250);
  const mediaHeight = 400 + scrollProgress * (isMobileState ? 200 : 400);
  const textTranslateX = scrollProgress * (isMobileState ? 180 : 150);

  const firstWord = titleLead ?? (title ? title.split(" ")[0] : "");
  const restOfTitle = titleTail ?? (title ? title.split(" ").slice(1).join(" ") : "");

  const youtubeSrc = mediaSrc.includes("embed")
    ? mediaSrc +
      (mediaSrc.includes("?") ? "&" : "?") +
      "autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1"
    : mediaSrc.replace("watch?v=", "embed/") +
      "?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1&playlist=" +
      mediaSrc.split("v=")[1];

  const renderMedia = () => {
    if (media) {
      return (
        <div className="relative h-full w-full overflow-hidden rounded-2xl">
          {media}
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-2xl bg-black"
            initial={{ opacity: 0.5 }}
            animate={{ opacity: Math.max(0, 0.45 - scrollProgress * 0.45) }}
            transition={{ duration: 0.2 }}
          />
        </div>
      );
    }
    if (mediaType === "video") {
      return (
        <div className="pointer-events-none relative h-full w-full">
          {mediaSrc.includes("youtube.com") ? (
            <iframe
              width="100%"
              height="100%"
              src={youtubeSrc}
              className="h-full w-full rounded-xl"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              src={mediaSrc}
              poster={posterSrc}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="h-full w-full rounded-xl object-cover"
              controls={false}
              disablePictureInPicture
              disableRemotePlayback
            />
          )}
          <motion.div
            className="absolute inset-0 rounded-xl bg-black/30"
            initial={{ opacity: 0.7 }}
            animate={{ opacity: 0.5 - scrollProgress * 0.3 }}
            transition={{ duration: 0.2 }}
          />
        </div>
      );
    }
    return (
      <div className="relative h-full w-full">
        <Image
          src={mediaSrc}
          alt={title || "Media content"}
          width={1280}
          height={720}
          className="h-full w-full rounded-xl object-cover"
        />
        <motion.div
          className="absolute inset-0 rounded-xl bg-black/50"
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 0.7 - scrollProgress * 0.3 }}
          transition={{ duration: 0.2 }}
        />
      </div>
    );
  };

  return (
    <div className="overflow-x-hidden transition-colors duration-700 ease-in-out">
      <section className="relative flex min-h-[100dvh] flex-col items-center justify-start">
        <div className="relative flex min-h-[100dvh] w-full flex-col items-center">
          <motion.div
            className="absolute inset-0 z-0 h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 - scrollProgress }}
            transition={{ duration: 0.1 }}
          >
            <Image
              src={bgImageSrc}
              alt=""
              width={1920}
              height={1080}
              className="h-screen w-screen"
              style={{ objectFit: "cover", objectPosition: "center" }}
              priority
            />
            <div className="absolute inset-0 bg-black/30" />
          </motion.div>

          <div className="container relative z-10 mx-auto flex flex-col items-center justify-start">
            <div className="relative flex h-[100dvh] w-full flex-col items-center justify-center">
              <div
                className="absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 rounded-2xl transition-none"
                style={{
                  width: `${mediaWidth}px`,
                  height: `${mediaHeight}px`,
                  maxWidth: "95vw",
                  maxHeight: "85vh",
                  boxShadow: "0px 0px 50px rgba(0, 0, 0, 0.3)",
                }}
              >
                {renderMedia()}

                <div className="relative z-10 mt-4 flex flex-col items-center text-center transition-none">
                  {date && (
                    <p
                      className={`text-2xl ${textClassName}`}
                      style={{ transform: `translateX(-${textTranslateX}vw)` }}
                    >
                      {date}
                    </p>
                  )}
                  {scrollToExpand && (
                    <p
                      className={`text-center font-medium opacity-70 ${textClassName}`}
                      style={{ transform: `translateX(${textTranslateX}vw)` }}
                    >
                      {scrollToExpand}
                    </p>
                  )}
                </div>
              </div>

              <h1
                className={`relative z-10 flex w-full flex-col items-center justify-center gap-3 px-4 text-center text-[1.75rem] font-normal leading-none tracking-tight transition-none sm:text-5xl md:text-7xl lg:text-8xl ${textClassName} ${
                  textBlend ? "mix-blend-difference" : "mix-blend-normal"
                }`}
              >
                <motion.span
                  className="block transition-none"
                  style={{ transform: `translateX(-${textTranslateX}vw)` }}
                >
                  {firstWord}
                </motion.span>
                <motion.span
                  className="block text-center transition-none"
                  style={{ transform: `translateX(${textTranslateX}vw)` }}
                >
                  {restOfTitle}
                </motion.span>
              </h1>

              {skipLabel && !mediaFullyExpanded && (
                <button
                  type="button"
                  onClick={() => applyProgress(1)}
                  className={`absolute bottom-6 left-1/2 z-20 -translate-x-1/2 rounded-full border border-white/20 bg-black/30 px-4 py-2 text-sm backdrop-blur ${textClassName}`}
                >
                  {skipLabel}
                </button>
              )}
            </div>

            <motion.section
              className="flex w-full flex-col px-8 py-10 md:px-16 lg:py-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: showContent ? 1 : 0 }}
              transition={{ duration: 0.7 }}
            >
              {children}
            </motion.section>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ScrollExpandMedia;
export { ScrollExpandMedia };
