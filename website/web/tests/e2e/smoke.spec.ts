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
  await expect(page.getByText(/could not be found|not found/i).first()).toBeVisible();
});

test("icon is served", async ({ request }) => {
  expect((await request.get("/icon.svg")).status()).toBe(200);
});
