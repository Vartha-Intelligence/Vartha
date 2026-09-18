"use client";

import type { ReactNode } from "react";
import { useCoarse } from "@/lib/use-coarse";

/**
 * A scroll "stop point": the child stays pinned on screen while you scroll through
 * `extra` more distance, then the page moves on. Pure CSS (position: sticky).
 * The child must fit in one screen. Skipped on phones: pinning is a desktop idea,
 * on a phone it's just empty scrolling.
 */
export function Hold({ children, extra = "60vh" }: { children: ReactNode; extra?: string }) {
  const coarse = useCoarse();
  if (coarse) return <>{children}</>;
  return (
    <div data-hold className="relative" style={{ height: `calc(100svh + ${extra})` }}>
      <div className="sticky top-0 flex h-svh w-full items-center">
        <div className="w-full">{children}</div>
      </div>
    </div>
  );
}
