import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { BOOKING_URL, FAQ, LEGAL_PLACEHOLDERS, MEDIA, NAV, PAGE_SUMMARY, SECTIONS, SERVICES, SHORT_VERSION, STEPS } from "@content";

const contentDir = join(__dirname, "../../../content");

describe("site copy", () => {
  it("booking link is https", () => {
    expect(BOOKING_URL).toMatch(/^https:\/\//);
  });

  it("nav links are in-page anchors", () => {
    expect(NAV.length).toBeGreaterThan(0);
    for (const l of NAV) expect(l.href).toMatch(/^#[a-z-]+$/);
  });

  it("every file in content/media is imported, and every URL is set", () => {
    const imports = readFileSync(join(contentDir, "media.ts"), "utf8");
    for (const file of readdirSync(join(contentDir, "media"))) expect(imports, file).toContain(`./media/${file}`);
    expect(MEDIA.cards).toHaveLength(6);
    const urls = [MEDIA.heroBg, MEDIA.og, MEDIA.icon, ...MEDIA.cards, ...Object.values(MEDIA.dashboard), ...Object.values(MEDIA.automation)];
    for (const url of urls) expect(url).toMatch(/^\//);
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
