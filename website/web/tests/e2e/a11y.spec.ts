import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { ROUTES } from "./routes";

// Serious violations that already existed when tests were added (Phase 1 baseline).
// They are fixed in Phase 6 and this list must end empty. Anything new fails now.
const KNOWN: Record<string, string[]> = {
  "/": ["color-contrast", "scrollable-region-focusable"],
  "/privacy": ["color-contrast", "scrollable-region-focusable"],
};

for (const path of ROUTES) {
  test(`${path} has no new serious or critical axe violations`, async ({ page }) => {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    const { violations } = await new AxeBuilder({ page }).analyze();
    const bad = violations
      .filter((v) => v.impact === "serious" || v.impact === "critical")
      .filter((v) => !KNOWN[path]?.includes(v.id))
      .map((v) => `${v.impact} ${v.id}: ${v.nodes.length} node(s) ${v.nodes[0]?.target.join(" ")}`);
    expect(bad).toEqual([]);
  });
}
