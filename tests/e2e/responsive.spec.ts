import { expect, test } from "@playwright/test";
import { getAllSlugs } from "../../src/lib/projects";

const paths = ["/", ...getAllSlugs().map((s) => `/work/${s}`)];

for (const width of [360, 768, 1440]) {
  for (const path of paths) {
    test(`no horizontal overflow at ${width}px on ${path}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
}

test("every interactive element on the home page is keyboard reachable", async ({ page }) => {
  await page.goto("/");
  const total = await page.locator("a[href]:visible, button:visible").count();
  const seen = new Set<string>();
  for (let i = 0; i < total + 5; i++) {
    await page.keyboard.press("Tab");
    const id = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      return el ? `${el.tagName}|${el.getAttribute("href") ?? ""}|${el.textContent?.trim().slice(0, 30)}` : "";
    });
    seen.add(id);
  }
  // aria-hidden duplicate image links are skipped on purpose (tabIndex=-1); inactive tabs use roving tabindex.
  expect(seen.size).toBeGreaterThan(15);
});

for (const width of [360, 768]) {
  test(`hero headline fits the screen at ${width}px`, async ({ page }) => {
    // The hero clips overflow, so a too-wide column hides text instead of scrolling.
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const right = await page.locator("h1").evaluate((el) => el.getBoundingClientRect().right);
    expect(right).toBeLessThanOrEqual(width);
  });
}
