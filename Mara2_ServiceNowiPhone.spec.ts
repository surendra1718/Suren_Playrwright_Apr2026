/*Preconditions
• ServiceNow application is accessible
• Valid admin credentials are available
Test Steps
1. Launch the ServiceNow application using the given URL.
2. Enter User name as admin.
3. Enter Password with valid credentials.
4. Click on the Log in button.
5. Wait for the ServiceNow home page to load successfully.
6. Click on the All menu from the left navigation panel.
7. Click on Service Catalog from the menu options.
8. Switch to the Service Catalog iframe.
9. Click on the Mobiles category.
10. Select Apple iPhone 13 Pro from the product list.
11. Choose Yes for the Lost or Broken iPhone option.
12. Enter 99 in the Original phone number field.
13. Select Unlimited from the Monthly data allowance dropdown.
14. Select Sierra Blue as the color option.
15. Select 512 GB as the storage option.
16. Click on the Order Now button.
17. Verify the confirmation message is displayed.
18. Capture a full-page screenshot of the order confirmation page.
Expected Result
• The order for Apple iPhone 13 Pro is successfully placed.
• Confirmation message is displayed.
• Screenshot is captured for proof.
Postconditions
• Order request is created successfully in ServiceNow. */


import { test, expect } from "@playwright/test";

test('Mara2 ServiceNow iPhone Order', async ({ page }) => {

    // Launch ServiceNow application
    await page.goto('https://dev296651.service-now.com/');

    // Login
    await page.locator('#user_name').fill('admin');
    await page.locator('#user_password').fill('E7i*7wNgX*mM');
    await page.locator('#sysverb_login').click();

    // Wait for homepage to load
    await page.waitForLoadState('networkidle');

    // Click All menu
    await page.locator('div[aria-label="All"]').click();

    // Open Service Catalog
    await page.getByText('Service Catalog').click();

    // Switch to Service Catalog iframe
    const frame = page.frameLocator('iframe[name="gsft_main"]');

    // Wait for frame to load
    await frame.locator('body').waitFor();

    // Click Mobiles category
   await frame.locator("//h2[normalize-space()='Mobiles']").click();

    // Select Apple iPhone 13 Pro
    //await frame.getByText('Apple iPhone 13 Pro').click();
    await frame.locator("//h3[normalize-space()='Apple iPhone 13 pro']").click();

    // Select Yes for Lost or Broken iPhone
    //await frame.getByLabel('Yes').click();
    await frame.locator("//label[text()='Yes']").click();

    // Enter original phone number
    await frame.locator('//input[contains(@aria-labelledby,"label_IO")]').fill('9980951718');

    // Select Monthly data allowance
    //await frame.getByRole('combobox', { name: 'Monthly data allowance' }).selectOption({ label: 'Unlimited' });   
    await frame.locator("//select[contains(@class,'cat_item_option')]").selectOption({ label: 'Unlimited' })

    // Select color
    await frame.locator("//span[normalize-space()='Choose the colour']/following::input[@type='radio'][1]").check({ force: true });

    // Select storage
    //await frame.getByRole('combobox', { name: 'Storage' }).selectOption({ label: '128 GB' });
    //await frame.locator("//select[contains(@class,'cat_item_option')][2]").selectOption({ label: '512 GB' });
    await frame.locator("//span[normalize-space()='Choose the storage']/following::input[@type='radio'][1]").check({ force: true });
    // Click Order Now
    await frame.locator('//button[@id="oi_order_now_button"]').click();

    // Verify confirmation message
    await expect(frame.locator("//span[normalize-space()='Thank you, your request has been submitted']")).toBeVisible();
    
    // Capture screenshot
    await page.screenshot({
        path: 'order_confirmation.png',
        fullPage: true
    });

    console.log('Order placed successfully');
});