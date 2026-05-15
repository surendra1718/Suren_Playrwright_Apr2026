import { test, expect } from "@playwright/test";

test('classwork to handle Alert ',async({page})=>{

    page.on('dialog',async(alert)=>{
        //page.on is an event listner to listne for user interaction like click to capture the alert

        const message = alert.message()
        console.log(message);

        const alertType = alert.type()
        console.log(alertType);
       // await page.waitForTimeout(3000)
        if(alertType==='confirm'){
            
            await alert.accept() //to click ok button 
        }else if(alertType==='prompt'){
            await alert.accept('Playwright')
        }else{
            await alert.dismiss() // to click cacel button 
        }
        
        
    })
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    await page.locator('//button[text()="Click for JS Alert"]').click()
    await page.waitForTimeout(3000)
    await page.locator("//button[text()='Click for JS Confirm']").click()
    await page.waitForTimeout(3000)
    await page.locator("//button[text()='Click for JS Prompt']").click()
    await page.waitForTimeout(3000)
    await expect(page.locator('//*[@id="result"]')).toHaveText('You entered: Playwright')
})