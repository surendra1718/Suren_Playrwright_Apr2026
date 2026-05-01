import { test, expect } from "@playwright/test";

test('Edit Lead', async ({ page }) => {
   await page.goto("http://leaftaps.com/opentaps/control/main");

    console.log(await page.title());
    console.log(page.url());

    // Enter Username
    await page.goto('https://leaftaps.com/opentaps/control/main');
    await page.locator("//input[@id='username']").fill('demoCSR2');
    console.log('Username entered');
     await page.locator("//input[@id='password']").fill('crmsfa');
    console.log('Password entered');
    await page.locator("//input[@class='decorativeSubmit']").click();
    console.log('Login clicked');

    await page.locator('//div[@class="crmsfa"]').click();
    await page.locator("//a[text()='Create Lead']").click();
    await page.locator('//input[@id="createLeadForm_companyName"]').fill('SurenWright');
    console.log('Company Name filled');
    await page.locator('//input[@id="createLeadForm_firstName"]').fill('Suren');
    console.log('First Name filled');
    await page.locator('//input[@id="createLeadForm_lastName"]').fill('M');
    console.log('Last Name filled');
    await page.locator("//input[@name='submitButton']").click();
    console.log('Lead created successfully');

    await page.waitForLoadState('domcontentloaded');
    await page.locator("//a[text()='Edit']").click();
    console.log('Edit button clicked');
    await page.locator("//input[@id='updateLeadForm_companyName']").fill('SurenWright Solutions');
    console.log('Company Name updated');
    await page.locator("//input[@id='updateLeadForm_firstName']").fill('Maram Surendra');
    console.log('First Name updated');
    await page.locator("//input[@id='updateLeadForm_lastName']").fill('Surendra Maram');
    console.log('Last Name updated');
    await page.locator('(//input[@name="submitButton"])[1]').click();
    console.log('Lead updated successfully');
});