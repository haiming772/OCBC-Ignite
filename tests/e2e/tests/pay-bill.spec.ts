import { expect, test } from "@playwright/test";

/**
 * Simulates a mock bill payment using the transfer form.
 */
test("user pays a mock bill", async ({ page }) => {
  await page.goto("/transfer");

  await page.selectOption("select[name='fromAccount']", { index: 1 });
  await page.selectOption("select[name='toPayee']", { index: 1 });
  await page.fill("input[name='amount']", "120.50");
  await page.getByRole("button", { name: "Review Transfer" }).click();

  await expect(page.getByRole("status")).toContainText("Prepared transfer");

  // TODO: Approve baseline screenshot for pay-now flow visuals.
  await expect(page.locator("section"))
    .toHaveScreenshot("transfer-review.png", { animations: "disabled" });
});
