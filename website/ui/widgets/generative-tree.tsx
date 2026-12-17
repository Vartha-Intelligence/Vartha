"use client";

// GenerativeTree (from 21st.dev), fixed and tuned for Vartha.
// Changes from the original:
//   1. Added "use client" (hooks + iframe, required by the Next.js App Router).
//   2. Multi-line double-quoted strings were a syntax error; now use "\n".
//   3. The wrapper had no size or position, so the absolute iframe escaped it.
//      It now defaults to position: relative, width/height 100%.
//   4. New `background` prop (defaults to Vartha Night) instead of a hardcoded #0a0a0a.
//   5. Ships with its missing dependency: ./generative-tree-utils/generative-tree-source.ts

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";

import { generativeTreeSource } from "./generative-tree-source";
import { useCoarse, useInView } from "@core";

type GenerativeTreeProps = {
  speed?: number;
  size?: number;
  particleAmount?: number;
  opacity?: number;
  hue?: number;
  saturation?: number;
  brightness?: number;
  background?: string;
  className?: string;
  style?: CSSProperties;
};

const GENERATIVE_TREE_DEFAULTS = {
  speed: 1,
  size: 1,
  particleAmount: 1,
  opacity: 1,
  hue: 0,
  saturation: 1,
  brightness: 1,
  background: "#1A1917",
} as const;

function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(maximum, Math.max(minimum, value));
}

