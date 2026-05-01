import { test, expect } from "@playwright/test";

test('Xpath Sync', async ({ page }) => {
    await page.goto('https://leaftaps.com/opentaps/control/main');
    await page.locator("//input[@id='username']").fill('demoCSR2');
    await page.locator("//input[@id='password']").fill('crmsfa');
    await page.locator("//input[@class='decorativeSubmit']").click();

    await page.locator('//div[@id="label"]').click();
    await page.locator('//a[text()="Leads"]').click();
      await page.locator("//a[text()='Create Lead']").click();
    await page.locator("//input[@id='createLeadForm_companyName']").fill('Playwright');
    console.log('Company Name filled');
    await page.locator("//input[@id='createLeadForm_firstName']").fill('Surendra');
    console.log('First Name filled');
    await page.locator("//input[@id='createLeadForm_lastName']").fill('Maram');
    console.log('Last Name filled');

    await page.locator('//select[@id="createLeadForm_dataSourceId"]').selectOption({value:"LEAD_EMPLOYEE"})
    await page.waitForTimeout(2000)
    console.log('Data Source selected');
    ////select[@id="createLeadForm_marketingCampaignId"]
    await page.locator('//select[@id="createLeadForm_marketingCampaignId"]').selectOption({value:'CATRQ_AUTOMOBILE'})
    await page.waitForTimeout(2000)
    console.log('Marketing Campaign selected');

    //input[@id="createLeadForm_firstNameLocal"]

    await page.locator("//input[@id='createLeadForm_firstNameLocal']").fill('Surendra');
    console.log('First Name Local filled');
    await page.locator("//input[@id='createLeadForm_lastNameLocal']").fill('Maram');
    console.log('Last Name Local filled');
    await page.locator("//input[@id='createLeadForm_personalTitle']").fill('Mr');
    console.log('Personal Title filled');
    ////input[@id="createLeadForm_birthDate-button"]
    await page.locator("//input[@id='createLeadForm_birthDate']").fill('20/05/1982');
    console.log('Birth Date filled');
    await page.locator("//input[@id='createLeadForm_generalProfTitle']").fill('Associate Manager');
    console.log('General Prof Title filled');
    await page.locator("//input[@id='createLeadForm_annualRevenue']").fill('3200000');
    console.log('Annual Revenue filled');
    //createLeadForm_currencyUomId
    await page.locator("//select[@id='createLeadForm_currencyUomId']").selectOption({value:'INR'})
    console.log
     await page.waitForTimeout(2000)
    //createLeadForm_industryEnumId
    await page.locator("//select[@id='createLeadForm_industryEnumId']").selectOption({value:'IND_AEROSPACE'})
    console.log('Industry selected');
     await page.waitForTimeout(2000)
    //createLeadForm_ownershipEnumId
    await page.locator("//select[@id='createLeadForm_ownershipEnumId']").selectOption({value:"OWN_PARTNERSHIP"})
    console.log('Ownership selected'); 
    await page.waitForTimeout(2000)
    //createLeadForm_numberEmployees
    await page.locator("//input[@id='createLeadForm_numberEmployees']").fill('100');
    console.log('Number of Employees filled');
    ////input[@id='createLeadForm_sicCode']
    await page.locator("//input[@id='createLeadForm_sicCode']").fill('12345');
    console.log('SIC Code filled');
    ////input[@id='createLeadForm_tickerSymbol']
    await page.locator("//input[@id='createLeadForm_tickerSymbol']").fill('PlayWright');
    console.log('Ticker Symbol filled');
    await page.locator('//textarea[@id="createLeadForm_description"]').fill('Creating Lead using Playwright');
    console.log('Description filled');
    await page.locator("//textarea[@id='createLeadForm_importantNote']").fill('Important Note for the Lead');
    console.log('Important Note filled');
    await page.locator("//input[@id='createLeadForm_primaryPhoneCountryCode']").fill('1');
    console.log('Primary Phone Country Code filled');
    ////input[@id='createLeadForm_primaryPhoneNumber']
    await page.locator("//input[@id='createLeadForm_primaryPhoneNumber']").fill('9876543210');
    console.log('Primary Phone Number filled');
    await page.locator("//input[@id='createLeadForm_primaryPhoneAreaCode']").fill('044');
    console.log('Primary Phone Area Code filled');
    await page.locator("//input[@id='createLeadForm_primaryPhoneAskForName']").fill('Surendra');
    console.log('Primary Phone Ask For Name filled');
    await page.locator("//input[@id='createLeadForm_primaryEmail']").fill('surendram1718@gmil.com');
    console.log('Primary Email filled');
    await page.locator("//input[@id='createLeadForm_primaryWebUrl']").fill('https://www.playwright.dev/');
    ////input[@id='createLeadForm_generalToName']
    await page.locator("//input[@id='createLeadForm_generalToName']").fill('Surendra');
    console.log('General To Name filled');
    await page.locator("//input[@id='createLeadForm_generalAttnName']").fill('Surendra');
    console.log('General Attn Name filled');
    await page.locator("//input[@id='createLeadForm_generalAddress1']").fill('No.4258, Evening Flight Street, Renil Extentiosn');
    console.log('General Address 1 filled');
    await page.locator("//input[@id='createLeadForm_generalAddress2']").fill('My area');
    console.log('General Address 2 filled');
    await page.locator("//input[@id='createLeadForm_generalCity']").fill('Denver');
    console.log('General City filled');
    await page.locator("//input[@id='createLeadForm_generalPostalCode']").fill('80023');
    console.log('General Postal Code filled');
    await page.locator("//input[@id='createLeadForm_generalPostalCodeExt']").fill('80023');
    console.log('General Postal Code Ext filled');
    await page.locator("//select[@id='createLeadForm_generalStateProvinceGeoId']").selectOption({value:"NC"});
     await page.waitForTimeout(2000)
    console.log('General State Province selected');
    await page.locator("//select[@id='createLeadForm_generalCountryGeoId']").selectOption({value:"USA"});
    console.log('General Country selected');
//Submit the form fill to create the lead
     await page.locator("//input[@name='submitButton']").click();
        console.log('Create Lead button clicked');
});