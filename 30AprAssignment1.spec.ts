/*Assignment Requirements:
1. Navigate to https://leafground.com/select.xhtml 
2. Select your favorite UI automation tool using the different select options 
3. Get the count and print of all the values 
4. Choose your preferred Country
5. Confirm Cities belongs to Country is loaded
6. Choose any three courses from the dropdown 
7. Choose a language and print all the values from the dropdown. 
8. Select 'Two' irrespective of the language chosen
Expected Outcome:
Upon completion, you should be able to:
- Effectively demonstrate the use of assertions to validate the behaviors of select dropdowns, ensuring accurate selection processes and dynamic response in dropdown menus.*/
import { test, expect } from "@playwright/test";

test('Advance-Xpath Sync', async ({ page }) => {
    await page.goto('https://leafground.com/select.xhtml');

    // ✅ 1. Real dropdown (works with selectOption)
    await page.selectOption("//select[@class='ui-selectonemenu']", { label: 'Playwright' });
    console.log('Playwright selected');

    // ✅ 2. Country (custom dropdown)
    await page.locator("//label[text()='Select Country']/following::div[contains(@class,'ui-selectonemenu')][1]").click();

    await page.locator("//li[@role='option' and normalize-space()='India']").click();
    console.log('India selected');

    // ✅ 3. City (dependent dropdown)
    await page.locator("//label[text()='Select City']/following::div[contains(@class,'ui-selectonemenu')][1]").click();

    await page.locator("//li[@role='option' and normalize-space()='Chennai']").click();
    console.log('Chennai selected');

    await page.locator("//label[text()='Select Language']/following::div[contains(@class,'ui-selectonemenu')][1]").click();
    await page.locator("//li[@role='option' and normalize-space()='English']").click();
    console.log('English selected');

    // await page.getByPlaceholder('placeholder').fill('AWS');
    // console.log('AWS entered');

    // await page.locator("//*[@id='j_idt87:auto-complete_panel']/ul/li[1]").click();
    // console.log('AWS selected from autocomplete');  

    await page.locator('//button[@aria-label="Show Options"]').click(); 
    await page.locator("//li[normalize-space()='AWS']").click();
    await page.locator("//li[normalize-space()='Playwright']").click();   
    // await page.locator("//li[@role='option' and normalize-space()='AWS','playwright']").click();
    // //await page.locator("//li[@role='option' and normalize-space()='playwright']").click();
    //await page.locator("//li[@role='option' and (normalize-space()='AWS' or normalize-space()='Playwright')]").click();

    //
    await page.locator('//label[text()="Select Values"]').click();    
    await page.locator("//li[@role='option' and normalize-space()='Two']").click();
});