import { expect, test } from "@playwright/test";
import { ROUTES } from "./routes";

test.describe.configure({ mode: "serial" });

const seen = { titles: new Set<string>(), descriptions: new Set<string>() };

for (const path of ROUTES) {
  test(`${path} has the core SEO tags`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);

    const title = await page.title();
    expect(title.trim()).not.toBe("");
    expect(seen.titles.has(title), "title is unique").toBe(false);
    seen.titles.add(title);

    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description?.trim()).toBeTruthy();
    expect(seen.descriptions.has(description!), "description is unique").toBe(false);
    seen.descriptions.add(description!);

    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(new URL(canonical!).pathname).toBe(path);

    for (const tag of ["og:title", "og:description", "og:image"])
      expect(await page.locator(`meta[property="${tag}"]`).count(), tag).toBeGreaterThan(0);
    expect(await page.locator('meta[name="twitter:card"]').count()).toBeGreaterThan(0);

    const noAlt = await page.locator("img:not([alt])").count();
    expect(noAlt, "every <img> has an alt attribute").toBe(0);
  });
}

test("robots.txt points at a sitemap that lists the indexable routes", async ({ request, page }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Allow: /");
  expect(robots).toMatch(/Sitemap: https:\/\/vartha\.tech\/sitemap\.xml/);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of ROUTES) {
    await page.goto(path);
    const robotsMeta = (await page.locator('meta[name="robots"]').getAttribute("content")) ?? "";
    const listed = sitemap.includes(`<loc>https://vartha.tech${path}</loc>`);
    expect(listed, `${path} is in the sitemap only if it is indexable`).toBe(!robotsMeta.includes("noindex"));
  }
});

test("every page carries JSON-LD that parses", async ({ page }) => {
  for (const path of ROUTES) {
    await page.goto(path);
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(blocks.length, path).toBeGreaterThan(0);
    for (const b of blocks) {
      const ld = JSON.parse(b);
      expect(ld["@context"]).toBe("https://schema.org");
      expect(ld["@graph"].length).toBeGreaterThan(0);
    }
  }
});

test("one canonical, self-referencing, on every page", async ({ page }) => {
  for (const path of ROUTES) {
    await page.goto(path);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  }
});

test("trailing slashes redirect to the clean URL", async ({ request }) => {
  const res = await request.get("/privacy/", { maxRedirects: 0 });
  expect([301, 308]).toContain(res.status());
  expect(res.headers()["location"]).toMatch(/\/privacy$/);
});

test("headings read as words to crawlers", async ({ page }) => {
  await page.goto("/");
  // innerText is the rendered text a crawler extracts. It ignores aria-* but keeps visually hidden text.
  const text = await page.locator("#see-it h2").innerText();
  expect(text.replace(/\s+/g, " ").trim().toLowerCase()).toBe("see it. fix it.");
});
