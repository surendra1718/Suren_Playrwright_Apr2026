import { test, expect } from "@playwright/test";
//import { count } from "console";

test('PVR Cinema Booking', async ({ page }) => {
    await page.goto('https://www.pvrcinemas.com/');
    await page.setDefaultTimeout(3000);
    console.log('Navigated to PVR Cinemas');
    await page.locator("//h6[text()='Chennai']").click();
    await page.setDefaultTimeout(3000);
    console.log('City selected as Chennai');
    await page.locator('//span[text()="Cinema"]').click();
    await page.setDefaultTimeout(3000);
    console.log('Cinema dropdown clicked');
    await page.locator('//span[text()="Select Cinema"]').click();
    await page.setDefaultTimeout(3000);
    console.log('Select Cinema dropdown clicked');
    await page.locator("//span[text()='INOX National,Virugambakkam Chennai']").click();
    await page.setDefaultTimeout(3000);
    console.log('INOX National,Virugambakkam Chennai selected');
    await page.locator('//span[text()="Tomorrow"]').click();
    await page.setDefaultTimeout(3000);
    console.log('Tomorrow selected');
    await page.locator('//span[text()="Select Movie"]').click();
    console.log('Select Movie dropdown clicked');
    await page.setDefaultTimeout(3000);
    await page.locator('(//span[text()="KARA"])[1]').click();
    console.log('KARA movie selected');
    await page.setDefaultTimeout(3000);
    await page.locator('(//span[@class="mx-2"])[1]').click();
    console.log('ATMOS format selected');
    await page.setDefaultTimeout(3000);
    await page.locator('//button[@aria-label="Submit"]').click();
    console.log('Search button clicked');
    await page.setDefaultTimeout(3000);
   // await page.locator('//span[text()="Select Show"]').click();
    //console.log('Submitted booking form');
   // await page.waitForTimeout(2000)
    await page.locator('//button[text()="Accept"]').click();

    await page.locator("(//span[@class='seat-current-pvr'])[1]").click();;
   // const count = await seats.count();

   // for (let i = 0; i < count; i++) {

   // const seat = seat.nth(i);

    //const bgColor = await seat.evaluate((el) => {
       // return window.getComputedStyle(el).backgroundColor;
   // });

    // Select first available seat
    //if (bgColor === "rgb(252, 245, 245)") {

       // await seat.click();

        //console.log("Available seat selected");
        //break;
   //// }
//}

// Wait for Proceed button to be visible and enabled
await page.locator('//button[text()="Proceed"]').waitFor({ state: 'visible', timeout: 10000 });
await page.locator('//button[text()="Proceed"]').click();

// Locator for Grand Total
const grandTotal = page.locator("//h6[text()='Grand Total']");

// Get text value
const totalAmount = await grandTotal.innerText();

// Print in console
console.log("Grand Total is :", totalAmount);

})