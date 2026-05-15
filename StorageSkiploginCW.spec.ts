import test from "@playwright/test";

test.use({storageState:'data/leafTaps.json'})
test('Skip the login using storagestate',async({page})=>{
    await page.goto('https://testleaf.lightning.force.com/lightning/o/UserAppMenuItem/home')//home page url should be give
    await page.locator("(//a[@title='Leads'])[1]").click()
})