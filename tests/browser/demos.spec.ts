import { expect, test } from "@playwright/test";

test("sample calculators and billing transitions", async ({ page }) => {
  await page.goto("/demo");
  await page.getByLabel("Floor area").fill("10");
  await page.getByLabel("Finish").selectOption("5500");
  await expect(page.locator("output")).toHaveText(/R55\s?000/);
  await page.getByLabel("Floor area").fill("501");
  await expect(page.locator("output")).toContainText("Use 1");
  await page.goto("/case");
  await page.getByLabel("Qualified enquiries").fill("10");
  await expect(page.locator("output")).toContainText("R300 each");
  await page.goto("/tracker");
  await page.getByLabel("Stage").first().selectOption("Won");
  await expect(page.locator("output")).toHaveText(/Won jobs · R35\s?000/);
  await page.goto("/audit");
  for (const box of await page.getByRole("checkbox").all()) await box.check();
  await expect(page.locator("output")).toContainText("5 of 5 complete");
  await page.goto("/billing-demo");
  await page.getByText("Create deposit invoice").click();
  await page.getByText("Simulate payment").click();
  await expect(page.locator("main")).toContainText("Deposit paid");
  await page.getByText("Reset demo").click();
  await expect(page.locator("main")).toContainText("Quotation prepared");
});

test("business system controls and reset", async ({ page }) => {
  await page.goto("/systems");
  const lab = page.locator("#demos");
  await lab.getByLabel("Maple Studio stage").selectOption("2");
  await expect(lab).toContainText("R21,800 won");
  await lab.getByText("Stock control").click();
  for (let i = 0; i < 3; i++) await lab.getByText("Dispatch 1").click();
  await expect(lab).toContainText("Reorder required");
  await lab.getByText("Bookings").click();
  await lab.getByRole("button", { name: "Reserve" }).first().click();
  await expect(lab).toContainText("1 slot available");
  await lab.getByText("Reset demos").click();
  await expect(lab).toContainText("2 slots available");
});
