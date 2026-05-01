import { test, chromium, expect, firefox } from '@playwright/test';

//TC01 - Chrome
test('TC01_manual browser launch - Chrome', async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://www.youtube.com');
  await expect(page).toHaveTitle(/YouTube/);
 await page.waitForTimeout(3000); // Wait for 3 seconds to observe the browser before closing
  await browser.close();
});

//TC02 - Edge
test('TC02_manual browser launch - Edge', async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://www.amazon.com');
  await expect(page).toHaveTitle(/Amazon/);
  await page.waitForTimeout(3000); // Wait for 3 seconds to observe the browser before closing
  await browser.close();
});

// TC03 - WebKit (Safari engine)
test('TC03_manual browser launch - webkit/firefox', async () => {
  const browser = await firefox.launch({ headless: false }); 
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://www.flipkart.com');
  await expect(page).toHaveTitle(/Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!/);
  await page.waitForTimeout(3000); 

  await browser.close();
});