import { expect, test } from "@playwright/test";

test("case study page renders", async ({ page }) => {
  const res = await page.goto("/work/eg-tech");
  expect(res?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("EG TECH");
  await expect(page).toHaveTitle("EG TECH — Yassa Fouad");
});

for (const slug of ["does-not-exist", "estateverse"]) {
  test(`/work/${slug} is a 404`, async ({ page }) => {
    const res = await page.goto(`/work/${slug}`);
    expect(res?.status()).toBe(404);
    await expect(page.getByText("Page not found")).toBeVisible();
    await expect(page.getByRole("link", { name: "Back to the homepage" })).toHaveAttribute("href", "/");
  });
}
