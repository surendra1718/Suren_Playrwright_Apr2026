import { test, expect } from "@playwright/test";

test("TC01 - Salesforce Login Flow", async ({ page }) => {
  await page.goto("https://login.salesforce.com/?locale=in");

  await page.locator('#username').fill("dilipkumar.rajendran@testleaf.com");
  await page.locator('#password').fill("TestLeaf@2025");
  await page.locator('#Login').click();

  await expect(page).toHaveTitle(/Salesforce/);

  // App Launcher
  await page.locator('//div[@class="appLauncher slds-context-bar__icon-action"]').click();
  await page.locator('//button[text()="View All"]').click();
  await page.locator('//p[text()="Service"]').click();
  await page.locator('(//a[@class="slds-context-bar__label-action dndItem"])[1]').click();

  // Groups
  await page.locator('(//span[text()="Groups"])[1]').click();
  await page.locator('//a[@title="New"]').click();
  await page.locator('//button[@title="Cancel and close"]').waitFor({ state: 'visible' });
  await page.locator('//button[@title="Cancel and close"]').click();

  // Files
  await page.locator('(//span[text()="Files"])[1]').click();

  // Accounts
  await page.locator('(//span[text()="Accounts"])[1]').click();
  await page.locator('//a[@title="New"]').click();
  await page.locator('//button[@title="Cancel and close"]').waitFor({ state: 'visible' });
  await page.locator('//button[@title="Cancel and close"]').click();

  // Contacts
  await page.locator('(//span[text()="Contacts"])[1]').click();
  await page.locator('//button[text()="New"]').click();
  await page.getByRole('button', { name: 'Cancel and close' }).click();

  // Cases
  await page.locator('(//span[text()="Cases"])[1]').click();
  await page.locator('//a[@title="New"]').click();
  await page.locator('//button[@title="Cancel and close"]').waitFor({ state: 'visible' });
  await page.locator('//button[@title="Cancel and close"]').click();

  // Reports
  await page.locator('(//span[text()="Reports"])[1]').click();
  await page.locator('//div[text()="New Report"]').click();
  await page.getByRole('button', { name: 'Close' }).waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'Close' }).click();

  // Dashboards
  await page.locator('(//span[text()="Dashboards"])[1]').click();
  await page.locator('//div[text()="New Dashboard"]').click();
  await page.getByRole('button', { name: 'Cancel' }).waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'Cancel' }).click();
});
