import test, { Page, expect } from "@playwright/test";

test("TC01 - CSS Selector Basics €lsunch the browser", async ({ page }) => { // 
    await page.goto("https://petstore.octoperf.com/");
    console.log(await page.title());
    //console.log("Page title is correct.");
    console.log(page.url())

    //enter pet store
    await page.locator("//a[text()='Enter the Store']").click();
    console.log(page.url())
    //click on sign in
    await page.locator("//a[text()='Sign In']").click();
    console.log(page.url())
    //click on register now
    await page.locator("//a[text()='Register Now!']").click();
    console.log(page.url())
//enter details in the formfill such as user name and password
    await page.locator("(//input[@name='username'])[1]").fill("Surendra");
    console.log("Username entered");
    await page.locator("(//input[@name='password'])[1]").fill("Test@123");
    console.log("Password entered");
    await page.locator('(//input[@name="repeatedPassword"])[1]').fill("Test@123");
    console.log("Password confirmed ");

    await page.locator("(//input[@name='account.firstName'])[1]").fill("Maram");
    console.log("Firstname entered");

    await page.locator("(//input[@name='account.lastName'])[1]").fill("Surendra");
    console.log("Secondname entered");

    await page.locator("(//input[@name='account.email'])[1]").fill("surendra1718@gmail.com");
    console.log("Email entered");

    await page.locator("(//input[@name='newAccount'])[1]").click();
    console.log("Submit button clicked");

});
