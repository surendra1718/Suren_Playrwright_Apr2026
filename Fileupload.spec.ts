import test from "@playwright/test";

const utilsPath = "Utils";

test('upload file using input tag type= file', async ({ page }) => {
    await page.goto('https://www.naukri.com/registration/createAccount');
    await page.waitForTimeout(10000);

    // Fill name field
    try {
        await page.fill('//input[@placeholder="What is your name?"]', 'Surendra', { timeout: 15000 });
        console.log('Name field filled successfully');
        await page.waitForTimeout(2000);
    } catch (e) {
        console.log('Name field error: ' + e.message);
    }
    
    // Fill email field
    try {
        await page.fill('//input[@placeholder="Enter your email id"]', 'surendram1718@gmail.com', { timeout: 15000 });
        console.log('Email field filled successfully');
        await page.waitForTimeout(2000);
    } catch (e) {
        console.log('Email field error: ' + e.message);
    }
    
    // Fill password field
    try {
        await page.fill('//input[@placeholder="Enter your password"]', 'TestLeaf@2025', { timeout: 15000 });
        console.log('Password field filled successfully');
        await page.waitForTimeout(2000);
    } catch (e) {
        console.log('Password field error: ' + e.message);
    }
    
    // Fill phone field
    try {
        await page.fill('//input[@placeholder="Enter your mobile number"]', '9876543210', { timeout: 15000 });
        console.log('Phone field filled successfully');
        await page.waitForTimeout(2000);
    } catch (e) {
        console.log('Phone field error: ' + e.message);
    }

    // Handle file upload
    try {
        const fileUpload = page.locator('//input[@type="file"]');
        await fileUpload.setInputFiles([
            `${utilsPath}/file-example_PDF_500_kB.pdf`,
            `${utilsPath}/file-sample_100kB.doc`
        ]);
        console.log('Files uploaded successfully');
    } catch (e) {
        console.log('File upload error: ' + e.message);
    }
    
    try {
        await page.waitForTimeout(2000);
    } catch (e) {
        console.log('Page closed, test ending');
    }

    //await page.locator('//button[@class="uploadResume resman-btn-primary resman-btn-small"]').click();
});
