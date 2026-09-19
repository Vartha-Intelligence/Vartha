"use client";

// ScrollExpandMedia (21st.dev), lean Vartha version.
// v2 changes: no framer-motion (CSS transitions instead), video or custom `media` only
// (image and YouTube branches removed), stronger dim at the start so the title reads.
// Kept from v1: media slot, titleLead/titleTail, keyboard support, reduced motion,
// skip button, "scrollexpand:expand" and "resetSection" window events.
// v3: slower open, and fires "scrollexpand:expanded" / "scrollexpand:collapsed" for SmoothScroll.
// Use it once, as the first section of the page. It holds page scroll until expanded.

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";

// How fast the hero opens. Lower = more scrolling needed (v1 was 0.0009 / 0.005 / 0.008 / 0.2).
const SPEED = { wheel: 0.0018, touch: 0.009, touchBack: 0.012, key: 0.25 };
// Once a scroll/swipe stops mid-way, finish the motion for the user instead of
// leaving the hero half-open: below this progress it eases back closed, at or
// above it eases open the rest of the way.
const AUTO_FINISH_THRESHOLD = 0.3;
const AUTO_FINISH_DEBOUNCE_MS = 120;
const AUTO_FINISH_DURATION_MS = 350;
// A flick faster than this (px/ms of finger travel) opens the hero immediately on touchend.
const FLICK_VELOCITY = 0.5;

export interface ScrollExpandMediaProps {
  media?: ReactNode;
  mediaSrc?: string;
  posterSrc?: string;
  bgImageSrc: string;
  titleLead: ReactNode;
  titleTail: ReactNode;
  date?: string;
  scrollToExpand?: string;
  skipLabel?: string;
  textClassName?: string;
  children?: ReactNode;
}

