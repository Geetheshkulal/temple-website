import { test, expect } from "@playwright/test";
test("footer developer contact opens the portfolio in the same tab", async ({ page }) => {
  const portfolio = "https://geethesh-kulal.web.app/";
  await page.route(portfolio, (route) => route.fulfill({ contentType: "text/html", body: "Portfolio" }));
  await page.goto("/");
  const link = page.getByRole("contentinfo").getByRole("link", { name: "Geethesh", exact: true });
  await expect(link).toHaveAttribute("href", portfolio);
  await link.click();
  await expect(page).toHaveURL(portfolio);
});
for (const width of [320, 390, 768, 1440, 1920])
  test(`layout, anchors and local images at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("Eternity");
    await page.locator("#festivals").scrollIntoViewIfNeeded();
    await expect(
      page.getByRole("button", { name: "Next festival" }),
    ).toBeVisible();
    const bad = await page.evaluate(async () => {
      const images = Array.from(document.images);
      await Promise.all(
        images.map(async (img) => {
          img.loading = "eager";
          await img.decode();
        }),
      );
      return [...document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')]
        .filter((a) => !document.getElementById(a.hash.slice(1)))
        .map((a) => a.hash);
    });
    expect(bad).toEqual([]);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    expect(errors).toEqual([]);
    if (width === 390 || width === 1440) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await expect(page.locator(`header`)).not.toHaveClass(`solid`);
      await page.screenshot({ path: `test-results/hero-${width}.png` });
    }
  });
test("mobile menu and enquiry restore keyboard focus", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByText("Sevas")
    .click();
  const opener = page.getByRole("button", { name: "Enquire about Abhishekam" });
  await opener.click();
  await expect(page.getByLabel("Selected seva")).toHaveValue("Abhishekam");
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
});
test("festival controls, lightbox and safe demos", async ({ page }) => {
  await page.goto("/");
  await page.locator("#festivals").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Next festival" }).click();
  await expect(page.locator(".rail-controls span")).toHaveText("02 / 03");
  await page.getByRole("button", { name: "View The morning tower" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("dialog")).toContainText("Brass & flame");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Donate", exact: true }).click();
  await expect(page.getByRole("dialog")).toContainText("No transaction");
  await page.getByRole("button", { name: "Close dialog" }).click();
  await page.getByRole("button", { name: "Directions" }).click();
  await expect(page.getByRole("dialog")).toContainText(
    "Verified directions are not yet available",
  );
});
test("motion enabled hero CTA navigates to schedule", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.waitForSelector("html.lenis");
  await page
    .getByRole("link", { name: "Darshan Timings", exact: true })
    .click();
  await expect
    .poll(() =>
      page
        .locator("#darshan")
        .evaluate((e) => Math.abs(e.getBoundingClientRect().top)),
    )
    .toBeLessThan(100);
  await expect(page.locator("header")).toHaveClass("solid");
});
