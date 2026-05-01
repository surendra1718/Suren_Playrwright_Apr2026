import { test, expect } from "@playwright/test";

test("TC01 - Salesforce Login Flow", async ({ page }) => {

    // Launch URL
    await page.goto("https://login.salesforce.com/?locale=in");

    console.log(await page.title());
    console.log(page.url());

    // Enter Username
    await page.locator('#username').fill("dilipkumar.rajendran@testleaf.com");
    console.log("Username entered");

    // Enter Password
    await page.locator('#password').fill("TestLeaf@2025");
    console.log("Password entered");

    // Click Login
    await page.locator('#Login').click();
    console.log("Login clicked");

    // Verify Login
    await expect(page).toHaveTitle(/Salesforce/);
    console.log("Login successful");
    await page.locator('//div[@class="appLauncher slds-context-bar__icon-action"]').click();
    console.log("App Launcher clicked");
    await page.locator('//button[text()="View All"]').click();
    await page.locator('//p[text()="Service"]').click();
    await page.locator('(//a[@class="slds-context-bar__label-action dndItem"])[1]').click();
    console.log('Service clicked');
    await page.locator('(//span[text()="Groups"])[1]').click();
    await page.locator('//a[@title="New"]').click();
    await page.locator('//button[@title="Cancel and close"]').click();
    console.log('Groups closed');

    await page.locator('(//span[text()="Files"])[1]').click();
    console.log('Files clicked');
    
    await page.locator('(//span[text()="Accounts"])[1]').click();
    await page.locator('//a[@title="New"]').click();
    await page.locator('//button[@title="Cancel and close"]').click();
    console.log('Accounts closed');
    await page.locator('(//span[text()="Contacts"])[1]').click();
    await page.locator('//button[text()="New"]').click();
    await page.locator('//span[text()="Cancel and close"]').click();
    console.log('Contacts closed');

    await page.locator('(//span[text()="Cases"])[1]').click();
    await page.locator('//a[@title="New"]').click();
    await page.locator('//button[@title="Cancel and close"]').click();
    console.log('Cases closed');

//     await page.locator('(//span[text()="Reports"])[1]').click();
//     await page.locator('//div[text()="New Report"]').click();
//      await page.waitForLoadState('domcontentloaded');
//     // Wait for modal to appear
//     await page.locator('//button[@class="slds-button slds-button_icon slds-button_icon slds-modal__close"]').click();
// // Close modal
//     //await page.locator('//span[text()="Close"]').click();
    
//     console.log('reports closded'); 

    await page.locator('(//span[text()="Dashboards"])[1]').click();
    await page.locator('//div[text()="New Dashboard"]').click();
     await page.waitForLoadState('domcontentloaded');
console.log('Dashboard clicked');
    // Wait for modal to appear
    //await page.locator('//button[text()="Cancel"]').click();
    //await page.getByRole('button', { name: 'Close' }).click();

// Reports
  await page.locator('(//span[text()="Reports"])[1]').click();
  await page.locator('//div[text()="New Report"]').click();
  //await page.getByRole('button', { name: 'Close' }).waitFor({ state: 'visible' });
  //await page.getByRole('button', { name: 'Close' }).click();
console.log('Reports clicked');
  
});
