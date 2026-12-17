import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Home from "@/app/page";
import Privacy from "@/app/privacy/page";
import { Faq, Footer, Services, Steps } from "@/components/sections/blocks";
import { Nav } from "@/components/sections/nav";
import { CookieSettings } from "@/components/ui/cookie-settings";
import { DemoVideo } from "@/components/ui/demo-video";
import { Hold } from "@/components/ui/hold";
import { Reveal } from "@/components/ui/reveal";
import { BOOKING_URL, FAQ, NAV, SERVICES, STEPS } from "@/lib/content";
import { SECTIONS } from "@/lib/legal";
import { media } from "./setup";

afterEach(() => {
  media.matches = () => false;
  vi.mocked(HTMLMediaElement.prototype.play).mockImplementation(() => Promise.resolve());
});

describe("pages", () => {
  it("home renders one h1 and every section", () => {
    const { container } = render(<Home />);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    for (const id of ["see-it", "fix-it", "services", "how", "faq"])
      expect(container.querySelector(`#${id}`), id).not.toBeNull();
  });

  it("privacy renders one h1 and every legal section", () => {
    const { container } = render(<Privacy />);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    for (const s of SECTIONS) expect(container.querySelector(`#${s.id}`), s.id).not.toBeNull();
  });
});

describe("Nav", () => {
  it("links every nav item and the booking CTA", () => {
    render(<Nav />);
    for (const l of NAV) expect(screen.getByRole("link", { name: l.label }).getAttribute("href")).toBe(l.href);
    const book = screen.getByRole("link", { name: /book/i });
    expect(book.getAttribute("href")).toBe(BOOKING_URL);
    expect(book.getAttribute("rel")).toContain("noopener");
  });

  it("menu button opens the mobile menu with a privacy link", () => {
    render(<Nav />);
    expect(screen.queryByRole("link", { name: "Privacy" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Menu" }));
    expect(screen.getByRole("link", { name: "Privacy" }).getAttribute("href")).toBe("/privacy");
  });

  it("anchor click expands the hero before scrolling", () => {
    const onExpand = vi.fn();
    window.addEventListener("scrollexpand:expand", onExpand);
    render(<Nav />);
    fireEvent.click(screen.getByRole("link", { name: NAV[0].label }));
    expect(onExpand).toHaveBeenCalledOnce();
    window.removeEventListener("scrollexpand:expand", onExpand);
  });
});

describe("sections", () => {
  it("Services lists every service", () => {
    render(<Services />);
    for (const s of SERVICES) expect(screen.getByText(s.title)).toBeTruthy();
  });

  it("Steps lists every step", () => {
    render(<Steps />);
    for (const s of STEPS) expect(screen.getByText(s.title)).toBeTruthy();
  });

  it("Faq renders each question as a details/summary", () => {
    const { container } = render(<Faq />);
    expect(container.querySelectorAll("details")).toHaveLength(FAQ.length);
  });

  it("Footer links to privacy and the booking page", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "Privacy" }).getAttribute("href")).toBe("/privacy");
    expect(screen.getByRole("link", { name: /book a call/i }).getAttribute("href")).toBe(BOOKING_URL);
  });
});

describe("DemoVideo", () => {
  it("serves 720p sources to phones and a poster", () => {
    const { container } = render(<DemoVideo stem="/media/x" label="Demo" />);
    const video = container.querySelector("video")!;
    expect(video.getAttribute("poster")).toBe("/media/x-poster.webp");
    expect(video.getAttribute("aria-label")).toBe("Demo");
    const small = container.querySelectorAll('source[media="(max-width: 767px)"]');
    expect([...small].map((s) => s.getAttribute("src"))).toEqual(["/media/x-720p.webm", "/media/x-720p.mp4"]);
  });

  it("plays when on screen", () => {
    render(<DemoVideo stem="/media/x" label="Demo" />);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalled();
  });

  it("does not play with reduced motion", () => {
    vi.mocked(HTMLMediaElement.prototype.play).mockClear();
    media.matches = (q) => q.includes("reduced-motion");
    render(<DemoVideo stem="/media/x" label="Demo" />);
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
  });

  it("shows a play button when autoplay is blocked", async () => {
    vi.mocked(HTMLMediaElement.prototype.play).mockImplementation(() => Promise.reject(new Error("blocked")));
    render(<DemoVideo stem="/media/x" label="Demo" />);
    await waitFor(() => expect(screen.getByRole("button", { name: "Play: Demo" })).toBeTruthy());
  });
});

describe("small pieces", () => {
  it("Reveal marks itself in view", () => {
    const { container } = render(<Reveal>hi</Reveal>);
    expect(container.firstElementChild!.getAttribute("data-inview")).toBe("true");
  });

  it("Hold pins on desktop and steps aside on phones", () => {
    const desktop = render(<Hold>x</Hold>);
    expect(desktop.container.querySelector(".sticky")).not.toBeNull();
    desktop.unmount();
    media.matches = (q) => q.includes("hover: none");
    const phone = render(<Hold>x</Hold>);
    expect(phone.container.querySelector(".sticky")).toBeNull();
  });

  it("CookieSettings renders nothing", () => {
    const { container } = render(<CookieSettings />);
    expect(container.innerHTML).toBe("");
  });
});
