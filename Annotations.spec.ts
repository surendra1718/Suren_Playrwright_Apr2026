import test from "@playwright/test";

test("Launch Amazon",async({page})=>{
    await page.goto('https://www.amazon.in/')
})

test.skip('Lauch flipkart',async({page})=>{
    await page.goto('https://www.flipkart.com/')
})
test.fail('Leaftaps login',async({page})=>{
    await page.goto('https://leafta.com/opentaps/control/login')
    await page.locator('#usernam').fill('demoCSR2')
    await page.locator('#password').fill('crmsfa')
    await page.locator('.decorativeSubmit').click()
    await page.locator('#label').click()
})
test.fixme('login',async({page})=>{
    await page.goto('https://leaftaps.com/opentaps/control/login')
})
