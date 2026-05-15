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
    
  await page.locator("//span[contains(text(),'Today')]").click();
  await page.waitForTimeout(1000);

  await page.locator("//span[(text()='MORTAL KOMBAT II')]/parent::li").click();
  await page.waitForTimeout(1000);

  await page.locator("//span[(text()='10:30 PM')]/ancestor::li").click();
  await page.waitForTimeout(2000);

  await page.locator("(//span[text()='Book'])[4]").click();
  await page.waitForTimeout(1000);

  await page.locator("//button[text()='Accept']").click();
  await page.waitForTimeout(1000);

  //await page.locator("//button[@class='sc-kCuUfV iBvyCX reject-terms']").click();
  await page.locator("(//span[@class='seat-current-pvr'])[1]").click();;
  await page.waitForTimeout(1000);

  await page.locator("(//span[@class='seat-current-pvr'])[43]").click();

  const seatnum = await page
    .locator("//div[@class='seat-number']/p")
    .innerText();

  console.log(`Select Seat Number is: ${seatnum}`);
});