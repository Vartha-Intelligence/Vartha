"use client";

// Cursor-follow statement section, adapted from the "Visual Designer" reference.
// Letters lean toward (or away from) the cursor and a small card trails it, swapping images as you move.
// Lean rewrite: no Tailwind CDN, one rAF loop, cached letter positions, off on touch and reduced motion.

import { useEffect, useRef, type ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { useCoarse } from "@/lib/use-coarse";

type CursorFollowHeroProps = {
  eyebrow?: string;
  text: string;
  images: string[];
  children?: ReactNode; // row under the big text (copy + buttons)
  cardWidth?: number;
  cardHeight?: number;
  swapEvery?: number; // px of cursor travel between image swaps
  pull?: boolean; // true: letters lean toward the cursor (reference behaviour); false: push away
  id?: string;
};

export function CursorFollowHero({
  eyebrow,
  text,
  images,
  children,
  cardWidth = 180,
  cardHeight = 240,
  swapEvery = 70,
  pull = true,
  id,
}: CursorFollowHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLSpanElement[]>([]);
  const coarse = useCoarse();

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    if (!section || !card) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const dir = pull ? 1 : -1;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const imgs = Array.from(card.querySelectorAll("img"));
    let centers: { x: number; y: number }[] = [];
    let raf = 0;
    let x = 0;
    let y = 0;
    let lastX = 0;
    let lastY = 0;
    let index = 0;
    let overButton = false;
    let hovering = false;

    const measure = () => {
      centers = lettersRef.current.map((l) => {
        const r = l.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      });
    };

    const paint = () => {
      raf = 0;
      card.style.transform = `translate3d(${x - cardWidth / 2}px, ${y - cardHeight / 2}px, 0)`;
      card.style.opacity = overButton ? "0" : "1";
      if (!calm) {
        lettersRef.current.forEach((l, i) => {
          const c = centers[i];
          if (!c) return;
          const dx = x - c.x;
          const dy = y - c.y;
          const d = Math.hypot(dx, dy);
          if (d < 160) {
            const push = (160 - d) / 9;
            const a = Math.atan2(dy, dx);
            l.style.transform = `translate(${dir * Math.cos(a) * push}px, ${dir * Math.sin(a) * push}px)`;
          } else if (l.style.transform) {
            l.style.transform = "";
          }
        });
      }
      if (Math.hypot(x - lastX, y - lastY) > swapEvery && imgs.length) {
        imgs[index].dataset.on = "false";
        index = (index + 1) % imgs.length;
        imgs[index].dataset.on = "true";
        lastX = x;
        lastY = y;
      }
    };

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      overButton = !!(e.target as HTMLElement).closest("a, button");
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const enter = (e: PointerEvent) => {
      hovering = true;
      measure();
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const leave = () => {
      hovering = false;
      card.style.opacity = "0";
      lettersRef.current.forEach((l) => (l.style.transform = ""));
    };
    // Re-measure letter positions on scroll, but only while the cursor is actually
    // over this section — otherwise every scroll on the whole page forces a layout
    // read here for no visual benefit.
    const onScroll = () => {
      if (hovering) measure();
    };

    section.addEventListener("pointerenter", enter);
    section.addEventListener("pointermove", move);
    section.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      section.removeEventListener("pointerenter", enter);
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, [cardWidth, cardHeight, swapEvery, pull]);

  // Split into phrases ("See it." / "Fix it.") that never break inside, and give
  // every letter a stable global index for the ref array.
  const phrases = (text.match(/[^.!?]+[.!?]?/g) ?? [text]).map((p) => p.trim()).filter(Boolean);
  const lines = phrases.map((p, i) => ({
    chars: [...p],
    start: phrases.slice(0, i).reduce((sum, q) => sum + [...q].length, 0),
  }));

  return (
    <section
      ref={sectionRef}
      id={id}
      className="cf-hero relative flex min-h-[90svh] items-center justify-center overflow-hidden px-6 py-16"
    >
      <Reveal className="pointer-events-none relative z-0 w-full min-w-0 max-w-5xl select-none text-center">
        {eyebrow && (
          <p className="mb-6 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-ash sm:text-xs sm:tracking-[0.3em]">{eyebrow}</p>
        )}
        <h2
          aria-label={text}
          className="flex flex-wrap justify-center font-sans text-[clamp(2.5rem,12.5vw,4rem)] font-semibold uppercase leading-[0.9] tracking-tighter text-cream md:text-[11vw] md:leading-[0.85]"
        >
          {lines.map(({ chars, start }, w) => (
            <span
              key={w}
              aria-hidden
              className={`mx-[0.12em] inline-flex whitespace-pre ${w === 1 ? "text-brass" : ""}`}
            >
              {chars.map((ch, c) => {
                const i = start + c;
                return (
                  <span
                    key={i}
                    ref={(el) => {
                      if (el) lettersRef.current[i] = el;
                    }}
                    className="cf-letter inline-block"
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
          ))}
        </h2>
        {/* touch screens: no cursor, so show the cards as a swipeable strip */}
        <div className="cf-strip pointer-events-auto -mx-6 mt-10 flex snap-x scroll-px-6 gap-3 overflow-x-auto px-6 pb-2">
          {images.map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt=""
              width={cardWidth}
              height={cardHeight}
              loading="lazy"
              className="w-40 shrink-0 snap-center rounded-lg border border-white/10 shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
            />
          ))}
        </div>
        {children && <div className="pointer-events-auto mx-auto mt-10 max-w-3xl">{children}</div>}
      </Reveal>

      <div
        ref={cardRef}
        aria-hidden
        className="cf-card pointer-events-none fixed left-0 top-0 z-50 overflow-hidden rounded-md shadow-2xl"
        style={{ width: cardWidth, height: cardHeight, opacity: 0 }}
      >
        {/* touch has no cursor to follow, so this floating card never shows: skip the download entirely */}
        {!coarse &&
          images.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt=""
              data-on={i === 0}
              width={cardWidth}
              height={cardHeight}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          ))}
      </div>
    </section>
  );
}

export default CursorFollowHero;
