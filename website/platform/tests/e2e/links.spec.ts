import { expect, test } from "@playwright/test";

const BOOKING = /^https:\/\/calendly\.com\//;

test("every in-page link points at an element that exists", async ({ page }) => {
  await page.goto("/");
  const hrefs = await page.locator('a[href^="#"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
  for (const href of new Set(hrefs)) expect(await page.locator(href).count(), href).toBe(1);
});

test("booking CTAs open Calendly in a new tab safely", async ({ page }) => {
  await page.goto("/");
  const ctas = page.locator('a[href*="calendly.com"]');
  expect(await ctas.count()).toBeGreaterThan(0);
  for (const a of await ctas.all()) {
    expect(await a.getAttribute("href")).toMatch(BOOKING);
    expect(await a.getAttribute("target")).toBe("_blank");
    expect(await a.getAttribute("rel")).toContain("noopener");
  }
});

test("desktop nav scrolls to its section", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop nav is hidden on phones");
  await page.goto("/");
  await page.locator("header nav").getByRole("link", { name: "FAQ" }).click();
  await expect(page.locator("#faq")).toBeInViewport({ timeout: 5000 });
});

test("mobile menu opens and reaches a section", async ({ page, isMobile }) => {
  test.skip(!isMobile, "menu button is phone only");
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await page.locator("header nav").getByRole("link", { name: "Services" }).click();
  await expect(page.locator("#services")).toBeInViewport({ timeout: 5000 });
});

test("footer privacy link opens the privacy page and it links home", async ({ page }) => {
  await page.goto("/");
  await page.locator("footer").getByRole("link", { name: "Privacy" }).click();
  await expect(page).toHaveURL(/\/privacy$/);
  await expect(page.locator("h1")).toBeVisible();
  const home = page.locator('a[href="/"]').first();
  await expect(home).toBeAttached();
});
