import { test } from "@playwright/test";


test('Sequential way of handling window',async({page,context})=>{
    await page.goto('https://www.leafground.com/window.xhtml ')

    let parentWindow = context.waitForEvent('page')
    // clicking on open button
    await page.locator('//span[text()="Open"]/parent::button').click()    
     //start listening for event new window and creating promise 
    const childWindow = await parentWindow
    //enter Email
    await childWindow.locator('//input[@id="email"]').fill('surendram1718@gmail.com');
    await childWindow.locator('//textarea[@id="message"]').fill('Hello, this is a test message.');
    //capture the child window and resolve promise
    //click send button
    await childWindow.locator('//span[text()="Send"]/parent::button').click();
    

await childWindow.close()
await page.bringToFront()
await page.locator('//span[text()="Open Multiple"]/parent::button').click()
await page.waitForTimeout(4000)
})
