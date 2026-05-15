import test from "@playwright/test";

test('Learn to handle Alert ',async({page})=>{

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
            await alert.accept('Welcome to Testleaf')
        }else{
            await alert.dismiss() // to click cacel button 
        }
        
        
    })
    await page.goto('https://leafground.com/alert.xhtml')
    await page.locator('(//span[text()="Show"])[1]').click()
    await page.waitForTimeout(3000)
    await page.locator("(//span[text()='Show'])[2]").click()
    await page.waitForTimeout(3000)
    await page.locator("(//span[text()='Show'])[5]").click()
    await page.waitForTimeout(3000)
})