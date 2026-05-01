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

    // Click App Launcher (wait for element properly)
    await page.locator('.slds-app-launcher__tile-body').first().click();
    console.log("App Launcher clicked");

});