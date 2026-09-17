import { cn } from "@/lib/utils";

type MarkProps = {
  className?: string;
  lineColor?: string;
  squareColor?: string;
};

/** The 2x2 grid mark, bottom-left cell in brass. */
export function Mark({ className, lineColor = "#F3F1EC", squareColor = "#E1AD66" }: MarkProps) {
  return (
    <svg viewBox="0 0 60 60" className={cn("size-6", className)} role="img" aria-label="Vartha">
      <rect x="1.5" y="1.5" width="57" height="57" fill="none" stroke={lineColor} strokeWidth="3" />
      <path d="M30 3 V57 M3 30 H57" stroke={lineColor} strokeWidth="2" />
      <rect x="5" y="34" width="21" height="21" fill={squareColor} />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-sans text-sm font-semibold tracking-[0.25em]", className)}>
      VARTHA
    </span>
  );
}

export function Logo({ className, textClassName }: { className?: string; textClassName?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Mark />
      <Wordmark className={textClassName} />
    </span>
  );
}
