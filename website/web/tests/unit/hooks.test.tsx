import { useRef } from "react";
import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { cn } from "@/lib/utils";
import { useCoarse } from "@/lib/use-coarse";
import { useInView } from "@/lib/use-in-view";
import { media } from "./setup";

afterEach(() => {
  media.matches = () => false;
});

function InView() {
  const ref = useRef<HTMLDivElement>(null);
  return <div ref={ref}>{String(useInView(ref))}</div>;
}

function Coarse() {
  return <div>{String(useCoarse())}</div>;
}

describe("useInView", () => {
  it("falls back to true when IntersectionObserver is missing", () => {
    render(<InView />);
    expect(screen.getByText("true")).toBeTruthy();
  });
});

describe("useCoarse", () => {
  it("is false on a desktop pointer", () => {
    render(<Coarse />);
    expect(screen.getByText("false")).toBeTruthy();
  });

  it("is true on touch or narrow screens", () => {
    media.matches = (q) => q.includes("hover: none");
    render(<Coarse />);
    expect(screen.getByText("true")).toBeTruthy();
  });
});

describe("cn", () => {
  it("joins classes and lets later Tailwind classes win", () => {
    expect(cn("p-2", false && "x", "p-4")).toBe("p-4");
  });
});
