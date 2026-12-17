import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { BOOKING_URL, FAQ, MEDIA, NAV, SERVICES, STEPS } from "@/lib/content";
import { LEGAL_PLACEHOLDERS, PAGE_SUMMARY, SECTIONS, SHORT_VERSION } from "@/lib/legal";

const publicFile = (p: string) => existsSync(join(__dirname, "../../public", p));

describe("site copy", () => {
  it("booking link is https", () => {
    expect(BOOKING_URL).toMatch(/^https:\/\//);
  });

  it("nav links are in-page anchors", () => {
    expect(NAV.length).toBeGreaterThan(0);
    for (const l of NAV) expect(l.href).toMatch(/^#[a-z-]+$/);
  });

  it("every media file the site points at exists in public/", () => {
    expect(publicFile(MEDIA.heroBg)).toBe(true);
    expect(MEDIA.cards).toHaveLength(6);
    for (const c of MEDIA.cards) expect(publicFile(c), c).toBe(true);
    for (const stem of [MEDIA.dashboard, MEDIA.automation])
      for (const ext of [".webm", ".mp4", "-720p.webm", "-720p.mp4", "-poster.webp"])
        expect(publicFile(stem + ext), stem + ext).toBe(true);
  });

  it("services, steps and FAQ have content", () => {
    expect(SERVICES.length).toBeGreaterThan(0);
    expect(STEPS.length).toBeGreaterThan(0);
    for (const f of FAQ) {
      expect(f.q.trim()).not.toBe("");
      expect(f.a.trim()).not.toBe("");
    }
  });
});

describe("legal copy", () => {
  it("section ids are unique", () => {
    const ids = SECTIONS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("lists every [[ placeholder ]] still in the text", () => {
    const text = JSON.stringify([PAGE_SUMMARY, SHORT_VERSION, SECTIONS]);
    for (const ph of LEGAL_PLACEHOLDERS) expect(text).toContain(ph);
  });
});
