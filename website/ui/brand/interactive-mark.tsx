"use client";

import { useState, type CSSProperties } from "react";

/**
 * The Vartha mark, alive: every hover, tap or key press moves the brass cell
 * to the next quadrant, clockwise. Used next to the wordmark in the footer.
 */
export function InteractiveMark({
  className = "h-14 w-14 md:h-20 md:w-20",
  dark = true,
}: {
  className?: string;
  dark?: boolean;
}) {
  const [step, setStep] = useState(0);
  const line = dark ? "#201F1D" : "#F3F1EC";
  const square = dark ? "#B68235" : "#E1AD66";
  // bottom-left, bottom-right, top-right, top-left
  const spots = [
    [0, 0],
    [29, 0],
    [29, -29],
    [0, -29],
  ];
  const [dx, dy] = spots[step % 4];
  const next = () => setStep((s) => s + 1);

  return (
    <button
      type="button"
      onMouseEnter={next}
      onClick={next}
      aria-label="Vartha mark. Activate to move the brass square."
      className={`shrink-0 rounded-sm outline-offset-4 focus-visible:outline focus-visible:outline-2 ${className}`}
      style={{ touchAction: "manipulation" }}
    >
      <svg viewBox="0 0 60 60" className="h-full w-full" aria-hidden focusable="false">
        <rect x="1.5" y="1.5" width="57" height="57" fill="none" stroke={line} strokeWidth="3" />
        <path d="M30 3V57M3 30H57" stroke={line} strokeWidth="2" />
        <rect
          x="5"
          y="34"
          width="21"
          height="21"
          fill={square}
          style={
            {
              transform: `translate(${dx}px, ${dy}px)`,
              transition: "transform 0.55s cubic-bezier(0.2, 0.7, 0.2, 1)",
            } as CSSProperties
          }
        />
      </svg>
    </button>
  );
}
