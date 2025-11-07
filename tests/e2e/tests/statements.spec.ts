import { expect, test } from "@playwright/test";

/**
 * Validates the statements filter interaction.
 */
test("user filters statements to the last month", async ({ page }) => {
  await page.goto("/statements");
  await expect(page.getByRole("heading", { name: "Account Statements" })).toBeVisible();

  await page.getByLabel("Filter statements").selectOption("last-month");
  await expect(page.getByRole("cell", { name: /April 2024/ })).toBeVisible();

  // TODO: Capture and approve baseline screenshot for regression detection.
  await expect(page.locator("main")).toHaveScreenshot("statements-filter.png", {
    animations: "disabled"
  });
});
