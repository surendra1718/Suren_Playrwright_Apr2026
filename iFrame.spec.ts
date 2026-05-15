import { test, expect } from "@playwright/test";

test("Learn to handle the iFrame", async ({ page }) => {
  await page.goto("https://leafground.com/frame.xhtml");

  // single frame
  const singleFrameButton = page.frameLocator('//iframe[@src="default.xhtml"]').locator("#Click");

  await singleFrameButton.click();
  await expect(singleFrameButton).toHaveText("Hurray! You Clicked Me.");

  // nested frame -> outer frame -> inner frame -> locator
  const nestedFrameButton = page.frameLocator('//iframe[@src="page.xhtml"]').frameLocator('//iframe[@src="framebutton.xhtml"]').locator("#Click");
  await nestedFrameButton.click();
  await expect(nestedFrameButton).toHaveText("Hurray! You Clicked Me.");
});