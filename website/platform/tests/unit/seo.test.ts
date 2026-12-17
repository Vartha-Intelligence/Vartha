import { describe, expect, it } from "vitest";
import { FAQ, LEGAL_PLACEHOLDERS, PAGES, SERVICES, SITE } from "@content";
import { homeJsonLd, notFoundMetadata, pageJsonLd, pageMetadata, robots, siteMetadata, sitemap } from "@core";

type Node = { "@type": string; [k: string]: unknown };
const types = (ld: { "@graph": Node[] }) => ld["@graph"].map((n) => n["@type"]);

describe("SEO data", () => {
  it("every page has a unique title and description", () => {
    const pages = Object.values(PAGES);
    expect(new Set(pages.map((p) => p.title)).size).toBe(pages.length);
    expect(new Set(pages.map((p) => p.description)).size).toBe(pages.length);
    for (const p of pages) {
      expect(p.title.length, p.path).toBeLessThanOrEqual(65);
      expect(p.description.length, p.path).toBeGreaterThan(50);
    }
  });

  it("privacy is indexable only once the legal placeholders are filled", () => {
    expect(PAGES.privacy.indexable).toBe(LEGAL_PLACEHOLDERS.length === 0);
  });
});

describe("metadata", () => {
  it("sets canonical, robots and social tags from the page", () => {
    const m = pageMetadata(PAGES.home);
    expect(m.title).toBe(PAGES.home.title);
    expect(m.alternates?.canonical).toBe("/");
    expect(m.robots).toEqual({ index: true, follow: true });
    expect(m.openGraph).toMatchObject({ title: PAGES.home.title, url: "/" });
    expect(m.twitter).toMatchObject({ card: "summary_large_image", title: PAGES.home.title });
  });

  it("site defaults set the base URL and icon", () => {
    expect(siteMetadata().metadataBase?.toString()).toBe(SITE.url + "/");
    expect(siteMetadata().icons).toEqual([{ url: SITE.logo, type: "image/svg+xml" }]);
  });

  it("the 404 page is not indexed", () => {
    expect(notFoundMetadata().robots).toEqual({ index: false, follow: true });
  });
});

describe("robots.txt and sitemap", () => {
  it("robots allows everything and points at the sitemap", () => {
    expect(robots()).toMatchObject({ rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE.url}/sitemap.xml` });
  });

  it("sitemap lists exactly the indexable pages", () => {
    const urls = sitemap().map((e) => e.url);
    const expected = Object.values(PAGES).filter((p) => p.indexable).map((p) => new URL(p.path, SITE.url).toString());
    expect(urls).toEqual(expected);
  });
});

describe("JSON-LD", () => {
  it("home has organisation, website, one service per offer and the FAQ", () => {
    const ld = homeJsonLd();
    expect(ld["@context"]).toBe("https://schema.org");
    const t = types(ld as never);
    expect(t).toContain("Organization");
    expect(t).toContain("WebSite");
    expect(t.filter((x) => x === "Service")).toHaveLength(SERVICES.length);
    const faq = ld["@graph"].find((n) => n["@type"] === "FAQPage") as { mainEntity: unknown[] };
    expect(faq.mainEntity).toHaveLength(FAQ.length);
  });

  it("inner pages have a breadcrumb from home", () => {
    const ld = pageJsonLd(PAGES.privacy);
    const crumbs = ld["@graph"].find((n) => n["@type"] === "BreadcrumbList") as { itemListElement: { name: string }[] };
    expect(crumbs.itemListElement.map((i) => i.name)).toEqual(["Home", "Privacy"]);
  });
});
