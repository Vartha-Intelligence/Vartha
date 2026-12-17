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

// Not built yet. Phase 5 adds these and removes the fixme.
test.fixme("robots.txt and sitemap.xml list every route", async ({ request }) => {
  expect((await request.get("/robots.txt")).status()).toBe(200);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of ROUTES) expect(sitemap).toContain(path === "/" ? "<loc>" : path);
});

test.fixme("pages carry valid JSON-LD", async ({ page }) => {
  for (const path of ROUTES) {
    await page.goto(path);
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(blocks.length).toBeGreaterThan(0);
    for (const b of blocks) expect(JSON.parse(b)["@context"]).toBe("https://schema.org");
  }
});
