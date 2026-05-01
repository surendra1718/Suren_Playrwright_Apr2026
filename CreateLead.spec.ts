import { test, expect } from "@playwright/test";

test('create Lead', async ({ page }) => {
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

    await page.locator("//a[text()='Sales']").click();
      console.log(page.url())

      await page.locator('(//a[@title="Leads"])[1]').click();
      console.log(page.url())
        await page.locator("//div[@title='New']").click();
        console.log(page.url())
        await page.locator("//input[@name='lastName']").fill("Test");
        console.log("Last name entered");
        await page.locator("//input[@name='Company']").fill("TestLeaf");
        console.log("Company name entered");
        await page.locator("//button[@name='SaveEdit']").click();
        console.log("Lead created successfully");

    });