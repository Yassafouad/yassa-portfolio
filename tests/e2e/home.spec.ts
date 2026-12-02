import { expect, test } from "@playwright/test";

for (const [name, opts] of [
  ["without JavaScript", { javaScriptEnabled: false }],
  ["with reduced motion", { reducedMotion: "reduce" as const }],
] as const) {
  test(`all section headings are visible ${name}`, async ({ browser }) => {
    const context = await browser.newContext(opts);
    const page = await context.newPage();
    await page.goto("/");
    await page.waitForTimeout(1500); // let the hero load animation finish where it runs
    const opacities = await page.$$eval("section h1, section h2, .hero-portrait, .hero-copy", (els) =>
      els.map((el) => getComputedStyle(el).opacity),
    );
    expect(opacities.length).toBeGreaterThanOrEqual(10);
    for (const o of opacities) expect(o).toBe("1");
    await context.close();
  });
}

test("html is English and the title is set", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page).toHaveTitle(/Yassa Fouad/);
});
