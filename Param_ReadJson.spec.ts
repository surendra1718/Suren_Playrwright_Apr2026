/* Classroom1:
https://login.salesforce.com/?locale=in

testID
dilipkumar.rajendran@testleaf.com
TestLeaf@2025


yuvarani.sekar@testleaf.com
Testleaf@2026


steps:
-> create folder as utils -> create json file 
-> pass values in json file
-> Create Test     */

import { test } from "@playwright/test";
import readData from "../../Utils/parameter.json";

// test.describe.serial('running in serial mode', () => {

for (let value of readData) {

    test(`Learn to read json file ${value.TestCaseId}`, async ({ page }) => {

        await page.goto('https://login.salesforce.com/?locale=in');

        // Enter username
        await page.locator('//input[@id="username"]').fill(value.userName);

        // Enter password
        await page.locator('//input[@id="password"]').fill(value.password);

        // Click Login
        await page.locator('//input[@id="Login"]').click();

        // Wait for page load
        await page.waitForTimeout(5000);

        // Click App Launcher
       // await page.locator('//button[@title="App Launcher"]').click();

    });

}
