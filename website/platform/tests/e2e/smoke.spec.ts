import { expect, test } from "@playwright/test";
import { ROUTES } from "./routes";

for (const path of ROUTES) {
  test(`${path} returns 200, renders, and logs no errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });
}

test("unknown path returns the 404 page", async ({ page }) => {
  const res = await page.goto("/this-page-does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("Page not found");
  await page.getByRole("link", { name: /home page/i }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("icon and social image are served", async ({ page, request }) => {
  await page.goto("/");
  for (const sel of ['link[rel="icon"]', 'meta[property="og:image"]']) {
    const url = await page.locator(sel).first().getAttribute(sel.startsWith("link") ? "href" : "content");
    expect((await request.get(new URL(url!, page.url()).pathname)).status(), sel).toBe(200);
  }
});

test("phones: the hero starts open, with headline and dashboard on the first screen", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phone layout only");
  await page.goto("/");
  await expect(page.locator("h1")).toBeInViewport();
  await expect(page.locator("main video").first()).toBeInViewport();
  await expect(page.getByRole("button", { name: /skip intro/i })).toHaveCount(0);
});