function safeColor(value: string) {
  // Only allow simple colour tokens into the generated <style> block.
  return /^[#a-zA-Z0-9(),.%\s-]+$/.test(value) ? value : GENERATIVE_TREE_DEFAULTS.background;
}

function buildFocusedDocument(size: number, particleAmount: number, background: string, maxDpr: number) {
  const particleCount = Math.max(0, Math.round(50 * clamp(particleAmount, 0, 2)));
  const treePadding = 1 / clamp(size, 0.65, 1.5);
  const bg = safeColor(background);
  const focusStyles = `<style data-generative-tree-focus>
html, body, canvas {
  width: 100%; height: 100%; margin: 0; overflow: hidden; background: ${bg};
  -webkit-user-select: none; user-select: none; -webkit-tap-highlight-color: transparent; -webkit-touch-callout: none;
}
.label { display: none !important; }
</style>`;
  const controls = `<script data-generative-tree-controls>
(function () {
  var nativeFrame = window.requestAnimationFrame.bind(window);
  var clock = { last: null, time: null };
  window.__GENERATIVE_TREE_CONTROLS = { speed: 1, paused: false };
  window.requestAnimationFrame = function (callback) {
    return nativeFrame(function (realTime) {
      var state = window.__GENERATIVE_TREE_CONTROLS;
      if (clock.last === null) {
        clock.last = realTime;
        clock.time = realTime;
      } else {
        if (!state.paused) clock.time += (realTime - clock.last) * state.speed;
        clock.last = realTime;
      }
      callback(clock.time);
    });
  };
  window.addEventListener('message', function (event) {
    if (!event.data || event.data.type !== 'generative-tree-controls') return;
    var next = event.data.controls || {};
    if (Number.isFinite(next.speed)) {
      window.__GENERATIVE_TREE_CONTROLS.speed = Math.max(0, Math.min(3, next.speed));
    }
    window.__GENERATIVE_TREE_CONTROLS.paused = Boolean(next.paused);
  });
})();
</script>`;

  return (
    generativeTreeSource
      .replace(/<script[^>]+cloudflareinsights\.com[^>]*><\/script>/gi, "")
      .replace("</head>", `${focusStyles}${controls}</head>`)
      // Reach the full canopy quickly and hold it, so the tree reads as a tree.
      .replace("let GROWTH_SPEED_BASE = 0.006;", "let GROWTH_SPEED_BASE = 0.07;")
      .replace("const HOLD_DURATION = 400;", "const HOLD_DURATION = 1500;")
      .replace("const PARTICLE_COUNT = 50;", `const PARTICLE_COUNT = ${particleCount};`)
      .replace(
        "DPR = Math.min(window.devicePixelRatio || 1, 2);",
        `DPR = Math.min(window.devicePixelRatio || 1, ${maxDpr});`,
      )
      .replace(
        "const _pad = parseFloat(new URLSearchParams(location.search).get('p')) || 1;",
        `const _pad = ${treePadding.toFixed(4)};`,
      )
      .replace(
        "function frame(time) {\n    // Decay shake",
        "function frame(time) {\n    if (window.__GENERATIVE_TREE_CONTROLS.paused) { requestAnimationFrame(frame); return; }\n\n    // Decay shake",
      )
      .replace(
        "b.growthProgress = Math.min(1, b.growthProgress + b.growthSpeed);",
        "b.growthProgress = Math.min(1, b.growthProgress + b.growthSpeed * window.__GENERATIVE_TREE_CONTROLS.speed);",
      )
      .replace("holdTimer++;", "holdTimer += window.__GENERATIVE_TREE_CONTROLS.speed;")
      .replace("fadeTimer++;", "fadeTimer += window.__GENERATIVE_TREE_CONTROLS.speed;")
      .replace("waitTimer++;", "waitTimer += window.__GENERATIVE_TREE_CONTROLS.speed;")
      // A remounted srcDoc can run before the iframe has a layout size.
      // Wait until it does so the first tree is never built for a 0x0 viewport.
      .replace(
        "  createTree();\n  requestAnimationFrame(frame);",
        `  function startTreeWhenSized() {
    resize();
    if (W <= 0 || H <= 0) {
      requestAnimationFrame(startTreeWhenSized);
      return;
    }
    createTree();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(startTreeWhenSized);`,
      )
  );
}

function GenerativeTree({
  speed = GENERATIVE_TREE_DEFAULTS.speed,
  size = GENERATIVE_TREE_DEFAULTS.size,
  particleAmount = GENERATIVE_TREE_DEFAULTS.particleAmount,
  opacity = GENERATIVE_TREE_DEFAULTS.opacity,
  hue = GENERATIVE_TREE_DEFAULTS.hue,
  saturation = GENERATIVE_TREE_DEFAULTS.saturation,
  brightness = GENERATIVE_TREE_DEFAULTS.brightness,
  background = GENERATIVE_TREE_DEFAULTS.background,
  className = "",
  style,
}: GenerativeTreeProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  // The tree sits at the bottom of the page. Its iframe runs a canvas loop on the
  // main thread, so it is only created once the section is close to the screen.
  const near = useInView(hostRef, { once: true, rootMargin: "400px" });
  const [hostVisible, setHostVisible] = useState(true);
  const [documentVisible, setDocumentVisible] = useState(
    () => typeof document === "undefined" || !document.hidden,
  );
  const [reduceMotion, setReduceMotion] = useState(false);
  const coarse = useCoarse();
  // Phones: lighter canvas. Fewer particles to draw, and a lower device pixel
  // ratio ceiling so a high-DPI mid-range Android isn't rasterizing at full res.
  const effectiveParticleAmount = coarse ? Math.min(particleAmount, 0.4) : particleAmount;
  const maxDpr = coarse ? 1.5 : 2;
  const safeSpeed = clamp(speed, 0, 3);
  const paused = !hostVisible || !documentVisible || safeSpeed === 0 || reduceMotion;
  const source = useMemo(
    () => buildFocusedDocument(size, effectiveParticleAmount, background, maxDpr),
    [effectiveParticleAmount, size, background, maxDpr],
  );

  const postControls = useCallback(() => {
    iframeRef.current?.contentWindow?.postMessage(
      { type: "generative-tree-controls", controls: { speed: safeSpeed, paused } },
      "*",
    );
  }, [paused, safeSpeed]);

  // Pause when scrolled out of view.
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(([entry]) =>
      setHostVisible(entry?.isIntersecting ?? true),
    );
    observer.observe(iframe);
    return () => observer.disconnect();
  }, [near]);

  // Pause when the tab is hidden.
  useEffect(() => {
    if (typeof document === "undefined") return undefined;
    const update = () => setDocumentVisible(!document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  // Pause for reduced motion.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    postControls();
  }, [postControls, source]);

  return (
    <div
      ref={hostRef}
      className={`threeui-background generative-tree${className ? ` ${className}` : ""}`}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        background,
        pointerEvents: "auto",
        ...style,
      }}
    >
      {near && (
      <iframe
        ref={iframeRef}
        title="Generative Tree background"
        srcDoc={source}
        sandbox="allow-scripts"
        onLoad={postControls}
        aria-hidden="true"
        tabIndex={-1}
        style={{
          position: "absolute",
          inset: 0,
          display: "block",
          width: "100%",
          height: "100%",
          border: 0,
          background,
          opacity: clamp(opacity, 0.05, 1),
          filter: `hue-rotate(${clamp(hue, -180, 180)}deg) saturate(${clamp(saturation, 0, 2)}) brightness(${clamp(brightness, 0.35, 1.8)})`,
        }}
      />
      )}
    </div>
  );
}

export { GenerativeTree };
