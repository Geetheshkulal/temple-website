import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("automated WCAG checks on populated page and enquiry dialog", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator("#festivals").scrollIntoViewIfNeeded();
  await expect(
    page.getByRole("button", { name: "Next festival" }),
  ).toBeVisible();
  for (const state of ["page", "dialog"]) {
    if (state === "dialog") {
      await page
        .getByRole("button", { name: "Book Seva", exact: true })
        .click();
      await expect(page.getByRole("dialog")).toBeVisible();
    }
    const scan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      scan.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => n.target),
      })),
    ).toEqual([]);
  }
});