export default function ScrollExpandMedia({
  media,
  mediaSrc,
  posterSrc,
  bgImageSrc,
  titleLead,
  titleTail,
  date,
  scrollToExpand,
  skipLabel,
  textClassName = "text-cream",
  children,
}: ScrollExpandMediaProps) {
  const [progress, setProgress] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [vw, setVw] = useState(0);
  const progressRef = useRef(0);
  const expandedRef = useRef(false);
  const touchY = useRef(0);
  const touchLastT = useRef(0);
  const touchVelocity = useRef(0); // px/ms of finger travel, +ve = opening direction
  const finishTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const easeRaf = useRef<number | null>(null);

  useEffect(() => {
    const cancelEase = () => {
      if (easeRaf.current != null) cancelAnimationFrame(easeRaf.current);
      easeRaf.current = null;
    };
    const cancelFinish = () => {
      if (finishTimer.current != null) clearTimeout(finishTimer.current);
      finishTimer.current = null;
      cancelEase();
    };
    const set = (next: number) => {
      const p = Math.min(Math.max(next, 0), 1);
      progressRef.current = p;
      setProgress(p);
      if (p >= 1 && !expandedRef.current) {
        expandedRef.current = true;
        setExpanded(true);
        window.dispatchEvent(new Event("scrollexpand:expanded"));
      }
    };
    const collapse = (to = 0.98) => {
      // stay just below 1, otherwise set() would re-open the hero straight away
      cancelFinish();
      if (expandedRef.current) window.dispatchEvent(new Event("scrollexpand:collapsed"));
      expandedRef.current = false;
      setExpanded(false);
      set(Math.min(to, 0.98));
    };
    // Ease progress the rest of the way once the user stops mid-gesture, so one
    // real flick opens (or abandons) the hero instead of leaving it half-open.
    const easeTo = (target: number) => {
      cancelEase();
      const start = progressRef.current;
      const startTime = performance.now();
      const step = (now: number) => {
        const t = Math.min((now - startTime) / AUTO_FINISH_DURATION_MS, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        set(start + (target - start) * eased);
        easeRaf.current = t < 1 ? requestAnimationFrame(step) : null;
      };
      easeRaf.current = requestAnimationFrame(step);
    };
    const armFinish = () => {
      if (finishTimer.current != null) clearTimeout(finishTimer.current);
      finishTimer.current = setTimeout(() => {
        finishTimer.current = null;
        if (expandedRef.current || progressRef.current <= 0) return;
        easeTo(progressRef.current >= AUTO_FINISH_THRESHOLD ? 1 : 0);
      }, AUTO_FINISH_DEBOUNCE_MS);
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) set(1);

    const atTop = () => window.scrollY <= 5;
    const wheel = (e: WheelEvent) => {
      if (expandedRef.current) {
        if (e.deltaY < 0 && atTop()) {
          e.preventDefault();
          collapse();
        }
        return;
      }
      e.preventDefault();
      cancelEase();
      const delta = Math.max(-120, Math.min(120, e.deltaY));
      set(progressRef.current + delta * SPEED.wheel);
      armFinish();
    };
    const touchStart = (e: TouchEvent) => {
      if (!e.touches.length) return;
      cancelFinish();
      touchY.current = e.touches[0].clientY;
      touchLastT.current = e.timeStamp;
      touchVelocity.current = 0;
    };
    const touchMove = (e: TouchEvent) => {
      if (!touchY.current || !e.touches.length) return;
      const y = e.touches[0].clientY;
      const dy = touchY.current - y;
      if (expandedRef.current) {
        if (dy < -20 && atTop()) {
          e.preventDefault();
          collapse();
        }
        return;
      }
      e.preventDefault();
      const dt = e.timeStamp - touchLastT.current;
      if (dt > 0) touchVelocity.current = dy / dt;
      set(progressRef.current + dy * (dy < 0 ? SPEED.touchBack : SPEED.touch));
      touchY.current = y;
      touchLastT.current = e.timeStamp;
    };
    const touchEnd = () => {
      touchY.current = 0;
      if (!expandedRef.current && progressRef.current > 0) {
        if (touchVelocity.current > FLICK_VELOCITY) set(1);
        else armFinish();
      }
      touchVelocity.current = 0;
    };
    const key = (e: KeyboardEvent) => {
      if (/^(INPUT|TEXTAREA|SELECT)$/.test((e.target as HTMLElement)?.tagName ?? "")) return;
      const fwd = ["ArrowDown", "PageDown", " "].includes(e.key);
      const back = ["ArrowUp", "PageUp"].includes(e.key);
      if (!expandedRef.current && (fwd || back)) {
        e.preventDefault();
        cancelFinish();
        set(progressRef.current + (fwd ? SPEED.key : -SPEED.key));
      } else if (expandedRef.current && back && atTop()) {
        e.preventDefault();
        collapse(0.8);
      }
    };
    const scroll = () => {
      if (!expandedRef.current) window.scrollTo(0, 0);
    };
    const expand = () => set(1);
    const reset = () => {
      if (!reduce) collapse(0);
    };
    const resize = () => {
      setMobile(window.innerWidth < 768);
      setVw(window.innerWidth);
    };
    resize();

    const opts = { passive: false } as const;
    const pairs: [Window, string, EventListener, AddEventListenerOptions?][] = [
      [window, "wheel", wheel as EventListener, opts],
      [window, "touchstart", touchStart as EventListener, opts],
      [window, "touchmove", touchMove as EventListener, opts],
      [window, "touchend", touchEnd],
      [window, "keydown", key as EventListener],
      [window, "scroll", scroll],
      [window, "resize", resize],
      [window, "scrollexpand:expand", expand],
      [window, "resetSection", reset],
    ];
    pairs.forEach(([t, n, f, o]) => t.addEventListener(n, f, o));
    return () => {
      pairs.forEach(([t, n, f]) => t.removeEventListener(n, f));
      cancelFinish();
    };
  }, []);

  // 16:9 on phones (a portrait frame cropped a wide demo to a vertical slice).
  const wideW = Math.max(280, vw * 0.92);
  const w = mobile ? 280 + progress * (wideW - 280) : 300 + progress * 1250;
  const h = mobile ? Math.round(w * (9 / 16)) : 400 + progress * 400;
  const shift = progress * (mobile ? 180 : 150);
  const fade = "transition-opacity duration-700";

  return (
    <div className="overflow-x-hidden">
      <section className="relative flex min-h-[100svh] flex-col items-center">
        <div className="absolute inset-0 z-0" style={{ opacity: 1 - progress }}>
          <Image src={bgImageSrc} alt="" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="container relative z-10 mx-auto flex flex-col items-center">
          <div className="relative flex h-[100svh] w-full flex-col items-center justify-center">
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl"
              style={{ width: w, height: h, maxWidth: "95vw", maxHeight: "85vh", boxShadow: "0 0 50px rgba(0,0,0,.35)" }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-2xl">
                {media ?? (
                  <video
                    src={mediaSrc}
                    poster={posterSrc}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  />
                )}
                {/* dim at the start so the title reads over the media, gone when expanded */}
                <div className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: 0.6 * (1 - progress) }} />
              </div>
              <div className={`relative z-10 mt-4 flex flex-col items-center text-center ${textClassName}`}>
                {date && <p className="text-2xl" style={{ transform: `translateX(-${shift}vw)` }}>{date}</p>}
                {scrollToExpand && (
                  <p className="font-medium opacity-70" style={{ transform: `translateX(${shift}vw)` }}>{scrollToExpand}</p>
                )}
              </div>
            </div>

            <h1 className={`relative z-10 flex flex-col items-center gap-4 px-6 text-center text-[clamp(2rem,9vw,3rem)] leading-none tracking-tight md:text-7xl lg:text-8xl ${textClassName}`}>
              <span className="block" style={{ transform: `translateX(-${shift}vw)` }}>{titleLead}</span>
              <span className="block" style={{ transform: `translateX(${shift}vw)` }}>{titleTail}</span>
            </h1>

            {skipLabel && !expanded && (
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("scrollexpand:expand"))}
                className={`absolute bottom-6 left-1/2 z-20 flex min-h-11 -translate-x-1/2 items-center rounded-full border border-white/20 bg-black/30 px-4 text-sm backdrop-blur touch-manipulation ${textClassName}`}
              >
                {skipLabel}
              </button>
            )}
          </div>

          <div className={`w-full px-6 py-6 md:px-16 lg:py-16 ${fade}`} style={{ opacity: expanded ? 1 : 0 }}>
            {children}
          </div>
        </div>
      </section>
    </div>
  );
}

export { ScrollExpandMedia };
