import test from "@playwright/test";
import path from "node:path";

test('Upload File Using Input Tag type=file & Relative Path', async ({ page }) => {

    await page.goto('https://www.naukri.com/registration/createAccount')

    await page.locator(`//h2[text()="I'm experienced"]`).click()

    const fileUpload = page.locator('//input[@type="file"]')

    await fileUpload.setInputFiles('Utils/file-example_PDF_500_kB.pdf')

    await page.waitForTimeout(2000)

})

test.only('Upload File Using Input Tag type=file & Absolute Path', async ({ page }) => {

    await page.goto('https://www.naukri.com/registration/createAccount')

    await page.locator(`//h2[text()="I'm experienced"]`).click()

    const fileUpload = page.locator('//input[@type="file"]')

    await fileUpload.setInputFiles(
        path.join(__dirname, '../../Utils/file-example_PDF_500_kB.pdf')
    )

    await page.waitForTimeout(2000)

    console.log(__dirname);

})